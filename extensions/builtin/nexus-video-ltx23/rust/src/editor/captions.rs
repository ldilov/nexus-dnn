use serde::{Deserialize, Serialize};
use serde_json::{json, Value};
use sha2::{Digest, Sha256};
use std::{
    collections::HashMap,
    future::Future,
    path::{Path, PathBuf},
    process::Stdio,
    sync::{
        atomic::{AtomicBool, Ordering},
        Arc,
    },
    time::{Duration, Instant, SystemTime},
};
use tokio::{
    io::{AsyncBufReadExt, AsyncReadExt, AsyncWriteExt, BufReader},
    process::{Child, ChildStdin, ChildStdout, Command},
    sync::{Mutex, Semaphore},
};
use tokio_util::sync::CancellationToken;

const MODEL: &str = "Systran/faster-whisper-small";
const REVISION: &str = "536b0662742c02347bc0e980a01041f333bce120";
const RPC_TIMEOUT: Duration = Duration::from_secs(10);
const MAX_RESPONSE: u64 = 16 * 1024 * 1024;
const LOCK: &[u8] = include_bytes!("../../../caption-worker/requirements.lock");
const MODEL_FILES: [(&str, u64, &str); 4] = [
    (
        "config.json",
        2370,
        "b55496ac7940a7ae47d2c01eab40edfd8701feec1229d9cce3b40014383fb828",
    ),
    (
        "model.bin",
        483_546_902,
        "3e305921506d8872816023e4c273e75d2419fb89b24da97b4fe7bce14170d671",
    ),
    (
        "tokenizer.json",
        2_203_239,
        "fb7b63191e9bb045082c79fd742a3106a12c99513ab30df4a0d47fa6cb6fd0ab",
    ),
    (
        "vocabulary.txt",
        459_861,
        "34ce3fe1c5041027b3f8d42912270993f986dbc4bb34cf27f951e34a1e453913",
    ),
];

#[derive(Debug, Serialize, Clone)]
pub struct CaptionStatus {
    pub state: String,
    pub error: Option<String>,
    pub model: String,
}

#[derive(Debug, Deserialize)]
pub struct RawTranscript {
    pub language: String,
    pub model: String,
    pub segments: Vec<RawSegment>,
}
#[derive(Debug, Deserialize)]
pub struct RawSegment {
    pub start: f64,
    pub end: f64,
    pub text: String,
    pub words: Vec<RawWord>,
}
#[derive(Debug, Deserialize)]
pub struct RawWord {
    pub start: f64,
    pub end: f64,
    pub text: String,
    pub probability: f64,
}

#[derive(Clone)]
pub struct CaptionService {
    inner: Arc<Inner>,
}
struct Inner {
    extension_dir: PathBuf,
    root: PathBuf,
    installing: AtomicBool,
    error: Mutex<Option<String>>,
    jobs: Arc<Semaphore>,
    readiness: Mutex<ReadinessCache>,
}

#[derive(Default)]
struct ReadinessCache {
    files: HashMap<PathBuf, (FileStamp, bool)>,
    health: Option<HealthCache>,
}
#[derive(Clone, PartialEq, Eq)]
struct FileStamp {
    size: u64,
    modified: Option<SystemTime>,
    created: Option<SystemTime>,
    is_file: bool,
}
struct HealthCache {
    signature: Vec<Option<FileStamp>>,
    checked: Instant,
    healthy: bool,
}

impl CaptionService {
    pub fn new(extension_dir: PathBuf, editor_root: PathBuf) -> Self {
        Self {
            inner: Arc::new(Inner {
                extension_dir,
                root: editor_root.join("captions"),
                installing: AtomicBool::new(false),
                error: Mutex::new(None),
                jobs: Arc::new(Semaphore::new(1)),
                readiness: Mutex::new(ReadinessCache::default()),
            }),
        }
    }

    pub async fn status(&self) -> CaptionStatus {
        if self.inner.installing.load(Ordering::Acquire) {
            return caption_status("installing", None);
        }
        if self.is_ready().await {
            return caption_status("ready", None);
        }
        let error = self.inner.error.lock().await.clone();
        let error = match error {
            Some(error) => Some(error),
            None => tokio::fs::read_to_string(self.inner.root.join("failure.txt"))
                .await
                .ok()
                .map(|s| s.chars().take(2000).collect()),
        };
        caption_status(
            if error.is_some() {
                "failed"
            } else {
                "not_installed"
            },
            error,
        )
    }

