//! Auto Care: ONE toggle. While on, a lightweight thread checks load every
//! 30 s (tuned for 8 GB-class laptops) and, only under sustained high load,
//! acts in a safe order: clear old safe cache, lower CPU priority of top
//! background heavy processes (priority taming — never killing, originals
//! recorded and restored), then pause allow-listed background services via
//! Focus Mode, restoring everything when load normalises.
//! It NEVER closes user work apps and never flushes RAM. Idle heavy apps are
//! only listed; one-tap close exists solely for allow-listed updater/helper
//! processes, re-validated at close time.

use crate::{clean, focus, state};
use serde::Serialize;
use std::path::{Path, PathBuf};
use std::time::Duration;

// ---- Thresholds (8 GB-class tuning; pure logic, unit-tested) ----
pub const CHECK_EVERY_SECS: u64 = 30;
pub const RAM_HIGH_PCT: f32 = 85.0;
pub const CPU_HIGH_PCT: f32 = 90.0;
pub const RAM_NORMAL_PCT: f32 = 70.0;
pub const CPU_NORMAL_PCT: f32 = 70.0;
/// Consecutive high checks before acting (~90 s): spikes are ignored.
pub const HIGH_STREAK_NEEDED: u32 = 3;
/// Consecutive normal checks before restoring services (~2 min).
pub const NORMAL_STREAK_NEEDED: u32 = 4;
/// Scheduled cache clear while Auto Care is on.
pub const CACHE_EVERY_SECS: i64 = 6 * 3600;
/// High-load cache clear throttle: at most once per 30 minutes.
pub const CACHE_THROTTLE_SECS: i64 = 30 * 60;
/// Scheduled clear touches only files at least a day old.
pub const CACHE_MIN_AGE_SECS: u64 = 24 * 3600;
/// High-load clear touches only files at least an hour old.
pub const CACHE_HIGHLOAD_MIN_AGE_SECS: u64 = 3600;
const LOG_CAP: usize = 20;

#[derive(Debug, Clone, Copy, PartialEq)]
pub enum Load {
    High,
    Normal,
    Mid,
}

pub fn load_level(ram_pct: f32, cpu_pct: f32) -> Load {
    if ram_pct >= RAM_HIGH_PCT || cpu_pct >= CPU_HIGH_PCT {
        Load::High
    } else if ram_pct < RAM_NORMAL_PCT && cpu_pct < CPU_NORMAL_PCT {
        Load::Normal
    } else {
        Load::Mid
    }
}

/// Should Auto Care clear cache now? Scheduled (every 6 h) or under high
/// load (throttled to once per 30 min). Pure; `now`/`last` are unix seconds.
pub fn should_clean_cache(now: i64, last: i64, high_load: bool) -> bool {
    if last <= 0 {
        return true;
    }
    let since = now - last;
    since >= CACHE_EVERY_SECS || (high_load && since >= CACHE_THROTTLE_SECS)
}

// ---- Process classification: helpers may be closed, user work never ----
/// Updater/helper processes only. Deliberately tiny and boring.
pub const HELPER_PROCESSES: [&str; 8] = [
    "googleupdate.exe",
    "microsoftedgeupdate.exe",
    "adobegcclient.exe",
    "adobeupdateservice.exe",
    "jusched.exe",
    "jucheck.exe",
    "officeclicktorun.exe",
    "wetype_update.exe",
];

/// Apps with user work / unsaved-state risk, plus core system processes.
/// These are NEVER auto-closed and never offered for one-tap close; they are
/// only listed so the user can decide. This list wins over the helper list.
pub const NEVER_CLOSE: [&str; 48] = [
    "chrome.exe", "msedge.exe", "firefox.exe", "brave.exe", "opera.exe",
    "code.exe", "devenv.exe", "idea64.exe", "pycharm64.exe", "webstorm64.exe",
    "winword.exe", "excel.exe", "powerpnt.exe", "outlook.exe", "onenote.exe",
    "notepad.exe", "notepad++.exe", "explorer.exe", "teams.exe", "ms-teams.exe",
    "zoom.exe", "slack.exe", "discord.exe", "whatsapp.exe", "telegram.exe",
    "spotify.exe", "vlc.exe", "obs64.exe", "photoshop.exe", "illustrator.exe",
    "premiere pro.exe", "afterfx.exe", "figma.exe", "notion.exe", "obsidian.exe",
    "onedrive.exe", "system", "registry", "svchost.exe", "csrss.exe",
    "winlogon.exe", "dwm.exe", "lsass.exe", "services.exe", "smss.exe",
    "audiodg.exe", "searchindexer.exe", "apex-windows-optimizer.exe",
];

