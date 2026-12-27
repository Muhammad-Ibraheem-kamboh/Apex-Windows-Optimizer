"use strict";
/* Apex v2 frontend. Talks to Rust only through Tauri IPC (window.__TAURI__).
   There is no local web server and no network port. In a plain browser it
   shows an honest preview state instead of fake numbers. */
const L = window.ApexLogic;
const invoke = (window.__TAURI__ && window.__TAURI__.core && window.__TAURI__.core.invoke)
  ? window.__TAURI__.core.invoke.bind(window.__TAURI__.core) : null;

const I18N = {
  en: { brand_sub:"Windows Optimizer", dark_mode:"Dark Mode", light_mode:"Light Mode",
    tab_dashboard:"Dashboard", tab_clean:"Smart Clean", tab_focus:"Focus Mode",
    tab_screen:"Screen Time", tab_settings:"Settings",
    dash_title:"Your PC right now", dash_note:"Real numbers, updated every 2 seconds. Nothing is faked.",
    cpu:"CPU", ram:"Memory (RAM)", disk:"Disk", advice:"Smart advice",
    advice_ok:"Your PC looks healthy. No action needed.",
    advice_disk_full:"Disk is almost full. Smart Clean can free space safely.",
    advice_disk_high:"Disk is filling up. A Smart Clean scan is a good idea.",
    advice_ram_full:"Memory is almost full. Close apps you are not using — Apex will never kill them for you.",
    advice_cpu_busy:"CPU is very busy right now. This is normal during updates or heavy work.",
    advice_unknown:"Waiting for real numbers from the app backend…",
    preview_note:"Preview mode: open Apex as the installed app to see real numbers. No fake data is shown here.",
    clean_title:"Smart Clean",
    clean_note:"Apex first shows exactly what can be removed. Nothing is deleted until you press Clean. Your files, photos and documents are never touched.",
    clean_press_scan:"Press Scan to see what can be cleaned.", scan:"Scan", scanning:"Scanning…",
    clean_now:"Clean now", cleaning:"Cleaning…", nothing_to_clean:"Nothing to clean. Your PC is already tidy.",
    total_found:"Total that can be freed", freed:"Freed", files_removed:"files removed",
    skipped:"skipped (in use or needs admin)", retrim_done:"SSD trim also done quietly.",
    focus_title:"Focus Mode",
    focus_note:"For study, work or gaming. Apex quietly pauses background indexing and update services, then restores them exactly as they were when you turn it off. If Apex closes or the PC restarts, the saved state is restored next launch.",
    focus_off:"Focus is off", focus_on:"Focus is on", focus_start:"Start Focus", focus_stop:"Stop Focus",
    focus_paused:"Paused services", focus_none:"No services needed pausing.",
    screen_title:"Screen Time",
    screen_note:"From Windows' own sign-in records on this PC. Nothing leaves your computer.",
    screen_none:"No sign-in records found for the last 7 days.",
    screen_preview:"Preview mode: Screen Time needs the installed app on Windows.",
    settings_title:"Settings", ai_title:"Smart explanations (optional)",
    ai_note:"Apex works fully offline with built-in easy explanations. If you want AI explanations, put your own key in ai.config.json in the Apex app-data folder. The key stays on your PC, is never shown in the app, and is never sent anywhere except the AI service you choose.",
    ai_offline:"Current mode: offline built-in explanations.", ai_online:"Current mode: your own AI key is configured.",
    battery:"Battery", battery_health:"Health", battery_charging:"Charging",
    battery_on_ac:"On charger", battery_on_battery:"On battery",
    battery_unknown_state:"State not reported by Windows",
    battery_unavailable:"Battery info not available on this PC",
    battery_capacity:"full charge / design",
    autocare_title:"Auto Care",
    autocare_note:"One switch. Apex watches load quietly, clears old cache by itself, and only when the PC stays heavily loaded it lowers the priority of heavy background apps (nothing is closed) and pauses background services — then restores everything. Your work apps are never closed.",
    autocare_off:"Auto Care is off", autocare_on:"Auto Care is on",
    autocare_start:"Turn on Auto Care", autocare_stop:"Turn off Auto Care",
    autocare_freed:"Auto Care has freed", autocare_watching:"Watching load quietly. Nothing to do.",
    autocare_tamed:"background app(s) lowered in priority for now — restored when load is normal.",
    idle_title:"Heavy apps in the background", idle_none:"No heavy background apps right now.",
    idle_user_hint:"using memory — close it yourself if you are not using it. Apex will not close it.",
    idle_helper_hint:"updater/helper — safe to close with the button below.",
    close_helpers:"Close helper apps", helpers_closed:"helper apps closed",
    safety_title:"Safety promise",
    safety_note:"No fake RAM cleaning. Your work apps are never closed. Auto Care runs only if you turn it on: under heavy load it clears old cache, lowers background app priority, and pauses background services — then restores all of it. No open network port.",
    error_prefix:"Something went wrong: " },
  ur: { brand_sub:"ونڈوز آپٹیمائزر", dark_mode:"ڈارک موڈ", light_mode:"لائٹ موڈ",
    tab_dashboard:"ڈیش بورڈ", tab_clean:"اسمارٹ کلین", tab_focus:"فوکس موڈ",
    tab_screen:"اسکرین ٹائم", tab_settings:"ترتیبات",
    dash_title:"آپ کا کمپیوٹر اس وقت", dash_note:"اصل اعداد، ہر 2 سیکنڈ میں تازہ۔ کچھ بھی جعلی نہیں۔",
    cpu:"سی پی یو", ram:"میموری (رام)", disk:"ڈسک", advice:"سمارٹ مشورہ",
    advice_ok:"آپ کا کمپیوٹر ٹھیک لگ رہا ہے۔ کسی عمل کی ضرورت نہیں۔",
    advice_disk_full:"ڈسک تقریباً بھر چکی ہے۔ اسمارٹ کلین محفوظ طریقے سے جگہ خالی کر سکتا ہے۔",
    advice_disk_high:"ڈسک بھر رہی ہے۔ اسمارٹ کلین اسکین اچھا خیال ہے۔",
    advice_ram_full:"میموری تقریباً بھر چکی ہے۔ غیر استعمال شدہ ایپس بند کریں — Apex آپ کی ایپس خود بند نہیں کرے گا۔",
    advice_cpu_busy:"سی پی یو اس وقت بہت مصروف ہے۔ اپ ڈیٹس یا بھاری کام کے دوران یہ معمول ہے۔",
    advice_unknown:"ایپ بیک اینڈ سے اصل اعداد کا انتظار ہے…",
    preview_note:"پیش نظارہ موڈ: اصل اعداد کے لیے Apex کو انسٹال شدہ ایپ کے طور پر کھولیں۔ یہاں جعلی ڈیٹا نہیں دکھایا جاتا۔",
    clean_title:"اسمارٹ کلین",
    clean_note:"Apex پہلے دکھاتا ہے کہ کیا حذف ہو سکتا ہے۔ جب تک آپ کلین نہ دبائیں، کچھ حذف نہیں ہوتا۔ آپ کی فائلیں، تصاویر اور دستاویزات کبھی نہیں چھوئی جاتیں۔",
    clean_press_scan:"اسکین دبائیں تاکہ معلوم ہو کیا صاف ہو سکتا ہے۔", scan:"اسکین", scanning:"اسکین ہو رہا ہے…",
    clean_now:"ابھی صاف کریں", cleaning:"صفائی ہو رہی ہے…", nothing_to_clean:"صاف کرنے کے لیے کچھ نہیں۔ آپ کا کمپیوٹر پہلے ہی صاف ہے۔",
    total_found:"کل جگہ جو خالی ہو سکتی ہے", freed:"خالی ہوئی", files_removed:"فائلیں حذف ہوئیں",
    skipped:"چھوڑ دی گئیں (استعمال میں یا ایڈمن درکار)", retrim_done:"SSD ٹرم بھی خاموشی سے ہو گیا۔",
    focus_title:"فوکس موڈ",
    focus_note:"مطالعے، کام یا گیمنگ کے لیے۔ Apex پس منظر کی انڈیکسنگ اور اپ ڈیٹ سروسز کو روکتا ہے، اور بند کرنے پر انہیں ویسے ہی بحال کر دیتا ہے۔ اگر Apex بند ہو جائے یا کمپیوٹر دوبارہ چلے تو اگلی بار حالت بحال ہو جائے گی۔",
    focus_off:"فوکس بند ہے", focus_on:"فوکس چالو ہے", focus_start:"فوکس شروع کریں", focus_stop:"فوکس بند کریں",
    focus_paused:"روکی گئی سروسز", focus_none:"کسی سروس کو روکنے کی ضرورت نہیں پڑی۔",
    screen_title:"اسکرین ٹائم",
    screen_note:"اس کمپیوٹر پر ونڈوز کے اپنے سائن ان ریکارڈ سے۔ کچھ بھی آپ کے کمپیوٹر سے باہر نہیں جاتا۔",
    screen_none:"پچھلے 7 دنوں کا کوئی سائن ان ریکارڈ نہیں ملا۔",
    screen_preview:"پیش نظارہ موڈ: اسکرین ٹائم کے لیے ونڈوز پر انسٹال شدہ ایپ درکار ہے۔",
    settings_title:"ترتیبات", ai_title:"سمارٹ وضاحتیں (اختیاری)",
    ai_note:"Apex مکمل آف لائن کام کرتا ہے۔ اگر AI وضاحتیں چاہئیں تو اپنی کلید Apex ایپ ڈیٹا فولڈر میں ai.config.json میں رکھیں۔ کلید آپ کے کمپیوٹر پر رہتی ہے اور ایپ میں کبھی نہیں دکھائی جاتی۔",
    ai_offline:"موجودہ موڈ: آف لائن بلٹ اِن وضاحتیں۔", ai_online:"موجودہ موڈ: آپ کی اپنی AI کلید ترتیب دی گئی ہے۔",
    battery:"بیٹری", battery_health:"صحت", battery_charging:"چارج ہو رہی ہے",
    battery_on_ac:"چارجر پر ہے", battery_on_battery:"بیٹری پر چل رہا ہے",
    battery_unknown_state:"ونڈوز نے حالت نہیں بتائی",
    battery_unavailable:"اس کمپیوٹر پر بیٹری کی معلومات دستیاب نہیں",
    battery_capacity:"فل چارج / ڈیزائن",
    autocare_title:"آٹو کیئر",
    autocare_note:"ایک سوئچ۔ Apex خاموشی سے لوڈ دیکھتا ہے، پرانی کیشے خود صاف کرتا ہے، اور صرف زیادہ لوڈ رہنے پر بھاری پس منظر ایپس کی ترجیح کم کرتا ہے (کچھ بند نہیں ہوتا) اور پس منظر سروسز روکتا ہے — پھر سب بحال کر دیتا ہے۔ آپ کی کام والی ایپس کبھی بند نہیں ہوتیں۔",
    autocare_off:"آٹو کیئر بند ہے", autocare_on:"آٹو کیئر چالو ہے",
    autocare_start:"آٹو کیئر چالو کریں", autocare_stop:"آٹو کیئر بند کریں",
    autocare_freed:"آٹو کیئر نے خالی کی", autocare_watching:"خاموشی سے لوڈ دیکھ رہا ہے۔ آپ کو کچھ نہیں کرنا۔",
    autocare_tamed:"پس منظر ایپ(س) کی ترجیح فی الحال کم ہے — لوڈ معمول پر آنے پر بحال ہو جائے گی۔",
    idle_title:"پس منظر میں بھاری ایپس", idle_none:"اس وقت کوئی بھاری پس منظر ایپ نہیں۔",
    idle_user_hint:"میموری استعمال کر رہی ہے — اگر استعمال نہیں کر رہے تو خود بند کر دیں۔ Apex اسے بند نہیں کرے گا۔",
    idle_helper_hint:"اپ ڈیٹر/ہیلپر — نیچے والے بٹن سے بند کرنا محفوظ ہے۔",
    close_helpers:"ہیلپر ایپس بند کریں", helpers_closed:"ہیلپر ایپس بند ہوئیں",
    safety_title:"حفاظت کا وعدہ",
    safety_note:"کوئی جعلی رام صفائی نہیں۔ آپ کی کام والی ایپس کبھی بند نہیں ہوتیں۔ آٹو کیئر صرف آپ کے چالو کرنے پر چلتا ہے: زیادہ لوڈ پر پرانی کیشے صاف کرتا ہے، پس منظر ایپس کی ترجیح کم کرتا ہے اور پس منظر سروسز روکتا ہے — پھر سب بحال کر دیتا ہے۔ کوئی کھلا نیٹ ورک پورٹ نہیں۔",
    error_prefix:"کچھ غلط ہو گیا: " }
};