    pub async fn start_install(&self) -> CaptionStatus {
        if self.is_ready().await {
            return caption_status("ready", None);
        }
        if self
            .inner
            .installing
            .compare_exchange(false, true, Ordering::AcqRel, Ordering::Acquire)
            .is_ok()
        {
            *self.inner.error.lock().await = None;
            let service = self.clone();
            tokio::spawn(async move {
                if let Err(error) = service.install().await {
                    let error: String = error.chars().take(2000).collect();
                    let _ =
                        tokio::fs::write(service.inner.root.join("failure.txt"), error.as_bytes())
                            .await;
                    *service.inner.error.lock().await = Some(error);
                }
                service.inner.installing.store(false, Ordering::Release);
            });
        }
        caption_status("installing", None)
    }

    async fn is_ready(&self) -> bool {
        match self.check_ready().await {
            Ok(ready) => ready,
            Err(error) => {
                self.invalidate_ready(&error).await;
                false
            }
        }
    }

    async fn invalidate_ready(&self, error: &str) {
        let _ = tokio::fs::remove_file(self.inner.root.join("ready.json")).await;
        let _ = tokio::fs::write(self.inner.root.join("failure.txt"), error).await;
        *self.inner.error.lock().await = Some(error.chars().take(2000).collect());
        *self.inner.readiness.lock().await = ReadinessCache::default();
    }

    async fn check_ready(&self) -> Result<bool, String> {
        let Ok(marker) = tokio::fs::read(self.inner.root.join("ready.json")).await else {
            return Ok(false);
        };
        let Ok(marker) = serde_json::from_slice::<Value>(&marker) else {
            return Ok(false);
        };
        if marker["model"] != MODEL
            || marker["model_revision"] != REVISION
            || marker["package_lock_sha256"] != format!("{:x}", Sha256::digest(LOCK))
        {
            return Ok(false);
        }
        if !tokio::fs::try_exists(python_path(&self.inner.root))
            .await
            .unwrap_or(false)
        {
            return Err("Caption interpreter is missing; use Install captions to repair it".into());
        }
        let mut cache = self.inner.readiness.lock().await;
        for (name, expected_size, expected_hash) in MODEL_FILES {
            if !verified_file(
                &self.inner.root.join("model").join(name),
                expected_size,
                expected_hash,
                &mut cache.files,
            )
            .await
            {
                return Err(format!("Caption model integrity check failed for {name}; use Install captions to repair it"));
            }
        }
        if !cached_health(&self.inner.root, &mut cache.health, probe_dependencies).await {
            return Err("Caption interpreter or dependencies failed their health check; use Install captions to repair them".into());
        }
        Ok(true)
    }

    async fn install(&self) -> Result<(), String> {
        let _permit = self.inner.jobs.acquire().await.map_err(|e| e.to_string())?;
        tokio::fs::create_dir_all(&self.inner.root)
            .await
            .map_err(|e| e.to_string())?;
        let _ = tokio::fs::remove_file(self.inner.root.join("failure.txt")).await;
        let helper = self
            .inner
            .extension_dir
            .join("caption-worker/setup_runtime.py");
        if !tokio::fs::try_exists(&helper).await.unwrap_or(false) {
            return Err("Caption setup source is missing from this extension installation".into());
        }
        let (python, prefix) = find_python().await?;
        let log = std::fs::File::create(self.inner.root.join("install.log"))
            .map_err(|e| e.to_string())?;
        let mut command = isolated_command(&python);
        command
            .args(prefix)
            .arg("-I")
            .arg(helper)
            .arg("--runtime-root")
            .arg(&self.inner.root)
            .stdin(Stdio::null())
            .stdout(Stdio::from(log.try_clone().map_err(|e| e.to_string())?))
            .stderr(Stdio::from(log));
        let mut child = command
            .spawn()
            .map_err(|e| format!("Cannot start caption setup: {e}"))?;
        match tokio::time::timeout(Duration::from_secs(3600), child.wait()).await {
            Ok(Ok(status)) if status.success() && self.is_ready().await => Ok(()),
            Ok(Ok(status)) => Err(format!(
                "Caption setup failed ({status}). {}",
                self.install_log_tail().await
            )),
            Ok(Err(error)) => Err(format!("Cannot monitor caption setup: {error}")),
            Err(_) => {
                stop_child(&mut child).await;
                Err("Caption setup exceeded its one-hour limit".into())
            }
        }
    }

