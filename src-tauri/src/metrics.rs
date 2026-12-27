//! Real system numbers via sysinfo. No estimates, no placebo gauges.

use serde::Serialize;
use sysinfo::{Disks, System};

#[derive(Serialize)]
pub struct Metrics {
    pub cpu_percent: f32,
    pub ram_used: u64,
    pub ram_total: u64,
    pub disk_used: u64,
    pub disk_total: u64,
}

pub fn get_metrics() -> Metrics {
    let mut sys = System::new_all();
    // CPU usage needs two samples; sysinfo recommends a short wait.
    std::thread::sleep(sysinfo::MINIMUM_CPU_UPDATE_INTERVAL);
    sys.refresh_cpu_usage();
    sys.refresh_memory();

    // Report the system drive (where Windows lives), not an arbitrary disk.
    let disks = Disks::new_with_refreshed_list();
    let system_drive = std::env::var("SystemDrive").unwrap_or_else(|_| "C:".into());
    let chosen = disks
        .iter()
        .find(|d| {
            d.mount_point()
                .to_string_lossy()
                .to_lowercase()
                .starts_with(&system_drive.to_lowercase())
        })
        .or_else(|| disks.iter().max_by_key(|d| d.total_space()));

    let (disk_total, disk_used) = match chosen {
        Some(d) => (d.total_space(), d.total_space().saturating_sub(d.available_space())),
        None => (0, 0),
    };

    Metrics {
        cpu_percent: sys.global_cpu_usage(),
        ram_used: sys.used_memory(),
        ram_total: sys.total_memory(),
        disk_used,
        disk_total,
    }
}
