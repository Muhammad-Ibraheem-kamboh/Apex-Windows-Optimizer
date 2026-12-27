//! Safety core. Every file Apex deletes must pass `is_safe_delete_target`:
//! strictly inside an allow-listed root, never the root itself, never a
//! drive root, never through `..` traversal or a symlink escape (paths are
//! canonicalised before comparison, which resolves symlinks/junctions).

use std::path::{Path, PathBuf};

/// Canonicalise a path, stripping the Windows `\\?\` verbatim prefix so
/// comparisons behave the same for all inputs.
pub fn canonical(p: &Path) -> Option<PathBuf> {
    let c = std::fs::canonicalize(p).ok()?;
    let s = c.to_string_lossy();
    if let Some(rest) = s.strip_prefix(r"\\?\") {
        Some(PathBuf::from(rest.to_string()))
    } else {
        Some(c)
    }
}

/// True only if `target` exists, is not any root itself, and lies strictly
/// inside at least one allow-listed root (segment-aware via Path::starts_with).
pub fn is_safe_delete_target(target: &Path, roots: &[PathBuf]) -> bool {
    // Reject anything that is not absolute up front (relative / drive-relative).
    if !target.is_absolute() {
        return false;
    }
    let Some(t) = canonical(target) else { return false };
    // A drive root (e.g. C:\) has no parent chain worth trusting: reject.
    if t.parent().is_none() {
        return false;
    }
    for root in roots {
        let Some(r) = canonical(root) else { continue };
        if t == r {
            return false; // the root itself is never deleted
        }
        if t.starts_with(&r) {
            return true;
        }
    }
    false
}

/// Validate a drive letter coming from the environment before it is ever
/// placed into a fixed command template. Exactly one ASCII letter.
pub fn valid_drive_letter(s: &str) -> Option<char> {
    let mut chars = s.chars();
    let first = chars.next()?;
    if first.is_ascii_alphabetic() && (s.len() == 1 || s[1..].starts_with(':')) {
        Some(first.to_ascii_uppercase())
    } else {
        None
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::fs;

    fn fixture() -> (PathBuf, PathBuf) {
        let base = std::env::temp_dir().join(format!("apex-safety-test-{}", std::process::id()));
        let root = base.join("cache");
        fs::create_dir_all(root.join("sub")).unwrap();
        fs::write(root.join("sub").join("a.tmp"), b"x").unwrap();
        fs::write(base.join("outside.txt"), b"x").unwrap();
        (base, root)
    }

    #[test]
    fn allows_file_strictly_inside_root() {
        let (_base, root) = fixture();
        assert!(is_safe_delete_target(&root.join("sub").join("a.tmp"), &[root]));
    }

    #[test]
    fn rejects_root_itself() {
        let (_base, root) = fixture();
        assert!(!is_safe_delete_target(&root, &[root.clone()]));
    }

    #[test]
    fn rejects_outside_and_traversal() {
        let (base, root) = fixture();
        assert!(!is_safe_delete_target(&base.join("outside.txt"), &[root.clone()]));
        assert!(!is_safe_delete_target(
            &root.join("sub").join("..").join("..").join("outside.txt"),
            &[root]
        ));
    }

    #[test]
    fn rejects_relative_paths() {
        let (_base, root) = fixture();
        assert!(!is_safe_delete_target(Path::new("cache/a.tmp"), &[root]));
    }

    #[test]
    fn drive_letter_validation() {
        assert_eq!(valid_drive_letter("C:"), Some('C'));
        assert_eq!(valid_drive_letter("d"), Some('D'));
        assert_eq!(valid_drive_letter("C:\\evil"), Some('C'));
        assert_eq!(valid_drive_letter("1:"), None);
        assert_eq!(valid_drive_letter(""), None);
        assert_eq!(valid_drive_letter("; rm"), None);
    }
}
