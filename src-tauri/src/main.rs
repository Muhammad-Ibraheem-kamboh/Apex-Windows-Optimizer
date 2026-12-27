// Prevents an extra console window on Windows in release builds.
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

mod ai_module;
mod autocare;
mod battery;
mod clean;
mod focus;
mod metrics;
mod safety;
mod screentime;
mod state;

use std::path::PathBuf;
use tauri::{Manager, State};

struct AppState {
    data_dir: PathBuf,
}

#[tauri::command]
async fn get_metrics() -> metrics::Metrics {
    tauri::async_runtime::spawn_blocking(metrics::get_metrics)
        .await
        .unwrap_or(metrics::Metrics {
            cpu_percent: 0.0,
            ram_used: 0,
            ram_total: 0,
            disk_used: 0,
            disk_total: 0,
        })
}

#[tauri::command]
async fn scan_clean() -> clean::ScanResult {
    tauri::async_runtime::spawn_blocking(clean::scan)
        .await
        .unwrap_or(clean::ScanResult { categories: Vec::new(), total_bytes: 0 })
}

#[tauri::command]
async fn run_clean(categories: Vec<String>) -> clean::CleanResult {
    tauri::async_runtime::spawn_blocking(move || clean::run(&categories))
        .await
        .unwrap_or(clean::CleanResult {
            bytes_freed: 0,
            files_removed: 0,
            files_skipped: 0,
            retrim_done: false,
        })
}

#[tauri::command]
fn focus_status(state: State<'_, AppState>) -> focus::FocusStatus {
    focus::status(&state.data_dir)
}

#[tauri::command]
async fn focus_start(state: State<'_, AppState>) -> Result<focus::FocusStatus, String> {
    let dir = state.data_dir.clone();
    tauri::async_runtime::spawn_blocking(move || focus::start(&dir))
        .await
        .map_err(|e| e.to_string())?
}

#[tauri::command]
async fn focus_stop(state: State<'_, AppState>) -> Result<focus::FocusStatus, String> {
    let dir = state.data_dir.clone();
    tauri::async_runtime::spawn_blocking(move || focus::stop(&dir))
        .await
        .map_err(|e| e.to_string())?
}

#[tauri::command]
async fn get_screen_time(days: u32) -> Result<Vec<screentime::DayUsage>, String> {
    tauri::async_runtime::spawn_blocking(move || screentime::get_screen_time(days))
        .await
        .map_err(|e| e.to_string())?
}

#[tauri::command]
async fn get_battery() -> battery::BatteryInfo {
    tauri::async_runtime::spawn_blocking(battery::get_battery)
        .await
        .unwrap_or_else(|_| battery::BatteryInfo::unavailable())
}

#[tauri::command]
async fn autocare_status(state: State<'_, AppState>) -> Result<autocare::AutoCareStatus, String> {
    let dir = state.data_dir.clone();
    Ok(tauri::async_runtime::spawn_blocking(move || autocare::status(&dir))
        .await
        .unwrap_or(autocare::AutoCareStatus {
            enabled: false,
            focus_by_autocare: false,
            tamed_count: 0,
            total_freed_bytes: 0,
            last_cache_clean_unix: 0,
            log: Vec::new(),
            idle_apps: Vec::new(),
        }))
}

#[tauri::command]
async fn autocare_set(state: State<'_, AppState>, enabled: bool) -> Result<autocare::AutoCareStatus, String> {
    let dir = state.data_dir.clone();
    tauri::async_runtime::spawn_blocking(move || autocare::set_enabled(&dir, enabled))
        .await
        .map_err(|e| e.to_string())?
}

#[derive(serde::Deserialize)]
struct HelperTarget {
    pid: u32,
    name: String,
}

#[tauri::command]
async fn close_helpers(targets: Vec<HelperTarget>) -> usize {
    tauri::async_runtime::spawn_blocking(move || {
        let pairs: Vec<(u32, String)> = targets.into_iter().map(|t| (t.pid, t.name)).collect();
        autocare::close_helpers(&pairs)
    })
    .await
    .unwrap_or(0)
}

#[tauri::command]
fn ai_status(state: State<'_, AppState>) -> ai_module::AiStatus {
    ai_module::status(&state.data_dir)
}

#[tauri::command]
async fn explain(state: State<'_, AppState>, topic: String, lang: String) -> Result<String, String> {
    let dir = state.data_dir.clone();
    tauri::async_runtime::spawn_blocking(move || ai_module::explain(&dir, &topic, &lang))
        .await
        .map_err(|e| e.to_string())
}

fn main() {
    tauri::Builder::default()
        .setup(|app| {
            let data_dir = app
                .path()
                .app_data_dir()
                .unwrap_or_else(|_| std::env::temp_dir().join("apex-optimizer"));
            let _ = std::fs::create_dir_all(&data_dir);
            // Crash recovery: if a previous session left Focus Mode on,
            // restore the paused services before anything else.
            focus::recover_on_launch(&data_dir);
            // Same for Auto Care priority taming: restore any lowered
            // process priorities a previous session left behind.
            autocare::recover_on_launch(&data_dir);
            // Auto Care monitor: cheap idle loop; acts only if user enabled it.
            autocare::spawn_monitor(data_dir.clone());
            app.manage(AppState { data_dir });
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            get_metrics,
            scan_clean,
            run_clean,
            focus_status,
            focus_start,
            focus_stop,
            get_screen_time,
            get_battery,
            autocare_status,
            autocare_set,
            close_helpers,
            ai_status,
            explain
        ])
        .run(tauri::generate_context!())
        .expect("error while running Apex Optimizer");
}