#[derive(Debug, Clone, Copy, PartialEq)]
pub enum ProcKind {
    Helper,
    UserWork,
    Other,
}

pub fn classify_process(name: &str) -> ProcKind {
    let n = name.trim().to_lowercase();
    if NEVER_CLOSE.contains(&n.as_str()) {
        return ProcKind::UserWork;
    }
    if HELPER_PROCESSES.contains(&n.as_str()) {
        return ProcKind::Helper;
    }
    ProcKind::Other
}

/// The one and only close permission in the whole app.
pub fn may_close(name: &str) -> bool {
    classify_process(name) == ProcKind::Helper
}

// ---- Priority taming: lower, never kill; system-critical never touched ----
/// System-critical / shell processes: never priority-lowered, ever.
/// Lowering these can make the whole desktop feel broken, so they are
/// excluded even though priority changes are reversible.
pub const NEVER_TAME: [&str; 20] = [
    "explorer.exe", "dwm.exe", "csrss.exe", "lsass.exe", "svchost.exe",
    "smss.exe", "winlogon.exe", "system", "registry", "services.exe",
    "audiodg.exe", "searchindexer.exe", "fontdrvhost.exe", "sihost.exe",
    "taskhostw.exe", "ctfmon.exe", "conhost.exe", "dllhost.exe",
    "system idle process", "apex-windows-optimizer.exe",
];

/// Decision (documented): NEVER_CLOSE work apps (Chrome, VS Code, Word…)
/// MAY be priority-lowered when they are background + heavy, because that
/// is safe and fully reversible — no data loss, nothing closes, and the
/// original priority is restored. They are still never closed. Only the
/// system-critical list above, the foreground app, and Apex itself are
/// never even lowered.
pub const TAME_MAX_PROCESSES: usize = 5;
pub const TAME_MIN_CPU_PCT: f32 = 10.0;
pub const TAME_MIN_RAM_BYTES: u64 = 150 * 1024 * 1024;

/// Windows PIDs 0 (Idle) and 4 (System) are not real user processes.
pub fn valid_pid(pid: u32) -> bool {
    pid > 4 && pid != u32::MAX
}

/// Pure permission check for priority taming.
pub fn may_tame(name: &str, pid: u32, foreground_pid: Option<u32>, own_pid: u32) -> bool {
    if !valid_pid(pid) || pid == own_pid || Some(pid) == foreground_pid {
        return false;
    }
    let n = name.trim().to_lowercase();
    !n.is_empty() && !NEVER_TAME.contains(&n.as_str())
}

/// The only PriorityClass names Apex will ever read or write. Anything
/// else (e.g. from a tampered state file) is rejected.
pub const PRIORITY_CLASSES: [&str; 6] = [
    "Idle", "BelowNormal", "Normal", "AboveNormal", "High", "RealTime",
];

pub fn valid_priority(p: &str) -> bool {
    PRIORITY_CLASSES.contains(&p)
}

/// Where a process gets tamed to. Already-Idle processes are left alone;
/// unknown values are never acted on.
pub fn tame_target(original: &str) -> Option<&'static str> {
    match original {
        "BelowNormal" => Some("Idle"),
        "Normal" | "AboveNormal" | "High" | "RealTime" => Some("BelowNormal"),
        _ => None, // "Idle" (already lowest) or unknown
    }
}

#[derive(Debug, Clone, Serialize)]
pub struct IdleApp {
    pub name: String,
    pub pid: u32,
    pub ram_bytes: u64,
    pub cpu_percent: f32,
    /// "helper" (one-tap close allowed) or "user" (listed only, never closed).
    pub kind: String,
}

