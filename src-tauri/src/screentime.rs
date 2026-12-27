//! Screen Time from Windows' own System event log (Winlogon sign-in 7001 /
//! sign-out 7002). Read on demand only — no background loop, no tracking
//! service, nothing leaves the PC.

use serde::Serialize;
use std::collections::BTreeMap;

#[derive(Serialize)]
pub struct DayUsage {
    pub date: String,
    pub minutes: u64,
}

/// Aggregate (unix_seconds, is_sign_in) events into minutes per local date
/// string supplied by the caller. Pure function: unit-tested below.
pub fn aggregate(events: &[(i64, bool, String)], now_unix: i64) -> Vec<DayUsage> {
    let mut per_day: BTreeMap<String, u64> = BTreeMap::new();
    let mut session_start: Option<(i64, String)> = None;
    const MAX_SESSION_SECS: i64 = 16 * 3600; // a forgotten sign-out is not 3 days of screen time

    for (ts, is_in, date) in events {
        if *is_in {
            if session_start.is_none() {
                session_start = Some((*ts, date.clone()));
            }
        } else if let Some((start, start_date)) = session_start.take() {
            let secs = (*ts - start).clamp(0, MAX_SESSION_SECS);
            *per_day.entry(start_date).or_default() += (secs / 60) as u64;
        }
    }
    if let Some((start, start_date)) = session_start {
        let secs = (now_unix - start).clamp(0, MAX_SESSION_SECS);
        *per_day.entry(start_date).or_default() += (secs / 60) as u64;
    }
    per_day
        .into_iter()
        .map(|(date, minutes)| DayUsage { date, minutes })
        .collect()
}

#[cfg(windows)]
pub fn get_screen_time(days: u32) -> Result<Vec<DayUsage>, String> {
    use std::os::windows::process::CommandExt;
    let days = days.clamp(1, 30); // integer only: safe inside the fixed template
    let script = format!(
        "Get-WinEvent -FilterHashtable @{{LogName='System'; ProviderName='Microsoft-Windows-Winlogon'; \
         Id=7001,7002; StartTime=(Get-Date).AddDays(-{days})}} -ErrorAction SilentlyContinue | \
         Sort-Object TimeCreated | ForEach-Object {{ \
         '{{0}},{{1}}' -f $_.TimeCreated.ToString('yyyy-MM-dd HH:mm:ss'), $_.Id }}"
    );
    let out = std::process::Command::new("powershell.exe")
        .args(["-NoProfile", "-NonInteractive", "-Command", &script])
        .creation_flags(0x0800_0000)
        .output()
        .map_err(|e| e.to_string())?;
    let text = String::from_utf8_lossy(&out.stdout);
    let mut events = Vec::new();
    for line in text.lines() {
        let Some((stamp, id)) = line.rsplit_once(',') else { continue };
        let date = stamp.get(..10).unwrap_or("").to_string();
        // Seconds-of-day are enough for ordering/duration within the log's
        // own local timeline; date changes are handled by session capping.
        let secs = parse_hms(stamp.get(11..19).unwrap_or(""));
        let day_index = date_to_days(&date);
        let ts = day_index * 86_400 + secs;
        events.push((ts, id.trim() == "7001", date));
    }
    let now = crate::state::now_unix();
    // `now` is UTC epoch while event stamps are local-naive; only the open
    // session tail uses it, and the 16h cap keeps any offset error bounded.
    let last_ts = events.last().map(|e| e.0).unwrap_or(0);
    Ok(aggregate(&events, last_ts.max(now.min(last_ts + 16 * 3600))))
}

#[cfg(not(windows))]
pub fn get_screen_time(_days: u32) -> Result<Vec<DayUsage>, String> {
    Ok(Vec::new()) // honest empty result off Windows
}

fn parse_hms(s: &str) -> i64 {
    let mut it = s.split(':');
    let h: i64 = it.next().and_then(|v| v.parse().ok()).unwrap_or(0);
    let m: i64 = it.next().and_then(|v| v.parse().ok()).unwrap_or(0);
    let sec: i64 = it.next().and_then(|v| v.parse().ok()).unwrap_or(0);
    h * 3600 + m * 60 + sec
}

/// Days since civil epoch (Howard Hinnant's algorithm) for yyyy-MM-dd.
fn date_to_days(s: &str) -> i64 {
    let mut it = s.split('-');
    let y: i64 = it.next().and_then(|v| v.parse().ok()).unwrap_or(1970);
    let m: i64 = it.next().and_then(|v| v.parse().ok()).unwrap_or(1);
    let d: i64 = it.next().and_then(|v| v.parse().ok()).unwrap_or(1);
    let y = if m <= 2 { y - 1 } else { y };
    let era = if y >= 0 { y } else { y - 399 } / 400;
    let yoe = y - era * 400;
    let mp = (m + 9) % 12;
    let doy = (153 * mp + 2) / 5 + d - 1;
    let doe = yoe * 365 + yoe / 4 - yoe / 100 + doy;
    era * 146_097 + doe - 719_468
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn aggregates_a_simple_session() {
        let events = vec![
            (0, true, "2026-12-27".to_string()),
            (3600, false, "2026-12-27".to_string()),
        ];
        let days = aggregate(&events, 3600);
        assert_eq!(days.len(), 1);
        assert_eq!(days[0].minutes, 60);
    }

    #[test]
    fn caps_forgotten_sign_out_at_16h() {
        let events = vec![(0, true, "2026-12-27".to_string())];
        let days = aggregate(&events, 72 * 3600);
        assert_eq!(days[0].minutes, 16 * 60);
    }

    #[test]
    fn date_math_is_sane() {
        assert_eq!(date_to_days("1970-01-01"), 0);
        assert_eq!(date_to_days("1970-01-02"), 1);
        assert_eq!(date_to_days("2026-12-27") - date_to_days("2026-12-26"), 1);
    }
}