    async fn install_log_tail(&self) -> String {
        let path = self.inner.root.join("install.log");
        let Ok(mut file) = tokio::fs::File::open(path).await else {
            return "Setup log unavailable".into();
        };
        use tokio::io::AsyncSeekExt;
        let size = file.metadata().await.map_or(0, |m| m.len());
        let _ = file
            .seek(std::io::SeekFrom::Start(size.saturating_sub(1600)))
            .await;
        let mut bytes = Vec::new();
        let _ = file.take(1600).read_to_end(&mut bytes).await;
        String::from_utf8_lossy(&bytes).into_owned()
    }

    pub async fn transcribe(
        &self,
        wav: &Path,
        language: Option<&str>,
        cancel: CancellationToken,
    ) -> Result<RawTranscript, String> {
        if !self.is_ready().await {
            return Err("Install captions before automatic transcription".into());
        }
        let _permit = tokio::select! {
            _ = cancel.cancelled() => return Err("Transcription cancelled".into()),
            permit = self.inner.jobs.acquire() => permit.map_err(|e| e.to_string())?,
        };
        let wav = tokio::fs::canonicalize(wav)
            .await
            .map_err(|e| format!("Cannot open extracted WAV: {e}"))?;
        let mut command = isolated_command(python_path(&self.inner.root));
        command
            .arg("-I")
            .arg(self.inner.extension_dir.join("caption-worker/worker.py"))
            .arg("--model-dir")
            .arg(self.inner.root.join("model"))
            .env("HF_HUB_OFFLINE", "1")
            .env("HF_HUB_DISABLE_TELEMETRY", "1")
            .stdin(Stdio::piped())
            .stdout(Stdio::piped())
            .stderr(Stdio::null());
        let mut worker = match WorkerProcess::spawn(command) {
            Ok(worker) => worker,
            Err(error) => {
                self.invalidate_ready(&error).await;
                return Err(error);
            }
        };
        self.run_worker(&mut worker, &wav, language, cancel).await
    }

    async fn run_worker(
        &self,
        worker: &mut WorkerProcess,
        wav: &Path,
        language: Option<&str>,
        cancel: CancellationToken,
    ) -> Result<RawTranscript, String> {
        let result = worker.run_cancellable(wav, language, cancel).await;
        if worker.initialization_failed {
            self.invalidate_ready(
                "Caption worker initialization failed; use Install captions to repair it",
            )
            .await;
        }
        result
    }
}

fn caption_status(state: &str, error: Option<String>) -> CaptionStatus {
    CaptionStatus {
        state: state.into(),
        error,
        model: MODEL.into(),
    }
}

fn python_path(root: &Path) -> PathBuf {
    root.join(if cfg!(windows) {
        "venv/Scripts/python.exe"
    } else {
        "venv/bin/python"
    })
}

fn isolated_command(program: impl AsRef<std::ffi::OsStr>) -> Command {
    let mut command = Command::new(program);
    command.kill_on_drop(true);
    for name in ["VIRTUAL_ENV", "PYTHONHOME", "PYTHONPATH"] {
        command.env_remove(name);
    }
    for name in [
        "OMP_NUM_THREADS",
        "OPENBLAS_NUM_THREADS",
        "MKL_NUM_THREADS",
        "NUMEXPR_NUM_THREADS",
    ] {
        command.env(name, "4");
    }
    #[cfg(windows)]
    command.creation_flags(0x0800_0000);
    command
}

async fn find_python() -> Result<(String, Vec<String>), String> {
    find_python_with(|program, prefix| async move {
        let mut command = isolated_command(program);
        command
            .args(prefix)
            .args([
                "-I",
                "-c",
                "import sys; sys.exit(0 if (3,11) <= sys.version_info[:2] < (3,13) else 1)",
            ])
            .stdin(Stdio::null())
            .stdout(Stdio::null())
            .stderr(Stdio::null());
        tokio::time::timeout(Duration::from_secs(5), command.status())
            .await
            .is_ok_and(|r| r.is_ok_and(|s| s.success()))
    })
    .await
}