#[derive(Debug, Clone, Serialize)]
pub struct AutoCareStatus {
    pub enabled: bool,
    pub focus_by_autocare: bool,
    /// How many background processes currently have lowered priority.
    pub tamed_count: usize,
    pub total_freed_bytes: u64,
    pub last_cache_clean_unix: i64,
    pub log: Vec<String>,
    pub idle_apps: Vec<IdleApp>,
}

/// Heavy background apps right now: RAM >= 200 MB or CPU >= 15% of a core,
/// excluding core system processes. Sorted heaviest first, max 6 shown.
pub fn idle_apps() -> Vec<IdleApp> {
    use sysinfo::{ProcessesToUpdate, System};
    let mut sys = System::new_all();
    sys.refresh_processes(ProcessesToUpdate::All, true);
    let mut apps: Vec<IdleApp> = sys
        .processes()
        .values()
        .filter_map(|p| {
            let name = p.name().to_string_lossy().to_string();
            let kind = classify_process(&name);
            let ram = p.memory();
            let cpu = p.cpu_usage();
            if ram < 200 * 1024 * 1024 && cpu < 15.0 {
                return None;
            }
            // Core system entries are noise, not "idle apps" to act on.
            if matches!(name.to_lowercase().as_str(),
                "system" | "registry" | "svchost.exe" | "dwm.exe" | "csrss.exe"
                | "winlogon.exe" | "lsass.exe" | "services.exe" | "smss.exe"
                | "audiodg.exe" | "searchindexer.exe" | "explorer.exe"
                | "apex-windows-optimizer.exe") {
                return None;
            }
            Some(IdleApp {
                name,
                pid: p.pid().as_u32(),
                ram_bytes: ram,
                cpu_percent: cpu,
                kind: if kind == ProcKind::Helper { "helper" } else { "user" }.into(),
            })
        })
        .collect();
    apps.sort_by_key(|a| std::cmp::Reverse(a.ram_bytes));
    apps.truncate(6);
    apps
}

/// Close allow-listed helpers only. Names come from the frontend list, so
/// every process is re-validated by name AND pid at close time; anything not
/// a helper is skipped silently. Returns how many were actually closed.
pub fn close_helpers(targets: &[(u32, String)]) -> usize {
    use sysinfo::{Pid, ProcessesToUpdate, System};
    let mut sys = System::new_all();
    sys.refresh_processes(ProcessesToUpdate::All, true);
    let mut closed = 0;
    for (pid, name) in targets {
        if !may_close(name) {
            continue;
        }
        if let Some(proc_) = sys.process(Pid::from_u32(*pid)) {
            let live_name = proc_.name().to_string_lossy().to_string();
            if live_name.eq_ignore_ascii_case(name) && may_close(&live_name) && proc_.kill() {
                closed += 1;
            }
        }
    }
    closed
}

/// Run one FIXED PowerShell script. Callers build scripts only from
/// strictly validated numeric PIDs and allow-listed priority names —
/// process names are never interpolated into a command.
#[cfg(windows)]
fn run_ps(script: &str) -> Option<String> {
    use std::os::windows::process::CommandExt;
    let out = std::process::Command::new("powershell.exe")
        .args(["-NoProfile", "-NonInteractive", "-Command", script])
        .creation_flags(0x0800_0000) // CREATE_NO_WINDOW
        .output()
        .ok()?;
    Some(String::from_utf8_lossy(&out.stdout).to_string())
}

#[cfg(not(windows))]
fn run_ps(_script: &str) -> Option<String> {
    None
}

/// PID of the foreground (currently used) app, if Windows reports one.
/// The foreground app is never tamed — it is what the user is doing now.
fn foreground_pid() -> Option<u32> {
    let script = "Add-Type -TypeDefinition 'using System; using System.Runtime.InteropServices; \
        public static class ApexFg { \
        [DllImport(\"user32.dll\")] public static extern IntPtr GetForegroundWindow(); \
        [DllImport(\"user32.dll\")] public static extern uint GetWindowThreadProcessId(IntPtr h, out uint pid); }'; \
        $p = 0; [void][ApexFg]::GetWindowThreadProcessId([ApexFg]::GetForegroundWindow(), [ref]$p); $p";
    run_ps(script)?
        .trim()
        .parse::<u32>()
        .ok()
        .filter(|p| valid_pid(*p))
}

