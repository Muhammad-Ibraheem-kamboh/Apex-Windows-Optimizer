//! Local JSON state for Focus Mode crash recovery. If Apex or the PC stops
//! while services are paused, the next launch reads this file and restores
//! exactly the services Apex paused — nothing else.

use serde::{Deserialize, Serialize};
use std::path::{Path, PathBuf};

#[derive(Debug, Clone, Serialize, Deserialize, Default)]
pub struct FocusState {
    pub active: bool,
    /// Services that were RUNNING before Apex paused them. Only these are
    /// ever restarted, so a service the user had already stopped stays stopped.
    pub paused_services: Vec<String>,
    pub started_at_unix: i64,
}

pub fn state_path(data_dir: &Path) -> PathBuf {
    data_dir.join("focus_state.json")
}

pub fn load(data_dir: &Path) -> FocusState {
    let path = state_path(data_dir);
    match std::fs::read_to_string(&path) {
        Ok(text) => serde_json::from_str(&text).unwrap_or_default(),
        Err(_) => FocusState::default(),
    }
}

pub fn save(data_dir: &Path, state: &FocusState) -> Result<(), String> {
    std::fs::create_dir_all(data_dir).map_err(|e| e.to_string())?;
    let text = serde_json::to_string_pretty(state).map_err(|e| e.to_string())?;
    // Write-then-rename so a crash mid-write cannot corrupt the state file.
    let tmp = data_dir.join("focus_state.json.tmp");
    std::fs::write(&tmp, text).map_err(|e| e.to_string())?;
    std::fs::rename(&tmp, state_path(data_dir)).map_err(|e| e.to_string())
}

pub fn clear(data_dir: &Path) {
    let _ = std::fs::remove_file(state_path(data_dir));
}

pub fn now_unix() -> i64 {
    std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .map(|d| d.as_secs() as i64)
        .unwrap_or(0)
}

/// One process whose CPU priority Auto Care temporarily lowered. The
/// original priority is recorded BEFORE lowering, so it can be restored
/// when load normalises, Auto Care is turned off, or on next launch after
/// a crash. Name is kept only to guard against PID reuse at restore time;
/// it is never interpolated into a command.
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct TamedProcess {
    pub pid: u32,
    pub name: String,
    /// Windows PriorityClass name, e.g. "Normal". Validated against a
    /// fixed allow-list before any use.
    pub original_priority: String,
}

/// Auto Care state, persisted so the toggle survives app restarts and the
/// honest log of what Auto Care actually did is never lost or invented.
#[derive(Debug, Clone, Serialize, Deserialize, Default)]
pub struct AutoCareState {
    pub enabled: bool,
    /// True only when Auto Care itself started Focus Mode; manual Focus is
    /// never switched off by Auto Care.
    pub focus_by_autocare: bool,
    pub last_cache_clean_unix: i64,
    pub total_freed_bytes: u64,
    /// Processes currently priority-tamed by Auto Care (usually empty).
    #[serde(default)]
    pub tamed_processes: Vec<TamedProcess>,
    /// Newest last, capped by the writer. Plain facts only.
    pub log: Vec<String>,
}

pub fn autocare_path(data_dir: &Path) -> PathBuf {
    data_dir.join("autocare_state.json")
}

pub fn load_autocare(data_dir: &Path) -> AutoCareState {
    match std::fs::read_to_string(autocare_path(data_dir)) {
        Ok(text) => serde_json::from_str(&text).unwrap_or_default(),
        Err(_) => AutoCareState::default(),
    }
}

pub fn save_autocare(data_dir: &Path, state: &AutoCareState) -> Result<(), String> {
    std::fs::create_dir_all(data_dir).map_err(|e| e.to_string())?;
    let text = serde_json::to_string_pretty(state).map_err(|e| e.to_string())?;
    let tmp = data_dir.join("autocare_state.json.tmp");
    std::fs::write(&tmp, text).map_err(|e| e.to_string())?;
    std::fs::rename(&tmp, autocare_path(data_dir)).map_err(|e| e.to_string())
}