async fn find_python_with<F, Fut>(mut probe: F) -> Result<(String, Vec<String>), String>
where
    F: FnMut(String, Vec<String>) -> Fut,
    Fut: Future<Output = bool>,
{
    for (program, prefix) in [
        ("python3", vec![]),
        ("python", vec![]),
        ("python3.12", vec![]),
        ("python3.11", vec![]),
        ("py", vec!["-3.11".to_owned()]),
        ("py", vec!["-3.12".to_owned()]),
    ] {
        if probe(program.into(), prefix.clone()).await {
            return Ok((program.into(), prefix));
        }
    }
    Err("Caption setup needs Python 3.11 or 3.12 on this host (python3, python, python3.12, python3.11, or the Windows Python launcher)".into())
}

async fn file_stamp(path: &Path) -> Option<FileStamp> {
    tokio::fs::metadata(path)
        .await
        .ok()
        .map(|metadata| FileStamp {
            size: metadata.len(),
            modified: metadata.modified().ok(),
            created: metadata.created().ok(),
            is_file: metadata.is_file(),
        })
}

async fn verified_file(
    path: &Path,
    expected_size: u64,
    expected_hash: &str,
    cache: &mut HashMap<PathBuf, (FileStamp, bool)>,
) -> bool {
    let Some(stamp) = file_stamp(path).await else {
        cache.remove(path);
        return false;
    };
    if !stamp.is_file || stamp.size != expected_size {
        cache.remove(path);
        return false;
    }
    if let Some((previous, valid)) = cache.get(path) {
        if *previous == stamp {
            return *valid;
        }
    }
    let valid = async {
        let mut file = tokio::fs::File::open(path).await.ok()?;
        let mut hasher = Sha256::new();
        let mut buffer = vec![0; 512 * 1024];
        loop {
            let count = file.read(&mut buffer).await.ok()?;
            if count == 0 {
                break;
            }
            hasher.update(&buffer[..count]);
        }
        Some(format!("{:x}", hasher.finalize()) == expected_hash)
    }
    .await
    .unwrap_or(false);
    let unchanged = file_stamp(path).await.as_ref() == Some(&stamp);
    cache.insert(path.to_owned(), (stamp, valid && unchanged));
    valid && unchanged
}

async fn health_signature(root: &Path) -> Vec<Option<FileStamp>> {
    let mut signature = vec![file_stamp(&python_path(root)).await];
    for base in [
        "venv/Lib/site-packages",
        "venv/lib/python3.11/site-packages",
        "venv/lib/python3.12/site-packages",
    ] {
        signature.push(file_stamp(&root.join(base)).await);
        for package in [
            "faster_whisper",
            "ctranslate2",
            "onnxruntime",
            "av",
            "tokenizers",
            "huggingface_hub",
            "numpy",
        ] {
            signature.push(file_stamp(&root.join(base).join(package)).await);
        }
    }
    signature
}

async fn cached_health<F, Fut>(root: &Path, cache: &mut Option<HealthCache>, probe: F) -> bool
where
    F: FnOnce(PathBuf) -> Fut,
    Fut: Future<Output = bool>,
{
    let signature = health_signature(root).await;
    if let Some(previous) = cache.as_ref() {
        if previous.signature == signature && previous.checked.elapsed() < Duration::from_secs(30) {
            return previous.healthy;
        }
    }
    let healthy = probe(python_path(root)).await;
    *cache = Some(HealthCache {
        signature,
        checked: Instant::now(),
        healthy,
    });
    healthy
}

async fn probe_dependencies(python: PathBuf) -> bool {
    let mut command = isolated_command(python);
    command.args(["-I", "-c", "import faster_whisper,ctranslate2,onnxruntime,av,tokenizers,huggingface_hub; from importlib.metadata import version; assert version('faster-whisper') == '1.2.1'"])
        .env("HF_HUB_OFFLINE", "1").stdin(Stdio::null()).stdout(Stdio::null()).stderr(Stdio::null());
    tokio::time::timeout(RPC_TIMEOUT, command.status())
        .await
        .is_ok_and(|r| r.is_ok_and(|s| s.success()))
}

