"""Adapter around ``IndexTTS2.infer()`` (R-01).

Keeps all upstream-specific knowledge in one module so the rest of the
worker can evolve without re-learning the upstream surface. Handles:

* construction with fp16 / device / torch-compile flags
* lazy load of the Qwen emotion sub-model (R-12 O-6)
* speaker-conditioning LRU cache (R-12 O-2 / O-5)
* per-segment infer() call with emotion-mode mapping
"""

from __future__ import annotations

import gc
import hashlib
import importlib
import math
import re
import tempfile
import threading
import time
import uuid
import warnings
from collections.abc import Callable
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any

from .cancellation import GLOBAL_TOKEN, CancelToken
from .speaker_cache import SpeakerCache, SpeakerCacheKey
from .speech_text import SpeechPhrase, plan_phrases, render_text

VECTOR_KEYS = ("happy", "angry", "sad", "afraid", "disgusted", "melancholic", "surprised", "calm")

# IndexTTS-2 GPT generation defaults (upstream / ComfyUI-node baseline). Greedy
# with repetition_penalty=1.0 loops into garbled mel; recipe values override.
DEFAULT_GENERATION = {
    "do_sample": True,
    "temperature": 0.8,
    "top_p": 0.8,
    "top_k": 30,
    "num_beams": 10,
    "repetition_penalty": 10.0,
    "length_penalty": 0.0,
    "max_mel_tokens": 3000,
}


PRIME_TEXT = "Ready."
PRIME_BEAMS = 5
PRIME_MEL_TOKENS = 40
TONE_SAMPLE_RATE = 22_050
TONE_SECONDS = 3
TONE_HZ = 180.0
TONE_LEVEL = 0.2


def _write_tone(path: Path) -> None:
    import numpy as np
    import soundfile as sf

    seconds = np.arange(TONE_SAMPLE_RATE * TONE_SECONDS) / TONE_SAMPLE_RATE
    wave = TONE_LEVEL * np.sin(2 * np.pi * TONE_HZ * seconds)
    sf.write(str(path), wave.astype(np.float32), TONE_SAMPLE_RATE)


def _nvcc_supports_kernel_arch() -> bool:
    """True when the local nvcc still accepts `compute_70`.

    BigVGAN's JIT hardcodes `-gencode arch=compute_70,code=sm_70` (plus
    compute_80/sm_80). CUDA 13 dropped compute_70, so on such toolkits the
    build always dies with `nvcc fatal: Unsupported gpu architecture
    'compute_70'` — seen per worker boot on the GB10 Spark. Probe the
    supported-arch list instead of attempting the doomed compile.
    """
    import subprocess

    try:
        out = subprocess.run(
            ["nvcc", "--list-gpu-arch"],
            capture_output=True,
            text=True,
            timeout=15,
            check=False,
        )
    except (OSError, subprocess.SubprocessError):
        return False
    return "compute_70" in out.stdout


def _gpu_matches_kernel_arch() -> bool:
    """True when the active GPU can RUN the kernel's hardcoded targets.

    The gencode flags emit SASS for sm_70 and sm_80 only (no PTX), which is
    forward-compatible only within compute-capability majors 7 and 8. On any
    other major (e.g. GB10 sm_121) the binary would be unloadable even if the
    compile succeeded, so attempting the build is pure waste.
    """
    try:
        import torch

        if not torch.cuda.is_available():
            return False
        major, _minor = torch.cuda.get_device_capability()
    except Exception:
        return False
    return major in (7, 8)


def _resolve_output_channels(generation: dict[str, Any]) -> int:
    """Channel count for the encoded output: 1 (mono) or 2 (dual-mono stereo).

    IndexTTS-2 is mono; `output_channels=2` opts into an L=R stereo file for
    tools that reject mono. Anything unparseable or <2 stays mono; >2 clamps
    to 2 (dual-mono beyond stereo is meaningless for a single-voice source).
    """
    raw = generation.get("output_channels")
    try:
        n = int(raw)  # type: ignore[arg-type]
    except (TypeError, ValueError):
        return 1
    return 2 if n >= 2 else 1


def _apply_output_channels(wav: Any, channels: int) -> Any:
    """Return `wav` unchanged for mono, or an (N, channels) dual-mono tile.

    The mono path is byte-identical to pre-stereo behaviour; the stereo path
    flattens any (1, N)/(N, 1) shape to 1-D before duplicating so each output
    channel is an exact copy of the source.
    """
    import numpy as _np

    if channels <= 1:
        return wav
    mono = _np.asarray(wav).reshape(-1)
    return _np.column_stack([mono] * channels)


