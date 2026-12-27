# Apex v2 — Test Report

Environment: Linux, Node v24.22.1, Python 3. **No cargo/rustc available**,
so Rust compilation and the Windows/Tauri runtime could not be executed here.
Nothing below claims otherwise.

## Actually run

| Check | Command | Result |
|---|---|---|
| Node test-suite | `npm test` (`node --test "tests/*.test.js"`) | **39 pass, 0 fail** |
| JS syntax | `node --check src/app.js`, `node --check src/logic.js`, `node --check tests/apex.test.js` | pass |
| Full check | `npm run check` | pass (39/39) |
| HTML structure | Python HTMLParser tag-balance | no unclosed/stray tags |
| JSON validity | package.json, tauri.conf.json, capabilities/default.json | all valid |
| Rust brace/paren balance | per-module count | balanced in all 8 modules |

## What the 39 tests cover

- Removed features stay removed: no `server.js`/`screentime.js`/`engine.ps1`/`public/`,
  no `Access-Control-Allow-Origin`, no `MinWorkingSet`, no `KillBloat`, no
  `ApexBackups`, no old port 48888, no HTTP server / `.listen(`, no
  `Stop-Process`/`taskkill`, no Auto-Pilot, no fake battery alert, no backup
  feature anywhere, no hardcoded drive-letter paths in production Rust
- No embedded API-key patterns (OpenAI/Google/GitHub/AWS shapes); AI module is
  bring-your-own-key, `ai.config.json`, HTTPS-only, offline fallback present
- Safe-path validator (JS mirror of `safety.rs`): inside-root allowed;
  root itself, drive root, `..` traversal, outside paths, sibling-prefix
  trick (`TempEvil`), relative and drive-relative paths all rejected;
  case/separator-insensitive like Windows
- Rust safety mirror checks: canonicalize + starts_with + is_absolute present,
  delete path re-validates, symlinks not followed
- Pure logic: formatBytes/pct/adviceKey honesty (no fake advice)
- UI simplicity: exactly 5 tabs, ≤2 buttons per screen, header = theme+language
  only, Urdu strings + RTL present, IPC-only frontend (no fetch/localhost),
  honest preview mode (no `Math.random` fake metrics), Clean button disabled
  until a scan preview exists
- Backend surface: 9 expected Tauri commands registered, crash recovery runs
  at launch, Focus allow-list + recorded-state restore re-checks allow-list,
  no `cmd.exe`, no dynamic program names, Screen Time on-demand with clamped
  day range and no background loop
- Config: frontendDist, CSP `default-src 'self'`, no localhost, capabilities
  = `core:default` only, Tauri v2 + sysinfo, no web-server crates,
  ≥8 Rust unit tests present in source

## NOT tested here (needs Windows + Rust toolchain)

- `cargo build` / `cargo test` — Rust was written against Tauri v2 and
  sysinfo 0.33 APIs and reviewed by hand, but **not compiled**. First
  Windows run may surface small compile fixes.
- Tauri window/IPC runtime, installer build (NSIS/MSI)
- Real metrics values, Smart Clean deletion on a real Windows profile,
  Focus Mode service pause/restore (needs admin), SSD ReTrim, DNS flush,
  Winlogon event-log Screen Time parsing against a live log
- Optional BYOK AI call against a real endpoint

## Known risks / honest limits

1. First compile on Windows is the biggest unknown (no rustc here).
2. Focus Mode without admin rights pauses nothing (reported, not faked).
3. Screen Time uses local-naive event timestamps; an open session's tail is
   capped at 16 h so timezone/offset error stays bounded.
4. Browser cache paths cover Chrome/Edge default profiles only.
5. `ureq` adds a TLS dependency for the optional AI feature; remove it and
   `ai_module::explain`'s network branch if a zero-network binary is preferred.

## Extra checks by Muse (2026-12-27)
- Re-ran `npm test` independently: 39 pass / 0 fail.
- Installed Rust toolchain locally; `rustfmt` parses all 8 Rust modules OK.
- `cargo check` attempted: blocked only by missing Linux GUI system library `gdk-3.0` (Tauri Linux dependency), not by Apex code errors found before that point. Windows build/runtime still must be verified on Windows: `npm install && npm run dev`, then `cargo test` in `src-tauri`.

## Battery + Auto Care update (2026-12-27, owner goal)

Owner goal added: HP laptop (i7 7th gen, 8 GB RAM, 256 GB SSD) slows under
heavy work — Apex must show battery health/RAM/CPU, speed the PC up, run in
background auto-reducing load, auto-clear cache, and handle idle background
apps, tuned for 8 GB-class laptops.

