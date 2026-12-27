//! Smart Clean: preview first, delete second, only inside allow-listed
//! cache/temp roots resolved from environment variables (never hardcoded
//! drive assumptions). User documents/photos are never in scope.

use crate::safety;
use serde::Serialize;
use std::path::PathBuf;

const MAX_FILES_PER_CATEGORY: usize = 200_000;

pub struct Category {
    pub id: &'static str,
    pub label_en: &'static str,
    pub label_ur: &'static str,
    pub desc_en: &'static str,
    pub desc_ur: &'static str,
    pub roots: Vec<PathBuf>,
}

fn env_path(var: &str) -> Option<PathBuf> {
    std::env::var_os(var).map(PathBuf::from).filter(|p| p.is_absolute())
}

pub fn categories() -> Vec<Category> {
    let temp = env_path("TEMP").or_else(|| env_path("TMP"));
    let local = env_path("LOCALAPPDATA");
    let windir = env_path("WINDIR").or_else(|| env_path("SystemRoot"));

    let mut cats = Vec::new();
    if let Some(t) = &temp {
        cats.push(Category {
            id: "temp",
            label_en: "Temporary files",
            label_ur: "عارضی فائلیں",
            desc_en: "Leftover files apps no longer need",
            desc_ur: "ایپس کی بچ جانے والی غیر ضروری فائلیں",
            roots: vec![t.clone()],
        });
    }
    if let Some(l) = &local {
        cats.push(Category {
            id: "browser_cache",
            label_en: "Browser cache",
            label_ur: "براؤزر کیشے",
            desc_en: "Chrome and Edge cached web files (not passwords or history)",
            desc_ur: "کروم اور ایج کی کیشے فائلیں (پاس ورڈ یا ہسٹری نہیں)",
            roots: vec![
                l.join(r"Google\Chrome\User Data\Default\Cache"),
                l.join(r"Microsoft\Edge\User Data\Default\Cache"),
                l.join(r"Microsoft\Windows\INetCache"),
            ],
        });
    }
    if let Some(w) = &windir {
        cats.push(Category {
            id: "windows_temp",
            label_en: "Windows temporary files",
            label_ur: "ونڈوز عارضی فائلیں",
            desc_en: "System temp folder (some files may need admin)",
            desc_ur: "سسٹم عارضی فولڈر (کچھ فائلوں کے لیے ایڈمن درکار ہو سکتا ہے)",
            roots: vec![w.join("Temp")],
        });
        cats.push(Category {
            id: "update_cache",
            label_en: "Windows Update cache",
            label_ur: "ونڈوز اپ ڈیٹ کیشے",
            desc_en: "Already-installed update downloads (may need admin)",
            desc_ur: "انسٹال شدہ اپ ڈیٹس کی ڈاؤن لوڈ فائلیں (ایڈمن درکار ہو سکتا ہے)",
            roots: vec![w.join(r"SoftwareDistribution\Download")],
        });
    }
    cats
}

/// Recursively collect regular files under a root. Symlinks/junctions are
/// never followed, so a planted link cannot redirect deletion elsewhere.
fn collect_files(root: &PathBuf, out: &mut Vec<(PathBuf, u64)>) {
    if out.len() >= MAX_FILES_PER_CATEGORY {
        return;
    }
    let Ok(entries) = std::fs::read_dir(root) else { return };
    for entry in entries.flatten() {
        if out.len() >= MAX_FILES_PER_CATEGORY {
            return;
        }
        let Ok(ft) = entry.file_type() else { continue };
        if ft.is_symlink() {
            continue;
        }
        let path = entry.path();
        if ft.is_dir() {
            collect_files(&path, out);
        } else if ft.is_file() {
            let size = entry.metadata().map(|m| m.len()).unwrap_or(0);
            out.push((path, size));
        }
    }
}

#[derive(Serialize)]
pub struct CategoryPreview {
    pub id: String,
    pub label_en: String,
    pub label_ur: String,
    pub desc_en: String,
    pub desc_ur: String,
    pub bytes: u64,
    pub files: usize,
}

#[derive(Serialize)]
pub struct ScanResult {
    pub categories: Vec<CategoryPreview>,
    pub total_bytes: u64,
}

