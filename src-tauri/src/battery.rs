//! Battery health from Windows' own data: Win32_Battery for charge/state and
//! root\wmi BatteryStaticData + BatteryFullChargedCapacity for design vs
//! full-charge capacity (the same numbers behind `powercfg /batteryreport`).
//! If Windows cannot provide them, Apex says "not available" — never a guess.

use serde::Serialize;

#[derive(Debug, Clone, Serialize, PartialEq)]
pub struct BatteryInfo {
    pub available: bool,
    pub charge_percent: Option<u8>,
    pub charging: Option<bool>,
    pub on_ac: Option<bool>,
    /// Full-charge capacity as % of design capacity, capped at 100.
    pub health_percent: Option<u8>,
    pub design_capacity_mwh: Option<u64>,
    pub full_charge_capacity_mwh: Option<u64>,
}

impl BatteryInfo {
    pub fn unavailable() -> Self {
        BatteryInfo {
            available: false,
            charge_percent: None,
            charging: None,
            on_ac: None,
            health_percent: None,
            design_capacity_mwh: None,
            full_charge_capacity_mwh: None,
        }
    }
}

/// Pure health math, unit-tested: full/design as a percentage, capped at 100
/// (a new battery can report slightly above design). None if data is missing
/// or impossible, so the UI can honestly show "not available".
pub fn health_percent(full_mwh: Option<u64>, design_mwh: Option<u64>) -> Option<u8> {
    let full = full_mwh?;
    let design = design_mwh?;
    if design == 0 || full == 0 {
        return None;
    }
    let pct = (full as f64 / design as f64 * 100.0).round();
    Some(pct.clamp(0.0, 100.0) as u8)
}

/// Win32_Battery BatteryStatus codes -> (charging, on_ac). Unknown codes give
/// (None, None) rather than a made-up state.
pub fn status_meaning(code: u64) -> (Option<bool>, Option<bool>) {
    match code {
        1 => (Some(false), Some(false)),        // discharging
        2 => (Some(false), Some(true)),         // on AC, not charging
        3 => (Some(false), Some(true)),         // fully charged
        4 | 5 => (Some(false), Some(false)),    // low / critical, discharging
        6 | 7 | 8 | 9 => (Some(true), Some(true)), // charging variants
        11 => (Some(false), Some(true)),        // partially charged on AC
        _ => (None, None),
    }
}

fn as_u64(v: &serde_json::Value) -> Option<u64> {
    v.as_u64().or_else(|| v.as_f64().map(|f| f as u64))
}

/// Parse the fixed PowerShell query output. Pure and unit-tested; any shape
/// problem yields `unavailable()` instead of partial fake numbers. Charge may
/// still be shown when only capacity data is missing, and vice versa.
pub fn parse_battery_json(text: &str) -> BatteryInfo {
    let Ok(v) = serde_json::from_str::<serde_json::Value>(text.trim()) else {
        return BatteryInfo::unavailable();
    };
    let charge = as_u64(&v["charge"]).filter(|c| *c <= 100).map(|c| c as u8);
    let (charging, on_ac) = as_u64(&v["status"]).map(status_meaning).unwrap_or((None, None));
    let design = as_u64(&v["design"]).filter(|d| *d > 0);
    let full = as_u64(&v["full"]).filter(|f| *f > 0);
    let health = health_percent(full, design);
    if charge.is_none() && health.is_none() {
        return BatteryInfo::unavailable();
    }
    BatteryInfo {
        available: true,
        charge_percent: charge,
        charging,
        on_ac,
        health_percent: health,
        design_capacity_mwh: design,
        full_charge_capacity_mwh: full,
    }
}

#[cfg(windows)]
pub fn get_battery() -> BatteryInfo {
    use std::os::windows::process::CommandExt;
    // Fixed script, no user input anywhere near it. First battery only.
    let script = "\
$b = Get-CimInstance Win32_Battery | Select-Object -First 1; \
$s = Get-CimInstance -Namespace root/wmi -ClassName BatteryStaticData -ErrorAction SilentlyContinue | Select-Object -First 1; \
$f = Get-CimInstance -Namespace root/wmi -ClassName BatteryFullChargedCapacity -ErrorAction SilentlyContinue | Select-Object -First 1; \
[pscustomobject]@{ charge = $b.EstimatedChargeRemaining; status = $b.BatteryStatus; \
design = $s.DesignedCapacity; full = $f.FullChargedCapacity } | ConvertTo-Json -Compress";
    let out = std::process::Command::new("powershell.exe")
        .args(["-NoProfile", "-NonInteractive", "-Command", script])
        .creation_flags(0x0800_0000) // CREATE_NO_WINDOW
        .output();
    match out {
        Ok(o) if o.status.success() => parse_battery_json(&String::from_utf8_lossy(&o.stdout)),
        _ => BatteryInfo::unavailable(),
    }
}

#[cfg(not(windows))]
pub fn get_battery() -> BatteryInfo {
    BatteryInfo::unavailable()
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn health_math_and_caps() {
        assert_eq!(health_percent(Some(40_000), Some(50_000)), Some(80));
        assert_eq!(health_percent(Some(51_000), Some(50_000)), Some(100)); // capped
        assert_eq!(health_percent(Some(0), Some(50_000)), None);
        assert_eq!(health_percent(Some(40_000), Some(0)), None);
        assert_eq!(health_percent(None, Some(50_000)), None);
        assert_eq!(health_percent(Some(40_000), None), None);
    }

    #[test]
    fn status_codes() {
        assert_eq!(status_meaning(1), (Some(false), Some(false)));
        assert_eq!(status_meaning(6), (Some(true), Some(true)));
        assert_eq!(status_meaning(3), (Some(false), Some(true)));
        assert_eq!(status_meaning(99), (None, None));
    }

    #[test]
    fn parse_full_and_partial_and_garbage() {
        let b = parse_battery_json(
            r#"{"charge":72,"status":6,"design":50000,"full":41000}"#,
        );
        assert!(b.available);
        assert_eq!(b.charge_percent, Some(72));
        assert_eq!(b.charging, Some(true));
        assert_eq!(b.health_percent, Some(82));
        // Capacity missing: charge still honest, health absent (not faked).
        let p = parse_battery_json(r#"{"charge":55,"status":1,"design":null,"full":null}"#);
        assert!(p.available);
        assert_eq!(p.health_percent, None);
        // Garbage / empty: unavailable, no invented numbers.
        assert_eq!(parse_battery_json("nope"), BatteryInfo::unavailable());
        assert_eq!(parse_battery_json("{}"), BatteryInfo::unavailable());
        assert_eq!(
            parse_battery_json(r#"{"charge":250,"status":1}"#),
            BatteryInfo::unavailable()
        );
    }
}