/// Current PriorityClass for each PID. Script contains validated numbers
/// only. Returns (pid, priority) for processes that could be read.
fn query_priorities(pids: &[u32]) -> Vec<(u32, String)> {
    let ids: Vec<String> = pids
        .iter()
        .filter(|p| valid_pid(**p))
        .map(|p| p.to_string())
        .collect();
    if ids.is_empty() {
        return Vec::new();
    }
    let script = format!(
        "foreach ($id in @({})) {{ try {{ $p = Get-Process -Id $id -ErrorAction Stop; \
         \"$id|$($p.PriorityClass)\" }} catch {{}} }}",
        ids.join(",")
    );
    let mut out = Vec::new();
    if let Some(text) = run_ps(&script) {
        for line in text.lines() {
            if let Some((pid, pri)) = line.trim().split_once('|') {
                if let Ok(pid) = pid.parse::<u32>() {
                    if valid_pid(pid) && valid_priority(pri) {
                        out.push((pid, pri.to_string()));
                    }
                }
            }
        }
    }
    out
}

/// Set PriorityClass for each (pid, priority). Both values are validated
/// against fixed rules before the script is built. Returns PIDs Windows
/// confirmed. Failures (e.g. another user's process without admin) are
/// simply absent — reported honestly by callers, never faked.
fn set_priorities(pairs: &[(u32, &str)]) -> Vec<u32> {
    let mut script = String::new();
    for (pid, pri) in pairs {
        if valid_pid(*pid) && valid_priority(pri) {
            script.push_str(&format!(
                "try {{ $p = Get-Process -Id {pid} -ErrorAction Stop; \
                 $p.PriorityClass = '{pri}'; \"{pid}|ok\" }} catch {{}}; "
            ));
        }
    }
    if script.is_empty() {
        return Vec::new();
    }
    let mut confirmed = Vec::new();
    if let Some(text) = run_ps(&script) {
        for line in text.lines() {
            if let Some((pid, ok)) = line.trim().split_once('|') {
                if ok == "ok" {
                    if let Ok(pid) = pid.parse::<u32>() {
                        confirmed.push(pid);
                    }
                }
            }
        }
    }
    confirmed
}