struct WorkerProcess {
    child: Child,
    stdin: ChildStdin,
    stdout: BufReader<ChildStdout>,
    sequence: u64,
    initialization_failed: bool,
}
impl WorkerProcess {
    fn spawn(mut command: Command) -> Result<Self, String> {
        let mut child = command
            .spawn()
            .map_err(|e| format!("Cannot start caption worker: {e}"))?;
        let stdin = child.stdin.take().ok_or("Caption worker stdin missing")?;
        let stdout = BufReader::new(child.stdout.take().ok_or("Caption worker stdout missing")?);
        Ok(Self {
            child,
            stdin,
            stdout,
            sequence: 0,
            initialization_failed: false,
        })
    }

    async fn rpc(&mut self, method: &str, params: Value) -> Result<Value, String> {
        self.sequence += 1;
        let sequence = self.sequence;
        let request = serde_json::to_vec(&json!({"id":sequence,"method":method,"params":params}))
            .map_err(|e| e.to_string())?;
        tokio::time::timeout(RPC_TIMEOUT, async {
            self.stdin
                .write_all(&request)
                .await
                .map_err(|e| format!("Caption worker request failed: {e}"))?;
            self.stdin
                .write_all(b"\n")
                .await
                .map_err(|e| e.to_string())?;
            self.stdin.flush().await.map_err(|e| e.to_string())?;
            let mut bytes = Vec::new();
            let count = (&mut self.stdout)
                .take(MAX_RESPONSE + 1)
                .read_until(b'\n', &mut bytes)
                .await
                .map_err(|e| format!("Caption worker response failed: {e}"))?;
            if count == 0 || count as u64 > MAX_RESPONSE || !bytes.ends_with(b"\n") {
                return Err(
                    "Caption worker returned an empty, truncated or oversized response".into(),
                );
            }
            let reply: Value = serde_json::from_slice(&bytes)
                .map_err(|e| format!("Caption worker returned invalid JSON: {e}"))?;
            if reply["id"] != sequence {
                return Err("Caption worker response id mismatch".into());
            }
            if let Some(error) = reply.get("error") {
                return Err(format!("Caption worker: {error}"));
            }
            reply
                .get("result")
                .cloned()
                .ok_or_else(|| "Caption worker result missing".into())
        })
        .await
        .map_err(|_| "Caption worker did not respond within ten seconds".to_string())?
    }

    async fn run(&mut self, wav: &Path, language: Option<&str>) -> Result<RawTranscript, String> {
        let mut status = self
            .rpc("start", json!({"wav":wav,"language":language}))
            .await?;
        let deadline = tokio::time::Instant::now() + Duration::from_secs(7200);
        loop {
            match status["status"].as_str() {
                Some("completed") => {
                    let transcript: RawTranscript =
                        serde_json::from_value(status["transcript"].clone())
                            .map_err(|e| format!("Invalid transcript: {e}"))?;
                    validate_transcript(&transcript)?;
                    return Ok(transcript);
                }
                Some("failed" | "cancelled") => {
                    self.initialization_failed = status["error_code"] == "initialization_failed";
                    return Err(status["error"]
                        .as_str()
                        .unwrap_or("Transcription failed")
                        .into());
                }
                Some("running") => (),
                _ => return Err("Caption worker returned an unknown state".into()),
            }
            if tokio::time::Instant::now() >= deadline {
                return Err("Transcription exceeded its two-hour limit".into());
            }
            tokio::time::sleep(Duration::from_millis(250)).await;
            status = self.rpc("status", json!({})).await?;
        }
    }

    async fn run_cancellable(
        &mut self,
        wav: &Path,
        language: Option<&str>,
        cancel: CancellationToken,
    ) -> Result<RawTranscript, String> {
        let result = tokio::select! {
            biased;
            _ = cancel.cancelled() => Err("Transcription cancelled".into()),
            result = self.run(wav, language) => result,
        };
        // Kill and reap this process, including native inference threads, on every exit path.
        self.stop().await;
        result
    }

    async fn stop(&mut self) {
        let _ = self.stdin.shutdown().await;
        stop_child(&mut self.child).await;
    }
}

async fn stop_child(child: &mut Child) {
    let _ = child.start_kill();
    let _ = child.wait().await;
}