def _resolve_use_cuda_kernel(requested: bool | None) -> bool:
    """Decide whether to attempt BigVGAN's custom CUDA kernel JIT build.

    The kernel is a `torch.utils.cpp_extension.load(...)` call that compiles
    `anti_alias_activation_cuda.cu` on first import. The compile needs:

      * `ninja` on PATH (covered by `__main__._ensure_ninja_on_path`).
      * `nvcc` (CUDA Toolkit) on PATH — separate from PyTorch's bundled
        runtime CUDA libs. Many GPU-Python users have torch+CUDA without
        Toolkit installed.
      * A working host C++ compiler (MSVC `cl.exe` on Windows, `g++` on
        Linux) at a version torch's build helper accepts.
      * An nvcc that still accepts the kernel's hardcoded `compute_70`
        gencode (dropped in CUDA 13) and a GPU of compute-capability major
        7/8 that can actually run the emitted sm_70/sm_80 SASS.

    When ANY of those is missing, BigVGAN's load() raises and is caught
    one frame up, which prints the familiar two-liner:

        >> Failed to load custom CUDA kernel for BigVGAN. Falling back to torch.
        RuntimeError("Error building extension 'anti_alias_activation_cuda'")

    Synthesis still works — the vocoder runs on the slower torch-only
    path. The error is just noise.

    Resolution:
      * `requested=True/False` → respect the explicit setting (user opt-in
        or opt-out via the `optimizations.use_cuda_kernel` field).
      * `requested=None` (default) → auto-detect: require the FULL build
        toolchain (`nvcc`, `cl` on Windows) AND arch compatibility via
        `_nvcc_supports_kernel_arch` / `_gpu_matches_kernel_arch`. We never
        return None back to IndexTTS2 — leaving the attempt to its own
        auto-detect re-introduces the noise.
    """
    import os
    import shutil

    if requested is not None:
        return requested
    if shutil.which("nvcc") is None:
        return False
    if os.name == "nt" and shutil.which("cl") is None:
        return False
    if not _nvcc_supports_kernel_arch():
        return False
    return _gpu_matches_kernel_arch()


@dataclass
class AdapterSettings:
    model_dir_abs: str
    qwen_model_dir_abs: str | None = None
    cfg_path: str = ""
    use_fp16: bool = True
    use_cuda_kernel: bool | None = None
    use_deepspeed: bool = False
    use_accel: bool = False
    use_torch_compile: bool = False
    device: str | None = None
    low_vram: bool = False
    speaker_cache_mb: int = 200
    gpt_batch_size: int = 2
    compile_pad_to_multiple_of: int = 64
    oas_layer_range: tuple[int, int] = (10, 14)
    oas_literature_threshold: float = 0.45
    oas_max_png_per_run: int = 50
    max_text_tokens_per_segment: int = 600


@dataclass
class SynthesisSegment:
    segment_id: str
    global_index: int
    text: str
    speaker_audio_abs: str
    output_target_abs: str
    emotion_mode: str
    emotion_audio_ref_abs: str | None = None
    emotion_vector: list[float] | None = None
    emotion_qwen_template: str | None = None
    emotion_alpha: float = 1.0
    generation: dict[str, Any] = field(default_factory=dict)


@dataclass
class SegmentOutcome:
    segment_id: str
    status: str
    output_path_abs: str | None = None
    duration_ms: int | None = None
    sample_rate: int | None = None
    failure_category: str | None = None
    failure_detail: str | None = None