/// Lower priority of top background heavy processes. Originals are saved
/// to state BEFORE lowering, so a crash can still restore them next launch.
fn tame_priorities(data_dir: &Path, s: &mut state::AutoCareState) {
    if !s.tamed_processes.is_empty() {
        return; // already tamed; wait for restore before taming more
    }
    use sysinfo::{ProcessesToUpdate, System};
    let mut sys = System::new_all();
    sys.refresh_processes(ProcessesToUpdate::All, true);
    let fg = foreground_pid();
    let own = std::process::id();
    let mut candidates: Vec<(u32, String, f32, u64)> = sys
        .processes()
        .values()
        .filter_map(|p| {
            let pid = p.pid().as_u32();
            let name = p.name().to_string_lossy().to_string();
            if !may_tame(&name, pid, fg, own) {
                return None;
            }
            if p.cpu_usage() < TAME_MIN_CPU_PCT && p.memory() < TAME_MIN_RAM_BYTES {
                return None;
            }
            Some((pid, name, p.cpu_usage(), p.memory()))
        })
        .collect();
    candidates.sort_by(|a, b| {
        b.2.partial_cmp(&a.2)
            .unwrap_or(std::cmp::Ordering::Equal)
            .then(b.3.cmp(&a.3))
    });
    candidates.truncate(TAME_MAX_PROCESSES);
    if candidates.is_empty() {
        return;
    }
    let pids: Vec<u32> = candidates.iter().map(|c| c.0).collect();
    let current = query_priorities(&pids);
    let mut records: Vec<state::TamedProcess> = Vec::new();
    let mut targets: Vec<(u32, &'static str)> = Vec::new();
    for (pid, name, _, _) in &candidates {
        if let Some((_, original)) = current.iter().find(|(p, _)| p == pid) {
            if let Some(target) = tame_target(original) {
                records.push(state::TamedProcess {
                    pid: *pid,
                    name: name.clone(),
                    original_priority: original.clone(),
                });
                targets.push((*pid, target));
            }
        }
    }
    if records.is_empty() {
        return;
    }
    // Record first, lower second: crash between the two still restores.
    s.tamed_processes = records;
    let _ = state::save_autocare(data_dir, s);
    let confirmed = set_priorities(&targets);
    s.tamed_processes.retain(|r| confirmed.contains(&r.pid));
    if !s.tamed_processes.is_empty() {
        let names: Vec<&str> = s.tamed_processes.iter().map(|r| r.name.as_str()).collect();
        push_log(
            s,
            format!(
                "high load: lowered priority of {} background app(s) [{}] (nothing closed; restored when load normal)",
                names.len(),
                names.join(", ")
            ),
        );
    }
    let _ = state::save_autocare(data_dir, s);
}

/// Restore recorded original priorities. A record is honoured only if the
/// live process still has the same name (PID-reuse guard) and the recorded
/// priority is allow-listed. Dead/reused records are dropped; records
/// Windows refuses stay for a later retry. Returns how many were restored.
fn restore_priorities(s: &mut state::AutoCareState, reason: &str) -> usize {
    if s.tamed_processes.is_empty() {
        return 0;
    }
    use sysinfo::{Pid, ProcessesToUpdate, System};
    let mut sys = System::new_all();
    sys.refresh_processes(ProcessesToUpdate::All, true);
    let mut pairs: Vec<(u32, &str)> = Vec::new();
    let mut live: Vec<state::TamedProcess> = Vec::new();
    for rec in s.tamed_processes.drain(..) {
        let name_matches = sys
            .process(Pid::from_u32(rec.pid))
            .map(|p| p.name().to_string_lossy().eq_ignore_ascii_case(&rec.name))
            .unwrap_or(false);
        if name_matches && valid_pid(rec.pid) && valid_priority(&rec.original_priority) {
            // Leak-free &'static str from the allow-list itself.
            let pri = PRIORITY_CLASSES
                .iter()
                .find(|p| **p == rec.original_priority)
                .copied()
                .unwrap_or("Normal");
            pairs.push((rec.pid, pri));
            live.push(rec);
        }
        // else: process gone or PID reused — drop the record, touch nothing.
    }
    let confirmed = set_priorities(&pairs);
    let restored = confirmed.len();
    s.tamed_processes = live
        .into_iter()
        .filter(|r| !confirmed.contains(&r.pid))
        .collect();
    if restored > 0 {
        push_log(
            s,
            format!("{reason}: restored priority of {restored} app(s)"),
        );
    }
    restored
}

/// Crash recovery: if a previous session ended while priorities were
/// lowered, restore them before anything else. Called once at launch.
pub fn recover_on_launch(data_dir: &Path) {
    let mut s = state::load_autocare(data_dir);
    if s.tamed_processes.is_empty() {
        return;
    }
    restore_priorities(&mut s, "launch recovery");
    let _ = state::save_autocare(data_dir, &s);
}

fn push_log(s: &mut state::AutoCareState, entry: String) {
    s.log.push(entry);
    if s.log.len() > LOG_CAP {
        let excess = s.log.len() - LOG_CAP;
        s.log.drain(0..excess);
    }
}

fn auto_cache_clean(data_dir: &Path, s: &mut state::AutoCareState, high_load: bool) {
    let min_age = if high_load { CACHE_HIGHLOAD_MIN_AGE_SECS } else { CACHE_MIN_AGE_SECS };
    let cats: Vec<String> = ["temp", "browser_cache", "windows_temp"]
        .iter()
        .map(|c| c.to_string())
        .collect();
    let r = clean::run_older_than(&cats, min_age);
    s.last_cache_clean_unix = state::now_unix();
    s.total_freed_bytes += r.bytes_freed;
    push_log(
        s,
        format!(
            "cache: freed {} bytes, {} files{}",
            r.bytes_freed,
            r.files_removed,
            if high_load { " (high load)" } else { " (scheduled)" }
        ),
    );
    let _ = state::save_autocare(data_dir, s);
}

/// One monitor tick, factored out for clarity. Returns updated streaks.
fn tick(data_dir: &Path, high_streak: &mut u32, normal_streak: &mut u32) {
    let mut s = state::load_autocare(data_dir);
    if !s.enabled {
        *high_streak = 0;
        *normal_streak = 0;
        return;
    }
    let m = crate::metrics::get_metrics();
    let ram_pct = if m.ram_total > 0 {
        m.ram_used as f32 / m.ram_total as f32 * 100.0
    } else {
        0.0
    };
    match load_level(ram_pct, m.cpu_percent) {
        Load::High => {
            *high_streak += 1;
            *normal_streak = 0;
        }
        Load::Normal => {
            *normal_streak += 1;
            *high_streak = 0;
        }
        Load::Mid => {
            *high_streak = 0;
            *normal_streak = 0;
        }
    }

    // Scheduled cache clear runs regardless of load.
    let now = state::now_unix();
    if should_clean_cache(now, s.last_cache_clean_unix, false) {
        auto_cache_clean(data_dir, &mut s, false);
    }

    if *high_streak >= HIGH_STREAK_NEEDED {
        *high_streak = 0;
        // (a) old safe cache first, throttled.
        if should_clean_cache(state::now_unix(), s.last_cache_clean_unix, true) {
            auto_cache_clean(data_dir, &mut s, true);
        }
        // (b) tame background heavy processes: lower priority only,
        // never kill; foreground + system-critical are never touched.
        tame_priorities(data_dir, &mut s);
        // (c) pause background services via Focus, only if Focus is not
        // already on manually (manual Focus is never overridden/restored).
        if !focus::status(data_dir).active {
            if let Ok(st) = focus::start(data_dir) {
                s.focus_by_autocare = true;
                push_log(
                    &mut s,
                    format!("high load: paused services [{}]", st.paused_services.join(", ")),
                );
                let _ = state::save_autocare(data_dir, &s);
            }
        }
    }

    if *normal_streak >= NORMAL_STREAK_NEEDED
        && (s.focus_by_autocare || !s.tamed_processes.is_empty())
    {
        *normal_streak = 0;
        restore_priorities(&mut s, "load normal");
        if s.focus_by_autocare {
            let _ = focus::stop(data_dir);
            s.focus_by_autocare = false;
            push_log(&mut s, "load normal: services restored".into());
        }
        let _ = state::save_autocare(data_dir, &s);
    }
}

/// Spawn the monitor thread once at app start. It idles cheaply when Auto
/// Care is off (one small JSON read per 30 s) and does real work only when
/// the user has switched Auto Care on.
pub fn spawn_monitor(data_dir: PathBuf) {
    std::thread::spawn(move || {
        let (mut high, mut normal) = (0u32, 0u32);
        loop {
            std::thread::sleep(Duration::from_secs(CHECK_EVERY_SECS));
            tick(&data_dir, &mut high, &mut normal);
        }
    });
}

pub fn status(data_dir: &Path) -> AutoCareStatus {
    let s = state::load_autocare(data_dir);
    AutoCareStatus {
        enabled: s.enabled,
        focus_by_autocare: s.focus_by_autocare,
        tamed_count: s.tamed_processes.len(),
        total_freed_bytes: s.total_freed_bytes,
        last_cache_clean_unix: s.last_cache_clean_unix,
        log: s.log,
        idle_apps: idle_apps(),
    }
}

pub fn set_enabled(data_dir: &Path, enabled: bool) -> Result<AutoCareStatus, String> {
    let mut s = state::load_autocare(data_dir);
    s.enabled = enabled;
    if !enabled {
        // Turning Auto Care off restores anything it changed, immediately:
        // lowered priorities first, then paused services.
        restore_priorities(&mut s, "auto care off");
        if s.focus_by_autocare {
            let _ = focus::stop(data_dir);
            s.focus_by_autocare = false;
            push_log(&mut s, "auto care off: services restored".into());
        }
    }
    if enabled {
        push_log(&mut s, "auto care on".into());
    }
    state::save_autocare(data_dir, &s)?;
    Ok(status(data_dir))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn thresholds_tuned_for_8gb() {
        assert_eq!(load_level(85.0, 10.0), Load::High);
        assert_eq!(load_level(50.0, 90.0), Load::High);
        assert_eq!(load_level(84.9, 89.9), Load::Mid);
        assert_eq!(load_level(69.0, 69.0), Load::Normal);
        assert_eq!(load_level(70.0, 10.0), Load::Mid);
        assert_eq!(load_level(10.0, 70.0), Load::Mid);
    }

    #[test]
    fn cache_schedule_and_throttle() {
        let t = 1_000_000;
        assert!(should_clean_cache(t, 0, false)); // never cleaned
        assert!(!should_clean_cache(t, t - 3600, false)); // 1 h ago, no load
        assert!(should_clean_cache(t, t - CACHE_EVERY_SECS, false)); // 6 h
        assert!(should_clean_cache(t, t - CACHE_THROTTLE_SECS, true)); // high load
        assert!(!should_clean_cache(t, t - 60, true)); // throttled
    }

    #[test]
    fn helpers_may_close_user_work_never() {
        assert!(may_close("GoogleUpdate.exe"));
        assert!(may_close("microsoftedgeupdate.exe"));
        for user_app in [
            "chrome.exe", "msedge.exe", "code.exe", "winword.exe", "excel.exe",
            "explorer.exe", "teams.exe", "obs64.exe", "photoshop.exe",
            "svchost.exe", "apex-windows-optimizer.exe", "some-random-app.exe",
        ] {
            assert!(!may_close(user_app), "{user_app} must never be closable");
        }
        // No overlap: a name can never be both helper and never-close.
        for h in HELPER_PROCESSES {
            assert!(!NEVER_CLOSE.contains(&h), "{h} in both lists");
        }
    }

    #[test]
    fn priority_taming_never_touches_system_or_foreground() {
        let own = 4242;
        for sys in [
            "explorer.exe", "dwm.exe", "csrss.exe", "lsass.exe", "svchost.exe",
            "smss.exe", "winlogon.exe", "System", "Registry",
            "apex-windows-optimizer.exe", "",
        ] {
            assert!(!may_tame(sys, 1000, None, own), "{sys} must never be tamed");
        }
        // Foreground app and Apex itself are never tamed, whatever they are.
        assert!(!may_tame("chrome.exe", 1000, Some(1000), own));
        assert!(!may_tame("chrome.exe", own, None, own));
        // Invalid PIDs never tame.
        for pid in [0, 4, u32::MAX] {
            assert!(!valid_pid(pid));
            assert!(!may_tame("chrome.exe", pid, None, own));
        }
        // Background work apps MAY be priority-lowered (safe, reversible)
        // even though they may never be closed.
        assert!(may_tame("chrome.exe", 1000, Some(2000), own));
        assert!(may_tame("code.exe", 1001, None, own));
        assert!(!may_close("chrome.exe") && !may_close("code.exe"));
        // No overlap confusion: never-tame system apps are also never-close.
        for n in NEVER_TAME {
            if n != "system idle process" && n != "fontdrvhost.exe"
                && n != "sihost.exe" && n != "taskhostw.exe" && n != "ctfmon.exe"
                && n != "conhost.exe" && n != "dllhost.exe" {
                assert!(NEVER_CLOSE.contains(&n), "{n} should also be never-close");
            }
        }
    }

    #[test]
    fn tame_target_only_lowers_and_rejects_unknown() {
        assert_eq!(tame_target("Normal"), Some("BelowNormal"));
        assert_eq!(tame_target("AboveNormal"), Some("BelowNormal"));
        assert_eq!(tame_target("High"), Some("BelowNormal"));
        assert_eq!(tame_target("RealTime"), Some("BelowNormal"));
        assert_eq!(tame_target("BelowNormal"), Some("Idle"));
        assert_eq!(tame_target("Idle"), None); // already lowest
        assert_eq!(tame_target("Banana"), None); // tampered/unknown
        assert_eq!(tame_target(""), None);
        for p in PRIORITY_CLASSES {
            assert!(valid_priority(p));
        }
        assert!(!valid_priority("normal")); // exact Windows names only
        assert!(!valid_priority("Normal'; evil"));
    }

    #[test]
    fn log_is_capped() {
        let mut s = state::AutoCareState::default();
        for i in 0..30 {
            push_log(&mut s, format!("entry {i}"));
        }
        assert_eq!(s.log.len(), LOG_CAP);
        assert_eq!(s.log.last().unwrap(), "entry 29");
    }
}