fn validate_transcript(transcript: &RawTranscript) -> Result<(), String> {
    if transcript.model != MODEL
        || transcript.language.is_empty()
        || transcript.segments.len() > 10000
    {
        return Err("Invalid transcript metadata".into());
    }
    let mut words = 0;
    let mut prior = 0.0;
    for segment in &transcript.segments {
        if !valid_range(segment.start, segment.end)
            || segment.start < prior
            || segment.text.len() > 32768
        {
            return Err("Invalid transcript segment timing or text".into());
        }
        prior = segment.end;
        let mut word_prior = segment.start;
        for word in &segment.words {
            words += 1;
            if !valid_range(word.start, word.end)
                || word.start < word_prior
                || word.start < segment.start
                || word.end > segment.end
                || !word.probability.is_finite()
                || !(0.0..=1.0).contains(&word.probability)
                || word.text.len() > 32768
                || words > 100000
            {
                return Err("Invalid transcript word timing or probability".into());
            }
            word_prior = word.end;
        }
    }
    Ok(())
}
fn valid_range(start: f64, end: f64) -> bool {
    start.is_finite() && end.is_finite() && start >= 0.0 && end >= start && end <= 14400.0
}

#[cfg(test)]
mod tests {
    use super::*;

    #[tokio::test]
    async fn same_length_model_corruption_invalidates_the_integrity_cache() {
        let temp = tempfile::tempdir().unwrap();
        let file = temp.path().join("model.bin");
        tokio::fs::write(&file, b"valid").await.unwrap();
        let expected = format!("{:x}", Sha256::digest(b"valid"));
        let mut cache = std::collections::HashMap::new();
        assert!(verified_file(&file, 5, &expected, &mut cache).await);
        assert!(verified_file(&file, 5, &expected, &mut cache).await);
        tokio::time::sleep(Duration::from_millis(20)).await;
        tokio::fs::write(&file, b"wrong").await.unwrap();
        assert!(!verified_file(&file, 5, &expected, &mut cache).await);
    }

    #[tokio::test]
    async fn removed_dependency_invalidates_cached_interpreter_health() {
        let temp = tempfile::tempdir().unwrap();
        let root = temp.path();
        let package = root.join("venv/Lib/site-packages/faster_whisper");
        tokio::fs::create_dir_all(&package).await.unwrap();
        let mut cache = None;
        assert!(cached_health(root, &mut cache, |_| async { true }).await);
        tokio::fs::remove_dir(&package).await.unwrap();
        assert!(!cached_health(root, &mut cache, |_| async { false }).await);
    }

    #[tokio::test]
    async fn versioned_python_executable_is_discovered_without_generic_aliases() {
        let selected = find_python_with(|program, _| async move { program == "python3.12" })
            .await
            .unwrap();
        assert_eq!(selected.0, "python3.12");
    }

    #[tokio::test]
    async fn confirmed_worker_initialization_failure_enables_explicit_repair() {
        let temp = tempfile::tempdir().unwrap();
        let service =
            CaptionService::new(temp.path().join("extension"), temp.path().join("editor"));
        tokio::fs::create_dir_all(&service.inner.root)
            .await
            .unwrap();
        let marker = service.inner.root.join("ready.json");
        tokio::fs::write(&marker, b"{}").await.unwrap();
        let (python, prefix) = find_python().await.unwrap();
        let script = "import json,sys; r=json.loads(sys.stdin.readline()); print(json.dumps({'id':r['id'],'result':{'status':'failed','error':'fixture initialization failure','error_code':'initialization_failed'}}),flush=True)";
        let mut command = isolated_command(python);
        command
            .args(prefix)
            .args(["-I", "-u", "-c", script])
            .stdin(Stdio::piped())
            .stdout(Stdio::piped())
            .stderr(Stdio::null());
        let mut worker = WorkerProcess::spawn(command).unwrap();
        let error = service
            .run_worker(
                &mut worker,
                Path::new("fixture.wav"),
                None,
                CancellationToken::new(),
            )
            .await
            .unwrap_err();
        assert!(error.contains("fixture initialization failure"));
        assert!(!marker.exists());
        assert_eq!(service.status().await.state, "failed");
        assert_eq!(service.start_install().await.state, "installing");
        assert!(worker.child.try_wait().unwrap().is_some());
    }

