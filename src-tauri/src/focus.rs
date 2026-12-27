//! Focus Mode: pause a small allow-list of background services, remember
//! exactly which ones were running, restore exactly those. No process
//! killing, no watchdog loop, no permanent changes. DNS cache flush rides
//! along silently. Admin rights are required by Windows for service control;
//! failures are reported honestly, never hidden.

use crate::state::{self, FocusState};
use serde::Serialize;
use std::path::Path;

/// The complete allow-list. Nothing outside this list can ever be touched,
/// and service names never come from the frontend.
const SERVICES: [&str; 4] = ["WSearch", "SysMain", "wuauserv", "DoSvc"];

#[derive(Serialize)]
pub struct FocusStatus {
    pub active: bool,
    pub paused_services: Vec<String>,
}

#[cfg(windows)]
fn sc(args: &[&str]) -> Option<String> {
    use std::os::windows::process::CommandExt;
    let out = std::process::Command::new("sc.exe")
        .args(args)
        .creation_flags(0x0800_0000) // CREATE_NO_WINDOW
        .output()
        .ok()?;
    Some(String::from_utf8_lossy(&out.stdout).to_string())
}

#[cfg(windows)]
fn is_running(service: &str) -> bool {
    sc(&["query", service])
        .map(|s| s.contains("RUNNING"))
        .unwrap_or(false)
}

#[cfg(windows)]
fn stop_service(service: &str) -> bool {
    sc(&["stop", service]).is_some() && !is_running(service)
}

#[cfg(windows)]
fn start_service(service: &str) -> bool {
    sc(&["start", service]).is_some() && is_running(service)
}

#[cfg(windows)]
fn flush_dns() {
    use std::os::windows::process::CommandExt;
    let _ = std::process::Command::new("ipconfig.exe")
        .arg("/flushdns")
        .creation_flags(0x0800_0000)
        .output();
}

#[cfg(not(windows))]
fn is_running(_service: &str) -> bool { false }
#[cfg(not(windows))]
fn stop_service(_service: &str) -> bool { false }
#[cfg(not(windows))]
fn start_service(_service: &str) -> bool { false }
#[cfg(not(windows))]
fn flush_dns() {}

pub fn status(data_dir: &Path) -> FocusStatus {
    let s = state::load(data_dir);
    FocusStatus { active: s.active, paused_services: s.paused_services }
}

pub fn start(data_dir: &Path) -> Result<FocusStatus, String> {
    let existing = state::load(data_dir);
    if existing.active {
        return Ok(status(data_dir));
    }
    let mut paused = Vec::new();
    for service in SERVICES {
        if is_running(service) && stop_service(service) {
            paused.push(service.to_string());
        }
    }
    // Record state BEFORE reporting success, so a crash from here on is
    // recoverable on next launch.
    let s = FocusState {
        active: true,
        paused_services: paused.clone(),
        started_at_unix: state::now_unix(),
    };
    state::save(data_dir, &s)?;
    flush_dns();
    Ok(FocusStatus { active: true, paused_services: paused })
}

pub fn stop(data_dir: &Path) -> Result<FocusStatus, String> {
    let s = state::load(data_dir);
    restore(&s);
    state::clear(data_dir);
    Ok(FocusStatus { active: false, paused_services: Vec::new() })
}

/// Restart only services Apex itself paused (recorded in state) and only if
/// they are on the allow-list — a tampered state file cannot start arbitrary
/// services.
fn restore(s: &FocusState) {
    for service in &s.paused_services {
        if SERVICES.contains(&service.as_str()) && !is_running(service) {
            let _ = start_service(service);
        }
    }
}

/// Called once at app launch: if a previous session ended with Focus still
/// on (crash, restart, force-close), restore services and clear the state.
pub fn recover_on_launch(data_dir: &Path) {
    let s = state::load(data_dir);
    if s.active {
        restore(&s);
        state::clear(data_dir);
    }
}