class IndexTtsAdapter:
    def __init__(
        self,
        settings: AdapterSettings,
        *,
        model_family: str = "indextts-2",
        runtime_version: str = "0.1.0",
    ) -> None:
        self._settings = settings
        if model_family not in ("indextts-2", "indextts-2-5"):
            raise ValueError(f"unsupported model family: {model_family}")
        self._lock = threading.Lock()
        self._model = None
        self._qwen_ready = False
        self._identity_lock = threading.Lock()
        self._cache_identity: str | None = None
        self._identity_resolved = False
        self._speaker_cache_path = Path(self._settings.model_dir_abs).parent / "cache" / "speaker_embeddings"
        self._speaker_cache_path.mkdir(parents=True, exist_ok=True)
        self._model_family = model_family
        self._runtime_version = runtime_version
        self._speaker_cache: SpeakerCache[Any] = SpeakerCache(
            budget_mb=self._settings.speaker_cache_mb,
        )

    def model_version_for_cache(self) -> str | None:
        with self._lock:
            if self._model is None:
                return None
            return self._resolve_loaded_identity()

    def _resolve_loaded_identity(self) -> str | None:
        from .model_identity import cache_model_version

        with self._identity_lock:
            if not self._identity_resolved:
                root = Path(self._settings.model_dir_abs)
                qwen = Path(self._settings.qwen_model_dir_abs or root / "qwen0.6bemo4-merge")
                self._cache_identity = cache_model_version(root, qwen, self._model_family)
                self._identity_resolved = True
            return self._cache_identity

    def ensure_model(self, on_stage: Callable[[str], None] | None = None) -> None:
        if self._model is not None:
            return
        with self._lock:
            if self._model is not None:
                return
            import sys as _sys
            import time as _time
            def _ckpt(label: str) -> float:
                ts = _time.monotonic()
                print(f"[ensure_model] {label}", file=_sys.stderr, flush=True)
                return ts
            t0 = _ckpt("entered (acquired lock)")

            # Wait for the heavy-import warmer to finish before doing our
            # own imports. Concurrent first-time scipy/sklearn loads from
            from .warm import WARM_DONE
            if not WARM_DONE.is_set():
                _ckpt("waiting for import warmer to finish (avoids loader-lock race)")
                WARM_DONE.wait()
                _ckpt("warmer finished — proceeding")

            if on_stage is not None:
                on_stage("loading_gpt")
            _ckpt("emitted on_stage(loading_gpt) — about to import _indextts_compat")
            from ._indextts_compat import patch_indextts_text_normalizer
            _ckpt("imported _indextts_compat — patching text normalizer")

            patch_indextts_text_normalizer()
            module_name = "indextts.infer_v2_5" if self._model_family == "indextts-2-5" else "indextts.infer_v2"
            _ckpt(f"text normalizer patched — about to import {module_name}")

            # Arm a watchdog: if the import hangs >120s, faulthandler
            # dumps every thread's Python stack to stderr so we can see
            import faulthandler as _fh
            if not _fh.is_enabled():
                _fh.enable()
            _fh.dump_traceback_later(120, repeat=True, file=_sys.stderr)
            try:
                engine_type = importlib.import_module(module_name).IndexTTS2
            finally:
                _fh.cancel_dump_traceback_later()
            _ckpt(f"imported {module_name}.IndexTTS2 — about to construct")

            cfg_path = self._settings.cfg_path or str(Path(self._settings.model_dir_abs) / "config.yaml")
            resolved_use_cuda_kernel = _resolve_use_cuda_kernel(self._settings.use_cuda_kernel)
            _ckpt(f"cfg_path={cfg_path!r}, model_dir={self._settings.model_dir_abs!r}, "
                  f"device={self._settings.device!r}, use_fp16={self._settings.use_fp16}, "
                  f"use_cuda_kernel={resolved_use_cuda_kernel} "
                  f"(requested={self._settings.use_cuda_kernel}), "
                  f"use_deepspeed={self._settings.use_deepspeed}, "
                  f"use_accel={self._settings.use_accel}, "
                  f"use_torch_compile={self._settings.use_torch_compile}")
            if self._settings.use_cuda_kernel is None and not resolved_use_cuda_kernel:
                _ckpt("BigVGAN custom CUDA kernel SKIPPED — build toolchain "
                      "incomplete or arch-incompatible (kernel targets "
                      "sm_70/sm_80 only; CUDA 13 dropped compute_70). "
                      "Synthesis still works on torch fallback.")
            _ckpt("calling IndexTTS2(...) — heavy work begins here")
            precision = (
                {"use_bf16": self._settings.use_fp16, "use_qwen_emo": False}
                if self._model_family == "indextts-2-5"
                else {"use_fp16": self._settings.use_fp16, "use_qwen_emo": False}
            )
            self._model = engine_type(
                cfg_path=cfg_path,
                model_dir=self._settings.model_dir_abs,
                **precision,
                device=self._settings.device,
                use_cuda_kernel=resolved_use_cuda_kernel,
                use_deepspeed=self._settings.use_deepspeed,
                use_accel=self._settings.use_accel,
                use_torch_compile=self._settings.use_torch_compile,
            )
            self._resolve_loaded_identity()
            t_ctor = _ckpt(f"IndexTTS2 construction COMPLETED in {_time.monotonic() - t0:.1f}s")
            if on_stage is not None:
                on_stage("loading_s2mel")
            _ckpt(f"emitted on_stage(loading_s2mel) — ensure_model done "
                  f"(total {_time.monotonic() - t0:.1f}s, "
                  f"ctor share {_time.monotonic() - t_ctor:.1f}s)")

    def prime(self) -> None:
        """Run one short throwaway synthesis so first-use imports and GPU setup are done.

        The voice is a generated tone: switching to a real voice later costs well under a second.
        """
        import torch

        self.ensure_model()
        with tempfile.TemporaryDirectory(prefix="emotiontts-prime-") as folder:
            voice = Path(folder) / "tone.wav"
            _write_tone(voice)
            segment = SynthesisSegment(
                segment_id="prime",
                global_index=0,
                text=PRIME_TEXT,
                speaker_audio_abs=str(voice),
                output_target_abs=str(Path(folder) / "unused.wav"),
                emotion_mode="none",
                generation={"num_beams": PRIME_BEAMS, "max_mel_tokens": PRIME_MEL_TOKENS},
            )
            with torch.no_grad(), warnings.catch_warnings():
                warnings.simplefilter("ignore", RuntimeWarning)
                self._infer_phrase(
                    bounded=True,
                    spk_audio_prompt=str(voice),
                    text=PRIME_TEXT,
                    output_path=None,
                    **self._build_infer_kwargs(segment),
                )

    def _ensure_qwen(self, on_stage: Callable[[str], None] | None = None) -> None:
        if self._qwen_ready:
            return
        with self._lock:
            if self._qwen_ready:
                return
            if on_stage is not None:
                on_stage("loading_qwen")
            self._force_qwen_load()
            self._qwen_ready = True

    def _force_qwen_load(self) -> None:
        if self._model is None:
            raise RuntimeError("Load the speech model before Qwen emotion guidance")
        if getattr(self._model, "qwen_emo", None) is not None:
            return
        qwen_dir = Path(self._settings.qwen_model_dir_abs or Path(self._settings.model_dir_abs) / "qwen0.6bemo4-merge")
        if not (qwen_dir / "model.safetensors").is_file():
            raise ValueError("Text emotion needs the IndexTTS-2 Qwen emotion weights; install them or use vector/audio emotion")
        module_name = "indextts.infer_v2_5" if self._model_family == "indextts-2-5" else "indextts.infer_v2"
        self._model.qwen_emo = importlib.import_module(module_name).QwenEmotion(str(qwen_dir))

    def synthesise(
        self,
        segment: SynthesisSegment,
        request_id: str,
        token: CancelToken | None = None,
    ) -> SegmentOutcome:
        # Direct-to-stderr checkpoints (same pattern as ensure_model) so a
        # silent hang inside `IndexTTS2.infer()` is debuggable instead of
        import sys as _sys
        import traceback as _tb
        def _ckpt(label: str) -> None:
            print(f"[synth req={request_id} seg={segment.segment_id}] {label}",
                  file=_sys.stderr, flush=True)

        _ckpt(f"entered — text={segment.text!r:.80}, "
              f"speaker_audio={segment.speaker_audio_abs!r}, "
              f"emotion_mode={segment.emotion_mode!r}")

        # Validate the speaker reference before we ever touch the model.
        # Without it, IndexTTS2.infer's internal speaker-conditioning path
        if not segment.speaker_audio_abs:
            _ckpt("FAILED: no speaker_audio_abs supplied — character has no voice mapping")
            return SegmentOutcome(
                segment_id=segment.segment_id,
                status="failed",
                failure_category="missing_voice_mapping",
                failure_detail=(
                    "no voice reference for this line; map the character to a "
                    "voice asset in the Mappings editor (Recipe → Mappings) "
                    "before running synthesis"
                ),
            )
        from pathlib import Path as _Path
        if not _Path(segment.speaker_audio_abs).is_file():
            _ckpt(f"FAILED: speaker_audio_abs does not exist: {segment.speaker_audio_abs}")
            return SegmentOutcome(
                segment_id=segment.segment_id,
                status="failed",
                failure_category="voice_file_missing",
                failure_detail=(
                    f"voice reference file not found at {segment.speaker_audio_abs} — "
                    f"the mapping points at a deleted or renamed asset"
                ),
            )

        token = token or GLOBAL_TOKEN
        started = time.time()
        target = Path(segment.output_target_abs)
        temporary = target.with_name(f".{target.stem}.{uuid.uuid4().hex}.tmp{target.suffix}")
        try:
            token.check()
            infer_kwargs = self._build_infer_kwargs(segment)
            self.ensure_model()
            seed_value = infer_kwargs.pop("__seed__", None)
            if seed_value is not None:
                self._apply_seed(seed_value)
            if hasattr(self._model, "set_cancel_callback"):
                self._model.set_cancel_callback(token.as_on_step())
            elif _accepts_on_step(self._model.infer):
                infer_kwargs["on_step"] = token.as_on_step()

            import numpy as np
            import torch

            from .phrase_audio import PhraseAudioWriter

            rendered = render_text(segment.text)
            bounded = segment.generation.get("speech_render_policy") == "phrases-v1"
            phrases = self._plan(rendered, infer_kwargs, token.check) if bounded else [SpeechPhrase(rendered, 0, 0, len(rendered), 0)]
            if not rendered.strip() or not phrases:
                raise ValueError("There is no spoken text in this passage")
            with torch.no_grad(), PhraseAudioWriter(
                temporary, _resolve_output_channels(segment.generation), token,
            ) as audio:
                if infer_kwargs.get("use_emo_text"):
                    self._ensure_qwen()
                    emotion = self._model.qwen_emo.inference(infer_kwargs.pop("emo_text"))
                    infer_kwargs.pop("use_emo_text")
                    infer_kwargs["emo_vector"] = list(emotion.values())
                if bounded:
                    # Fix conditioning across phrases, including callers that requested random emotion exemplars.
                    infer_kwargs["use_random"] = False
                for index, phrase in enumerate(phrases):
                    token.check()
                    _ckpt(f"phrase {index + 1}/{len(phrases)} tokens={phrase.token_count} "
                          f"beams={infer_kwargs['num_beams']} family={self._model_family}")
                    with warnings.catch_warnings():
                        warnings.filterwarnings("error", message=r".*generation stopped due to exceeding.*max_mel_tokens.*", category=RuntimeWarning)
                        sr, pcm = self._infer_phrase(bounded=bounded,
                            spk_audio_prompt=segment.speaker_audio_abs,
                            text=phrase.text,
                            output_path=None,
                            **{**infer_kwargs, "emo_vector": list(infer_kwargs["emo_vector"])}
                            if "emo_vector" in infer_kwargs else dict(infer_kwargs),
                        )
                    token.check()
                    wave = np.asarray(pcm)
                    if wave.size == 0 or wave.ndim not in (1, 2) or (wave.ndim == 2 and min(wave.shape) != 1):
                        raise ValueError("Speech phrase returned empty or non-mono audio")
                    wave = wave.reshape(-1).astype(np.float32) / 32768.0
                    if not np.isfinite(wave).all():
                        raise ValueError("Speech phrase returned non-finite audio")
                    audio.append(wave, sr, phrase.pause_after_ms, fade=bounded and len(phrases) > 1)
                    del pcm
                audio.finish()
                sample_rate = audio.sample_rate
                frame_count = audio.frames
            token.commit(lambda: temporary.replace(target))
            _ckpt(f"assembled {len(phrases)} phrases in {time.time() - started:.1f}s")
        except Exception as exc:
            from .cancellation import CancelledError

            category = "cancelled" if isinstance(exc, CancelledError) else "synthesis_failed"
            _ckpt(f"FAILED ({category}): {type(exc).__name__}: {exc}\n{_tb.format_exc()}")
            return SegmentOutcome(
                segment_id=segment.segment_id,
                status="cancelled" if category == "cancelled" else "failed",
                failure_category=category,
                failure_detail=str(exc),
            )
        finally:
            temporary.unlink(missing_ok=True)

        return SegmentOutcome(
            segment_id=segment.segment_id,
            status="completed",
            output_path_abs=segment.output_target_abs,
            duration_ms=int(round(frame_count / sample_rate * 1000)),
            sample_rate=sample_rate,
        )

    def _infer_phrase(self, *, bounded: bool, **kwargs: Any) -> tuple[int, Any]:
        """Bypass 2.5's character splitter only for application-planned phrases."""
        if not bounded or self._model_family != "indextts-2-5":
            return self._model.infer(**kwargs)
        generator = self._model.infer_generator(**kwargs)
        try:
            result = next(generator, None)
            if result is None or next(generator, None) is not None:
                raise ValueError("IndexTTS-2.5 must return exactly one non-streaming phrase result")
            return result
        finally:
            generator.close()

    def _plan(
        self, text: str, kwargs: dict[str, Any], check_cancel: Callable[[], None] | None = None
    ) -> list[SpeechPhrase]:
        """Use the selected model's normalized token count, including its language prefix."""
        from functools import lru_cache

        @lru_cache(maxsize=4096)
        def count(fragment: str) -> int:
            if self._model_family == "indextts-2":
                return len(self._model.tokenizer.tokenize(fragment))
            lang = kwargs["lang"].lower()
            upstream = importlib.import_module("indextts.infer_v2_5")
            normalizer = self._model.text_process
            fragment = normalizer.clean_pattern.sub(lambda m: normalizer.char_rep_map[m.group()], fragment)
            if kwargs.get("text_normalization", True):
                if lang in ("zh", "en"):
                    fragment = normalizer.normalize(fragment)
                elif lang in ("ja", "es"):
                    fragment = upstream.nemo_text_normalize(fragment, lang)
            fragment = fragment.upper() if lang == "es" else fragment.lower()
            fragment = upstream.apply_pronunciation_annotations(fragment)
            if lang == "ja":
                fragment = self._model.ja_text_process.process_ja_text(fragment)
            fragment = re.sub(r"<\|([^|]+)\|>", lambda m: f"<|{m.group(1).upper()}|>", fragment)
            return len(self._model.tokenizer.encode(f"<|{lang}|> " + fragment, allowed_special="all")) + 1

        return plan_phrases(
            text, max_tokens=kwargs["max_text_tokens_per_segment"], count_tokens=count, check_cancel=check_cancel
        )

    def _build_infer_kwargs(self, segment: SynthesisSegment) -> dict[str, Any]:
        gen = dict(segment.generation)
        kwargs: dict[str, Any] = {}
        beams = gen.get("num_beams", DEFAULT_GENERATION["num_beams"])
        if type(beams) is not int or not 5 <= beams <= 10:
            raise ValueError("num_beams must be an integer from 5 to 10; it will not be lowered automatically")
        temperature = gen.get("temperature", DEFAULT_GENERATION["temperature"])
        if type(temperature) not in (int, float) or not math.isfinite(temperature) or temperature <= 0:
            raise ValueError("temperature must be a finite positive number")
        policy = gen.pop("speech_render_policy", "legacy-v1")
        gen.pop("text_normalization_revision", None)
        if policy not in ("legacy-v1", "phrases-v1"):
            raise ValueError(f"Unknown speech render policy: {policy}")
        if policy == "phrases-v1":
            budget = gen.setdefault("max_text_tokens_per_segment", 80)
            if type(budget) is not int or not 40 <= budget <= 120:
                raise ValueError("Phrase token budget must be an integer from 40 to 120")
        lang = gen.pop("lang", "EN")
        if self._model_family == "indextts-2-5":
            if not isinstance(lang, str) or lang.upper() not in ("EN", "ZH", "JA", "ES"):
                raise ValueError("IndexTTS-2.5 language must be EN, ZH, JA or ES")
            kwargs["lang"] = lang.upper()

        if segment.emotion_mode == "audio_ref" and segment.emotion_audio_ref_abs:
            kwargs["emo_audio_prompt"] = segment.emotion_audio_ref_abs
            kwargs["emo_alpha"] = segment.emotion_alpha
        elif segment.emotion_mode == "emotion_vector" and segment.emotion_vector:
            kwargs["emo_vector"] = list(segment.emotion_vector)
            kwargs["emo_alpha"] = segment.emotion_alpha
        elif segment.emotion_mode == "qwen_template" and segment.emotion_qwen_template:
            kwargs["use_emo_text"] = True
            kwargs["emo_text"] = segment.emotion_qwen_template.replace("{seg}", segment.text)
            kwargs["emo_alpha"] = segment.emotion_alpha

        # `seed` is consumed at infer-time by `_apply_seed`, NOT forwarded
        # to upstream. Recent transformers versions strictly validate
        if "seed" in gen:
            kwargs["__seed__"] = gen.pop("seed")
        if "interval_silence" in gen:
            kwargs["interval_silence"] = gen.pop("interval_silence")
        if "max_text_tokens_per_segment" in gen:
            kwargs["max_text_tokens_per_segment"] = gen.pop("max_text_tokens_per_segment")
        # Encode-time concern (consumed in `synthesise`), never an infer kwarg —
        # drop it so it can't reach `model.infer(**kwargs)`.
        gen.pop("output_channels", None)

        kwargs["verbose"] = False
        kwargs["stream_return"] = False
        # Fill the IndexTTS-2 generation params the recipe doesn't set (notably
        # repetition_penalty + num_beams); recipe-supplied values override.
        kwargs.update({**DEFAULT_GENERATION, **gen})
        return kwargs

    @staticmethod
    def _apply_seed(seed: Any) -> None:
        """Set every RNG IndexTTS2's generate() pipeline samples from.

        Replaces forwarding `seed=` to `model.infer()` (rejected by recent
        HuggingFace transformers via `_validate_model_kwargs`). Python's
        `random`, NumPy, and torch (CPU + CUDA) all participate in TTS
        sampling, so each gets the same seed for deterministic output.
        """
        try:
            seed_int = int(seed)
        except (TypeError, ValueError):
            return

        import random

        random.seed(seed_int)
        try:
            import numpy as np  # type: ignore[import-not-found]
            np.random.seed(seed_int)
        except ImportError:
            pass
        try:
            import torch  # type: ignore[import-not-found]

            torch.manual_seed(seed_int)
            if torch.cuda.is_available():
                torch.cuda.manual_seed_all(seed_int)
        except ImportError:
            pass

    @staticmethod
    def speaker_cache_key(path: str) -> str:
        return hashlib.sha256(Path(path).read_bytes()).hexdigest()

    # ------------------------------------------------------------------
    # Spec 034 US3 — public surface for the speaker-prefix cache. Real

    def speaker_cache_entry_key(self, ref_path: str) -> SpeakerCacheKey:
        return SpeakerCacheKey(
            content_hash=self.speaker_cache_key(ref_path),
            model_family=self._model_family,
            runtime_version=self._runtime_version,
        )

    def lookup_speaker_embedding(self, ref_path: str) -> Any | None:
        return self._speaker_cache.get(self.speaker_cache_entry_key(ref_path))

    def store_speaker_embedding(
        self,
        ref_path: str,
        embedding: Any,
        size_bytes: int,
    ) -> None:
        self._speaker_cache.put(
            self.speaker_cache_entry_key(ref_path),
            embedding,
            size_bytes,
        )

    def speaker_cache_snapshot(self) -> dict[str, Any]:
        """Return a dict suitable for emitting as a ``cache_stats`` notification."""

        return dict(self._speaker_cache.snapshot_stats())

    def clear_speaker_cache_family(self, model_family: str) -> int:
        """Drop every speaker-cache entry belonging to ``model_family``.

        Called from the ``family.switch`` RPC handler (spec 034 T106) to
        honour FR-223 restart-semantics invalidation on family change.
        """

        return self._speaker_cache.clear_family(model_family)

    def set_active_model_family(self, model_family: str) -> None:
        """Mutate the adapter's active family. Subsequent ``store_/lookup_``
        calls will key on the new family. The old family's entries stay in
        the cache until the caller invokes ``clear_speaker_cache_family``."""

        self._model_family = model_family

    def unload(self) -> int:
        with self._lock:
            before = _cuda_allocated_bytes(self._settings.device)
            self._model = None
            self._qwen_ready = False
            with self._identity_lock:
                self._cache_identity = None
                self._identity_resolved = False
            gc.collect()
            _cuda_empty_cache()
            after = _cuda_allocated_bytes(self._settings.device)
            freed = max(before - after, 0)
            return freed // (1024 * 1024)


def _accepts_on_step(callable_obj: Any) -> bool:
    code = getattr(callable_obj, "__code__", None)
    if code is None:
        return False
    varnames = getattr(code, "co_varnames", ())
    return "on_step" in varnames


def _cuda_empty_cache() -> None:
    try:
        import torch
    except ImportError:
        return
    if torch.cuda.is_available():
        torch.cuda.empty_cache()


def _cuda_allocated_bytes(device: str | None) -> int:
    try:
        import torch
    except ImportError:
        return 0
    if not torch.cuda.is_available():
        return 0
    try:
        return int(torch.cuda.memory_allocated(device))
    except Exception:
        return 0