    #[tokio::test]
    async fn missing_setup_is_reported_without_starting_a_process() {
        let temp = tempfile::tempdir().unwrap();
        let service =
            CaptionService::new(temp.path().join("extension"), temp.path().join("editor"));
        assert_eq!(service.status().await.state, "not_installed");
        let error = service
            .transcribe(Path::new("missing.wav"), None, CancellationToken::new())
            .await
            .unwrap_err();
        assert!(error.contains("Install"));
    }

    #[test]
    fn transcript_validation_rejects_invalid_worker_times() {
        let mut transcript = RawTranscript {
            language: "en".into(),
            model: MODEL.into(),
            segments: vec![RawSegment {
                start: 0.2,
                end: 1.0,
                text: "hello".into(),
                words: vec![RawWord {
                    start: 0.2,
                    end: 0.7,
                    text: "hello".into(),
                    probability: 0.9,
                }],
            }],
        };
        assert!(validate_transcript(&transcript).is_ok());
        transcript.segments[0].words[0].start = f64::NAN;
        assert!(validate_transcript(&transcript).is_err());
        transcript.segments[0].words.clear();
        transcript.segments[0].end = 0.1;
        assert!(validate_transcript(&transcript).is_err());
    }

    #[tokio::test]
    async fn stale_ready_marker_does_not_claim_readiness() {
        let temp = tempfile::tempdir().unwrap();
        let service =
            CaptionService::new(temp.path().join("extension"), temp.path().join("editor"));
        tokio::fs::create_dir_all(&service.inner.root)
            .await
            .unwrap();
        tokio::fs::write(service.inner.root.join("ready.json"), b"{}")
            .await
            .unwrap();
        assert_eq!(service.status().await.state, "not_installed");
    }

    #[tokio::test]
    async fn missing_setup_source_reports_asynchronous_failure_without_installing() {
        let temp = tempfile::tempdir().unwrap();
        let service =
            CaptionService::new(temp.path().join("extension"), temp.path().join("editor"));
        assert_eq!(service.start_install().await.state, "installing");
        tokio::time::timeout(Duration::from_secs(3), async {
            loop {
                let status = service.status().await;
                if status.state == "failed" {
                    assert!(status.error.unwrap().contains("source is missing"));
                    break;
                }
                tokio::time::sleep(Duration::from_millis(10)).await;
            }
        })
        .await
        .unwrap();
        assert!(!service.inner.root.join("venv").exists());
    }

    #[tokio::test]
    async fn fake_worker_returns_raw_transcript_and_is_reaped() {
        let (python, prefix) = find_python()
            .await
            .expect("Python 3.11/3.12 required for fake-process tests");
        let script = r#"import json,sys,time
for line in sys.stdin:
 r=json.loads(line)
 result={'status':'running'}
 if r['method']=='status': result={'status':'completed','transcript':{'language':'en','model':'Systran/faster-whisper-small','segments':[{'start':0.25,'end':1.0,'text':'hello','words':[{'start':0.25,'end':0.7,'text':'hello','probability':0.95}]}]}}
 print(json.dumps({'id':r['id'],'result':result}),flush=True)
"#;
        let mut command = isolated_command(python);
        command
            .args(prefix)
            .args(["-I", "-u", "-c", script])
            .stdin(Stdio::piped())
            .stdout(Stdio::piped())
            .stderr(Stdio::null());
        let mut worker = WorkerProcess::spawn(command).unwrap();
        let transcript = worker.run(Path::new("fixture.wav"), None).await.unwrap();
        assert_eq!(transcript.segments[0].words[0].start, 0.25);
        worker.stop().await;
        assert!(worker.child.try_wait().unwrap().is_some());
    }

    #[tokio::test]
    async fn cancelled_fake_worker_is_killed_and_reaped_during_native_work() {
        let (python, prefix) = find_python()
            .await
            .expect("Python 3.11/3.12 required for fake-process tests");
        let mut command = isolated_command(python);
        command
            .args(prefix)
            .args(["-I", "-u", "-c", "import time; time.sleep(60)"])
            .stdin(Stdio::piped())
            .stdout(Stdio::piped())
            .stderr(Stdio::null());
        let mut worker = WorkerProcess::spawn(command).unwrap();
        let cancel = CancellationToken::new();
        cancel.cancel();
        let result = worker
            .run_cancellable(Path::new("fixture.wav"), None, cancel)
            .await;
        assert!(result.unwrap_err().contains("cancelled"));
        assert!(worker.child.try_wait().unwrap().is_some());
    }
}
