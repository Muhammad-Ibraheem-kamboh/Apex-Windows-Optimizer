# Apex Optimizer v2 — Rebuild

Simple, safe, honest Windows optimizer. Rebuilt from the v1 audit:
the dangerous and nonsense parts are deleted, the good parts are kept,
and the app now handles complexity itself instead of showing 50 buttons.

## What changed

**Kept (real value)**
- Dashboard: real CPU / RAM / disk numbers (sysinfo), updated every 2 s,
  plus battery charge, charging state and **battery health %** (full-charge
  vs design capacity from Windows WMI — the `powercfg /batteryreport`
  numbers; honest "not available" when Windows cannot provide them)
- **Auto Care** (one toggle on Dashboard, tuned for 8 GB-class laptops):
  a lightweight monitor checks load every 30 s. Under sustained high load
  (RAM ≥85% or CPU ≥90% for ~90 s) it first clears old safe cache
  (throttled, age-gated), then **tames priority**: lowers CPU priority
  (Normal→BelowNormal, BelowNormal→Idle) of the top background heavy
  processes so the foreground app gets the CPU and Windows pages idle
  apps out — nothing is killed, no data loss. System-critical processes
  (explorer, dwm, csrss, lsass, svchost, smss, winlogon, System,
  Registry, Apex itself) and the foreground app are never touched;
  background work apps may be lowered (safe, reversible) but never
  closed. Original priorities are recorded in state before lowering and
  restored when load normalises, Auto Care is turned off, or on next
  launch after a crash (PID-reuse guarded by process name). Then it
  pauses allow-listed background services via Focus Mode, restoring
  everything when load normalises or Auto Care is turned off. While on, safe cache is also cleared every 6 hours (files ≥1 day
  old). Heavy background apps are listed with real RAM use; one-tap close
  exists only for allow-listed updater/helper processes — user work apps
  (browsers, editors, Office, IDEs…) are never closed. Every action is
  logged honestly in `autocare_state.json`
- Smart Clean: temp files, browser cache, Windows temp, update cache —
  **preview first**, delete only after you press Clean
- Focus Mode: pauses Windows Search indexing, SysMain, Windows Update and
  Delivery Optimization, then restores exactly the services that were running
- Screen Time: from Windows' own Winlogon sign-in/sign-out event log,
  read on demand — no background tracking loop
- Same visual identity (light/dark themes), English + Urdu (RTL)

**Removed**
- Node.js localhost server (it allowed any website to call local endpoints
  and trigger PowerShell — critical hole)
- Fake RAM "flushing" (MinWorkingSet) — made PCs slower, not faster
- Auto-kill bloat list / Auto-Pilot watchdog — killing user apps is not optimization
- Backup utility, fake battery alerts, hardcoded `D:\` backup paths
- 24/7 background PowerShell screen-time loop

**Automatic (app handles it, user sees nothing)**
- SSD ReTrim runs quietly during Smart Clean, only if the drive is really an SSD
- DNS cache flush during Focus Mode
- Focus Mode state is saved to local JSON; if Apex or the PC stops mid-Focus,
  the next launch restores the paused services automatically

**Safety design**
- Tauri/Rust native app: **no open network port**, frontend talks to Rust
  only through Tauri IPC; capabilities allow core IPC only (no shell/fs/http)
- Every deleted file is re-validated at delete time: strictly inside an
  allow-listed cache/temp root (from environment variables, never hardcoded
  drives), canonicalised so `..` traversal and symlink/junction escapes fail,
  root itself never deleted, symlinks never followed
- Service control uses a fixed allow-list in Rust; service names never come
  from the frontend; a tampered state file cannot start arbitrary services
- No embedded API key. Optional bring-your-own-key explanations via
  `ai.config.json` in the app-data folder (HTTPS endpoints only, key never
  shown in the UI); built-in offline English/Urdu explanations by default
- Honest numbers and honest skips: files in use or needing admin are
  reported as skipped, never counted as freed

## UI (the complexity cut)

Header: theme + language only. Five tabs — Dashboard, Smart Clean,
Focus Mode, Screen Time, Settings. Maximum 2 action buttons per screen
(Dashboard: Auto Care toggle + close-helpers; Screen Time: zero).

## Run / build (Windows)

Prerequisites: Rust (rustup, MSVC toolchain), Node 20+, WebView2 (preinstalled
on Windows 10/11), Visual Studio Build Tools (C++ workload).

```powershell
npm install
npm run dev      # tauri dev — run the app
npm run build    # tauri build — NSIS/MSI installer in src-tauri/target/release/bundle
npm test         # Node test-suite (also runs on Linux)
cd src-tauri; cargo test   # Rust unit tests
```

Notes:
- Auto Care's service pausing needs admin (same Windows rule); cache
  clearing, load watching and priority taming of your own apps work
  without it (Windows may refuse priority changes for other users'
  processes — Apex logs only what actually happened). If Apex is closed
  while priorities are lowered, they stay lowered until Apex next
  launches and restores them. Auto Care only runs while
  the app is open and the toggle is on; the toggle state survives restarts.
- Focus Mode service control needs **Run as administrator** (Windows rule).
  Without it, services simply won't pause and Apex reports honestly.
- Some Smart Clean categories (Windows Temp, Update cache) free more as admin.
- Optional AI: create `%APPDATA%\me.abdaal.apex-optimizer\ai.config.json`:
  `{ "api_key": "YOUR_KEY", "endpoint": "https://api.openai.com/v1/chat/completions", "model": "gpt-4o-mini" }`
  (any OpenAI-compatible HTTPS endpoint works; omit endpoint/model for defaults)

## Layout

```
src/            zero-framework HTML/CSS/JS (index.html, style.css, app.js, logic.js)
src-tauri/src/  main.rs (commands) · metrics.rs · battery.rs · autocare.rs
                clean.rs · focus.rs · screentime.rs · ai_module.rs
                safety.rs · state.rs
tests/          Node test-suite (static/security/unit, Linux-runnable)
```