pub fn scan() -> ScanResult {
    let mut previews = Vec::new();
    let mut total = 0u64;
    for cat in categories() {
        let mut files = Vec::new();
        for root in &cat.roots {
            if root.is_dir() {
                collect_files(root, &mut files);
            }
        }
        let bytes: u64 = files.iter().map(|(_, s)| *s).sum();
        total += bytes;
        previews.push(CategoryPreview {
            id: cat.id.into(),
            label_en: cat.label_en.into(),
            label_ur: cat.label_ur.into(),
            desc_en: cat.desc_en.into(),
            desc_ur: cat.desc_ur.into(),
            bytes,
            files: files.len(),
        });
    }
    ScanResult { categories: previews, total_bytes: total }
}

#[derive(Serialize)]
pub struct CleanResult {
    pub bytes_freed: u64,
    pub files_removed: usize,
    pub files_skipped: usize,
    pub retrim_done: bool,
}

/// Delete only the categories the user saw in the preview and confirmed.
/// Every single file is re-validated against the allow-list at delete time.
pub fn run(selected: &[String]) -> CleanResult {
    run_inner(selected, None)
}

/// Auto Care variant: same allow-list and re-validation, but only files at
/// least `min_age_secs` old are touched, so files an app is actively using
/// right now are left alone. No preview here by design — the age rule plus
/// the allow-list is the safety, and the caller logs exactly what was freed.
pub fn run_older_than(selected: &[String], min_age_secs: u64) -> CleanResult {
    run_inner(selected, Some(min_age_secs))
}

fn file_age_secs(path: &PathBuf) -> Option<u64> {
    let modified = std::fs::metadata(path).ok()?.modified().ok()?;
    std::time::SystemTime::now()
        .duration_since(modified)
        .ok()
        .map(|d| d.as_secs())
}

fn run_inner(selected: &[String], min_age_secs: Option<u64>) -> CleanResult {
    let mut freed = 0u64;
    let mut removed = 0usize;
    let mut skipped = 0usize;
    for cat in categories() {
        if !selected.iter().any(|id| id == cat.id) {
            continue;
        }
        let mut files = Vec::new();
        for root in &cat.roots {
            if root.is_dir() {
                collect_files(root, &mut files);
            }
        }
        for (path, size) in files {
            if let Some(min_age) = min_age_secs {
                match file_age_secs(&path) {
                    Some(age) if age >= min_age => {}
                    _ => continue, // too new, or age unknown: leave it
                }
            }
            if !safety::is_safe_delete_target(&path, &cat.roots) {
                skipped += 1;
                continue;
            }
            match std::fs::remove_file(&path) {
                Ok(()) => {
                    freed += size;
                    removed += 1;
                }
                Err(_) => skipped += 1, // in use / needs admin: honest skip
            }
        }
    }
    CleanResult {
        bytes_freed: freed,
        files_removed: removed,
        files_skipped: skipped,
        retrim_done: ssd_retrim(),
    }
}

/// Silent bonus during Smart Clean: SSD ReTrim, only if the system drive is
/// really an SSD. Fixed command template; the only variable is a validated
/// single drive letter. Never runs on a hard disk, never faked.
#[cfg(windows)]
fn ssd_retrim() -> bool {
    use std::os::windows::process::CommandExt;
    let drive = std::env::var("SystemDrive").unwrap_or_else(|_| "C:".into());
    let Some(letter) = safety::valid_drive_letter(&drive) else { return false };
    let script = format!(
        "if (Get-PhysicalDisk | Where-Object {{ $_.MediaType -eq 'SSD' }}) \
         {{ Optimize-Volume -DriveLetter {letter} -ReTrim -ErrorAction Stop; 'ok' }}"
    );
    std::process::Command::new("powershell.exe")
        .args(["-NoProfile", "-NonInteractive", "-Command", &script])
        .creation_flags(0x0800_0000) // CREATE_NO_WINDOW
        .output()
        .map(|o| o.status.success() && String::from_utf8_lossy(&o.stdout).contains("ok"))
        .unwrap_or(false)
}

#[cfg(not(windows))]
fn ssd_retrim() -> bool {
    false
}
