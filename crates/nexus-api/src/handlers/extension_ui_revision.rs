use std::collections::HashSet;
use std::fs;
use std::io::{self, Read};
use std::path::{Path, PathBuf};

use sha2::{Digest, Sha256};

pub(super) fn assets_revision(root: &Path) -> io::Result<String> {
    let root = fs::canonicalize(root)?;
    let mut files = Vec::new();
    collect_files(&root, &root, &mut HashSet::new(), &mut files)?;
    files.sort_by(|left, right| left.0.cmp(&right.0));

    let mut revision = Sha256::new();
    revision.update(b"nexus-extension-ui-v1\0");
    let mut buffer = [0; 32 * 1024];
    for (logical_path, absolute_path) in files {
        revision.update((logical_path.len() as u64).to_be_bytes());
        revision.update(logical_path.as_bytes());
        let mut content = Sha256::new();
        let mut file = fs::File::open(absolute_path)?;
        loop {
            let count = file.read(&mut buffer)?;
            if count == 0 {
                break;
            }
            content.update(&buffer[..count]);
        }
        revision.update(content.finalize());
    }
    Ok(format!("{:x}", revision.finalize()))
}

fn collect_files(
    root: &Path,
    directory: &Path,
    ancestors: &mut HashSet<PathBuf>,
    files: &mut Vec<(String, PathBuf)>,
) -> io::Result<()> {
    let canonical = fs::canonicalize(directory)?;
    if !canonical.starts_with(root) || !ancestors.insert(canonical.clone()) {
        return Err(io::Error::new(
            io::ErrorKind::InvalidData,
            "unsafe assets directory",
        ));
    }
    let result = (|| {
        for entry in fs::read_dir(directory)? {
            let path = entry?.path();
            let resolved = fs::canonicalize(&path)?;
            if !resolved.starts_with(root) {
                return Err(io::Error::new(
                    io::ErrorKind::InvalidData,
                    "escaped assets entry",
                ));
            }
            let file_type = fs::metadata(&resolved)?.file_type();
            if file_type.is_dir() {
                collect_files(root, &path, ancestors, files)?;
            } else if file_type.is_file() {
                let relative = path.strip_prefix(root).map_err(io::Error::other)?;
                let logical_path = relative
                    .iter()
                    .map(|part| {
                        part.to_str().ok_or_else(|| {
                            io::Error::new(io::ErrorKind::InvalidData, "non-UTF-8 asset path")
                        })
                    })
                    .collect::<io::Result<Vec<_>>>()?
                    .join("/");
                files.push((logical_path, resolved));
            } else {
                return Err(io::Error::new(
                    io::ErrorKind::InvalidData,
                    "unsupported assets entry",
                ));
            }
        }
        Ok(())
    })();
    ancestors.remove(&canonical);
    result
}