Added: `battery.rs` (Win32_Battery + root\wmi BatteryStaticData /
BatteryFullChargedCapacity, health = full/design capped 100, honest
unavailable fallback), `autocare.rs` (30 s monitor; RAM ≥85% or CPU ≥90%
sustained ~90 s → age-gated cache clear throttled 30 min, then Focus service
pause with restore on normal load / toggle off; scheduled cache clear every
6 h for files ≥1 day old; idle heavy-app list; one-tap close only for
allow-listed updater/helpers, re-validated by name+pid; NEVER_CLOSE list for
user work/system apps), Dashboard battery card + one Auto Care toggle +
close-helpers button (≤2 buttons/screen kept), EN/UR strings, persisted
`autocare_state.json` with honest capped log.

Actually run here:
- `npm test`: **46 pass, 0 fail** (7 new tests: thresholds, cache
  schedule/throttle, helper-only close + never-close list, battery health
  honesty, battery.rs/autocare.rs structure, dashboard UI + EN/UR)
- `node --check` on app.js/logic.js/tests: pass
- `rustfmt` parse: all 10 Rust modules OK (incl. new battery.rs, autocare.rs)
- `cargo check`: still blocked only by missing Linux `gdk-3.0` system
  library (Tauri Linux dependency), same as before

NOT verified (needs Windows): battery WMI values on the real HP laptop,
Auto Care monitor behaviour under real load, service pause/restore as admin,
helper closing, `cargo test` Rust unit tests (new pure-logic tests added in
battery.rs/autocare.rs for thresholds, classification, health math, parsing).

## Priority taming update (2026-12-27, Gemini-Pro-reviewed)

Added to Auto Care's sustained-high-load response (after cache clear,
before service pause): lower CPU priority of top ≤5 background heavy
processes (CPU ≥10% or RAM ≥150 MB; Normal/AboveNormal/High/RealTime →
BelowNormal, BelowNormal → Idle, Idle left alone). Never killed.
Never touched: explorer/dwm/csrss/lsass/svchost/smss/winlogon/System/
Registry/services/audiodg/SearchIndexer + shell helpers, the foreground
app (GetForegroundWindow), and Apex itself. Decision: background
NEVER_CLOSE work apps (Chrome, VS Code…) may be priority-lowered —
safe and reversible — but remain never closed. Original priority per
PID recorded in `autocare_state.json` BEFORE lowering; restored on
normal load (~2 min), Auto Care off, or next-launch crash recovery;
restore honours a record only if the live process name still matches
(PID-reuse guard) and the priority is allow-listed. Implementation:
fixed PowerShell scripts built only from strictly validated numeric
PIDs + allow-listed priority names; process names never interpolated;
no new dependency (no `windows` crate). UI: Auto Care note/status
EN+UR mention priority lowering + tamed count; button budget unchanged.

Actually run here:
- `npm test`: **52 pass, 0 fail** (6 new: never-touch list incl.
  foreground/own, strict PID validation, tame-target mapping, restore
  plan PID-reuse/dead/tampered drops, autocare.rs engine +
  record-before-lower order + no name interpolation + no windows crate,
  UI EN/UR + button budget)
- `node --check` app.js/logic.js/tests: pass
- `rustfmt` parse: all 10 Rust modules OK
- `cargo check`: still blocked only by missing Linux `gdk-3.0`
- Rust unit tests added in autocare.rs (never-tame/foreground/PID,
  tame-target/allow-list) for `cargo test` on Windows

NOT verified (needs Windows): actual PriorityClass change/restore,
foreground detection, permission behaviour for other users' processes.

### Manual Windows test checklist (Gemini cases + taming)
1. Battery: Dashboard health % matches `powercfg /batteryreport`
   (full-charge ÷ design capacity); charge % matches taskbar.
2. Priority: turn Auto Care on, create sustained load (RAM ≥85% or
   CPU ≥90% ~90 s) with a heavy background app; in Task Manager →
   Details → right-click app → Set priority shows **Below normal**;
   foreground app stays Normal; explorer/dwm/svchost unchanged.
   Let load normalise ~2 min (or turn Auto Care off): priority is
   back to original. Kill Apex while tamed, relaunch: restored.
3. Cache age gate: put a file <24 h old in %TEMP%; scheduled Auto Care
   clear leaves it; a >24 h temp file is removed.
4. No open port: with Apex running, `netstat -ano | findstr 48888`
   prints nothing.
