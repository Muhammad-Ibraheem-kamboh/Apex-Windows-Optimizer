"use strict";
/* Pure logic shared by the UI and the Node test-suite. No DOM, no Tauri here. */

function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes < 0) return "—";
  if (bytes < 1024) return bytes + " B";
  const units = ["KB", "MB", "GB", "TB"];
  let v = bytes / 1024, i = 0;
  while (v >= 1024 && i < units.length - 1) { v /= 1024; i++; }
  return (v >= 100 ? v.toFixed(0) : v.toFixed(1)) + " " + units[i];
}

function pct(used, total) {
  if (!Number.isFinite(used) || !Number.isFinite(total) || total <= 0) return 0;
  return Math.min(100, Math.max(0, (used / total) * 100));
}

/* JS mirror of the Rust safe-path rule (safety.rs): a delete target must be
   strictly inside one of the allow-listed roots. Roots themselves, parents,
   siblings with a shared prefix, drive roots and traversal are all rejected.
   Comparison is case-insensitive and separator-normalised, like Windows. */
function normalizeWinPath(p) {
  if (typeof p !== "string" || p.length === 0) return null;
  let s = p.replace(/\//g, "\\").trim();
  if (s.includes("\0")) return null;
  // Reject relative paths and drive-relative paths like "C:temp".
  if (!/^[a-zA-Z]:\\/.test(s) && !s.startsWith("\\\\")) return null;
  const parts = [];
  for (const seg of s.split("\\")) {
    if (seg === "" || seg === ".") continue;
    if (seg === "..") { if (parts.length <= 1) return null; parts.pop(); continue; }
    parts.push(seg);
  }
  if (parts.length === 0) return null;
  // parts[0] is "C:" for drive paths; rebuild with a trailing-safe form.
  return (parts.join("\\")).toLowerCase();
}

function isSafeDeleteTarget(target, roots) {
  const t = normalizeWinPath(target);
  if (!t || !Array.isArray(roots)) return false;
  // Never a drive root itself ("c:") and never a single segment.
  if (!t.includes("\\")) return false;
  for (const root of roots) {
    const r = normalizeWinPath(root);
    if (!r) continue;
    if (t === r) return false;               // the root itself is never deleted
    if (t.startsWith(r + "\\")) return true; // strictly inside, segment-aware
  }
  return false;
}

/* Honest advice from real numbers only. Returns a dictionary key. */
function adviceKey(m) {
  if (!m) return "advice_unknown";
  if (pct(m.disk_used, m.disk_total) >= 90) return "advice_disk_full";
  if (pct(m.ram_used, m.ram_total) >= 90) return "advice_ram_full";
  if (m.cpu_percent >= 90) return "advice_cpu_busy";
  if (pct(m.disk_used, m.disk_total) >= 75) return "advice_disk_high";
  return "advice_ok";
}

/* ---- Auto Care + battery pure logic (mirrors autocare.rs / battery.rs) ---- */
const AUTO_CARE = {
  checkEverySecs: 30, ramHighPct: 85, cpuHighPct: 90,
  ramNormalPct: 70, cpuNormalPct: 70, highStreakNeeded: 3,
  cacheEverySecs: 6 * 3600, cacheThrottleSecs: 30 * 60,
};
function loadLevel(ramPct, cpuPct) {
  if (ramPct >= AUTO_CARE.ramHighPct || cpuPct >= AUTO_CARE.cpuHighPct) return "high";
  if (ramPct < AUTO_CARE.ramNormalPct && cpuPct < AUTO_CARE.cpuNormalPct) return "normal";
  return "mid";
}
function shouldCleanCache(now, last, highLoad) {
  if (!last || last <= 0) return true;
  const since = now - last;
  return since >= AUTO_CARE.cacheEverySecs || (!!highLoad && since >= AUTO_CARE.cacheThrottleSecs);
}
const HELPER_PROCESSES = ["googleupdate.exe", "microsoftedgeupdate.exe",
  "adobegcclient.exe", "adobeupdateservice.exe", "jusched.exe", "jucheck.exe",
  "officeclicktorun.exe", "wetype_update.exe"];
const NEVER_CLOSE = ["chrome.exe", "msedge.exe", "firefox.exe", "brave.exe", "opera.exe",
  "code.exe", "devenv.exe", "idea64.exe", "pycharm64.exe", "webstorm64.exe",
  "winword.exe", "excel.exe", "powerpnt.exe", "outlook.exe", "onenote.exe",
  "notepad.exe", "notepad++.exe", "explorer.exe", "teams.exe", "ms-teams.exe",
  "zoom.exe", "slack.exe", "discord.exe", "whatsapp.exe", "telegram.exe",
  "spotify.exe", "vlc.exe", "obs64.exe", "photoshop.exe", "illustrator.exe",
  "premiere pro.exe", "afterfx.exe", "figma.exe", "notion.exe", "obsidian.exe",
  "onedrive.exe", "system", "registry", "svchost.exe", "csrss.exe",
  "winlogon.exe", "dwm.exe", "lsass.exe", "services.exe", "smss.exe",
  "audiodg.exe", "searchindexer.exe", "apex-windows-optimizer.exe"];
function classifyProcess(name) {
  const n = String(name || "").trim().toLowerCase();
  if (NEVER_CLOSE.includes(n)) return "user";
  if (HELPER_PROCESSES.includes(n)) return "helper";
  return "other";
}
function mayClose(name) { return classifyProcess(name) === "helper"; }
/* Priority taming mirror (autocare.rs): system-critical, foreground and
   Apex itself are never lowered; background work apps may be lowered
   (safe + reversible) but still never closed. */
const NEVER_TAME = ["explorer.exe", "dwm.exe", "csrss.exe", "lsass.exe",
  "svchost.exe", "smss.exe", "winlogon.exe", "system", "registry",
  "services.exe", "audiodg.exe", "searchindexer.exe", "fontdrvhost.exe",
  "sihost.exe", "taskhostw.exe", "ctfmon.exe", "conhost.exe", "dllhost.exe",
  "system idle process", "apex-windows-optimizer.exe"];
const PRIORITY_CLASSES = ["Idle", "BelowNormal", "Normal", "AboveNormal",
  "High", "RealTime"];
function validPid(pid) {
  return Number.isInteger(pid) && pid > 4 && pid < 4294967295;
}
function mayTame(name, pid, foregroundPid, ownPid) {
  if (!validPid(pid) || pid === ownPid || pid === foregroundPid) return false;
  const n = String(name || "").trim().toLowerCase();
  return n.length > 0 && !NEVER_TAME.includes(n);
}
function validPriority(p) { return PRIORITY_CLASSES.includes(p); }
function tameTarget(original) {
  if (original === "BelowNormal") return "Idle";
  if (["Normal", "AboveNormal", "High", "RealTime"].includes(original)) {
    return "BelowNormal";
  }
  return null; // Idle already lowest; unknown never acted on
}
/* Restore plan mirror: honour a record only if the live process at that
   PID still has the same name (PID-reuse guard) and the recorded priority
   is allow-listed. liveNames: {pid: name}. Returns {restore, drop}. */
function planRestore(records, liveNames) {
  const restore = [], drop = [];
  for (const r of records || []) {
    const live = liveNames ? liveNames[r.pid] : undefined;
    if (validPid(r.pid) && validPriority(r.original_priority) &&
        typeof live === "string" &&
        live.toLowerCase() === String(r.name || "").toLowerCase()) {
      restore.push({ pid: r.pid, priority: r.original_priority });
    } else {
      drop.push(r.pid);
    }
  }
  return { restore, drop };
}
/* Battery health: full/design %, capped 100; null when data missing (honest). */
function batteryHealthPct(fullMwh, designMwh) {
  if (!Number.isFinite(fullMwh) || !Number.isFinite(designMwh)) return null;
  if (fullMwh <= 0 || designMwh <= 0) return null;
  return Math.min(100, Math.max(0, Math.round(fullMwh / designMwh * 100)));
}
/* What the battery card should say, from backend data only. */
function batteryStateKey(b) {
  if (!b || !b.available) return "battery_unavailable";
  if (b.charging) return "battery_charging";
  if (b.on_ac) return "battery_on_ac";
  if (b.on_ac === false) return "battery_on_battery";
  return "battery_unknown_state";
}

const api = { formatBytes, pct, normalizeWinPath, isSafeDeleteTarget, adviceKey,
  AUTO_CARE, loadLevel, shouldCleanCache, HELPER_PROCESSES, NEVER_CLOSE,
  classifyProcess, mayClose, NEVER_TAME, PRIORITY_CLASSES, validPid, mayTame,
  validPriority, tameTarget, planRestore, batteryHealthPct, batteryStateKey };
if (typeof module !== "undefined" && module.exports) module.exports = api;
if (typeof window !== "undefined") window.ApexLogic = api;