let lang = localStorage.getItem("apex_lang") || "en";
const t = (k) => (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k;
const $ = (id) => document.getElementById(id);

function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ur" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  $("btn-lang").textContent = lang === "ur" ? "English" : "اردو";
  applyTheme(document.documentElement.getAttribute("data-theme") || "light", false);
  localStorage.setItem("apex_lang", lang);
}
function applyTheme(theme, save = true) {
  document.documentElement.setAttribute("data-theme", theme);
  $("btn-theme").textContent = theme === "dark" ? t("light_mode") : t("dark_mode");
  if (save) localStorage.setItem("apex_theme", theme);
}
$("btn-lang").addEventListener("click", () => { lang = lang === "ur" ? "en" : "ur"; applyLang(); });
$("btn-theme").addEventListener("click", () =>
  applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark"));

document.querySelectorAll(".tab").forEach((tab) => tab.addEventListener("click", () => {
  document.querySelectorAll(".tab").forEach((x) => x.classList.toggle("active", x === tab));
  document.querySelectorAll(".screen").forEach((s) =>
    s.classList.toggle("active", s.id === "screen-" + tab.dataset.tab));
  if (tab.dataset.tab === "screentime") loadScreenTime();
  if (tab.dataset.tab === "settings") loadAiStatus();
}));

/* ---------- Dashboard ---------- */
async function refreshMetrics() {
  if (!invoke) { $("advice-text").textContent = t("preview_note"); return; }
  try {
    const m = await invoke("get_metrics");
    $("cpu-value").textContent = Math.round(m.cpu_percent) + "%";
    setBar("cpu-bar", m.cpu_percent);
    $("ram-value").textContent = Math.round(L.pct(m.ram_used, m.ram_total)) + "%";
    setBar("ram-bar", L.pct(m.ram_used, m.ram_total));
    $("ram-sub").textContent = L.formatBytes(m.ram_used) + " / " + L.formatBytes(m.ram_total);
    $("disk-value").textContent = Math.round(L.pct(m.disk_used, m.disk_total)) + "%";
    setBar("disk-bar", L.pct(m.disk_used, m.disk_total));
    $("disk-sub").textContent = L.formatBytes(m.disk_used) + " / " + L.formatBytes(m.disk_total);
    $("advice-text").textContent = t(L.adviceKey(m));
  } catch (e) { $("advice-text").textContent = t("error_prefix") + e; }
}
function setBar(id, value) {
  const el = $(id); el.style.width = Math.min(100, Math.max(0, value)) + "%";
  el.classList.toggle("hot", value >= 90);
}

/* ---------- Battery: real Windows data or honest "not available" ---------- */
async function refreshBattery() {
  if (!invoke) { $("battery-sub").textContent = t("battery_unavailable"); return; }
  try {
    const b = await invoke("get_battery");
    if (!b.available) {
      $("battery-value").textContent = "—";
      $("battery-sub").textContent = t("battery_unavailable");
      return;
    }
    $("battery-value").textContent =
      b.charge_percent != null ? b.charge_percent + "%" : "—";
    setBar("battery-bar", b.charge_percent || 0);
    const parts = [t(L.batteryStateKey(b))];
    if (b.health_percent != null) parts.push(t("battery_health") + ": " + b.health_percent + "%");
    if (b.full_charge_capacity_mwh && b.design_capacity_mwh) {
      parts.push(Math.round(b.full_charge_capacity_mwh / 100) / 10 + " / " +
        Math.round(b.design_capacity_mwh / 100) / 10 + " Wh (" + t("battery_capacity") + ")");
    }
    $("battery-sub").textContent = parts.join(" · ");
  } catch (_) { $("battery-sub").textContent = t("battery_unavailable"); }
}

/* ---------- Auto Care: one toggle, idle list, helper-only close ---------- */
let autocareOn = false, idleHelpers = [];
async function refreshAutoCare() {
  if (!invoke) return;
  try { renderAutoCare(await invoke("autocare_status")); } catch (_) { /* stays */ }
}
function renderAutoCare(s) {
  autocareOn = !!s.enabled;
  $("autocare-status").textContent = autocareOn ? t("autocare_on") : t("autocare_off");
  $("btn-autocare").textContent = autocareOn ? t("autocare_stop") : t("autocare_start");
  $("autocare-detail").textContent = autocareOn
    ? t("autocare_watching") + (s.total_freed_bytes > 0
        ? " " + t("autocare_freed") + " " + L.formatBytes(s.total_freed_bytes) + "." : "")
      + (s.tamed_count > 0 ? " " + s.tamed_count + " " + t("autocare_tamed") : "")
    : "";
  const box = $("idle-list"); box.innerHTML = "";
  idleHelpers = (s.idle_apps || []).filter((a) => a.kind === "helper" && L.mayClose(a.name));
  if (!(s.idle_apps || []).length) {
    const d = document.createElement("p"); d.className = "card-sub";
    d.textContent = t("idle_none"); box.appendChild(d);
  } else {
    const h = document.createElement("div"); h.className = "card-label";
    h.textContent = t("idle_title"); box.appendChild(h);
    for (const a of s.idle_apps) {
      const row = document.createElement("div"); row.className = "clean-row";
      const left = document.createElement("div");
      const name = document.createElement("div"); name.textContent = a.name;
      const desc = document.createElement("div"); desc.className = "desc";
      desc.textContent = t(a.kind === "helper" ? "idle_helper_hint" : "idle_user_hint");
      left.append(name, desc);
      const size = document.createElement("div"); size.className = "size";
      size.textContent = L.formatBytes(a.ram_bytes);
      row.append(left, size); box.appendChild(row);
    }
  }
  $("btn-close-helpers").disabled = idleHelpers.length === 0;
}
$("btn-autocare").addEventListener("click", async () => {
  const result = $("autocare-result");
  if (!invoke) { result.textContent = t("preview_note"); return; }
  $("btn-autocare").disabled = true;
  try {
    renderAutoCare(await invoke("autocare_set", { enabled: !autocareOn }));
    result.textContent = ""; result.className = "result";
  } catch (e) { result.textContent = t("error_prefix") + e; result.className = "result err"; }
  $("btn-autocare").disabled = false;
});
$("btn-close-helpers").addEventListener("click", async () => {
  if (!invoke || !idleHelpers.length) return;
  const result = $("autocare-result");
  $("btn-close-helpers").disabled = true;
  try {
    const targets = idleHelpers.map((a) => ({ pid: a.pid, name: a.name }));
    const closed = await invoke("close_helpers", { targets });
    result.className = "result ok";
    result.textContent = closed + " " + t("helpers_closed");
    await refreshAutoCare();
  } catch (e) { result.textContent = t("error_prefix") + e; result.className = "result err"; }
});

/* ---------- Smart Clean: scan (preview) then one Clean button ---------- */
let lastScan = null;
$("btn-scan").addEventListener("click", async () => {
  const box = $("clean-preview"), result = $("clean-result");
  result.textContent = ""; result.className = "result";
  if (!invoke) { box.innerHTML = ""; box.textContent = t("preview_note"); return; }
  $("btn-scan").disabled = true; $("btn-scan").textContent = t("scanning");
  try {
    lastScan = await invoke("scan_clean");
    renderScan(lastScan);
    $("btn-clean").disabled = !(lastScan.total_bytes > 0);
  } catch (e) { result.textContent = t("error_prefix") + e; result.className = "result err"; }
  $("btn-scan").disabled = false; $("btn-scan").textContent = t("scan");
});
function renderScan(scan) {
  const box = $("clean-preview"); box.innerHTML = "";
  const rows = scan.categories.filter((c) => c.bytes > 0);
  if (!rows.length) { box.textContent = t("nothing_to_clean"); return; }
  for (const c of rows) {
    const row = document.createElement("div"); row.className = "clean-row";
    const left = document.createElement("div");
    const name = document.createElement("div"); name.textContent = lang === "ur" ? c.label_ur : c.label_en;
    const desc = document.createElement("div"); desc.className = "desc";
    desc.textContent = (lang === "ur" ? c.desc_ur : c.desc_en) + " · " + c.files + " " + t("files_removed").split(" ")[0];
    left.append(name, desc);
    const size = document.createElement("div"); size.className = "size"; size.textContent = L.formatBytes(c.bytes);
    row.append(left, size); box.appendChild(row);
  }
  const total = document.createElement("div"); total.className = "clean-row";
  total.innerHTML = "<strong></strong><span class='size'></span>";
  total.querySelector("strong").textContent = t("total_found");
  total.querySelector(".size").textContent = L.formatBytes(scan.total_bytes);
  box.appendChild(total);
}
$("btn-clean").addEventListener("click", async () => {
  if (!invoke || !lastScan) return;
  const result = $("clean-result");
  $("btn-clean").disabled = true; $("btn-clean").textContent = t("cleaning");
  try {
    const ids = lastScan.categories.filter((c) => c.bytes > 0).map((c) => c.id);
    const r = await invoke("run_clean", { categories: ids });
    result.className = "result ok";
    result.textContent = t("freed") + " " + L.formatBytes(r.bytes_freed) + " · " +
      r.files_removed + " " + t("files_removed") +
      (r.files_skipped ? " · " + r.files_skipped + " " + t("skipped") : "") +
      (r.retrim_done ? " " + t("retrim_done") : "");
    lastScan = null;
    $("clean-preview").textContent = t("clean_press_scan");
  } catch (e) { result.textContent = t("error_prefix") + e; result.className = "result err"; }
  $("btn-clean").textContent = t("clean_now");
});

/* ---------- Focus Mode: one toggle ---------- */
let focusOn = false;
async function refreshFocus() {
  if (!invoke) return;
  try { renderFocus(await invoke("focus_status")); } catch (_) { /* status stays */ }
}
function renderFocus(s) {
  focusOn = !!s.active;
  $("focus-dot").classList.toggle("on", focusOn);
  $("focus-status").textContent = focusOn ? t("focus_on") : t("focus_off");
  $("btn-focus").textContent = focusOn ? t("focus_stop") : t("focus_start");
  $("focus-detail").textContent = focusOn
    ? (s.paused_services && s.paused_services.length
        ? t("focus_paused") + ": " + s.paused_services.join(", ") : t("focus_none"))
    : "";
}
$("btn-focus").addEventListener("click", async () => {
  const result = $("focus-result");
  if (!invoke) { result.textContent = t("preview_note"); return; }
  $("btn-focus").disabled = true;
  try {
    renderFocus(await invoke(focusOn ? "focus_stop" : "focus_start"));
    result.textContent = ""; result.className = "result";
  } catch (e) { result.textContent = t("error_prefix") + e; result.className = "result err"; }
  $("btn-focus").disabled = false;
});

/* ---------- Screen Time ---------- */
async function loadScreenTime() {
  const box = $("screen-list");
  if (!invoke) { box.textContent = t("screen_preview"); return; }
  try {
    const days = await invoke("get_screen_time", { days: 7 });
    box.innerHTML = "";
    if (!days.length) { box.textContent = t("screen_none"); return; }
    for (const d of days) {
      const row = document.createElement("div"); row.className = "day-row";
      const a = document.createElement("span"); a.textContent = d.date;
      const b = document.createElement("strong");
      b.textContent = Math.floor(d.minutes / 60) + "h " + (d.minutes % 60) + "m";
      row.append(a, b); box.appendChild(row);
    }
  } catch (e) { box.textContent = t("error_prefix") + e; }
}

/* ---------- Settings ---------- */
async function loadAiStatus() {
  if (!invoke) { $("ai-status").textContent = t("ai_offline"); return; }
  try {
    const s = await invoke("ai_status");
    $("ai-status").textContent = s.configured ? t("ai_online") : t("ai_offline");
  } catch (_) { $("ai-status").textContent = t("ai_offline"); }
}

/* ---------- Boot ---------- */
applyTheme(localStorage.getItem("apex_theme") || "light", false);
applyLang();
refreshMetrics();
refreshBattery();
refreshAutoCare();
refreshFocus();
setInterval(refreshMetrics, 2000);
setInterval(refreshBattery, 30000);
setInterval(refreshAutoCare, 15000);
