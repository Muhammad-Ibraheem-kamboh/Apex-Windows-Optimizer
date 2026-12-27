"use strict";
/* Apex v2 test-suite — runs on Linux with plain Node:  node --test tests/
   Covers: removed-dangerous-features, no-server/no-port, safe-path logic,
   UI simplicity (button budget), no embedded keys, honest preview mode,
   Rust command surface, and config sanity. */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.join(__dirname, "..");
const read = (p) => fs.readFileSync(path.join(ROOT, p), "utf8");
const exists = (p) => fs.existsSync(path.join(ROOT, p));

function walk(dir, exts, out = []) {
  for (const e of fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true })) {
    const rel = path.join(dir, e.name);
    if (e.isDirectory()) walk(rel, exts, out);
    else if (exts.some((x) => e.name.endsWith(x))) out.push(rel);
  }
  return out;
}
const appFiles = [...walk("src", [".js", ".html", ".css"]),
                  ...walk("src-tauri/src", [".rs"]), "package.json",
                  "src-tauri/Cargo.toml", "src-tauri/tauri.conf.json"];
const appText = appFiles.map((f) => [f, read(f)]);

/* ---- Removed dangerous / nonsense features must stay removed ---- */
test("no Node localhost server remains", () => {
  assert.equal(exists("server.js"), false);
  assert.equal(exists("screentime.js"), false);
  assert.equal(exists("engine.ps1"), false);
  // public/ keeps only the two icon binaries the CI copies into src-tauri/icons
  assert.equal(exists("public/index.html"), false);
  assert.equal(exists("public/app.js"), false);
  assert.equal(exists("public/style.css"), false);
});
const FORBIDDEN = [
  ["Access-Control-Allow-Origin", "CORS wildcard hole"],
  ["MinWorkingSet", "fake RAM flusher"],
  ["KillBloat", "auto-kill bloat list"],
  ["ApexBackups", "hardcoded backup path"],
  ["48888", "old localhost port"],
  ["createServer", "HTTP server"],
  [".listen(", "listening socket / open port"],
  ["Stop-Process", "process killing"],
  ["taskkill", "process killing"],
  ["Auto-Pilot", "watchdog auto-kill"],
  ["battery swelling", "fake battery alert"],
];
for (const [needle, why] of FORBIDDEN) {
  test(`absent: ${needle} (${why})`, () => {
    for (const [file, text] of appText) {
      assert.ok(!text.includes(needle), `${needle} found in ${file}`);
    }
  });
}
test("no backup feature in UI or backend", () => {
  for (const [file, text] of appText) {
    assert.ok(!/backup/i.test(text), `backup mention in ${file}`);
  }
});
test("no hardcoded drive-letter paths in backend logic", () => {
  for (const [file, text] of appText.filter(([f]) => f.endsWith(".rs"))) {
    const prod = text.split("#[cfg(test)]")[0]; // unit-test fixtures may use sample paths
    assert.ok(!/"[A-Za-z]:\\\\/.test(prod), `hardcoded drive path in ${file}`);
  }
});

/* ---- No embedded secrets ---- */
test("no embedded API key patterns", () => {
  const patterns = [/sk-[A-Za-z0-9]{20,}/, /AIza[A-Za-z0-9_-]{20,}/,
                    /ghp_[A-Za-z0-9]{20,}/, /AKIA[A-Z0-9]{16}/];
  for (const [file, text] of appText) {
    for (const re of patterns) assert.ok(!re.test(text), `${re} matched in ${file}`);
  }
});
test("AI key is bring-your-own and HTTPS-only", () => {
  const ai = read("src-tauri/src/ai_module.rs");
  assert.ok(ai.includes("ai.config.json"));
  assert.ok(ai.includes('starts_with("https://")'));
  assert.ok(ai.includes("offline_explain"));
});

/* ---- Safe-path validator (JS mirror of safety.rs) ---- */
const { isSafeDeleteTarget, formatBytes, pct, adviceKey } = require("../src/logic.js");
const ROOTS = ["C:\\Users\\Abdaal\\AppData\\Local\\Temp"];
test("safe-path: allows file strictly inside root", () => {
  assert.equal(isSafeDeleteTarget("C:\\Users\\Abdaal\\AppData\\Local\\Temp\\a.tmp", ROOTS), true);
  assert.equal(isSafeDeleteTarget("C:/Users/Abdaal/AppData/Local/Temp/sub/b.log", ROOTS), true);
  assert.equal(isSafeDeleteTarget("c:\\users\\abdaal\\appdata\\local\\temp\\A.TMP", ROOTS), true);
});
test("safe-path: rejects root itself and drive root", () => {
  assert.equal(isSafeDeleteTarget("C:\\Users\\Abdaal\\AppData\\Local\\Temp", ROOTS), false);
  assert.equal(isSafeDeleteTarget("C:\\", ROOTS), false);
  assert.equal(isSafeDeleteTarget("C:", ROOTS), false);
});
test("safe-path: rejects traversal and outside paths", () => {
  assert.equal(isSafeDeleteTarget("C:\\Users\\Abdaal\\AppData\\Local\\Temp\\..\\secret.txt", ROOTS), false);
  assert.equal(isSafeDeleteTarget("C:\\Users\\Abdaal\\Documents\\cv.pdf", ROOTS), false);
  assert.equal(isSafeDeleteTarget("C:\\Windows\\System32\\kernel32.dll", ROOTS), false);
});
test("safe-path: rejects sibling prefix trick", () => {
  assert.equal(isSafeDeleteTarget("C:\\Users\\Abdaal\\AppData\\Local\\TempEvil\\x.tmp", ROOTS), false);
});
test("safe-path: rejects relative and drive-relative paths", () => {
  assert.equal(isSafeDeleteTarget("Temp\\a.tmp", ROOTS), false);
  assert.equal(isSafeDeleteTarget("C:Temp\\a.tmp", ROOTS), false);
  assert.equal(isSafeDeleteTarget("", ROOTS), false);
  assert.equal(isSafeDeleteTarget(null, ROOTS), false);
});
test("Rust safety.rs mirrors the same rules + has unit tests", () => {
  const rs = read("src-tauri/src/safety.rs");
  for (const needle of ["canonicalize", "starts_with", "is_absolute", "#[test]"]) {
    assert.ok(rs.includes(needle), `safety.rs missing ${needle}`);
  }
  const clean = read("src-tauri/src/clean.rs");
  assert.ok(clean.includes("is_safe_delete_target"), "delete path must re-validate");
  assert.ok(clean.includes("is_symlink"), "must not follow symlinks");
});

/* ---- Pure logic ---- */
test("formatBytes / pct / adviceKey are honest", () => {
  assert.equal(formatBytes(0), "0 B");
  assert.equal(formatBytes(1536), "1.5 KB");
  assert.equal(formatBytes(-5), "—");
  assert.equal(pct(50, 200), 25);
  assert.equal(pct(10, 0), 0);
  assert.equal(adviceKey(null), "advice_unknown");
  assert.equal(adviceKey({ cpu_percent: 10, ram_used: 1, ram_total: 10, disk_used: 95, disk_total: 100 }), "advice_disk_full");
  assert.equal(adviceKey({ cpu_percent: 10, ram_used: 1, ram_total: 10, disk_used: 10, disk_total: 100 }), "advice_ok");
});

/* ---- UI simplicity: the whole point of the rebuild ---- */
const html = read("src/index.html");
test("exactly 5 tabs: Dashboard/Clean/Focus/Screen Time/Settings", () => {
  const tabs = [...html.matchAll(/class="tab[ "]/g)];
  assert.equal(tabs.length, 5);
  for (const id of ["dashboard", "clean", "focus", "screentime", "settings"]) {
    assert.ok(html.includes(`data-tab="${id}"`), `missing tab ${id}`);
    assert.ok(html.includes(`id="screen-${id}"`), `missing screen ${id}`);
  }
});
test("button budget: max 2 action buttons per screen", () => {
  const screens = html.split(/<section id="screen-/).slice(1);
  assert.equal(screens.length, 5);
  for (const s of screens) {
    const name = s.slice(0, s.indexOf('"'));
    const buttons = (s.match(/<button/g) || []).length;
    assert.ok(buttons <= 2, `screen ${name} has ${buttons} buttons`);
  }
});
test("header has only theme + language controls", () => {
  const header = html.slice(html.indexOf("<header"), html.indexOf("</header>"));
  assert.equal((header.match(/<button/g) || []).length, 2);
  assert.ok(header.includes('id="btn-theme"') && header.includes('id="btn-lang"'));
});
test("bilingual: Urdu strings present, RTL handled", () => {
  const js = read("src/app.js");
  assert.ok(/[؀-ۿ]/.test(js), "Urdu script strings missing");
  assert.ok(js.includes('"rtl"'));
  assert.ok(js.includes("apex_lang") && js.includes("apex_theme"));
});
test("frontend uses Tauri IPC only, no fetch/XHR to localhost", () => {
  const js = read("src/app.js");
  assert.ok(js.includes("__TAURI__"));
  assert.ok(!/fetch\s*\(/.test(js), "fetch() found");
  assert.ok(!js.includes("localhost") && !js.includes("127.0.0.1"));
});
test("preview mode is honest (no fake numbers)", () => {
  const js = read("src/app.js");
  assert.ok(js.includes("preview_note"));
  assert.ok(!/Math\.random/.test(js), "random fake metrics found");
});
test("clean requires preview before delete (button starts disabled)", () => {
  assert.ok(/id="btn-clean"[^>]*disabled/.test(html));
  const js = read("src/app.js");
  assert.ok(js.indexOf("scan_clean") < js.indexOf("run_clean"));
});

/* ---- Backend surface ---- */
test("Tauri commands: expected set, IPC only", () => {
  const main = read("src-tauri/src/main.rs");
  for (const cmd of ["get_metrics", "scan_clean", "run_clean", "focus_status",
                     "focus_start", "focus_stop", "get_screen_time", "ai_status", "explain",
                     "get_battery", "autocare_status", "autocare_set", "close_helpers"]) {
    assert.ok(main.includes(`fn ${cmd}`), `missing command ${cmd}`);
    assert.ok(main.includes(cmd), `command ${cmd} not registered`);
  }
  assert.ok(main.includes("generate_handler!"));
  assert.ok(main.includes("recover_on_launch"), "crash recovery must run at launch");
});
test("focus mode: allow-list only, state recorded, restore recorded only", () => {
  const focus = read("src-tauri/src/focus.rs");
  assert.ok(focus.includes('"WSearch"') && focus.includes('"SysMain"'));
  assert.ok(focus.includes("SERVICES.contains"), "restore must re-check allow-list");
  assert.ok(read("src-tauri/src/state.rs").includes("focus_state.json"));
});
test("no arbitrary command execution surface", () => {
  for (const [file, text] of appText.filter(([f]) => f.endsWith(".rs"))) {
    assert.ok(!text.includes("cmd.exe"), `cmd.exe in ${file}`);
    assert.ok(!/Command::new\(\s*&/.test(text), `dynamic program name in ${file}`);
  }
});
test("screen time: on-demand event log, no loop", () => {
  const st = read("src-tauri/src/screentime.rs");
  assert.ok(st.includes("7001") && st.includes("7002"));
  assert.ok(!st.includes("loop {"), "background loop found");
  assert.ok(st.includes("clamp(1, 30)"), "days must be clamped");
});

/* ---- Config sanity ---- */
test("tauri.conf.json: frontendDist, CSP, no dev server port", () => {
  const conf = JSON.parse(read("src-tauri/tauri.conf.json"));
  assert.equal(conf.build.frontendDist, "../src");
  assert.ok(conf.app.security.csp.includes("default-src 'self'"));
  assert.ok(!JSON.stringify(conf).includes("localhost"));
  assert.equal(conf.identifier, "me.abdaal.apex-optimizer");
});
test("capabilities: core IPC only, no shell/fs/http plugins", () => {
  const cap = JSON.parse(read("src-tauri/capabilities/default.json"));
  assert.deepEqual(cap.permissions, ["core:default"]);
});
test("package.json: test script, tauri cli only", () => {
  const pkg = JSON.parse(read("package.json"));
  assert.ok(pkg.scripts.test.includes("node --test"));
  assert.deepEqual(Object.keys(pkg.devDependencies), ["@tauri-apps/cli"]);
  assert.equal(pkg.dependencies, undefined);
});
test("Cargo.toml: tauri v2 + sysinfo, no web server crates", () => {
  const cargo = read("src-tauri/Cargo.toml");
  assert.ok(cargo.includes('tauri = { version = "2"'));
  assert.ok(cargo.includes("sysinfo"));
  for (const bad of ["axum", "actix", "warp", "tiny_http", "rouille"]) {
    assert.ok(!cargo.includes(bad), `web server crate ${bad} present`);
  }
});
test("every Rust module has a purpose header; unit tests exist", () => {
  for (const f of walk("src-tauri/src", [".rs"])) {
    assert.ok(read(f).startsWith("//"), `${f} missing header comment`);
  }
  const all = walk("src-tauri/src", [".rs"]).map(read).join("\n");
  assert.ok((all.match(/#\[test\]/g) || []).length >= 8, "expected Rust unit tests");
});

/* ---- Battery + Auto Care (owner goal: 8 GB laptop, heavy work) ---- */
const logic = require("../src/logic.js");
test("auto care thresholds tuned for 8GB: high/normal/mid", () => {
  assert.equal(logic.loadLevel(85, 10), "high");
  assert.equal(logic.loadLevel(50, 90), "high");
  assert.equal(logic.loadLevel(84.9, 89.9), "mid");
  assert.equal(logic.loadLevel(69, 69), "normal");
  assert.equal(logic.loadLevel(70, 10), "mid");
  assert.equal(logic.AUTO_CARE.checkEverySecs, 30);
  assert.equal(logic.AUTO_CARE.highStreakNeeded, 3);
});
test("auto cache: 6h schedule, 30min high-load throttle", () => {
  const t = 1000000;
  assert.equal(logic.shouldCleanCache(t, 0, false), true);
  assert.equal(logic.shouldCleanCache(t, t - 3600, false), false);
  assert.equal(logic.shouldCleanCache(t, t - 6 * 3600, false), true);
  assert.equal(logic.shouldCleanCache(t, t - 1800, true), true);
  assert.equal(logic.shouldCleanCache(t, t - 60, true), false);
});
test("only allow-listed helpers may close; user work never", () => {
  assert.equal(logic.mayClose("GoogleUpdate.exe"), true);
  assert.equal(logic.mayClose("microsoftedgeupdate.exe"), true);
  for (const app of ["chrome.exe", "msedge.exe", "code.exe", "winword.exe",
      "excel.exe", "explorer.exe", "teams.exe", "obs64.exe", "photoshop.exe",
      "svchost.exe", "apex-windows-optimizer.exe", "random-app.exe", "", null]) {
    assert.equal(logic.mayClose(app), false, `${app} must never be closable`);
  }
  for (const h of logic.HELPER_PROCESSES) {
    assert.ok(!logic.NEVER_CLOSE.includes(h), `${h} in both lists`);
  }
});
test("battery health math honest: cap 100, null when missing", () => {
  assert.equal(logic.batteryHealthPct(40000, 50000), 80);
  assert.equal(logic.batteryHealthPct(51000, 50000), 100);
  assert.equal(logic.batteryHealthPct(0, 50000), null);
  assert.equal(logic.batteryHealthPct(null, 50000), null);
  assert.equal(logic.batteryHealthPct(40000, undefined), null);
  assert.equal(logic.batteryStateKey(null), "battery_unavailable");
  assert.equal(logic.batteryStateKey({ available: false }), "battery_unavailable");
  assert.equal(logic.batteryStateKey({ available: true, charging: true }), "battery_charging");
  assert.equal(logic.batteryStateKey({ available: true, on_ac: false }), "battery_on_battery");
});
test("battery.rs: WMI sources, unavailable fallback, unit tests", () => {
  const b = read("src-tauri/src/battery.rs");
  for (const needle of ["Win32_Battery", "BatteryStaticData",
      "BatteryFullChargedCapacity", "DesignedCapacity", "unavailable",
      "health_percent", "#[cfg(windows)]", "#[cfg(not(windows))]", "#[test]"]) {
    assert.ok(b.includes(needle), `battery.rs missing ${needle}`);
  }
});
test("autocare.rs: monitor, safe order, restore, helper re-validation", () => {
  const a = read("src-tauri/src/autocare.rs");
  for (const needle of ["RAM_HIGH_PCT: f32 = 85.0", "CPU_HIGH_PCT: f32 = 90.0",
      "CHECK_EVERY_SECS: u64 = 30", "HIGH_STREAK_NEEDED: u32 = 3",
      "run_older_than", "focus::start", "focus::stop", "focus_by_autocare",
      "may_close", "NEVER_CLOSE", "HELPER_PROCESSES", "spawn_monitor", "#[test]"]) {
    assert.ok(a.includes(needle), `autocare.rs missing ${needle}`);
  }
  // Cache clear is age-gated in clean.rs; manual clean stays preview-first.
  const clean = read("src-tauri/src/clean.rs");
  assert.ok(clean.includes("run_older_than") && clean.includes("file_age_secs"));
  // Turning Auto Care off restores services; state persisted.
  assert.ok(a.includes("auto care off: services restored"));
  assert.ok(read("src-tauri/src/state.rs").includes("autocare_state.json"));
  const main = read("src-tauri/src/main.rs");
  assert.ok(main.includes("spawn_monitor"), "monitor must start at launch");
});
test("dashboard UI: battery card + one Auto Care toggle, EN/UR strings", () => {
  assert.ok(html.includes('id="battery-value"') && html.includes('id="btn-autocare"'));
  assert.ok(html.includes('id="btn-close-helpers"') && html.includes('id="idle-list"'));
  const js = read("src/app.js");
  for (const k of ["battery_health", "battery_unavailable", "autocare_title",
      "autocare_note", "idle_user_hint", "close_helpers"]) {
    assert.ok(js.split(k).length >= 3, `${k} needs EN + UR + use`);
  }
  assert.ok(js.includes('invoke("get_battery")'));
  assert.ok(js.includes('invoke("autocare_set"'));
  assert.ok(js.includes("L.mayClose"), "frontend must re-check helper allow-list");
});

/* ---- Priority taming (Gemini-reviewed): lower, never kill ---- */
test("priority taming: system-critical + foreground + Apex never lowered", () => {
  for (const sys of ["explorer.exe", "dwm.exe", "csrss.exe", "lsass.exe",
      "svchost.exe", "smss.exe", "winlogon.exe", "System", "Registry",
      "apex-windows-optimizer.exe", "", null]) {
    assert.equal(logic.mayTame(sys, 1000, null, 4242), false, `${sys} must never be tamed`);
  }
  assert.equal(logic.mayTame("chrome.exe", 1000, 1000, 4242), false); // foreground
  assert.equal(logic.mayTame("chrome.exe", 4242, null, 4242), false); // Apex itself
  // Background work apps MAY be lowered (safe, reversible) but never closed.
  assert.equal(logic.mayTame("chrome.exe", 1000, 2000, 4242), true);
  assert.equal(logic.mayTame("code.exe", 1001, null, 4242), true);
  assert.equal(logic.mayClose("chrome.exe"), false);
  assert.equal(logic.mayClose("code.exe"), false);
});
test("priority taming: PID validation strict", () => {
  for (const bad of [0, 4, -1, 1.5, NaN, "1000", null, undefined, 4294967295]) {
    assert.equal(logic.validPid(bad), false, `pid ${bad} must be invalid`);
    assert.equal(logic.mayTame("chrome.exe", bad, null, 4242), false);
  }
  assert.equal(logic.validPid(1000), true);
});
test("priority taming: target only lowers, unknown rejected", () => {
  assert.equal(logic.tameTarget("Normal"), "BelowNormal");
  assert.equal(logic.tameTarget("High"), "BelowNormal");
  assert.equal(logic.tameTarget("RealTime"), "BelowNormal");
  assert.equal(logic.tameTarget("BelowNormal"), "Idle");
  assert.equal(logic.tameTarget("Idle"), null);
  assert.equal(logic.tameTarget("Banana"), null);
  assert.equal(logic.validPriority("BelowNormal"), true);
  assert.equal(logic.validPriority("normal"), false);
  assert.equal(logic.validPriority("Normal'; evil"), false);
});
test("priority restore plan: PID-reuse guard, dead/tampered dropped", () => {
  const records = [
    { pid: 1000, name: "chrome.exe", original_priority: "Normal" },
    { pid: 1001, name: "code.exe", original_priority: "AboveNormal" },
    { pid: 1002, name: "gone.exe", original_priority: "Normal" },
    { pid: 1003, name: "evil.exe", original_priority: "Normal'; x" },
  ];
  const live = { 1000: "Chrome.exe", 1001: "other.exe", 1003: "evil.exe" };
  const plan = logic.planRestore(records, live);
  assert.deepEqual(plan.restore, [{ pid: 1000, priority: "Normal" }]);
  assert.deepEqual(plan.drop.sort(), [1001, 1002, 1003]); // reused, dead, tampered
  assert.deepEqual(logic.planRestore([], {}), { restore: [], drop: [] });
  assert.deepEqual(logic.planRestore(null, null), { restore: [], drop: [] });
});
test("autocare.rs: taming engine, record-before-lower, all restore paths", () => {
  const a = read("src-tauri/src/autocare.rs");
  for (const needle of ["NEVER_TAME", "may_tame", "valid_pid", "tame_target",
      "PriorityClass", "BelowNormal", "foreground_pid", "GetForegroundWindow",
      "tamed_processes", "tame_priorities", "restore_priorities",
      "recover_on_launch", "launch recovery", "load normal",
      "auto care off", "tamed_count", "TAME_MAX_PROCESSES"]) {
    assert.ok(a.includes(needle), `autocare.rs missing ${needle}`);
  }
  // Originals recorded before lowering (crash-safe order in source).
  assert.ok(a.indexOf("s.tamed_processes = records") <
            a.indexOf("let confirmed = set_priorities(&targets)"),
            "must record originals before lowering");
  // Scripts built from validated numbers/enums only: no name interpolation.
  assert.ok(!/format!\([^)]*\{name\}/.test(a), "process name interpolated into script");
  assert.ok(a.includes("valid_priority(pri)"), "priority must be allow-list checked");
  const st = read("src-tauri/src/state.rs");
  assert.ok(st.includes("TamedProcess") && st.includes("original_priority"));
  assert.ok(st.includes("#[serde(default)]"), "old state files must still load");
  const main = read("src-tauri/src/main.rs");
  assert.ok(main.includes("autocare::recover_on_launch"),
            "priority crash recovery must run at launch");
  // No new heavy dependency for this feature.
  const cargo = read("src-tauri/Cargo.toml");
  assert.ok(!cargo.includes("windows ="), "windows crate must not be added");
});
test("dashboard UI: priority taming explained EN/UR, button budget kept", () => {
  const js = read("src/app.js");
  assert.ok(js.split("autocare_tamed").length >= 3, "autocare_tamed needs EN + UR + use");
  assert.ok(js.includes("tamed_count"), "status must show tamed count");
  assert.ok(js.includes("lowers the priority"), "EN note must explain taming");
  assert.ok(html.includes("lowers heavy background app priority"),
            "default HTML note must explain taming");
});
