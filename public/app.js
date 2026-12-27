// Apex Windows Optimizer Pro - Master Client Engine
const API_BASE = '';

// Comprehensive Bilingual Dictionary (English & Urdu)
const I18N = {
  en: {
    // Navigation
    nav_dashboard: "Dashboard",
    nav_screentime: "Screen Time",
    nav_memory: "Memory Engine",
    nav_storage: "Storage Vault",
    nav_network: "Network & Ping",
    nav_gaming: "Game Booster",
    nav_tweaks: "System Tweaks",
    nav_power: "Power & Battery",
    nav_autopilot: "Auto-Pilot",
    nav_utilities: "Desktop Utilities",
    guard_active: "System Guard Active",
    guard_desc: "Auto-RAM & Storage Shield",

    // Header Actions
    btn_refresh: "Refresh",
    btn_quick_flush: "Quick Flush RAM",
    lang_btn: "اردو (Urdu)",

    // Header Titles per Tab
    title_dashboard: "System Dashboard",
    sub_dashboard: "Real-time hardware telemetry and background maintenance",
    title_screentime: "Screen Time & App Usage",
    sub_screentime: "Daily activity graphs, 24-hour timeline, and per-app focus breakdown",
    title_memory: "Memory Engine",
    sub_memory: "Working-set optimization, cache flushing, and process management",
    title_storage: "Storage Vault",
    sub_storage: "System junk removal, hibernation footprint management, and SSD ReTrim",
    title_network: "Network & Ping Optimizer",
    sub_network: "DNS resolver cache flush and internet latency stabilizer",
    title_gaming: "Game Booster Suite",
    sub_gaming: "High performance priority and non-essential background service suspension",
    title_tweaks: "System Snappiness & Kernel Tweaks",
    sub_tweaks: "Windows reverse-engineered latency reduction and graphics optimization",
    title_power: "Power & Battery Guard",
    sub_power: "Processor clock profiles and safe swell voltage prevention",
    title_autopilot: "Auto-Pilot Rules",
    sub_autopilot: "Autonomous background watchdog and system event logs",
    title_utilities: "Custom Desktop Utilities Suite",
    sub_utilities: "One-click critical backups, deep cache purge, and instant developer environment setup",

    // Utilities Tab
    util_backup_title: "One-Click Critical Backup",
    util_backup_what: "Safely archives your Desktop, Documents, Code projects, and Chrome Bookmarks to a timestamped backup folder.",
    util_backup_why: "Guarantees you never lose valuable work, source code, or browser settings if something goes wrong.",
    btn_start_backup: "💾 Run One-Click Backup",

    util_clean_title: "Deep Cache & Junk Purger",
    util_clean_what: "Wipes Windows Temp, Windows Update download cache, Thumbnail DB, Chrome cache, and DNS cache.",
    util_clean_why: "Reclaims gigabytes of trapped disk space and eliminates mysterious system slowdowns and browser lags.",
    btn_start_clean: "🧹 Deep Purge All Caches",

    util_dev_title: "Developer Environment One-Click Setup",
    util_dev_what: "Checks Git, Node.js, Python, and unlocks PowerShell script execution policies and developer symlink permissions.",
    util_dev_why: "Sets up your laptop as an optimized coding workstation in seconds without confusing manual setups.",
    btn_start_dev: "🚀 Setup Developer Environment",

    util_rescue_title: "Desktop & Network Rescue Tools",
    util_rescue_what: "Instant recovery tools for stuck Windows Explorer shells, frozen taskbars, and dropped network connections.",
    util_rescue_why: "Fixes UI freezes and restores internet access without needing to reboot your computer.",
    btn_restart_exp: "🔄 Restart Windows Explorer",
    btn_reset_net: "🌐 Reset Network & DNS",

    // Dashboard
    hyper_title: "Master Hyper-Boost Mode",
    hyper_desc: "Instantly cleans up trapped RAM, stops background bloat apps, and gives your PC maximum speed in 1 second.",
    btn_hyper: "⚡ ENGAGE HYPER BOOST",
    card_cpu_title: "Processor (CPU)",
    card_ram_title: "Physical Memory (RAM)",
    card_disk_title: "Primary Drive (C:)",
    card_battery_title: "Battery & Power",

    // Brief Labels
    lbl_what: "What it does",
    lbl_why: "Why click",

    // Memory Tab
    mem_trimmer_title: "Working-Set Memory Flush",
    tag_safe: "100% Safe",
    mem_trimmer_what: "Frees up unused memory trapped by background apps without closing any of your open windows.",
    mem_trimmer_why: "Instantly frees 1 to 2 GB of RAM to speed up lagging programs and games.",
    btn_deep_ram: "Flush RAM Across All Processes",

    mem_bloat_title: "Background Bloat Terminator",
    tag_power: "Power Saver",
    mem_bloat_what: "Stops hidden background tasks (Phone Link, Bing Wallpaper, CrossDevice, Copilot hub).",
    mem_bloat_why: "Saves ~300 to 500 MB RAM and prevents CPU wakeups to make your laptop run cooler.",
    btn_kill_bloat: "Terminate Background Bloat",

    llm_title: "LLM & Developer Max Power Mode",
    llm_what: "Shuts down idle WSL virtualization (vmmemWSL), pauses Search/SysMain indexing, and deep-flushes working sets.",
    llm_why: "Reclaims 1.5–3 GB RAM for local AI models, Dockerless builds, compilers, and heavy IDEs.",
    btn_llm_max: "🚀 Engage LLM Max Mode",
    btn_restore_services: "Restore Background Services",

    // Storage Tab
    stor_junk_title: "Cleanable Junk Purger",
    btn_scan: "Scan",
    stor_junk_what: "Clears old Windows Update cache, temp files, and error crash dumps.",
    stor_junk_why: "Reclaims gigabytes of free space on Drive C: without touching your personal files.",
    btn_purge: "Purge System Junk",

    stor_trim_title: "Solid State Drive (SSD) ReTrim",
    tag_ssd: "Hardware TRIM",
    stor_trim_sub: "Wear-leveling optimization for SSD",
    stor_trim_what: "Sends native TRIM commands to the SSD controller to wipe dirty erased blocks.",
    stor_trim_why: "Maintains maximum read/write file speeds and extends SSD hardware lifespan.",
    btn_trim: "Run SSD ReTrim",

    stor_hiber_title: "Hibernation Storage Management (hiberfil.sys)",
    stor_hiber_what: "Windows reserves disk space for hibernation matching your RAM. Reduced mode keeps Fast Startup.",
    stor_hiber_why: "Saves ~50% to 100% of hiberfil.sys SSD space instantly (requires Administrator).",
    btn_hiber_reduced: "Reduced Mode (~50% Smaller)",
    btn_hiber_off: "Disable (100% Freed)",
    btn_hiber_full: "Standard Full Mode",

    // Network Tab
    net_title: "DNS & Network Latency Purge",
    tag_fast_net: "Low Latency",
    net_what: "Flushes corrupted DNS domain cache and resets Windows network socket routing.",
    net_why: "Fixes website loading hang-ups, reduces ping spikes in games, and refreshes connection speed.",
    btn_flush_dns: "Flush DNS & Reset Network Cache",

    // Game Booster Tab
    game_title: "Ultra Gaming Boost Mode",
    tag_max_fps: "Max FPS",
    game_what: "Frees RAM, halts print spooler and telemetry services, and sets High Performance power plan.",
    game_why: "Stops micro-stuttering, stabilizes frame rates, and directs all CPU threads to your game.",
    btn_engage_game: "🎮 ENGAGE GAME BOOST",
    btn_restore_std: "Restore Normal Desktop Mode",

    // System Tweaks Tab (Reverse Engineered)
    tweak_snap_title: "Instant UI Responsiveness (Zero Menu Delay)",
    tag_instant: "Zero Latency",
    tweak_snap_what: "Reduces Windows hardcoded menu delay from 400ms down to 20ms and disables animation transition lag.",
    tweak_snap_why: "Right-click context menus, taskbar popups, and app windows snap open with instant tactile speed.",
    btn_tweak_snap: "⚡ Engage Instant UI Snappiness",
    tweak_tcp_title: "TCP Network Stack Tuning",
    tweak_tcp_what: "Disables legacy heuristics and optimizes TCP window auto-tuning.",
    tweak_tcp_why: "Reduces ping jitter in games and speeds up web download handshakes.",
    btn_tweak_tcp: "Optimize TCP Network Stack",
    tweak_trans_title: "GPU VRAM Transparency Saver",
    tweak_trans_what: "Toggles DWM acrylic blur transparency on taskbar and windows.",
    tweak_trans_why: "Saves ~150 MB of GPU video memory and stops integrated GPU thermal throttling.",
    btn_tweak_trans: "Toggle Transparency Mode",

    // Power Tab
    pwr_title: "Hardware Performance Profiles",
    pwr_what: "Adjusts CPU processor clock throttling and cooling fan behavior for optimal performance.",
    pwr_why: "Choose High Performance for speed, or Balanced/Saver to keep your laptop cool and quiet.",
    btn_pwr_high: "⚡ High Performance (Full Clock Speed)",
    btn_pwr_balanced: "⚖️ Balanced (Intelligent Clock Scaling)",
    btn_pwr_saver: "🔋 Power Saver (Cool & Quiet)",

    bat_title: "Battery Swell Prevention (85% Safe Cap)",
    bat_what: "Warns you with an audible desktop notification when your battery charges to 85%.",
    bat_why: "Stops lithium pouch cell gas buildup so your battery never expands, swells, or degrades.",
    tag_swell_active: "Safe Swell Guard Active",

    // Auto-Pilot
    auto_title: "Autonomous Background Rules",
    tag_active_watchdog: "Watchdog 2m",
    auto_what: "Runs silently in background to automatically clean RAM and storage whenever needed.",
    auto_why: "Zero manual work. Your laptop stays fast 24/7 without opening this app constantly.",
    auto_ram_title: "Auto-Flush RAM at High Load",
    auto_ram_sub: "Trims inactive memory automatically when usage crosses threshold",
    auto_stor_title: "Automated Temp Junk Sweeper",
    auto_stor_sub: "Cleans expired temporary files and update cache every 6 hours",
    auto_bat_title: "85% Battery Safe Cap Alert",
    auto_bat_sub: "Notifies when battery charges to safe ceiling to prevent cell swelling",
    logs_title: "Engine Activity Logs",
    st_idle_lbl: "Idle pause:",
    st_sync_logs: "Sync Logs",
    st_export_csv: "Export CSV",
    st_r_today: "Today",
    st_r_all: "All",
    st_apply: "Apply",
    st_kpi_total: "Total Screen Time",
    st_kpi_avg: "Daily Average",
    st_kpi_peak: "Peak Day",
    st_kpi_topapp: "Top Tracked App",
    st_chart_title: "Daily Screen Time Trend",
    st_m_on: "Screen-On",
    st_m_awake: "Awake",
    st_m_off: "Idle",
    st_m_sleep: "Sleep",
    st_c_bars: "Bars",
    st_c_line: "Line",
    st_c_stack: "Stacked",
    st_sessions_title: "Active Sessions",
    st_weekday_title: "Weekly Rhythm",
    st_weekday_sub: "Average screen-on time by day of week",
    st_apps_title: "App Usage Breakdown",
    st_scope_range: "Selected Range",
    st_scope_day: "Selected Day",
    st_clear_apps: "Clear",
    st_toggle_detailed: "Detailed",
    st_vivo_screen_time: "Screen time",
    st_vivo_daily_avg: "7d Avg",
    st_vivo_sessions: "Sessions",
    st_vivo_switches: "Switches",
    st_vivo_week_title: "This week",
    st_vivo_apps_title: "App activity",
    st_vivo_see_details: "Detailed →",
    st_rec_title: "Daily Target & All-Time Records",
    st_rec_low: "All-Time Low",
    st_rec_high: "All-Time High",
    st_rec_target: "Daily Target"
  },
  ur: {
    // Navigation
    nav_dashboard: "ڈیش بورڈ",
    nav_screentime: "اسکرین ٹائم",
    nav_memory: "میموری اور ریم",
    nav_storage: "اسٹوریج والٹ",
    nav_network: "نیٹ ورک اور پنگ",
    nav_gaming: "گیم بوسٹر",
    nav_tweaks: "سسٹم ٹویکس",
    nav_power: "پاور اور بیٹری",
    nav_autopilot: "آٹو پائلٹ",
    nav_utilities: "ڈیسک ٹاپ یوٹیلیٹیز",
    guard_active: "سسٹم گارڈ فعال ہے",
    guard_desc: "خودکار ریم اور اسٹوریج شیلڈ",

    // Header Actions
    btn_refresh: "ریفریش",
    btn_quick_flush: "فوری ریم خالی کریں",
    lang_btn: "English (انگریزی)",

    // Header Titles per Tab
    title_dashboard: "سسٹم ڈیش بورڈ",
    sub_dashboard: "ہارڈ ویئر کی لائیو معلومات اور بیک گراؤنڈ مینٹیننس",
    title_screentime: "اسکرین ٹائم اور ایپ استعمال",
    sub_screentime: "روزانہ گراف، 24 گھنٹے کی ٹائم لائن اور ہر ایپ کا استعمال",
    st_toggle_detailed: "تفصیلی",
    st_vivo_screen_time: "اسکرین ٹائم",
    st_vivo_daily_avg: "7 دن اوسط",
    st_vivo_sessions: "سیشنز",
    st_vivo_switches: "ایپ سوئچ",
    st_vivo_week_title: "اس ہفتے",
    st_vivo_apps_title: "ایپ استعمال",
    st_vivo_see_details: "تفصیلی ←",
    st_rec_title: "روزانہ ہدف اور پوری ہسٹری کا ریکارڈ",
    st_rec_low: "سب سے کم دن",
    st_rec_high: "سب سے زیادہ دن",
    st_rec_target: "روزانہ ہدف",
    title_memory: "ریم اور میموری انجن",
    sub_memory: "فالتو ریم خالی کریں اور بیک گراؤنڈ پروسیسز روکیں",
    title_storage: "اسٹوریج والٹ",
    sub_storage: "فالتو جنک فائلیں صاف کریں اور ایس ایس ڈی کو تیز رکھیں",
    title_network: "نیٹ ورک اور پنگ آپٹیمائزر",
    sub_network: "انٹرنیٹ کیشے صاف کریں اور گیمز میں پنگ مستحکم کریں",
    title_gaming: "گیم بوسٹر موڈ",
    sub_gaming: "گیمنگ کے لیے زیادہ سے زیادہ ایف پی ایس اور اسپیڈ",
    title_tweaks: "سسٹم اسپیڈ اور کرنل اصلاحات",
    sub_tweaks: "ونڈوز لیٹنسی کا خاتمہ اور گرافکس میموری کی بچت",
    title_power: "پاور اور بیٹری گارڈ",
    sub_power: "پاور پلانز اور 85 فیصد بیٹری حفاظت الرٹ",
    title_autopilot: "آٹو پائلٹ قوانین",
    sub_autopilot: "خودکار بیک گراؤنڈ واچ ڈاگ اور سرگرمی لاگز",
    title_utilities: "ڈیسک ٹاپ یوٹیلیٹیز سوٹ",
    sub_utilities: "ایک کلک بیک اپ، ڈیپ کیشے صفائی اور ڈیولپر سیٹ اپ",

    // Utilities Tab
    util_backup_title: "ون کلک کریٹیکل بیک اپ",
    util_backup_what: "آپ کے ڈیسک ٹاپ، ڈاکیومنٹس اور کروم بُک مارکس کا محفوظ بیک اپ بناتا ہے۔",
    util_backup_why: "اہم کام، کوڈ اور براؤزر سیٹنگز کو کسی بھی مسئلے سے محفوظ رکھتا ہے۔",
    btn_start_backup: "💾 ون کلک بیک اپ چلائیں",

    util_clean_title: "ڈیپ کیشے اور جنک کلینر",
    util_clean_what: "ونڈوز ٹیمپ، اپڈیٹ کیشے، تھمب نیل، کروم کیشے اور ڈی این ایس صاف کرتا ہے۔",
    util_clean_why: "جگہ خالی کرتا ہے اور براؤزر و سسٹم کی سستی کو ختم کرتا ہے۔",
    btn_start_clean: "🧹 تمام کیشے صاف کریں",

    util_dev_title: "ڈیولپر انوائرمنٹ ون کلک سیٹ اپ",
    util_dev_what: "Git، Node.js، Python چیک کرتا ہے اور پاور شیل اسکرپٹ پالیسی فعال کرتا ہے۔",
    util_dev_why: "چند سیکنڈز میں کوڈنگ کے لیے لیپ ٹاپ کو مکمل طور پر تیار کرتا ہے۔",
    btn_start_dev: "🚀 ڈیولپر انوائرمنٹ سیٹ اپ کریں",

    util_rescue_title: "ڈیسک ٹاپ اور نیٹ ورک ریسکیو ٹولز",
    util_rescue_what: "اٹکے ہوئے ونڈوز ایکسپلورر اور خراب نیٹ ورک کنکشن کو فوری بحال کرتا ہے۔",
    util_rescue_why: "کمپیوٹر ری اسٹارٹ کیے بغیر سسٹم اور انٹرنیٹ بحال کرتا ہے۔",
    btn_restart_exp: "🔄 ونڈوز ایکسپلورر ری اسٹارٹ کریں",
    btn_reset_net: "🌐 نیٹ ورک اور ڈی این ایس ری سیٹ کریں",

    // Dashboard
    hyper_title: "ماسٹر ہائپر بوسٹ موڈ",
    hyper_desc: "بغیر کسی ایپ کو بند کیے ریم خالی کرتا ہے، فالتو پراسیسز روکتا ہے اور پی سی کو فوری فل اسپیڈ دیتا ہے۔",
    btn_hyper: "⚡ ہائپر بوسٹ شروع کریں",
    card_cpu_title: "پروسیسر (سی پی یو)",
    card_ram_title: "فزیکل میموری (ریم)",
    card_disk_title: "پرائمری ڈرائیو (C:)",
    card_battery_title: "بیٹری اور چارجنگ",

    // Brief Labels
    lbl_what: "یہ کیا کرتا ہے",
    lbl_why: "فائدہ",

    // Memory Tab
    mem_trimmer_title: "ورکنگ سیٹ ریم فلیش",
    tag_safe: "100٪ محفوظ",
    mem_trimmer_what: "بغیر کسی کھلی ونڈو یا ایپ کو بند کیے، فالتو اور ضائع ہونے والی ریم فوری واپس لے لیتا ہے۔",
    mem_trimmer_why: "لیپ ٹاپ کی 1 سے 2 جی بی ریم فوری خالی ہو کر سست ایپس کو تیز کرتی ہے۔",
    btn_deep_ram: "تمام ایپس کی ریم خالی کریں",

    mem_bloat_title: "بیک گراؤنڈ بلوٹ ٹرمینیٹر",
    tag_power: "بیٹری سیور",
    mem_bloat_what: "خفیہ بیک گراؤنڈ پراسیسز (جیسے فون لنک، بنگ وال پیپر، کو پائلٹ) کو بند کرتا ہے۔",
    mem_bloat_why: "300 سے 500 ایم بی ریم بچاتا ہے اور لیپ ٹاپ کو ٹھنڈا رکھتا ہے۔",
    btn_kill_bloat: "بیک گراؤنڈ بلوٹ بند کریں",

    llm_title: "ایل ایل ایم اور ڈیولپر میکس پاور موڈ",
    llm_what: "غیر ضروری WSL ورچوئلائزیشن بند کرتا ہے، سرچ/SysMain سروسز روکتا ہے اور گہری ریم صفائی کرتا ہے۔",
    llm_why: "لوکل AI ماڈلز اور بھاری IDEs کے لیے 1.5 سے 3 جی بی تک ریم فوری خالی کرتا ہے۔",
    btn_llm_max: "🚀 ایل ایل ایم میکس موڈ فعال کریں",
    btn_restore_services: "بیک گراؤنڈ سروسز بحال کریں",

    // Storage Tab
    stor_junk_title: "فالتو جنک فائل کلینر",
    btn_scan: "اسکین کریں",
    stor_junk_what: "پرانی ونڈوز اپڈیٹ فائلیں، ٹیمپریری کیشے اور کریش ڈمپس صاف کرتا ہے۔",
    stor_junk_why: "آپ کے ضروری ڈیٹا کو چھیڑے بغیر ڈرائیو C میں کئی جی بی خالی جگہ بناتا ہے۔",
    btn_purge: "سسٹم جنک ڈیلیٹ کریں",

    stor_trim_title: "ایس ایس ڈی (SSD) ری ٹرم",
    tag_ssd: "ہارڈ ویئر ٹرم",
    stor_trim_sub: "ایس ایس ڈی کی زندگی اور اسپیڈ بڑھائیں",
    stor_trim_what: "ایس ایس ڈی کے ڈیلیٹ شدہ بلاکس کو صاف کرنے کے لیے نیٹو ٹرم کمانڈ بھیجتا ہے۔",
    stor_trim_why: "فائل کاپی اور گیم لوڈنگ اسپیڈ کو ہمیشہ تیز رکھتا ہے۔",
    btn_trim: "ایس ایس ڈی ری ٹرم چلائیں",

    stor_hiber_title: "ہائبرنیشن سائز کنٹرول (hiberfil.sys)",
    stor_hiber_what: "ونڈوز ریم کے برابر جگہ ہائبرنیشن کے لیے محفوظ رکھتی ہے۔ ریڈیوسڈ موڈ فاسٹ اسٹارٹ اپ کو برقرار رکھتا ہے۔",
    stor_hiber_why: "ایس ایس ڈی کی 50% سے 100% ہائبرنیشن جگہ بچاتا ہے (ایڈمنسٹریٹر درکار)۔",
    btn_hiber_reduced: "ریڈیوسڈ موڈ (~50% بچائیں)",
    btn_hiber_off: "ہائبرنیشن بند کریں (100% خالی)",
    btn_hiber_full: "فل اسٹینڈرڈ موڈ",

    // Network Tab
    net_title: "ڈی این ایس اور نیٹ ورک پنگ فلیش",
    tag_fast_net: "کم پنگ",
    net_what: "انٹرنیٹ ڈی این ایس کیشے صاف کرتا ہے اور ونڈوز ساکٹ روٹنگ کو ری سیٹ کرتا ہے۔",
    net_why: "ویب سائٹس کے اٹکنے اور گیمز میں پنگ ہائی ہونے کے مسائل کو فوری حل کرتا ہے۔",
    btn_flush_dns: "ڈی این ایس صاف کریں",

    // Game Booster Tab
    game_title: "الٹرا گیمنگ بوسٹ موڈ",
    tag_max_fps: "میکس ایف پی ایس",
    game_what: "ریم خالی کرتا ہے، فالتو پرنٹر اور ٹیلی میٹری سروسز کو روک کر ہائی پرفارمنس لگاتا ہے۔",
    game_why: "گیمز میں لیگ اور جھٹکے ختم کرتا ہے اور مستحکم فریم ریٹ فراہم کرتا ہے۔",
    btn_engage_game: "🎮 گیم بوسٹ آن کریں",
    btn_restore_std: "نارمل ڈیسک ٹاپ موڈ بحال کریں",

    // System Tweaks Tab (Reverse Engineered)
    tweak_snap_title: "فوری ونڈوز ریسپانس (زیرو مینو ڈیلے)",
    tag_instant: "زیرو تاخیر",
    tweak_snap_what: "ونڈوز کے 400 ملی سیکنڈ مینو ڈیلے کو کم کر کے 20ms کرتا ہے اور اینیمیشنز کی سستی ختم کرتا ہے۔",
    tweak_snap_why: "رائٹ کلک، اسٹارٹ مینو اور فولڈرز بغیر کسی تاخیر کے پلک جھپکتے کھلتے ہیں۔",
    btn_tweak_snap: "⚡ فوری ونڈوز رسپانس فعال کریں",
    tweak_tcp_title: "ٹی سی پی نیٹ ورک ٹیوننگ",
    tweak_tcp_what: "پرانے نیٹ ورک ہیورسٹکس بند کر کے ٹی سی پی آٹو ٹیوننگ سیٹ کرتا ہے۔",
    tweak_tcp_why: "گیمز میں پنگ اتار چڑھاؤ کو روکتا ہے اور انٹرنیٹ کنکشن مستحکم کرتا ہے۔",
    btn_tweak_tcp: "ٹی سی پی اسٹیک ٹیون کریں",
    tweak_trans_title: "جی پی یو ٹرانسپیرنسی سیور",
    tweak_trans_what: "ٹاسک بار اور ونڈوز کے دھندلے شیشے (Blur) کا اثر آن/آف کرتا ہے۔",
    tweak_trans_why: "جی پی یو ویڈیو میموری (VRAM) بچاتا ہے اور ہیٹنگ کم کرتا ہے۔",
    btn_tweak_trans: "ٹرانسپیرنسی تبدیل کریں",

    // Power Tab
    pwr_title: "ہارڈ ویئر پرفارمنس پروفائلز",
    pwr_what: "سی پی یو پروسیسر کی کلاک اسپیڈ اور کولنگ فین کو ایڈجسٹ کرتا ہے۔",
    pwr_why: "گیمنگ کے لیے ہائی اسپیڈ، یا بیٹری کے لیے کول اور پرسکون موڈ منتخب کریں۔",
    btn_pwr_high: "⚡ ہائی پرفارمنس (فل کلاک اسپیڈ)",
    btn_pwr_balanced: "⚖️ متوازن (بیلنسڈ موڈ)",
    btn_pwr_saver: "🔋 پاور سیور (ٹھنڈا اور بیٹری فرینڈلی)",

    bat_title: "بیٹری حفاظت اور پھولنے سے بچاؤ (85٪ الرٹ)",
    bat_what: "بیٹری 85 فیصد چارج ہونے پر آپ کو الرٹ دیتا ہے تاکہ چارجر نکال سکیں۔",
    bat_why: "لیتھیم بیٹری میں گیس بننے اور اس کے پھولنے کے نقصان سے مکمل محفوظ رکھتا ہے۔",
    tag_swell_active: "بیٹری گارڈ فعال ہے",

    // Auto-Pilot
    auto_title: "خودکار آٹو پائلٹ رولز",
    tag_active_watchdog: "واچ ڈاگ 2 منٹ",
    auto_what: "پس منظر میں خاموشی سے چلتا ہے اور ریم اور اسٹوریج کو خود بخود صاف رکھتا ہے۔",
    auto_why: "کسی دستی کام کی ضرورت نہیں، آپ کا لیپ ٹاپ ہمیشہ تیز رہتا ہے۔",
    auto_ram_title: "ہائی لوڈ پر ریم خودکار خالی کریں",
    auto_ram_sub: "جب ریم ایک حد سے زیادہ استعمال ہو تو فالتو کیشے خود صاف ہو جاتی ہے",
    auto_stor_title: "خودکار روزانہ کیشے صفائی",
    auto_stor_sub: "ہر 6 گھنٹے بعد عارضی جنک فائلیں خود صاف کر دی جاتی ہیں",
    auto_bat_title: "85 فیصد بیٹری محفوظ چارج الرٹ",
    auto_bat_sub: "بیٹری 85 فیصد ہونے پر یاد دہانی دیتا ہے تاکہ بیٹری خراب نہ ہو",
    logs_title: "انجن سرگرمی لاگز"
  }
};

// Current active language
let currentLang = localStorage.getItem('apex_lang') || 'en';
let currentTab = 'dashboard';
let isActionRunning = false;

// -------------------------------------------------------------
// Language Switcher Function
// -------------------------------------------------------------
function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('apex_lang', lang);

  // Set HTML direction
  document.documentElement.dir = (lang === 'ur') ? 'rtl' : 'ltr';
  document.documentElement.lang = lang;

  // Toggle button text
  const langBtnText = document.getElementById('lang-btn-text');
  if (langBtnText) {
    langBtnText.textContent = I18N[lang].lang_btn;
  }

  // Update brand sub
  const brandSub = document.getElementById('brand-sub');
  if (brandSub) {
    brandSub.textContent = (lang === 'ur') ? 'ونڈوز آپٹیمائزر' : 'Windows Optimizer';
  }

  // Update all elements with data-i18n
  const elements = document.querySelectorAll('[data-i18n]');
  elements.forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (I18N[lang][key]) {
      el.textContent = I18N[lang][key];
    }
  });

  // Update header title & subtitle
  updateHeaderTitle();

  // Re-sync theme button label
  const themeBtnText = document.getElementById('theme-btn-text');
  if (themeBtnText) {
    const isDark = (document.documentElement.getAttribute('data-theme') === 'dark');
    themeBtnText.textContent = isDark ? 
      ((lang === 'ur') ? 'لائٹ موڈ' : 'Light Mode') : 
      ((lang === 'ur') ? 'ڈارک موڈ' : 'Dark Mode');
  }
}

function updateHeaderTitle() {
  const pageTitle = document.getElementById('page-title');
  const pageSubtitle = document.getElementById('page-subtitle');
  const dict = I18N[currentLang];

  const titleKey = `title_${currentTab}`;
  const subKey = `sub_${currentTab}`;

  if (pageTitle && dict[titleKey]) pageTitle.textContent = dict[titleKey];
  if (pageSubtitle && dict[subKey]) pageSubtitle.textContent = dict[subKey];
}

// -------------------------------------------------------------
// Toast Notification
// -------------------------------------------------------------
function showToast(message, isError = false) {
  const toast = document.getElementById('toast-message');
  const text = document.getElementById('toast-text');
  
  text.textContent = message;
  toast.style.borderColor = isError ? 'var(--danger)' : 'var(--primary)';
  
  const icon = toast.querySelector('svg');
  if (icon) {
    icon.setAttribute('stroke', isError ? '#EF4444' : '#10B981');
  }

  toast.classList.add('show');
  clearTimeout(toast._timeout);
  toast._timeout = setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}

// -------------------------------------------------------------
// Navigation / Tab Switching
// -------------------------------------------------------------
function initNavigation() {
  const navItems = document.querySelectorAll('.nav-item');
  const tabContents = document.querySelectorAll('.tab-content');

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      const tabId = item.getAttribute('data-tab');
      if (!tabId) return;

      currentTab = tabId;
      navItems.forEach(n => n.classList.remove('active'));
      tabContents.forEach(t => t.classList.remove('active'));

      item.classList.add('active');
      const targetContent = document.getElementById(`tab-${tabId}`);
      if (targetContent) {
        targetContent.classList.add('active');
      }

      updateHeaderTitle();

      if (tabId === 'autopilot') {
        fetchLogs();
      }

      if (tabId === 'utilities') {
        fetchDevTools();
      }

      if (tabId === 'screentime') {
        loadScreenTimeOverview();
        pollScreenTimeStatus();
      }
    });
  });
}

// -------------------------------------------------------------
// Telemetry History Buffers & Smooth SVG Visualizers (Images 1, 2, 3 Style)
// -------------------------------------------------------------
const cpuHistory = [];
const ramHistory = [];

function setGaugeArc(arcId, percent) {
  const arc = document.getElementById(arcId);
  if (!arc) return;
  const clamped = Math.max(0, Math.min(100, Number(percent) || 0));
  // Semicircle arc perimeter: pi * 45 = 141.4px
  const offset = 141.4 - (141.4 * (clamped / 100));
  arc.style.strokeDashoffset = offset.toFixed(1);
}

function renderMiniSparkline(lineId, areaId, pts, width, height) {
  const lineEl = document.getElementById(lineId);
  const areaEl = document.getElementById(areaId);
  if (!lineEl || !pts || pts.length < 2) return;

  const n = pts.length;
  const step = width / (n - 1);
  const padTop = 3;
  const padBottom = 3;
  const usableH = height - padTop - padBottom;

  const coords = pts.map((val, i) => {
    const x = (i * step).toFixed(1);
    const clamped = Math.max(0, Math.min(100, val));
    const y = (height - padBottom - (clamped / 100) * usableH).toFixed(1);
    return `${x},${y}`;
  });

  lineEl.setAttribute('points', coords.join(' '));
  if (areaEl) {
    areaEl.setAttribute('points', `0,${height} ${coords.join(' ')} ${width},${height}`);
  }
}

function renderTelemetryStream(cpuPts, ramPts) {
  const width = 600;
  const height = 130;
  const padTop = 16;
  const padBottom = 16;
  const usableH = height - padTop - padBottom;

  function buildSmoothCurve(pts) {
    if (!pts || pts.length < 2) return { lineD: '', areaPoints: '' };
    const n = pts.length;
    const step = width / (n - 1);

    const points = pts.map((val, i) => {
      const clamped = Math.max(0, Math.min(100, val));
      return {
        x: i * step,
        y: height - padBottom - (clamped / 100) * usableH
      };
    });

    let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
    for (let i = 1; i < points.length; i++) {
      const p0 = points[i - 1];
      const p1 = points[i];
      const cpx1 = (p0.x + (p1.x - p0.x) * 0.45).toFixed(1);
      const cpy1 = p0.y.toFixed(1);
      const cpx2 = (p1.x - (p1.x - p0.x) * 0.45).toFixed(1);
      const cpy2 = p1.y.toFixed(1);
      d += ` C ${cpx1} ${cpy1}, ${cpx2} ${cpy2}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
    }

    const areaPts = `0,${height} ` + points.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ') + ` ${width},${height}`;
    return { lineD: d, areaPoints: areaPts };
  }

  const cpuPaths = buildSmoothCurve(cpuPts);
  const ramPaths = buildSmoothCurve(ramPts);

  const cpuLine = document.getElementById('stream-cpu-line');
  const cpuArea = document.getElementById('stream-cpu-area');
  if (cpuLine && cpuPaths.lineD) cpuLine.setAttribute('d', cpuPaths.lineD);
  if (cpuArea && cpuPaths.areaPoints) cpuArea.setAttribute('points', cpuPaths.areaPoints);

  const ramLine = document.getElementById('stream-ram-line');
  const ramArea = document.getElementById('stream-ram-area');
  if (ramLine && ramPaths.lineD) ramLine.setAttribute('d', ramPaths.lineD);
  if (ramArea && ramPaths.areaPoints) ramArea.setAttribute('points', ramPaths.areaPoints);
}

// -------------------------------------------------------------
// Telemetry & Stats Fetcher
// -------------------------------------------------------------
async function updateStats() {
  try {
    const res = await fetch(`${API_BASE}/api/stats`);
    if (!res.ok) throw new Error('Failed to retrieve telemetry');
    const data = await res.json();

    // 1. CPU
    if (data.cpu) {
      const loadVal = data.cpu.load !== undefined ? data.cpu.load : 0;
      const cpuLoadEl = document.getElementById('cpu-load');
      if (cpuLoadEl) cpuLoadEl.textContent = `${loadVal}%`;
      setGaugeArc('cpu-gauge-arc', loadVal);

      const cpuBar = document.getElementById('cpu-bar');
      if (cpuBar) {
        cpuBar.style.width = `${loadVal}%`;
        if (loadVal > 80) cpuBar.style.background = 'var(--danger)';
        else if (loadVal > 50) cpuBar.style.background = 'var(--warning)';
        else cpuBar.style.background = 'var(--primary)';
      }

      if (data.cpu.name) {
        const cpuNameEl = document.getElementById('cpu-name');
        if (cpuNameEl) cpuNameEl.textContent = data.cpu.name;
      }
      const coresStr = (currentLang === 'ur') ? 'کورز' : 'Cores';
      const threadsStr = (currentLang === 'ur') ? 'تھریڈز' : 'Threads';
      const cpuDetEl = document.getElementById('cpu-details');
      if (cpuDetEl) {
        const clockStr = data.cpu.currentClockMhz ? `${data.cpu.currentClockMhz} MHz` : '-- MHz';
        const cacheStr = data.cpu.l3CacheKb ? ` • L3: ${data.cpu.l3CacheKb} KB` : '';
        cpuDetEl.textContent = `${data.cpu.cores} ${coresStr} / ${data.cpu.threads} ${threadsStr} • ${clockStr}${cacheStr}`;
      }

      // Live Graphical Cache & Clock Meters
      const liveClockEl = document.getElementById('cpu-live-clock');
      const clockBarEl = document.getElementById('cpu-clock-bar');
      if (liveClockEl && data.cpu.currentClockMhz) {
        const maxClk = data.cpu.maxClockMhz || data.cpu.currentClockMhz;
        liveClockEl.textContent = `${data.cpu.currentClockMhz} MHz / ${maxClk} MHz`;
        if (clockBarEl && maxClk > 0) {
          const pct = Math.min(100, Math.round((data.cpu.currentClockMhz / maxClk) * 100));
          clockBarEl.style.width = `${pct}%`;
        }
      }
      const l2ValEl = document.getElementById('cpu-l2-val');
      if (l2ValEl && data.cpu.l2CacheKb) l2ValEl.textContent = `${data.cpu.l2CacheKb} KB`;
      const l3ValEl = document.getElementById('cpu-l3-val');
      if (l3ValEl && data.cpu.l3CacheKb) l3ValEl.textContent = `${data.cpu.l3CacheKb} KB (${(data.cpu.l3CacheKb / 1024).toFixed(1).replace(/\.0$/, '')} MB)`;

      if (cpuHistory.length === 0) cpuHistory.push(Number(loadVal));
      cpuHistory.push(Number(loadVal));
      if (cpuHistory.length > 16) cpuHistory.shift();
      renderMiniSparkline('cpu-sparkline-line', 'cpu-sparkline-area', cpuHistory, 200, 32);
    }

    // 2. RAM
    if (data.ram) {
      const ramPctEl = document.getElementById('ram-percent');
      if (ramPctEl) ramPctEl.textContent = `${data.ram.percent}%`;
      setGaugeArc('ram-gauge-arc', data.ram.percent);

      const ramUsedEl = document.getElementById('ram-used-mb');
      if (ramUsedEl) {
        ramUsedEl.textContent = `${data.ram.usedMb.toLocaleString()} / ${data.ram.totalMb.toLocaleString()} MB`;
      }
      const freePct = (100 - data.ram.percent).toFixed(1);
      const freeLbl = (currentLang === 'ur') ? 'دستیاب میموری:' : 'Free Memory:';
      const ramFreeEl = document.getElementById('ram-free-subtext');
      if (ramFreeEl) {
        const spdStr = data.ram.speedMhz ? ` • ${data.ram.speedMhz} MHz` : '';
        ramFreeEl.textContent = `${freeLbl} ${data.ram.freeMb.toLocaleString()} MB (${freePct}%)${spdStr}`;
      }

      const wslBadge = document.getElementById('wsl-status-badge');
      if (wslBadge) {
        wslBadge.textContent = data.ram.wslRunning ? 'WSL: Running' : 'WSL: Idle';
        wslBadge.style.background = data.ram.wslRunning ? '#FEF3C7' : 'var(--success-bg)';
        wslBadge.style.color = data.ram.wslRunning ? '#B45309' : 'var(--success)';
      }

      if (ramHistory.length === 0) ramHistory.push(Number(data.ram.percent));
      ramHistory.push(Number(data.ram.percent));
      if (ramHistory.length > 16) ramHistory.shift();
      renderMiniSparkline('ram-sparkline-line', 'ram-sparkline-area', ramHistory, 200, 32);
    }

    // 3. Disk (C:)
    if (data.disk) {
      const diskPctEl = document.getElementById('disk-percent');
      if (diskPctEl) diskPctEl.textContent = `${data.disk.percent}%`;
      setGaugeArc('disk-gauge-arc', data.disk.percent);

      const freeStr = (currentLang === 'ur') ? 'جی بی خالی' : 'GB Free';
      const diskFreeEl = document.getElementById('disk-free-gb');
      if (diskFreeEl) diskFreeEl.textContent = `${data.disk.freeGb} ${freeStr}`;
      const diskBar = document.getElementById('disk-bar');
      if (diskBar) diskBar.style.width = `${data.disk.percent}%`;
      const totalLbl = (currentLang === 'ur') ? 'کل:' : 'Total:';
      const mediaLbl = data.disk.mediaType || 'Drive';
      const diskDetEl = document.getElementById('disk-details');
      if (diskDetEl) {
        diskDetEl.textContent = `${totalLbl} ${data.disk.totalGb} GB • Free: ${data.disk.freeGb} GB (${mediaLbl})`;
      }
    }

    // 4. Battery
    if (data.battery) {
      const bPct = data.battery.percent !== undefined ? data.battery.percent : 100;
      const battPctEl = document.getElementById('battery-percent');
      if (battPctEl) battPctEl.textContent = `${bPct}%`;
      setGaugeArc('battery-gauge-arc', bPct);

      const bBar = document.getElementById('battery-bar');
      if (bBar) bBar.style.width = `${bPct}%`;
      const statusBadge = document.getElementById('battery-status');
      const isCharging = data.battery.status.toLowerCase().includes('charging') && !data.battery.status.toLowerCase().includes('dis');
      if (statusBadge) {
        if (data.battery.present === false) {
          statusBadge.textContent = currentLang === 'ur' ? '🔌 ڈیسک ٹاپ / اے سی' : '🔌 Desktop / AC';
        } else {
          statusBadge.textContent = isCharging ? (currentLang === 'ur' ? '⚡ چارج ہو رہا ہے' : '⚡ Charging') : (currentLang === 'ur' ? '🔋 بیٹری پر' : '🔋 On Battery');
        }
      }

      const battSub = document.getElementById('battery-health-subtext');
      if (battSub) {
        if (data.battery.present === false) {
          battSub.textContent = currentLang === 'ur' ? 'براہ راست اے سی پاور پر چل رہا ہے' : 'Running on direct AC power';
          battSub.style.color = 'var(--text-muted)';
        } else if (bPct >= 85 && isCharging) {
          battSub.textContent = (currentLang === 'ur') ? '⚠️ 85٪ محفوظ حد مکمل: بیٹری کی حفاظت کے لیے چارجر نکال دیں۔' : '⚠️ Safe 85% Limit Reached: Unplug to protect battery health.';
          battSub.style.color = 'var(--warning)';
        } else {
          battSub.textContent = (currentLang === 'ur') ? 'سیف بیٹری گارڈ: فعال (85٪ الرٹ)' : 'Safe Swell Guard: Active (85% Limit Alert)';
          battSub.style.color = 'var(--text-muted)';
        }
      }
    }

    // 5. GPU, Active Power Plan & Tweaks State
    const gpuBadge = document.getElementById('gpu-badge');
    if (gpuBadge && data.gpu && data.gpu.name) {
      gpuBadge.textContent = data.gpu.name.replace(/\(R\)|\(TM\)/g, '').trim();
    }

    if (data.power && data.power.activePlan && window.updatePowerButtonStyles) {
      window.updatePowerButtonStyles(data.power.activePlan);
    }

    // 6. Dual Telemetry Wave Stream Card
    const lCpu = document.getElementById('legend-cpu-val');
    if (lCpu && data.cpu) lCpu.textContent = `${data.cpu.load}%`;
    const lRam = document.getElementById('legend-ram-val');
    if (lRam && data.ram) lRam.textContent = `${data.ram.percent}%`;
    const lTasks = document.getElementById('legend-tasks-val');
    if (lTasks && data.processes !== undefined) lTasks.textContent = `${data.processes}`;

    renderTelemetryStream(cpuHistory, ramHistory);

  } catch (err) {
    console.warn('Telemetry update error:', err);
  }
}

// -------------------------------------------------------------
// Logs & Activity
// -------------------------------------------------------------
async function fetchLogs() {
  try {
    const res = await fetch(`${API_BASE}/api/autopilot/logs`);
    if (!res.ok) return;
    const data = await res.json();
    const container = document.getElementById('log-container');
    if (data.logs && data.logs.length > 0) {
      container.innerHTML = data.logs.map(l => `<div class="log-entry">${escapeHtml(l)}</div>`).join('');
    }
  } catch (err) {
    console.warn('Logs fetch failed:', err);
  }
}

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// -------------------------------------------------------------
// Action Handlers
// -------------------------------------------------------------
async function performPost(endpoint, body = {}, successMsg = '') {
  if (isActionRunning) return;
  isActionRunning = true;

  try {
    const res = await fetch(`${API_BASE}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    const result = await res.json();
    if (!res.ok || result.success === false) {
      throw new Error(result.message || result.error || 'Operation failed');
    }

    const message = successMsg || result.message || 'Operation executed successfully';
    showToast(message);
    await updateStats();
    await fetchLogs();
    return result;
  } catch (err) {
    showToast(err.message, true);
    await fetchLogs();
    return null;
  } finally {
    isActionRunning = false;
  }
}

async function scanStorage(silent = false) {
  const btnScan = document.getElementById('btn-scan-storage');
  if (btnScan) {
    btnScan.textContent = (currentLang === 'ur') ? 'اسکیننگ...' : 'Scanning...';
    btnScan.disabled = true;
  }
  try {
    const res = await fetch(`${API_BASE}/api/storage/scan`);
    const data = await res.json();
    if (data && data.totalCleanableMb !== undefined) {
      document.getElementById('cleanable-total').textContent = `${data.totalCleanableMb} MB`;
      const tempTotal = ((data.userTempMb || 0) + (data.sysTempMb || 0)).toFixed(1);
      document.getElementById('cleanable-details').textContent =
        `SoftwareDist: ${data.softDistMb || 0}MB • Temp: ${tempTotal}MB • Dumps: ${data.minidumpMb || 0}MB`;
      if (!silent) {
        const msg = (currentLang === 'ur') ?
          `اسکین مکمل: ${data.totalCleanableMb} ایم بی فالتو فائلیں پائی گئیں` :
          `Scan Complete: Found ${data.totalCleanableMb} MB cleanable junk`;
        showToast(msg);
      }
    }
  } catch (err) {
    if (!silent) showToast('Storage scan error: ' + err.message, true);
  } finally {
    if (btnScan) {
      btnScan.textContent = (currentLang === 'ur') ? 'اسکین کریں' : 'Scan';
      btnScan.disabled = false;
    }
  }
}

async function loadAutoPilotConfig() {
  try {
    const res = await fetch(`${API_BASE}/api/autopilot`);
    if (!res.ok) return;
    const cfg = await res.json();
    const checkAutoRam = document.getElementById('check-auto-ram');
    const checkAutoStorage = document.getElementById('check-auto-storage');
    const checkAutoBattery = document.getElementById('check-auto-battery');
    const sliderRamThresh = document.getElementById('slider-ram-thresh');
    const valRamThresh = document.getElementById('val-ram-thresh');

    if (checkAutoRam && typeof cfg.autoRam === 'boolean') checkAutoRam.checked = cfg.autoRam;
    if (checkAutoStorage && typeof cfg.autoCleanStorage === 'boolean') checkAutoStorage.checked = cfg.autoCleanStorage;
    if (checkAutoBattery && typeof cfg.batteryCapAlarm === 'boolean') checkAutoBattery.checked = cfg.batteryCapAlarm;
    if (sliderRamThresh && cfg.ramThreshold !== undefined) {
      sliderRamThresh.value = cfg.ramThreshold;
      if (valRamThresh) valRamThresh.textContent = `${cfg.ramThreshold}%`;
    }
  } catch (err) {
    console.warn('Auto-Pilot config sync error:', err);
  }
}

// -------------------------------------------------------------
// Wire Event Listeners
// -------------------------------------------------------------
function initActions() {
  // Window Control Dots (Close / Minimize / Maximize)
  const dotClose = document.querySelector('.dot-red');
  const dotMin = document.querySelector('.dot-yellow');
  const dotMax = document.querySelector('.dot-green');
  if (dotClose) {
    dotClose.addEventListener('click', async () => {
      window.close();
      await fetch(`${API_BASE}/api/window/control`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'close' })
      }).catch(() => {});
    });
  }
  if (dotMin) {
    dotMin.addEventListener('click', () => {
      fetch(`${API_BASE}/api/window/control`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'minimize' })
      }).catch(() => {});
    });
  }
  if (dotMax) {
    dotMax.addEventListener('click', () => {
      fetch(`${API_BASE}/api/window/control`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'maximize' })
      }).catch(() => {});
    });
  }

  // ==========================================
  // THEME ENGINE (DEFAULT: LIGHT MODE, PERSISTENT)
  // ==========================================
  function applyTheme(theme) {
    const isDark = (theme === 'dark');
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    localStorage.setItem('apex_theme', isDark ? 'dark' : 'light');

    const themeBtnText = document.getElementById('theme-btn-text');
    const darkIcon = document.querySelector('.theme-icon-dark');
    const lightIcon = document.querySelector('.theme-icon-light');

    if (isDark) {
      if (themeBtnText) themeBtnText.textContent = (currentLang === 'ur') ? 'لائٹ موڈ' : 'Light Mode';
      if (darkIcon) darkIcon.style.display = 'none';
      if (lightIcon) lightIcon.style.display = 'inline-block';
    } else {
      if (themeBtnText) themeBtnText.textContent = (currentLang === 'ur') ? 'ڈارک موڈ' : 'Dark Mode';
      if (darkIcon) darkIcon.style.display = 'inline-block';
      if (lightIcon) lightIcon.style.display = 'none';
    }
  }

  // Load saved theme or default to LIGHT mode
  const initialTheme = localStorage.getItem('apex_theme') || 'light';
  applyTheme(initialTheme);

  const btnThemeToggle = document.getElementById('btn-theme-toggle');
  if (btnThemeToggle) {
    btnThemeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'light';
      const targetTheme = (current === 'dark') ? 'light' : 'dark';
      applyTheme(targetTheme);
      showToast(targetTheme === 'dark' ? '🌙 Dark Mode Activated' : '☀️ Light Mode Activated');
    });
  }

  // Language Switcher Toggle
  document.getElementById('btn-lang-toggle').addEventListener('click', () => {
    const nextLang = (currentLang === 'en') ? 'ur' : 'en';
    setLanguage(nextLang);
    showToast((nextLang === 'ur') ? 'اردو زبان منتخب کی گئی ہے' : 'Switched to English');
  });

  // Refresh button
  document.getElementById('btn-refresh').addEventListener('click', async () => {
    const btn = document.getElementById('btn-refresh');
    btn.style.opacity = '0.6';
    await updateStats();
    btn.style.opacity = '1';
    showToast((currentLang === 'ur') ? 'تازہ ترین ڈیٹا موصول ہو گیا' : 'Telemetry refreshed');
  });

  // Quick Flush RAM
  document.getElementById('btn-quick-flush').addEventListener('click', async () => {
    const res = await performPost('/api/ram/flush');
    if (res && res.freedMb !== undefined) {
      const msg = (currentLang === 'ur') ? 
        `ریم فلیش مکمل: ${res.freedMb} ایم بی ریم خالی کر دی گئی` : 
        `RAM Cleared: Recovered ${res.freedMb} MB back to physical memory`;
      showToast(msg);
    }
  });

  // Deep Working-Set Flush
  document.getElementById('btn-deep-ram-flush').addEventListener('click', async () => {
    const res = await performPost('/api/ram/flush');
    if (res && res.freedMb !== undefined) {
      const msg = (currentLang === 'ur') ? 
        `تمام ایپس کی ریم خالی کر دی گئی: ${res.freedMb} MB بحال` : 
        `Deep Working-Set Trim: Freed ${res.freedMb} MB RAM across all processes`;
      showToast(msg);
    }
  });

  // Bloat Terminator
  document.getElementById('btn-kill-bloat').addEventListener('click', async () => {
    const res = await performPost('/api/ram/kill-bloat');
    if (res) {
      const msg = (currentLang === 'ur') ? 
        `بلوٹ بند: ${res.killedCount} فالتو بیک گراؤنڈ پروسیسز روک دیے گئے` : 
        `Bloat Purge Complete: Stopped ${res.killedCount} idle background processes`;
      showToast(msg);
    }
  });

  // LLM & Developer Max Power Mode
  const btnLlmMax = document.getElementById('btn-llm-max');
  if (btnLlmMax) {
    btnLlmMax.addEventListener('click', async () => {
      const orig = btnLlmMax.textContent;
      btnLlmMax.disabled = true;
      btnLlmMax.style.opacity = '0.7';
      try {
        await performPost('/api/boost/llm-max');
      } finally {
        btnLlmMax.disabled = false;
        btnLlmMax.style.opacity = '1';
        btnLlmMax.textContent = orig;
      }
    });
  }

  const btnRestoreSvc = document.getElementById('btn-restore-services');
  if (btnRestoreSvc) {
    btnRestoreSvc.addEventListener('click', async () => {
      await performPost('/api/boost/restore-services');
    });
  }

  // Master Hyper Boost
  const btnHyper = document.getElementById('btn-master-boost');
  btnHyper.addEventListener('click', async () => {
    const originalText = btnHyper.innerHTML;
    btnHyper.innerHTML = (currentLang === 'ur') ? '⚡ ہائپر بوسٹ چل رہا ہے...' : '⚡ ENGAGING HYPER BOOST...';
    btnHyper.style.opacity = '0.7';

    try {
      const res = await performPost('/api/boost/hyper');
      if (res) {
        const msg = (currentLang === 'ur') ? 
          `ہائپر بوسٹ فعال: ${res.freedMb} MB ریم خالی اور ${res.killedCount} بلوٹ ایپس بند!` : 
          `Hyper-Boost Active: Recovered ${res.freedMb} MB RAM & halted ${res.killedCount} bloat tasks!`;
        showToast(msg);
      }
    } finally {
      btnHyper.innerHTML = originalText;
      btnHyper.style.opacity = '1';
    }
  });

  // DNS Resolver Flush (NEW!)
  document.getElementById('btn-flush-dns').addEventListener('click', async () => {
    const res = await performPost('/api/net/flush-dns');
    if (res) {
      const msg = (currentLang === 'ur') ? 
        'ڈی این ایس کیشے صاف اور نیٹ ورک ساکٹس ری سیٹ ہو گئے' : 
        'DNS Resolver Cache Flushed & Network Stack Reset';
      showToast(msg);
    }
  });

  // Ultra Game Boost (NEW!)
  document.getElementById('btn-game-boost').addEventListener('click', async () => {
    const res = await performPost('/api/boost/game-mode');
    if (res) {
      const msg = (currentLang === 'ur') ? 
        `گیم بوسٹ موڈ آن: ${res.freedMb} MB ریم خالی اور ہائی پرفارمنس لاگو!` : 
        `Ultra Game Boost Active: Recovered ${res.freedMb} MB RAM, High Performance set!`;
      showToast(msg);
    }
  });

  // Restore Standard Desktop Mode (NEW!)
  document.getElementById('btn-standard-mode').addEventListener('click', async () => {
    const res = await performPost('/api/boost/standard-mode');
    if (res) {
      const msg = (currentLang === 'ur') ? 
        'اسٹینڈرڈ ڈیسک ٹاپ موڈ بحال کر دیا گیا' : 
        'Standard Desktop Mode Restored';
      showToast(msg);
    }
  });

  // Snappiness Tweak (NEW!)
  const btnSnap = document.getElementById('btn-tweak-snappiness');
  if (btnSnap) {
    btnSnap.addEventListener('click', async () => {
      const res = await performPost('/api/tweaks/snappiness');
      if (res) {
        showToast((currentLang === 'ur') ? 'فوری ونڈوز رسپانس فعال: مینو ڈیلے ختم ہو گیا' : 'Instant UI Snappiness Active: Menu delay set to 20ms');
      }
    });
  }

  // TCP Tweak (NEW!)
  const btnTcp = document.getElementById('btn-tweak-tcp');
  if (btnTcp) {
    btnTcp.addEventListener('click', async () => {
      const res = await performPost('/api/tweaks/tcp');
      if (res) {
        showToast((currentLang === 'ur') ? 'ٹی سی پی اسٹیک آپٹیمائز ہو گیا' : 'TCP Network Stack Tuned: Heuristics disabled');
      }
    });
  }

  // Transparency Tweak (NEW!)
  const btnTrans = document.getElementById('btn-tweak-transparency');
  if (btnTrans) {
    btnTrans.addEventListener('click', async () => {
      const res = await performPost('/api/tweaks/transparency');
      if (res) {
        showToast(res.message);
      }
    });
  }

  // Storage Scan
  const btnScan = document.getElementById('btn-scan-storage');
  btnScan.addEventListener('click', () => scanStorage(false));

  // Storage Purge
  document.getElementById('btn-purge-storage').addEventListener('click', async () => {
    const res = await performPost('/api/storage/clean');
    if (res) {
      const msg = (currentLang === 'ur') ? 
        `اسٹوریج صفائی مکمل: ${res.cleanedMb} MB فالتو فائلیں ڈیلیٹ ہو گئیں` : 
        `Storage Cleaned: Purged ${res.cleanedMb} MB redundant files`;
      showToast(msg);
      document.getElementById('cleanable-total').textContent = '0 MB';
    }
  });

  // SSD ReTrim
  document.getElementById('btn-trim-ssd').addEventListener('click', async () => {
    const res = await performPost('/api/storage/trim');
    if (res) {
      const msg = (currentLang === 'ur') ? 
        'ایس ایس ڈی ری ٹرم کمانڈ مکمل: ڈرائیو کی کارکردگی اور زندگی بحال' : 
        'SSD ReTrim: Command executed. NAND wear leveled and performance primed.';
      showToast(msg);
    }
  });

  // Hibernation modes
  document.getElementById('btn-hiber-reduced').addEventListener('click', () => {
    performPost('/api/storage/hibernation', { mode: 'reduced' });
  });

  document.getElementById('btn-hiber-off').addEventListener('click', () => {
    performPost('/api/storage/hibernation', { mode: 'off' });
  });

  document.getElementById('btn-hiber-full').addEventListener('click', () => {
    performPost('/api/storage/hibernation', { mode: 'full' });
  });

  // Power Plans
  const powerButtons = {
    high: document.getElementById('btn-plan-high'),
    balanced: document.getElementById('btn-plan-balanced'),
    saver: document.getElementById('btn-plan-saver')
  };

  function updatePowerButtonStyles(activeKey) {
    Object.keys(powerButtons).forEach(key => {
      if (!powerButtons[key]) return;
      if (key === activeKey) {
        powerButtons[key].classList.remove('btn-secondary');
        powerButtons[key].classList.add('btn-primary');
      } else {
        powerButtons[key].classList.remove('btn-primary');
        powerButtons[key].classList.add('btn-secondary');
      }
    });
  }
  window.updatePowerButtonStyles = updatePowerButtonStyles;

  powerButtons.high.addEventListener('click', async () => {
    const res = await performPost('/api/power/plan', { plan: 'high' });
    if (res && res.success !== false) updatePowerButtonStyles('high');
  });

  powerButtons.balanced.addEventListener('click', async () => {
    const res = await performPost('/api/power/plan', { plan: 'balanced' });
    if (res && res.success !== false) updatePowerButtonStyles('balanced');
  });

  powerButtons.saver.addEventListener('click', async () => {
    const res = await performPost('/api/power/plan', { plan: 'saver' });
    if (res && res.success !== false) updatePowerButtonStyles('saver');
  });

  // Auto-Pilot Checkboxes & Slider
  const checkAutoRam = document.getElementById('check-auto-ram');
  const checkAutoStorage = document.getElementById('check-auto-storage');
  const checkAutoBattery = document.getElementById('check-auto-battery');
  const sliderRamThresh = document.getElementById('slider-ram-thresh');
  const valRamThresh = document.getElementById('val-ram-thresh');

  sliderRamThresh.addEventListener('input', () => {
    valRamThresh.textContent = `${sliderRamThresh.value}%`;
  });

  sliderRamThresh.addEventListener('change', syncAutoPilotConfig);

  async function syncAutoPilotConfig() {
    await fetch(`${API_BASE}/api/autopilot`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        autoRam: checkAutoRam.checked,
        ramThreshold: parseInt(sliderRamThresh.value, 10),
        autoCleanStorage: checkAutoStorage.checked,
        batteryCapAlarm: checkAutoBattery.checked
      })
    });
    showToast((currentLang === 'ur') ? 'آٹو پائلٹ ترتیبات محفوظ ہو گئیں' : 'Auto-Pilot settings saved');
    fetchLogs();
  }

  checkAutoRam.addEventListener('change', syncAutoPilotConfig);
  checkAutoStorage.addEventListener('change', syncAutoPilotConfig);
  checkAutoBattery.addEventListener('change', syncAutoPilotConfig);

  // Refresh logs button
  document.getElementById('btn-refresh-logs').addEventListener('click', () => {
    fetchLogs();
    showToast((currentLang === 'ur') ? 'لاگز اپڈیٹ ہو گئے' : 'Logs updated');
  });

    // -----------------------------------------------------------
    // Desktop Utilities Handlers (Shared Helper)
    // -----------------------------------------------------------
    async function runUtilityButton(btn, pendingMsg, endpoint, onSuccess) {
      if (btn) {
        btn.disabled = true;
        btn.style.opacity = '0.6';
      }
      if (pendingMsg) showToast(pendingMsg);
      try {
        const res = await performPost(endpoint);
        if (res && onSuccess) await onSuccess(res);
      } finally {
        if (btn) {
          btn.disabled = false;
          btn.style.opacity = '1';
        }
      }
    }

    const btnBackup = document.getElementById('btn-run-backup');
    if (btnBackup) {
      btnBackup.addEventListener('click', () => {
        runUtilityButton(btnBackup, 'Creating critical backup snapshot...', '/api/utilities/backup', (data) => {
          const st = document.getElementById('backup-status-text');
          if (st) {
            st.textContent = `${data.filesCount} files (${data.sizeMb} MB) secured`;
            st.style.color = 'var(--success)';
          }
          const hint = document.getElementById('backup-target-hint');
          if (hint && data.backupPath) hint.textContent = data.backupPath;
        });
      });
    }

    const btnClean = document.getElementById('btn-run-deep-clean');
    if (btnClean) {
      btnClean.addEventListener('click', () => {
        runUtilityButton(btnClean, 'Purging temp, browser cache & DNS...', '/api/utilities/deep-clean', (data) => {
          const last = document.getElementById('cache-last-cleaned');
          if (last) {
            last.textContent = `Cleaned ${data.cleanedMb} MB (${new Date().toLocaleTimeString()})`;
            last.style.color = 'var(--success)';
          }
        });
      });
    }

    const btnScanDev = document.getElementById('btn-check-dev-env');
    if (btnScanDev) {
      btnScanDev.addEventListener('click', async () => {
        showToast('Scanning developer tools...');
        await fetchDevTools();
        showToast('Dev tools audit updated.');
      });
    }

    const btnSetupDev = document.getElementById('btn-run-dev-setup');
    if (btnSetupDev) {
      btnSetupDev.addEventListener('click', () => {
        runUtilityButton(btnSetupDev, 'Configuring developer environment...', '/api/utilities/dev-setup', () => fetchDevTools());
      });
    }

    const btnRestartExp = document.getElementById('btn-run-restart-explorer');
    if (btnRestartExp) {
      btnRestartExp.addEventListener('click', () => {
        runUtilityButton(btnRestartExp, 'Restarting Windows Explorer...', '/api/utilities/restart-explorer');
      });
    }

    const btnResetNet = document.getElementById('btn-run-reset-network');
    if (btnResetNet) {
      btnResetNet.addEventListener('click', () => {
        runUtilityButton(btnResetNet, 'Flushing DNS and checking Winsock...', '/api/utilities/reset-network');
      });
    }
  }

  async function fetchDevTools() {
    try {
      const res = await fetch(`${API_BASE}/api/utilities/dev-check`);
      if (!res.ok) return;
      const data = await res.json();
      if (!data.tools) return;

      data.tools.forEach(tool => {
        if (tool.name.includes('Git')) {
          const el = document.getElementById('dev-git-status');
          if (el) {
            el.textContent = tool.version;
            el.style.color = tool.installed ? 'var(--success)' : 'var(--danger)';
          }
        }
        if (tool.name.includes('Node')) {
          const el = document.getElementById('dev-node-status');
          if (el) {
            el.textContent = tool.version;
            el.style.color = tool.installed ? 'var(--success)' : 'var(--danger)';
          }
        }
        if (tool.name.includes('Python')) {
          const el = document.getElementById('dev-python-status');
          if (el) {
            el.textContent = tool.version;
            el.style.color = tool.installed ? 'var(--success)' : 'var(--text-muted)';
          }
        }
        if (tool.name.includes('PowerShell')) {
          const el = document.getElementById('dev-ps-status');
          if (el) {
            el.textContent = tool.version;
            el.style.color = tool.installed ? 'var(--success)' : 'var(--warning)';
          }
        }
      });
    } catch (e) {
      console.error(e);
    }
  }

// -------------------------------------------------------------
// App Initialization
// -------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initActions();
  setLanguage(currentLang);
  loadAutoPilotConfig();
  updateStats();
  fetchLogs();

  // Telemetry loop every 2.5 seconds
  setInterval(updateStats, 2500);

  // Silent initial storage scan (no intrusive toast on launch)
  setTimeout(() => scanStorage(true), 1000);

  // Initialize Screen Time module
  initScreenTime();
});

// =====================================================================
// SCREEN TIME & LIVE APP USAGE ANALYTICS ENGINE
// =====================================================================
const stState = {
  detailedMode: false,    // DEFAULT: Vivo simple mobile-style format!
  rangeMode: '49',        // 'today' | '7' | '14' | '30' | '49' | 'all' | 'custom'
  customFrom: '',
  customTo: '',
  metric: 'screenOnSec',  // 'screenOnSec' | 'totalAwakeSec' | 'displayOffSec' | 'sleepSec'
  chartType: 'bar',       // 'bar' | 'line' | 'stacked'
  selectedDate: null,
  vivoWeekOffset: 0,      // kept for compatibility
  vivoAllDays: [],
  vivoStripKey: '',
  vivoMaxSec: 14 * 3600,
  vivoDragMoved: false,
  dailyTargetMin: Math.max(60, Math.min(1080, parseInt(localStorage.getItem('apex_st_target_min') || '480', 10) || 480)),
  allTimeLowDate: null,
  allTimeHighDate: null,
  appsScope: 'range',     // 'range' | 'day'
  appCategory: 'All',
  appSearch: '',
  appSort: 'time',        // 'time' | 'switches' | 'name'
  overview: null,
  dayDetail: null,
  statusTimer: null
};

const ST_SVG_NS = 'http://www.w3.org/2000/svg';

function stEl(tag, attrs = {}, parent = null) {
  const el = document.createElementNS(ST_SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, String(v));
  }
  if (parent) parent.appendChild(el);
  return el;
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function fmtDur(sec) {
  const s = Math.max(0, Math.round(Number(sec) || 0));
  if (s < 60) return `${s}s`;
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  if (h === 0) return `${m}m`;
  return `${h}h ${String(m).padStart(2, '0')}m`;
}

function fmtDurLong(sec) {
  const s = Math.max(0, Math.round(Number(sec) || 0));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  if (h > 0) return `${h}h ${String(m).padStart(2, '0')}m`;
  if (m > 0) return `${m}m ${String(r).padStart(2, '0')}s`;
  return `${r}s`;
}

function fmtDateNice(iso) {
  if (!iso) return '--';
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

function fmtDateShort(iso) {
  if (!iso) return '';
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function fmtDayName(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-US', { weekday: 'short' });
}

function buildRangeQuery() {
  if (stState.rangeMode === 'custom' && stState.customFrom && stState.customTo) {
    return `from=${encodeURIComponent(stState.customFrom)}&to=${encodeURIComponent(stState.customTo)}`;
  }
  if (stState.rangeMode === 'today') return 'range=today';
  if (stState.rangeMode === 'all') return 'range=all';
  return `days=${encodeURIComponent(stState.rangeMode)}`;
}

function setDetailedMode(enabled, scrollToApps = false) {
  stState.detailedMode = Boolean(enabled);
  const sw = document.getElementById('st-detailed-switch');
  const vivoEl = document.getElementById('st-vivo-view');
  const recEl = document.getElementById('st-vivo-records-card');
  const detEl = document.getElementById('st-detailed-view');
  if (sw) sw.checked = stState.detailedMode;
  if (vivoEl) vivoEl.style.display = stState.detailedMode ? 'none' : 'grid';
  if (recEl) recEl.style.display = stState.detailedMode ? 'none' : 'block';
  if (detEl) detEl.style.display = stState.detailedMode ? 'block' : 'none';

  requestAnimationFrame(() => {
    if (stState.detailedMode) {
      if (stState.overview) {
        renderMainScreenTimeChart(stState.overview);
        renderWeekdayChart(stState.overview.weekdayPattern || []);
      }
      if (stState.dayDetail) renderDayInspector(stState.dayDetail);
      renderAppsSection();
      if (scrollToApps) {
        const appsCard = document.querySelector('.st-apps-card');
        if (appsCard) appsCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      renderVivoView();
    }
  });
}

function initScreenTime() {
  // Detailed <-> Vivo Simple toggle switch
  const detSwitch = document.getElementById('st-detailed-switch');
  if (detSwitch) {
    detSwitch.checked = false;
    detSwitch.addEventListener('change', () => {
      setDetailedMode(detSwitch.checked);
    });
  }

  // Vivo "Detailed ->" button inside App Activity card
  const openDetBtn = document.getElementById('st-vivo-open-detailed');
  if (openDetBtn) {
    openDetBtn.addEventListener('click', () => {
      stState.appsScope = 'day';
      document.querySelectorAll('#st-apps-scope-pills .st-pill').forEach(b => {
        b.classList.toggle('active', b.getAttribute('data-scope') === 'day');
      });
      setDetailedMode(true, true);
    });
  }

  // Vivo day stepper (< / >)
  const prevDayBtn = document.getElementById('st-vivo-prev-day');
  const nextDayBtn = document.getElementById('st-vivo-next-day');
  if (prevDayBtn) {
    prevDayBtn.addEventListener('click', () => stepVivoDay(-1));
  }
  if (nextDayBtn) {
    nextDayBtn.addEventListener('click', () => stepVivoDay(1));
  }

  // Vivo week horizontal smooth slide (< / >)
  const prevWeekBtn = document.getElementById('st-vivo-prev-week');
  const nextWeekBtn = document.getElementById('st-vivo-next-week');
  if (prevWeekBtn) {
    prevWeekBtn.addEventListener('click', () => {
      const scroller = document.getElementById('st-vivo-bars-scroll');
      if (!scroller) return;
      const pageW = scroller.clientWidth || 300;
      scroller.scrollBy({ left: -pageW, behavior: 'smooth' });
    });
  }
  if (nextWeekBtn) {
    nextWeekBtn.addEventListener('click', () => {
      const scroller = document.getElementById('st-vivo-bars-scroll');
      if (!scroller) return;
      const pageW = scroller.clientWidth || 300;
      scroller.scrollBy({ left: pageW, behavior: 'smooth' });
    });
  }

  // Bind horizontal mouse drag, wheel-to-horizontal, and live scroll updates on Vivo bar strip
  initVivoScrollerInteractions();

  // Daily Target steppers (- / + 30 min) and All-Time Low/High quick-jump buttons
  const tMinus = document.getElementById('st-target-minus');
  const tPlus = document.getElementById('st-target-plus');
  if (tMinus) {
    tMinus.addEventListener('click', () => {
      stState.dailyTargetMin = Math.max(60, stState.dailyTargetMin - 30);
      localStorage.setItem('apex_st_target_min', String(stState.dailyTargetMin));
      renderVivoRecordsCard();
    });
  }
  if (tPlus) {
    tPlus.addEventListener('click', () => {
      stState.dailyTargetMin = Math.min(1080, stState.dailyTargetMin + 30);
      localStorage.setItem('apex_st_target_min', String(stState.dailyTargetMin));
      renderVivoRecordsCard();
    });
  }

  const jumpToRecordDate = (dateStr) => {
    if (!dateStr) return;
    stState.selectedDate = dateStr;
    renderVivoView();
    scrollVivoSelectedIntoView(true);
    loadDayDetail(dateStr);
  };
  const lowBtn = document.getElementById('st-rec-low-btn');
  const highBtn = document.getElementById('st-rec-high-btn');
  if (lowBtn) lowBtn.addEventListener('click', () => jumpToRecordDate(stState.allTimeLowDate));
  if (highBtn) highBtn.addEventListener('click', () => jumpToRecordDate(stState.allTimeHighDate));

  // Range pills
  document.querySelectorAll('#st-range-pills .st-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#st-range-pills .st-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      stState.rangeMode = btn.getAttribute('data-range');
      loadScreenTimeOverview();
    });
  });

  // Custom date range
  const applyBtn = document.getElementById('st-btn-apply-range');
  if (applyBtn) {
    applyBtn.addEventListener('click', () => {
      const from = document.getElementById('st-date-from').value;
      const to = document.getElementById('st-date-to').value;
      if (!from || !to) {
        showToast('Pick both From and To dates first.', true);
        return;
      }
      stState.rangeMode = 'custom';
      stState.customFrom = from;
      stState.customTo = to;
      document.querySelectorAll('#st-range-pills .st-pill').forEach(b => b.classList.remove('active'));
      loadScreenTimeOverview();
    });
  }

  // Metric pills
  document.querySelectorAll('#st-metric-pills .st-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#st-metric-pills .st-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      stState.metric = btn.getAttribute('data-metric');
      if (stState.overview) renderMainScreenTimeChart(stState.overview);
    });
  });

  // Chart type pills
  document.querySelectorAll('#st-charttype-pills .st-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#st-charttype-pills .st-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      stState.chartType = btn.getAttribute('data-ctype');
      if (stState.overview) renderMainScreenTimeChart(stState.overview);
    });
  });

  // Apps scope toggle
  document.querySelectorAll('#st-apps-scope-pills .st-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#st-apps-scope-pills .st-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      stState.appsScope = btn.getAttribute('data-scope');
      renderAppsSection();
    });
  });

  // Category filter pills
  document.querySelectorAll('#st-cat-pills .st-cat-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#st-cat-pills .st-cat-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      stState.appCategory = btn.getAttribute('data-cat');
      renderAppsSection();
    });
  });

  // App search & sort
  const searchEl = document.getElementById('st-app-search');
  if (searchEl) {
    searchEl.addEventListener('input', () => {
      stState.appSearch = searchEl.value.trim().toLowerCase();
      renderAppsSection();
    });
  }
  const sortEl = document.getElementById('st-app-sort');
  if (sortEl) {
    sortEl.addEventListener('change', () => {
      stState.appSort = sortEl.value;
      renderAppsSection();
    });
  }

  // Live tracker controls
  const toggleBtn = document.getElementById('st-btn-toggle-track');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', async () => {
      const enabledNow = toggleBtn.dataset.enabled === 'true';
      try {
        const res = await fetch(`${API_BASE}/api/screentime/config`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ enabled: !enabledNow })
        });
        const data = await res.json();
        if (data.status) applyLiveStatus(data.status);
        showToast(!enabledNow ? 'Live app tracking resumed.' : 'Live app tracking paused.');
      } catch {
        showToast('Failed to update tracker.', true);
      }
    });
  }

  const idleSelect = document.getElementById('st-idle-select');
  if (idleSelect) {
    idleSelect.addEventListener('change', async () => {
      const val = parseInt(idleSelect.value, 10);
      try {
        const res = await fetch(`${API_BASE}/api/screentime/config`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ idleMinutes: val })
        });
        const data = await res.json();
        if (data.status) applyLiveStatus(data.status);
        showToast(val === 0 ? 'Idle pause disabled.' : `Tracking pauses after ${val} min idle.`);
      } catch {}
    });
  }

  const refreshLogsBtn = document.getElementById('st-btn-refresh-logs');
  if (refreshLogsBtn) {
    refreshLogsBtn.addEventListener('click', async () => {
      refreshLogsBtn.disabled = true;
      refreshLogsBtn.textContent = 'Syncing...';
      showToast('Scanning Windows power & session logs...');
      try {
        const res = await fetch(`${API_BASE}/api/screentime/refresh?${buildRangeQuery()}`, { method: 'POST' });
        const data = await res.json();
        if (data && data.success) {
          stState.overview = data;
          renderScreenTimeOverview(data);
          showToast(`Synced ${data.days.length} days successfully.`);
        }
      } catch {
        showToast('Could not sync Windows logs.', true);
      } finally {
        refreshLogsBtn.disabled = false;
        refreshLogsBtn.textContent = I18N[currentLang].st_sync_logs || 'Sync Logs';
      }
    });
  }

  const exportBtn = document.getElementById('st-btn-export');
  if (exportBtn) {
    exportBtn.addEventListener('click', () => {
      window.location.href = `${API_BASE}/api/screentime/export?${buildRangeQuery()}`;
      showToast('Downloading screen time CSV...');
    });
  }

  const clearBtn = document.getElementById('st-btn-clear-apps');
  if (clearBtn) {
    clearBtn.addEventListener('click', async () => {
      if (!confirm('Clear all recorded per-app usage data? (Windows screen-on history will stay intact.)')) return;
      try {
        await fetch(`${API_BASE}/api/screentime/clear-apps`, { method: 'POST' });
        showToast('Per-app tracking data cleared.');
        loadScreenTimeOverview();
      } catch {
        showToast('Failed to clear app data.', true);
      }
    });
  }

  // Re-render SVG charts smoothly on window resize
  let resizeT = null;
  window.addEventListener('resize', () => {
    if (currentTab !== 'screentime') return;
    clearTimeout(resizeT);
    resizeT = setTimeout(() => {
      if (stState.detailedMode) {
        if (stState.overview) {
          renderMainScreenTimeChart(stState.overview);
          renderWeekdayChart(stState.overview.weekdayPattern || []);
        }
        if (stState.dayDetail) renderHourlyChart(stState.dayDetail);
      } else {
        updateVivoVisibleStats();
      }
    }, 150);
  });

  // Live poll every 4 seconds (only active when on Screen Time tab)
  stState.statusTimer = setInterval(() => {
    if (currentTab === 'screentime') {
      pollScreenTimeStatus();
    }
  }, 4000);
}

async function pollScreenTimeStatus() {
  try {
    const res = await fetch(`${API_BASE}/api/screentime/status`);
    if (!res.ok) return;
    const status = await res.json();
    applyLiveStatus(status);
    // If history finished warming in the background, reload overview automatically
    if (status.historyReady && stState.overview && stState.overview.days.length === 0) {
      loadScreenTimeOverview();
    }
  } catch {}
}

function applyLiveStatus(status) {
  const dot = document.getElementById('st-live-dot');
  const label = document.getElementById('st-live-state');
  const sub = document.getElementById('st-live-sub');
  const toggleBtn = document.getElementById('st-btn-toggle-track');
  const idleSelect = document.getElementById('st-idle-select');

  if (toggleBtn) {
    toggleBtn.dataset.enabled = status.enabled ? 'true' : 'false';
    toggleBtn.textContent = status.enabled ? 'Pause' : 'Resume';
  }
  if (idleSelect && document.activeElement !== idleSelect) {
    idleSelect.value = String(status.idleMinutes ?? 5);
  }

  // Mirror live state to compact top bar (visible in both Vivo & Detailed modes)
  const topDot = document.getElementById('st-top-live-dot');
  const topTxt = document.getElementById('st-top-live-txt');
  if (topDot && topTxt) {
    topDot.classList.remove('idle', 'paused');
    if (!status.enabled) {
      topDot.classList.add('paused');
      topTxt.textContent = 'App tracking paused';
    } else if (status.isIdle) {
      topDot.classList.add('idle');
      topTxt.textContent = `Idle (${fmtDur(status.idleSec || 0)}) • tracking paused`;
    } else if (status.currentApp) {
      topTxt.textContent = `Live: ${status.currentApp.name} • ${fmtDurLong(status.currentApp.sessionSec)}`;
    } else {
      topTxt.textContent = 'Live app tracker active';
    }
  }

  if (!dot || !label || !sub) return;

  dot.classList.remove('idle', 'paused');
  if (!status.enabled) {
    dot.classList.add('paused');
    label.textContent = 'App Tracker Paused';
    sub.textContent = 'Click Resume to continue recording active app focus';
  } else if (status.isIdle) {
    dot.classList.add('idle');
    label.textContent = 'Paused (Idle / Locked)';
    sub.textContent = `No input for ${fmtDur(status.idleSec || 0)} — AFK time is not counted`;
  } else if (status.currentApp) {
    label.textContent = `Live: ${status.currentApp.name} (${fmtDurLong(status.currentApp.sessionSec)})`;
    sub.textContent = `${status.currentApp.category} • Privacy-safe (process name only, no window titles)`;
  } else {
    label.textContent = 'Live App Tracker Active';
    sub.textContent = 'Privacy-safe: tracks process name only (no window titles)';
  }

  const note = document.getElementById('st-honest-note');
  if (note && status.trackingStartedAt) {
    const startDt = new Date(status.trackingStartedAt);
    const oldest = status.oldestLogDate ? ` (since ${fmtDateShort(status.oldestLogDate)})` : '';
    note.textContent = `Total screen-on history${oldest} comes directly from Windows Event Logs (Kernel-Power 566). Per-app focus tracking started on ${startDt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} at ${startDt.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })} and records automatically while Apex runs.`;
  }
}

async function loadScreenTimeOverview() {
  try {
    const [res, allRes] = await Promise.all([
      fetch(`${API_BASE}/api/screentime/overview?${buildRangeQuery()}`),
      fetch(`${API_BASE}/api/screentime/overview?range=all`)
    ]);
    if (!res.ok) throw new Error('overview fetch failed');
    const data = await res.json();
    if (allRes.ok) {
      const allData = await allRes.json();
      if (allData && Array.isArray(allData.days)) {
        stState.vivoAllDays = allData.days;
      }
    }
    stState.overview = data;
    renderScreenTimeOverview(data);
  } catch {
    const empty = document.getElementById('st-chart-empty');
    if (empty) {
      empty.style.display = 'flex';
      empty.textContent = 'Could not load screen time data. Make sure Apex server is running.';
    }
  }
}

function renderScreenTimeOverview(data) {
  if (data.status) applyLiveStatus(data.status);

  // Sync date inputs to active range
  const fromEl = document.getElementById('st-date-from');
  const toEl = document.getElementById('st-date-to');
  if (fromEl && data.range && data.range.from) fromEl.value = data.range.from;
  if (toEl && data.range && data.range.to) toEl.value = data.range.to;
  if (data.range && data.range.availableMin) {
    if (fromEl) fromEl.min = data.range.availableMin;
    if (toEl) toEl.min = data.range.availableMin;
  }
  if (data.range && data.range.availableMax) {
    if (fromEl) fromEl.max = data.range.availableMax;
    if (toEl) toEl.max = data.range.availableMax;
  }

  // KPI cards
  const sum = data.summary || {};
  const totalEl = document.getElementById('st-kpi-total');
  const avgEl = document.getElementById('st-kpi-avg');
  const peakEl = document.getElementById('st-kpi-peak');
  const peakSub = document.getElementById('st-kpi-peak-sub');
  const topAppEl = document.getElementById('st-kpi-topapp');
  const topAppSub = document.getElementById('st-kpi-topapp-sub');
  const rangeSub = document.getElementById('st-kpi-range-sub');
  const deltaEl = document.getElementById('st-kpi-delta');
  const awakeSub = document.getElementById('st-kpi-awake-sub');

  if (totalEl) totalEl.textContent = fmtDur(sum.totalScreenOnSec || 0);
  if (avgEl) avgEl.textContent = fmtDur(sum.avgScreenOnSec || 0);
  if (rangeSub) {
    rangeSub.textContent = data.range && data.range.count
      ? `${fmtDateShort(data.range.from)} – ${fmtDateShort(data.range.to)} (${data.range.count}d)`
      : 'Syncing Windows Event Logs...';
  }
  if (awakeSub) {
    awakeSub.textContent = `Idle awake: ${fmtDur(sum.totalDisplayOffSec || 0)} total`;
  }
  if (deltaEl) {
    if (sum.prevDeltaPct !== null && sum.prevDeltaPct !== undefined) {
      deltaEl.style.display = 'inline-block';
      const arrow = sum.prevDeltaPct >= 0 ? '↑' : '↓';
      deltaEl.textContent = `${arrow} ${Math.abs(sum.prevDeltaPct)}% vs prev`;
      deltaEl.className = `st-delta-pill ${sum.prevDeltaPct > 5 ? 'up' : (sum.prevDeltaPct < -5 ? 'down' : '')}`;
    } else {
      deltaEl.style.display = 'none';
    }
  }
  if (peakEl && sum.peakDay) {
    peakEl.textContent = fmtDur(sum.peakDay.screenOnSec);
    if (peakSub) peakSub.textContent = fmtDateNice(sum.peakDay.date);
  } else if (peakEl) {
    peakEl.textContent = '--';
    if (peakSub) peakSub.textContent = '--';
  }
  if (topAppEl && sum.topApp) {
    topAppEl.textContent = sum.topApp.name;
    if (topAppSub) topAppSub.textContent = `${fmtDurLong(sum.topApp.seconds)} (${sum.topApp.percent}%)`;
  } else if (topAppEl) {
    topAppEl.textContent = 'Recording...';
    if (topAppSub) topAppSub.textContent = 'Starts building right away';
  }

  // Ensure selectedDate belongs to current range (default: latest day)
  if (data.days && data.days.length > 0) {
    const exists = data.days.some(d => d.date === stState.selectedDate);
    if (!exists) {
      stState.selectedDate = data.days[data.days.length - 1].date;
    }
  } else {
    stState.selectedDate = null;
  }

  if (stState.detailedMode) {
    renderMainScreenTimeChart(data);
    renderWeekdayChart(data.weekdayPattern || []);
    renderAppsSection();
  } else {
    renderVivoView();
  }
  if (stState.selectedDate) {
    loadDayDetail(stState.selectedDate);
  }
}

function stepVivoDay(dir) {
  const days = stState.vivoAllDays;
  if (!days || days.length === 0) return;
  const idx = days.findIndex(d => d.date === stState.selectedDate);
  const nextIdx = (idx === -1 ? days.length - 1 : idx) + dir;
  if (nextIdx < 0 || nextIdx >= days.length) return;
  stState.selectedDate = days[nextIdx].date;
  renderVivoView();
  scrollVivoSelectedIntoView(true);
  loadDayDetail(stState.selectedDate);
}

function formatVivoDayLabel(iso) {
  if (!iso) return '--';
  const now = new Date();
  const todayIso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  const yest = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
  const yestIso = `${yest.getFullYear()}-${String(yest.getMonth() + 1).padStart(2, '0')}-${String(yest.getDate()).padStart(2, '0')}`;
  if (iso === todayIso) return 'Today';
  if (iso === yestIso) return 'Yesterday';
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-US', { weekday: 'long' });
}

function renderVivoView() {
  const days = stState.vivoAllDays.length ? stState.vivoAllDays : ((stState.overview && stState.overview.days) || []);
  if (!days.length) return;

  if (!stState.selectedDate || !days.some(d => d.date === stState.selectedDate)) {
    stState.selectedDate = days[days.length - 1].date;
  }

  const idx = days.findIndex(d => d.date === stState.selectedDate);
  const day = days[idx] || days[days.length - 1];
  const prevBtn = document.getElementById('st-vivo-prev-day');
  const nextBtn = document.getElementById('st-vivo-next-day');
  if (prevBtn) prevBtn.disabled = (idx <= 0);
  if (nextBtn) nextBtn.disabled = (idx >= days.length - 1);

  const lbl = document.getElementById('st-vivo-date-label');
  const sub = document.getElementById('st-vivo-date-sub');
  if (lbl) lbl.textContent = formatVivoDayLabel(day.date);
  if (sub) sub.textContent = fmtDateNice(day.date);

  // 7-day rolling avg for the pill & comparison
  const slice7 = days.slice(Math.max(0, idx - 6), idx + 1);
  const avg7 = slice7.length ? Math.round(slice7.reduce((s, d) => s + (d.screenOnSec || 0), 0) / slice7.length) : 0;
  const avgEl = document.getElementById('st-vivo-stat-avg');
  if (avgEl) avgEl.textContent = fmtDur(avg7);

  const deltaEl = document.getElementById('st-vivo-ring-delta');
  if (deltaEl) {
    if (idx > 0) {
      const prevDay = days[idx - 1];
      const diffSec = (day.screenOnSec || 0) - (prevDay.screenOnSec || 0);
      const sign = diffSec >= 0 ? '↑' : '↓';
      deltaEl.textContent = `${sign} ${fmtDur(Math.abs(diffSec))} vs prev day`;
      deltaEl.style.background = diffSec > 1800 ? 'var(--danger-bg)' : (diffSec < -1800 ? 'var(--success-bg)' : 'var(--primary-subtle)');
      deltaEl.style.color = diffSec > 1800 ? 'var(--danger)' : (diffSec < -1800 ? 'var(--success)' : 'var(--primary)');
    } else {
      deltaEl.textContent = '';
    }
  }

  renderVivoRing(day, stState.dayDetail && stState.dayDetail.date === day.date ? stState.dayDetail : null);
  renderVivoWeekBars();
  renderVivoApps(day, stState.dayDetail && stState.dayDetail.date === day.date ? stState.dayDetail : null);
  renderVivoRecordsCard();
}

function renderVivoRecordsCard() {
  const all = stState.vivoAllDays.length ? stState.vivoAllDays : ((stState.overview && stState.overview.days) || []);
  if (!all.length) return;

  // Completed active days (>= 60s, not partial today) for fair All-Time Low
  const completedActive = all.filter(d => !d.isPartial && (d.screenOnSec || 0) >= 60);
  const allActive = all.filter(d => (d.screenOnSec || 0) >= 60);
  const poolLow = completedActive.length ? completedActive : allActive;
  const poolHigh = allActive.length ? allActive : all;

  const lowDay = poolLow.reduce((min, d) => ((d.screenOnSec || 0) < (min.screenOnSec || 0) ? d : min), poolLow[0]);
  const highDay = poolHigh.reduce((max, d) => ((d.screenOnSec || 0) > (max.screenOnSec || 0) ? d : max), poolHigh[0]);
  const zeroOffDays = all.filter(d => !d.isPartial && (d.screenOnSec || 0) < 60).length;

  stState.allTimeLowDate = lowDay ? lowDay.date : null;
  stState.allTimeHighDate = highDay ? highDay.date : null;

  const avgAll = Math.round(all.reduce((s, d) => s + (d.screenOnSec || 0), 0) / all.length);
  const selectedDay = all.find(d => d.date === stState.selectedDate) || all[all.length - 1];
  const selSec = selectedDay ? (selectedDay.screenOnSec || 0) : 0;
  const targetSec = stState.dailyTargetMin * 60;

  const subEl = document.getElementById('st-rec-sub');
  if (subEl) {
    const offNote = zeroOffDays > 0 ? ` • ${zeroOffDays} powered-off day${zeroOffDays === 1 ? '' : 's'} excluded` : '';
    subEl.textContent = `Full history (${fmtDateShort(all[0].date)} – ${fmtDateShort(all[all.length - 1].date)}, ${all.length}d)${offNote} • Click Low or High to jump`;
  }

  const lowValEl = document.getElementById('st-rec-low-val');
  const lowDateEl = document.getElementById('st-rec-low-date');
  const highValEl = document.getElementById('st-rec-high-val');
  const highDateEl = document.getElementById('st-rec-high-date');
  if (lowValEl && lowDay) lowValEl.textContent = fmtDur(lowDay.screenOnSec);
  if (lowDateEl && lowDay) lowDateEl.textContent = fmtDateNice(lowDay.date);
  if (highValEl && highDay) highValEl.textContent = fmtDur(highDay.screenOnSec);
  if (highDateEl && highDay) highDateEl.textContent = fmtDateNice(highDay.date);

  const targetValEl = document.getElementById('st-rec-target-val');
  const targetStatusEl = document.getElementById('st-rec-target-status');
  const goalBadge = document.getElementById('st-rec-goal-badge');
  if (targetValEl) targetValEl.textContent = fmtDur(targetSec);

  const diff = selSec - targetSec;
  const selLbl = selectedDay ? formatVivoDayLabel(selectedDay.date) : 'Selected';
  if (diff <= 0) {
    const pctLeft = targetSec > 0 ? selSec / targetSec : 0;
    const isClose = pctLeft >= 0.85;
    if (targetStatusEl) targetStatusEl.textContent = `${selLbl}: ${fmtDur(Math.abs(diff))} under goal`;
    if (goalBadge) {
      goalBadge.textContent = isClose ? `Near goal (${Math.round(pctLeft * 100)}%)` : `Within goal (${Math.round(pctLeft * 100)}%)`;
      goalBadge.className = `st-rec-goal-badge ${isClose ? 'warn' : 'ok'}`;
    }
  } else {
    if (targetStatusEl) targetStatusEl.textContent = `${selLbl}: +${fmtDur(diff)} over goal`;
    if (goalBadge) {
      goalBadge.textContent = `Over goal by ${fmtDur(diff)}`;
      goalBadge.className = 'st-rec-goal-badge over';
    }
  }

  // Spectrum bar positioning (Low -> High, padded slightly if Target or Selected exceeds range)
  const lowSec = lowDay ? (lowDay.screenOnSec || 0) : 0;
  const highSec = highDay ? (highDay.screenOnSec || 3600) : 3600;
  const spanMin = Math.min(lowSec, targetSec, selSec);
  const spanMax = Math.max(highSec, targetSec, selSec, spanMin + 60);
  const toPct = (v) => Math.max(2, Math.min(98, ((v - spanMin) / (spanMax - spanMin)) * 100));

  const targetMarker = document.getElementById('st-rec-marker-target');
  const targetMarkerLbl = document.getElementById('st-rec-marker-target-lbl');
  const selMarker = document.getElementById('st-rec-marker-sel');
  const selMarkerLbl = document.getElementById('st-rec-marker-sel-lbl');
  if (targetMarker) targetMarker.style.left = `${toPct(targetSec).toFixed(1)}%`;
  if (targetMarkerLbl) targetMarkerLbl.textContent = `Goal ${fmtDur(targetSec)}`;
  if (selMarker) selMarker.style.left = `${toPct(selSec).toFixed(1)}%`;
  if (selMarkerLbl) selMarkerLbl.textContent = `${selLbl}: ${fmtDur(selSec)}`;

  const axisLow = document.getElementById('st-rec-axis-low');
  const axisAvg = document.getElementById('st-rec-axis-avg');
  const axisHigh = document.getElementById('st-rec-axis-high');
  if (axisLow) axisLow.textContent = `Low: ${fmtDur(lowSec)}`;
  if (axisAvg) axisAvg.textContent = `All-time avg: ${fmtDur(avgAll)}`;
  if (axisHigh) axisHigh.textContent = `High: ${fmtDur(highSec)}`;
}

function renderVivoRing(day, detail) {
  const svg = document.getElementById('st-vivo-ring-svg');
  const timeEl = document.getElementById('st-vivo-ring-time');
  const subEl = document.querySelector('.st-vivo-ring-sub');
  const legendEl = document.getElementById('st-vivo-legend');
  if (!svg) return;

  svg.innerHTML = '';
  const r = 100;
  const circ = 2 * Math.PI * r;
  const totalDayScreen = day.screenOnSec || 0;

  if (timeEl) timeEl.textContent = fmtDur(totalDayScreen);
  if (subEl) subEl.textContent = I18N[currentLang].st_vivo_screen_time || 'Screen time';

  // Background track ring
  stEl('circle', {
    cx: 130, cy: 130, r, fill: 'none',
    stroke: 'var(--gauge-track)', 'stroke-width': 20
  }, svg);

  // Build segments: prefer real app categories if available, else Screen-On vs Display-Off
  let segments = [];
  if (detail && detail.categories && detail.categories.length > 0 && detail.totalAppSec > 0) {
    segments = detail.categories.map(c => ({
      label: c.category,
      valueSec: c.seconds,
      color: c.color
    }));
  } else {
    const awakeTotal = (day.screenOnSec || 0) + (day.displayOffSec || 0);
    if (awakeTotal > 0) {
      segments.push({ label: 'Active Screen', valueSec: day.screenOnSec || 0, color: '#0052FF' });
      if ((day.displayOffSec || 0) > 0) {
        segments.push({ label: 'Display-Off Idle', valueSec: day.displayOffSec, color: '#F59E0B' });
      }
    }
  }

  const segTotal = segments.reduce((s, x) => s + x.valueSec, 0);
  if (segTotal > 0) {
    const gap = segments.length > 1 ? 6 : 0;
    let offset = 0;
    segments.forEach(seg => {
      const rawLen = (seg.valueSec / segTotal) * circ;
      const drawLen = Math.max(4, rawLen - gap);
      const circle = stEl('circle', {
        cx: 130, cy: 130, r, fill: 'none',
        stroke: seg.color,
        'stroke-width': 20,
        'stroke-linecap': 'round',
        'stroke-dasharray': `${drawLen} ${circ - drawLen}`,
        'stroke-dashoffset': -offset,
        class: 'st-vivo-ring-seg'
      }, svg);
      circle.addEventListener('mouseenter', () => {
        if (timeEl) timeEl.textContent = fmtDur(seg.valueSec);
        if (subEl) subEl.textContent = seg.label;
      });
      circle.addEventListener('mouseleave', () => {
        if (timeEl) timeEl.textContent = fmtDur(totalDayScreen);
        if (subEl) subEl.textContent = I18N[currentLang].st_vivo_screen_time || 'Screen time';
      });
      offset += rawLen;
    });
  }

  if (legendEl) {
    legendEl.innerHTML = segments.map(s =>
      `<span class="st-vivo-leg-pill"><i class="st-vivo-leg-dot" style="background:${escapeHtml(s.color)};"></i>${escapeHtml(s.label)}</span>`
    ).join('');
  }
}

function initVivoScrollerInteractions() {
  const scroller = document.getElementById('st-vivo-bars-scroll');
  if (!scroller || scroller.dataset.bound === 'true') return;
  scroller.dataset.bound = 'true';

  // 1. Mouse wheel vertical -> smooth horizontal scroll
  scroller.addEventListener('wheel', (e) => {
    if (scroller.scrollWidth <= scroller.clientWidth) return;
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (delta !== 0) {
      e.preventDefault();
      scroller.scrollLeft += delta;
    }
  }, { passive: false });

  // 2. Click-and-drag horizontal scrolling (like dragging on Vivo phone!)
  let isDown = false;
  let startX = 0;
  let startScrollLeft = 0;

  scroller.addEventListener('mousedown', (e) => {
    if (e.button !== 0) return;
    isDown = true;
    stState.vivoDragMoved = false;
    startX = e.pageX;
    startScrollLeft = scroller.scrollLeft;
    scroller.classList.add('dragging');
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    const dx = e.pageX - startX;
    if (Math.abs(dx) > 5) stState.vivoDragMoved = true;
    if (stState.vivoDragMoved) {
      e.preventDefault();
      scroller.scrollLeft = startScrollLeft - dx;
    }
  });

  const endDrag = () => {
    if (!isDown) return;
    isDown = false;
    scroller.classList.remove('dragging');
    // Reset flag on next tick so click handler sees whether a drag occurred
    setTimeout(() => { stState.vivoDragMoved = false; }, 30);
  };
  window.addEventListener('mouseup', endDrag);
  scroller.addEventListener('mouseleave', () => {
    if (isDown && !stState.vivoDragMoved) endDrag();
  });

  // 3. Live update card header, weekly avg & dashed avg line as you scroll
  let rafPending = false;
  scroller.addEventListener('scroll', () => {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(() => {
      rafPending = false;
      updateVivoVisibleStats();
    });
  }, { passive: true });
}

function updateVivoVisibleStats() {
  const scroller = document.getElementById('st-vivo-bars-scroll');
  const subEl = document.getElementById('st-vivo-week-sub');
  const titleEl = document.querySelector('.st-vivo-week-card .st-vivo-card-title');
  const prevBtn = document.getElementById('st-vivo-prev-week');
  const nextBtn = document.getElementById('st-vivo-next-week');
  const avgLine = document.getElementById('st-vivo-avg-line');
  const wrap = document.getElementById('st-vivo-bars-wrap');
  if (!scroller) return;

  const all = stState.vivoAllDays.length ? stState.vivoAllDays : ((stState.overview && stState.overview.days) || []);
  if (!all.length) return;

  const colW = scroller.clientWidth / 7;
  if (colW <= 0) return;

  const maxScroll = Math.max(0, scroller.scrollWidth - scroller.clientWidth);
  if (prevBtn) prevBtn.disabled = scroller.scrollLeft <= 2;
  if (nextBtn) nextBtn.disabled = scroller.scrollLeft >= maxScroll - 2;

  const startIdx = Math.max(0, Math.min(all.length - 1, Math.round(scroller.scrollLeft / colW)));
  const endIdx = Math.min(all.length, startIdx + 7);
  const visible = all.slice(startIdx, endIdx);
  if (!visible.length) return;

  const avgSec = Math.round(visible.reduce((s, d) => s + (d.screenOnSec || 0), 0) / visible.length);
  const isLatest = endIdx >= all.length;

  if (titleEl) {
    titleEl.textContent = isLatest
      ? (I18N[currentLang].st_vivo_week_title || 'This week')
      : `${fmtDateShort(visible[0].date)} – ${fmtDateShort(visible[visible.length - 1].date)}`;
  }
  if (subEl) {
    subEl.textContent = `${fmtDateShort(visible[0].date)} – ${fmtDateShort(visible[visible.length - 1].date)} • Weekly avg: ${fmtDur(avgSec)} • Drag/scroll ↔`;
  }

  // Position pinned dashed avg line over the exact bar track area
  if (avgLine && wrap) {
    const sampleTrack = scroller.querySelector('.st-vivo-day-track');
    if (sampleTrack) {
      const wrapRect = wrap.getBoundingClientRect();
      const trackRect = sampleTrack.getBoundingClientRect();
      const trackBottomFromWrapBottom = wrapRect.bottom - trackRect.bottom;
      const frac = Math.min(1, Math.max(0, avgSec / (stState.vivoMaxSec || 14 * 3600)));
      const bottomPx = trackBottomFromWrapBottom + (frac * trackRect.height);
      avgLine.style.bottom = `${bottomPx.toFixed(1)}px`;
    }
  }
}

function scrollVivoSelectedIntoView(smooth = true) {
  const scroller = document.getElementById('st-vivo-bars-scroll');
  if (!scroller) return;
  const selEl = scroller.querySelector('.st-vivo-day-col.selected');
  if (!selEl) return;

  const leftEdge = selEl.offsetLeft;
  const rightEdge = leftEdge + selEl.offsetWidth;
  const viewLeft = scroller.scrollLeft;
  const viewRight = viewLeft + scroller.clientWidth;

  if (leftEdge < viewLeft + 4) {
    scroller.scrollTo({ left: Math.max(0, leftEdge - scroller.clientWidth * 0.25), behavior: smooth ? 'smooth' : 'auto' });
  } else if (rightEdge > viewRight - 4) {
    scroller.scrollTo({ left: rightEdge - scroller.clientWidth * 0.75, behavior: smooth ? 'smooth' : 'auto' });
  }
}

function renderVivoWeekBars() {
  const scroller = document.getElementById('st-vivo-bars-scroll');
  const track = document.getElementById('st-vivo-bars-track');
  if (!scroller || !track) return;

  initVivoScrollerInteractions();

  const all = stState.vivoAllDays.length ? stState.vivoAllDays : ((stState.overview && stState.overview.days) || []);
  if (!all.length) return;

  // Build consistent Y-scale across all days so heights don't jump while scrolling
  const rawMax = Math.max(3600, ...all.map(d => d.screenOnSec || 0));
  const maxSec = Math.max(2 * 3600, Math.ceil((rawMax / 3600) / 2) * 2 * 3600);
  stState.vivoMaxSec = maxSec;

  const stripKey = `${all[0].date}_${all[all.length - 1].date}_${all.length}_${maxSec}`;
  const isFirstBuild = (stState.vivoStripKey !== stripKey || track.children.length !== all.length);

  if (isFirstBuild) {
    stState.vivoStripKey = stripKey;
    track.innerHTML = '';

    all.forEach((d) => {
      const col = document.createElement('div');
      col.className = `st-vivo-day-col${d.date === stState.selectedDate ? ' selected' : ''}`;
      col.dataset.date = d.date;

      const val = d.screenOnSec || 0;
      const pct = Math.min(100, Math.max(val > 0 ? 4 : 1, (val / maxSec) * 100));

      col.innerHTML = `
        <div class="st-vivo-day-track">
          <span class="st-vivo-day-val" style="bottom: calc(${pct.toFixed(1)}% + 6px);">${fmtDur(val)}</span>
          <div class="st-vivo-day-fill" style="height: ${pct.toFixed(1)}%;"></div>
        </div>
        <span class="st-vivo-day-lbl">${fmtDayName(d.date).slice(0, 3)}</span>
        <span class="st-vivo-day-num">${d.date.slice(8)}</span>
      `;

      col.addEventListener('click', () => {
        if (stState.vivoDragMoved) return;
        stState.selectedDate = d.date;
        renderVivoView();
        scrollVivoSelectedIntoView(true);
        loadDayDetail(d.date);
      });

      track.appendChild(col);
    });

    // Jump straight to latest 7 days on initial build
    requestAnimationFrame(() => {
      scroller.scrollLeft = Math.max(0, scroller.scrollWidth - scroller.clientWidth);
      updateVivoVisibleStats();
    });
  } else {
    // Update selected highlight & today's bar height in place without resetting scroll position!
    const lastDay = all[all.length - 1];
    Array.from(track.children).forEach((col) => {
      const dt = col.dataset.date;
      col.classList.toggle('selected', dt === stState.selectedDate);
      if (lastDay && dt === lastDay.date) {
        const pct = Math.min(100, Math.max(lastDay.screenOnSec > 0 ? 4 : 1, (lastDay.screenOnSec / maxSec) * 100));
        const fill = col.querySelector('.st-vivo-day-fill');
        const valEl = col.querySelector('.st-vivo-day-val');
        if (fill) fill.style.height = `${pct.toFixed(1)}%`;
        if (valEl) {
          valEl.style.bottom = `calc(${pct.toFixed(1)}% + 6px)`;
          valEl.textContent = fmtDur(lastDay.screenOnSec || 0);
        }
      }
    });
    updateVivoVisibleStats();
  }
}

function renderVivoApps(day, detail) {
  const listEl = document.getElementById('st-vivo-apps-list');
  const subEl = document.getElementById('st-vivo-apps-sub');
  const sessEl = document.getElementById('st-vivo-stat-sessions');
  const swEl = document.getElementById('st-vivo-stat-switches');
  if (!listEl) return;

  const sessionsCount = detail && Array.isArray(detail.sessions) ? detail.sessions.length : 0;
  const apps = detail && Array.isArray(detail.apps) ? detail.apps : [];
  const totalSwitches = apps.reduce((s, a) => s + (a.switches || 0), 0);

  if (sessEl) sessEl.textContent = String(sessionsCount);
  if (swEl) swEl.textContent = String(totalSwitches);
  if (subEl) subEl.textContent = `${fmtDateNice(day.date)}${apps.length ? ` • ${apps.length} app${apps.length === 1 ? '' : 's'} tracked` : ''}`;

  if (apps.length > 0) {
    const top = apps.slice(0, 6);
    const maxSec = Math.max(1, top[0].seconds);
    listEl.innerHTML = top.map(a => {
      const pctBar = Math.max(3, (a.seconds / maxSec) * 100);
      const initial = escapeHtml((a.name || '?').trim().charAt(0).toUpperCase());
      return `
        <div class="st-vivo-app-row">
          <div class="st-vivo-app-icon" style="background:${escapeHtml(a.color)};">${initial}</div>
          <div class="st-vivo-app-mid">
            <span class="st-vivo-app-name">${escapeHtml(a.name)}</span>
            <div class="st-vivo-app-track">
              <div class="st-vivo-app-fill" style="width:${pctBar.toFixed(1)}%;background:${escapeHtml(a.color)};"></div>
            </div>
          </div>
          <div class="st-vivo-app-right">
            <span class="st-vivo-app-time">${fmtDurLong(a.seconds)}</span>
            <span class="st-vivo-app-pct">${a.percent}%</span>
          </div>
        </div>
      `;
    }).join('');
    return;
  }

  // No per-app data yet for this historical day -> show crisp mini 24h timeline!
  const hourly = (detail && detail.hourlyMin) || [];
  const barsHtml = hourly.map((m, hr) => {
    const hPct = Math.max(m > 0 ? 6 : 2, Math.min(100, (m / 60) * 100));
    const color = m >= 45 ? '#0052FF' : (m >= 15 ? '#60A5FA' : (m > 0 ? '#93C5FD' : 'var(--progress-track)'));
    return `<div title="${String(hr).padStart(2, '0')}:00 — ${Math.round(m)}m" style="flex:1;height:${hPct}%;background:${color};border-radius:4px 4px 2px 2px;"></div>`;
  }).join('');

  listEl.innerHTML = `
    <div class="st-vivo-mini-hourly">
      <div style="display:flex;align-items:flex-end;gap:3px;height:68px;padding-top:6px;">${barsHtml}</div>
      <div style="display:flex;justify-content:space-between;font-size:10px;color:var(--text-subtle);font-family:var(--font-mono);">
        <span>12a</span><span>6a</span><span>12p</span><span>6p</span><span>11p</span>
      </div>
      <div class="st-vivo-mini-hourly-note">
        No per-app tracking was saved for this day yet (tracking started Dec 25, 2026). Above is your exact 24-hour active timeline from Windows logs.
      </div>
    </div>
  `;
}

function renderMainScreenTimeChart(data) {
  const svg = document.getElementById('st-main-svg');
  const empty = document.getElementById('st-chart-empty');
  const tooltip = document.getElementById('st-tooltip');
  const wrap = document.getElementById('st-main-chart-wrap');
  const legend = document.getElementById('st-legend-row');
  if (!svg || !wrap) return;

  svg.innerHTML = '';
  const days = data.days || [];
  if (days.length === 0) {
    if (empty) {
      empty.style.display = 'flex';
      empty.textContent = data.status && data.status.historyRefreshing
        ? 'Scanning Windows Event Logs (takes ~10s on first run)...'
        : 'No screen time logs available for this date range.';
    }
    return;
  }
  if (empty) empty.style.display = 'none';

  const W = Math.max(420, wrap.clientWidth - 8);
  const H = Math.max(220, wrap.clientHeight - 12);
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);

  const padL = 44;
  const padR = 14;
  const padT = 18;
  const padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const metric = stState.metric;
  const ctype = stState.chartType;
  const metricColors = {
    screenOnSec: '#0052FF',
    totalAwakeSec: '#0EA5E9',
    displayOffSec: '#F59E0B',
    sleepSec: '#8B5CF6'
  };
  const metricLabels = {
    screenOnSec: 'Screen-On',
    totalAwakeSec: 'Total Awake',
    displayOffSec: 'Display-Off',
    sleepSec: 'Sleep'
  };
  const activeColor = metricColors[metric] || '#0052FF';

  // Defs for gradients
  const defs = stEl('defs', {}, svg);
  const barGrad = stEl('linearGradient', { id: 'st-bar-grad', x1: '0%', y1: '0%', x2: '0%', y2: '100%' }, defs);
  stEl('stop', { offset: '0%', 'stop-color': activeColor, 'stop-opacity': '0.98' }, barGrad);
  stEl('stop', { offset: '100%', 'stop-color': activeColor, 'stop-opacity': '0.52' }, barGrad);

  const areaGrad = stEl('linearGradient', { id: 'st-area-grad', x1: '0%', y1: '0%', x2: '0%', y2: '100%' }, defs);
  stEl('stop', { offset: '0%', 'stop-color': activeColor, 'stop-opacity': '0.32' }, areaGrad);
  stEl('stop', { offset: '100%', 'stop-color': activeColor, 'stop-opacity': '0.02' }, areaGrad);

  const values = days.map(d => {
    if (ctype === 'stacked') return (d.screenOnSec || 0) + (d.displayOffSec || 0) + (d.sleepSec || 0);
    return d[metric] || 0;
  });
  const rawMax = Math.max(3600, ...values);
  const maxHours = Math.ceil((rawMax / 3600) / 2) * 2;
  const maxSec = ctype === 'stacked' ? Math.max(24 * 3600, maxHours * 3600) : Math.max(2 * 3600, maxHours * 3600);
  const avgSec = values.reduce((a, b) => a + b, 0) / values.length;

  // Gridlines + Y-axis labels
  const gridSteps = 4;
  for (let i = 0; i <= gridSteps; i++) {
    const frac = i / gridSteps;
    const y = padT + plotH - frac * plotH;
    stEl('line', {
      x1: padL, y1: y, x2: W - padR, y2: y,
      stroke: 'var(--border-color)', 'stroke-width': 1,
      'stroke-dasharray': i === 0 ? 'none' : '3,3'
    }, svg);
    const hrsLabel = Math.round((maxSec * frac) / 3600);
    const txt = stEl('text', {
      x: padL - 8, y: y + 4,
      'text-anchor': 'end', fill: 'var(--text-subtle)',
      'font-size': 10, 'font-family': 'var(--font-mono)'
    }, svg);
    txt.textContent = `${hrsLabel}h`;
  }

  const slotW = plotW / days.length;
  const barW = Math.max(3, Math.min(34, slotW * 0.68));
  const labelEvery = days.length > 35 ? 7 : (days.length > 18 ? 4 : (days.length > 10 ? 2 : 1));

  const showTip = (e, d) => {
    if (!tooltip) return;
    const avgDiff = (d.screenOnSec || 0) - ((data.summary && data.summary.avgScreenOnSec) || 0);
    const pct = data.summary && data.summary.avgScreenOnSec > 0
      ? Math.round((avgDiff / data.summary.avgScreenOnSec) * 100)
      : 0;
    const partialTag = d.isPartial ? ' (Today)' : '';
    tooltip.innerHTML = `
      <div class="st-tooltip-date">${escapeHtml(fmtDateNice(d.date))}${partialTag}</div>
      <div class="st-tooltip-row"><span>Screen-On</span><strong style="color:#60A5FA;">${fmtDur(d.screenOnSec)}</strong></div>
      <div class="st-tooltip-row"><span>Display-Off</span><strong style="color:#FBBF24;">${fmtDur(d.displayOffSec)}</strong></div>
      <div class="st-tooltip-row"><span>Sleep (S3)</span><strong style="color:#A78BFA;">${fmtDur(d.sleepSec)}</strong></div>
      ${d.hasAppData ? `<div class="st-tooltip-row"><span>Apps Tracked</span><strong style="color:#34D399;">${fmtDur(d.trackedAppSec)}</strong></div>` : ''}
      <div class="st-tooltip-hint">${pct >= 0 ? `+${pct}%` : `${pct}%`} vs range avg • Click to inspect</div>
    `;
    const rect = wrap.getBoundingClientRect();
    const x = Math.min(rect.width - 95, Math.max(95, e.clientX - rect.left));
    const y = Math.max(70, e.clientY - rect.top);
    tooltip.style.left = `${x}px`;
    tooltip.style.top = `${y}px`;
    tooltip.classList.add('visible');
  };

  const hideTip = () => { if (tooltip) tooltip.classList.remove('visible'); };

  const selectDay = (dateStr) => {
    stState.selectedDate = dateStr;
    renderMainScreenTimeChart(data);
    loadDayDetail(dateStr);
  };

  if (ctype === 'bar' || ctype === 'stacked') {
    days.forEach((d, idx) => {
      const cx = padL + idx * slotW + slotW / 2;
      const x = cx - barW / 2;
      const isSelected = d.date === stState.selectedDate;

      if (ctype === 'stacked') {
        const hOn = ((d.screenOnSec || 0) / maxSec) * plotH;
        const hOff = ((d.displayOffSec || 0) / maxSec) * plotH;
        const hSlp = ((d.sleepSec || 0) / maxSec) * plotH;
        let yBase = padT + plotH;

        const addSeg = (h, fill) => {
          if (h <= 0.5) return;
          yBase -= h;
          stEl('rect', {
            x, y: yBase, width: barW, height: h,
            fill, rx: Math.min(3, barW / 3),
            class: `st-bar${isSelected ? ' selected' : ''}`
          }, svg);
        };
        addSeg(hOn, '#0052FF');
        addSeg(hOff, '#F59E0B');
        addSeg(hSlp, '#8B5CF6');
      } else {
        const val = d[metric] || 0;
        const h = Math.max(val > 0 ? 2 : 0, (val / maxSec) * plotH);
        const y = padT + plotH - h;
        stEl('rect', {
          x, y, width: barW, height: h,
          rx: Math.min(5, barW / 2),
          fill: isSelected ? activeColor : 'url(#st-bar-grad)',
          opacity: isSelected ? 1 : (d.isPartial ? 0.72 : 0.9),
          class: `st-bar${isSelected ? ' selected' : ''}`
        }, svg);
      }

      // Invisible generous hit target for easy hovering & clicking
      const hit = stEl('rect', {
        x: padL + idx * slotW, y: padT, width: slotW, height: plotH,
        fill: 'transparent', class: 'st-point-hit'
      }, svg);
      hit.addEventListener('mousemove', e => showTip(e, d));
      hit.addEventListener('mouseleave', hideTip);
      hit.addEventListener('click', () => selectDay(d.date));
    });
  } else {
    // Smooth Cubic Bezier Area Line Chart
    const pts = days.map((d, idx) => ({
      x: padL + idx * slotW + slotW / 2,
      y: padT + plotH - ((d[metric] || 0) / maxSec) * plotH,
      d
    }));
    let lineD = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
    for (let i = 1; i < pts.length; i++) {
      const p0 = pts[i - 1];
      const p1 = pts[i];
      const cx1 = (p0.x + (p1.x - p0.x) * 0.45).toFixed(1);
      const cx2 = (p1.x - (p1.x - p0.x) * 0.45).toFixed(1);
      lineD += ` C ${cx1} ${p0.y.toFixed(1)}, ${cx2} ${p1.y.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
    }
    const baseLine = (padT + plotH).toFixed(1);
    const areaD = `${lineD} L ${pts[pts.length - 1].x.toFixed(1)} ${baseLine} L ${pts[0].x.toFixed(1)} ${baseLine} Z`;
    stEl('path', { d: areaD, fill: 'url(#st-area-grad)' }, svg);
    stEl('path', {
      d: lineD, fill: 'none', stroke: activeColor,
      'stroke-width': 2.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round'
    }, svg);

    pts.forEach((p, idx) => {
      const isSelected = p.d.date === stState.selectedDate;
      stEl('circle', {
        cx: p.x, cy: p.y, r: isSelected ? 5.5 : (days.length <= 21 ? 3.5 : 2.2),
        fill: isSelected ? '#FFFFFF' : activeColor,
        stroke: activeColor, 'stroke-width': isSelected ? 2.5 : 1
      }, svg);
      const hit = stEl('rect', {
        x: padL + idx * slotW, y: padT, width: slotW, height: plotH,
        fill: 'transparent', class: 'st-point-hit'
      }, svg);
      hit.addEventListener('mousemove', e => showTip(e, p.d));
      hit.addEventListener('mouseleave', hideTip);
      hit.addEventListener('click', () => selectDay(p.d.date));
    });
  }

  // Average dashed reference line (only for single-metric charts)
  if (ctype !== 'stacked' && days.length > 1) {
    const avgY = padT + plotH - (avgSec / maxSec) * plotH;
    stEl('line', {
      x1: padL, y1: avgY, x2: W - padR, y2: avgY,
      stroke: 'var(--text-subtle)', 'stroke-width': 1.4, 'stroke-dasharray': '5,4'
    }, svg);
    const pillBg = stEl('rect', {
      x: W - padR - 86, y: Math.max(2, avgY - 17),
      width: 86, height: 15, rx: 7, fill: 'var(--bg-card)', stroke: 'var(--border-color)'
    }, svg);
    const avgLbl = stEl('text', {
      x: W - padR - 43, y: Math.max(12, avgY - 6),
      'text-anchor': 'middle', fill: 'var(--text-main)',
      'font-size': 9.5, 'font-weight': 700, 'font-family': 'var(--font-mono)'
    }, svg);
    avgLbl.textContent = `AVG ${fmtDur(avgSec)}`;
    void pillBg;
  }

  // X-axis date labels
  days.forEach((d, idx) => {
    if (idx % labelEvery !== 0 && idx !== days.length - 1) return;
    const cx = padL + idx * slotW + slotW / 2;
    const lbl = stEl('text', {
      x: cx, y: H - 11,
      'text-anchor': 'middle',
      fill: d.date === stState.selectedDate ? activeColor : 'var(--text-subtle)',
      'font-size': 9.5,
      'font-weight': d.date === stState.selectedDate ? 800 : 600,
      'font-family': 'var(--font-mono)'
    }, svg);
    lbl.textContent = days.length <= 7 ? `${fmtDayName(d.date)} ${d.date.slice(8)}` : fmtDateShort(d.date);
  });

  if (legend) {
    legend.innerHTML = ctype === 'stacked'
      ? `<span class="st-legend-item"><i class="st-dot" style="background:#0052FF;"></i> Screen-On</span>
         <span class="st-legend-item"><i class="st-dot" style="background:#F59E0B;"></i> Display-Off (Awake)</span>
         <span class="st-legend-item"><i class="st-dot" style="background:#8B5CF6;"></i> Sleep (S3)</span>`
      : `<span class="st-legend-item"><i class="st-dot" style="background:${activeColor};"></i> ${metricLabels[metric]}</span>
         <span class="st-legend-item"><i class="st-dash"></i> Range Average (${fmtDur(avgSec)}/day)</span>`;
  }
}

async function loadDayDetail(dateStr) {
  try {
    const res = await fetch(`${API_BASE}/api/screentime/day?date=${encodeURIComponent(dateStr)}`);
    if (!res.ok) return;
    const detail = await res.json();
    stState.dayDetail = detail;
    if (stState.detailedMode) {
      renderDayInspector(detail);
      if (stState.appsScope === 'day') renderAppsSection();
    } else {
      renderVivoView();
    }
  } catch {}
}

function renderDayInspector(d) {
  const title = document.getElementById('st-day-title');
  const sub = document.getElementById('st-day-subtitle');
  const badge = document.getElementById('st-day-total-badge');
  const onEl = document.getElementById('st-day-on');
  const offEl = document.getElementById('st-day-off');
  const slpEl = document.getElementById('st-day-sleep');
  const sessEl = document.getElementById('st-sessions-list');

  if (title) title.textContent = `${fmtDateNice(d.date)}${d.isPartial ? ' (Today)' : ''}`;
  if (sub) sub.textContent = `24-hour screen-on breakdown • ${d.sessions ? d.sessions.length : 0} active sessions`;
  if (badge) badge.textContent = fmtDur(d.screenOnSec);
  if (onEl) onEl.textContent = fmtDur(d.screenOnSec);
  if (offEl) offEl.textContent = fmtDur(d.displayOffSec);
  if (slpEl) slpEl.textContent = fmtDur(d.sleepSec);

  if (sessEl) {
    if (!d.sessions || d.sessions.length === 0) {
      sessEl.innerHTML = `<span style="font-size:11.5px;color:var(--text-subtle);">No active sessions recorded for this day.</span>`;
    } else {
      sessEl.innerHTML = d.sessions.map(s =>
        `<span class="st-session-chip">${escapeHtml(s.start)} → ${escapeHtml(s.end)} (${fmtDur(s.durSec)})</span>`
      ).join('');
    }
  }

  renderHourlyChart(d);
}

function renderHourlyChart(d) {
  const svg = document.getElementById('st-hourly-svg');
  const tooltip = document.getElementById('st-hourly-tooltip');
  if (!svg) return;
  const wrap = svg.parentElement;
  svg.innerHTML = '';

  const W = Math.max(260, wrap.clientWidth - 12);
  const H = Math.max(120, wrap.clientHeight - 12);
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);

  const padL = 26, padR = 6, padT = 10, padB = 22;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const hourly = d.hourlyMin || new Array(24).fill(0);
  const slotW = plotW / 24;
  const barW = Math.max(3, slotW * 0.7);

  [0, 30, 60].forEach(m => {
    const y = padT + plotH - (m / 60) * plotH;
    stEl('line', {
      x1: padL, y1: y, x2: W - padR, y2: y,
      stroke: 'var(--border-color)', 'stroke-width': 1,
      'stroke-dasharray': m === 0 ? 'none' : '2,3'
    }, svg);
    const t = stEl('text', {
      x: padL - 4, y: y + 3, 'text-anchor': 'end',
      fill: 'var(--text-subtle)', 'font-size': 9, 'font-family': 'var(--font-mono)'
    }, svg);
    t.textContent = `${m}m`;
  });

  hourly.forEach((mins, hr) => {
    const h = Math.max(mins > 0 ? 2 : 0, (Math.min(60, mins) / 60) * plotH);
    const x = padL + hr * slotW + (slotW - barW) / 2;
    const y = padT + plotH - h;
    const bar = stEl('rect', {
      x, y, width: barW, height: h,
      rx: Math.min(3, barW / 2),
      fill: mins >= 45 ? '#0052FF' : (mins >= 20 ? '#3B82F6' : '#93C5FD'),
      class: 'st-bar'
    }, svg);

    const hit = stEl('rect', {
      x: padL + hr * slotW, y: padT, width: slotW, height: plotH,
      fill: 'transparent', class: 'st-point-hit'
    }, svg);
    hit.addEventListener('mousemove', e => {
      if (!tooltip) return;
      const hrLbl = `${String(hr).padStart(2, '0')}:00 – ${String(hr).padStart(2, '0')}:59`;
      tooltip.innerHTML = `<div class="st-tooltip-date">${hrLbl}</div><div class="st-tooltip-row"><span>Screen-On</span><strong>${Math.round(mins)}m</strong></div>`;
      const rect = wrap.getBoundingClientRect();
      tooltip.style.left = `${Math.min(rect.width - 75, Math.max(75, e.clientX - rect.left))}px`;
      tooltip.style.top = `${Math.max(45, e.clientY - rect.top)}px`;
      tooltip.classList.add('visible');
    });
    hit.addEventListener('mouseleave', () => { if (tooltip) tooltip.classList.remove('visible'); });
    void bar;

    if (hr % 4 === 0) {
      const lbl = stEl('text', {
        x: padL + hr * slotW + slotW / 2, y: H - 6,
        'text-anchor': 'middle', fill: 'var(--text-subtle)',
        'font-size': 9, 'font-family': 'var(--font-mono)'
      }, svg);
      lbl.textContent = hr === 0 ? '12a' : (hr === 12 ? '12p' : (hr > 12 ? `${hr - 12}p` : `${hr}a`));
    }
  });
}

function renderWeekdayChart(pattern) {
  const svg = document.getElementById('st-weekday-svg');
  const insight = document.getElementById('st-weekday-insight');
  if (!svg) return;
  const wrap = svg.parentElement;
  svg.innerHTML = '';

  if (!pattern || pattern.length === 0) return;
  const W = Math.max(240, wrap.clientWidth - 16);
  const H = Math.max(150, wrap.clientHeight - 16);
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);

  const maxSec = Math.max(3600, ...pattern.map(p => p.avgSec || 0));
  const rowH = H / pattern.length;
  const labelW = 36;
  const valW = 54;
  const barMaxW = Math.max(40, W - labelW - valW - 10);

  let top = pattern[0];
  let low = pattern[0];
  pattern.forEach(p => {
    if (p.avgSec > top.avgSec) top = p;
    if (p.avgSec < low.avgSec && p.daysCount > 0) low = p;
  });

  pattern.forEach((p, idx) => {
    const y = idx * rowH + rowH * 0.22;
    const h = Math.max(10, rowH * 0.56);
    const w = ((p.avgSec || 0) / maxSec) * barMaxW;
    const isPeak = p.day === top.day && top.avgSec > 0;

    const lbl = stEl('text', {
      x: 0, y: y + h * 0.72, fill: isPeak ? 'var(--primary)' : 'var(--text-muted)',
      'font-size': 11, 'font-weight': 700
    }, svg);
    lbl.textContent = p.day;

    stEl('rect', {
      x: labelW, y, width: barMaxW, height: h,
      rx: h / 2, fill: 'var(--progress-track)'
    }, svg);

    if (w > 1) {
      stEl('rect', {
        x: labelW, y, width: w, height: h,
        rx: h / 2, fill: isPeak ? '#0052FF' : '#60A5FA'
      }, svg);
    }

    const vLbl = stEl('text', {
      x: W, y: y + h * 0.72, 'text-anchor': 'end',
      fill: 'var(--text-main)', 'font-size': 10.5,
      'font-weight': 700, 'font-family': 'var(--font-mono)'
    }, svg);
    vLbl.textContent = fmtDur(p.avgSec);
  });

  if (insight && top.avgSec > 0) {
    insight.textContent = `Busiest day: ${top.day} (${fmtDur(top.avgSec)} avg) • Lightest: ${low.day} (${fmtDur(low.avgSec)} avg)`;
  }
}

function renderAppsSection() {
  const listEl = document.getElementById('st-apps-list');
  const donutSvg = document.getElementById('st-donut-svg');
  const donutVal = document.getElementById('st-donut-val');
  const donutLbl = document.getElementById('st-donut-lbl');
  const legendEl = document.getElementById('st-cat-legend');
  const subEl = document.getElementById('st-apps-subtitle');
  if (!listEl || !donutSvg) return;

  const source = (stState.appsScope === 'day' && stState.dayDetail) ? stState.dayDetail : stState.overview;
  const allApps = (source && source.apps) ? source.apps : [];
  const categories = (source && source.categories) ? source.categories : [];
  const totalSec = (source && source.totalAppSec) ? source.totalAppSec : 0;

  if (subEl) {
    subEl.textContent = stState.appsScope === 'day' && stState.selectedDate
      ? `Apps used on ${fmtDateNice(stState.selectedDate)}`
      : 'Like phone Screen Time — see which apps use your laptop most';
  }

  // Render Donut SVG (by category)
  donutSvg.innerHTML = '';
  const r = 76;
  const circ = 2 * Math.PI * r;
  stEl('circle', {
    cx: 110, cy: 110, r, fill: 'none',
    stroke: 'var(--progress-track)', 'stroke-width': 22
  }, donutSvg);

  if (donutVal) donutVal.textContent = fmtDur(totalSec);
  if (donutLbl) donutLbl.textContent = totalSec > 0 ? 'Tracked Apps' : 'Waiting...';

  if (totalSec > 0 && categories.length > 0) {
    let offset = 0;
    categories.forEach(c => {
      const segLen = Math.max(2, (c.seconds / totalSec) * circ);
      const seg = stEl('circle', {
        cx: 110, cy: 110, r, fill: 'none',
        stroke: c.color, 'stroke-width': 22,
        'stroke-dasharray': `${segLen} ${circ - segLen}`,
        'stroke-dashoffset': -offset,
        class: 'st-donut-seg'
      }, donutSvg);
      seg.addEventListener('mouseenter', () => {
        if (donutVal) donutVal.textContent = fmtDur(c.seconds);
        if (donutLbl) donutLbl.textContent = `${c.category} (${c.percent}%)`;
      });
      seg.addEventListener('mouseleave', () => {
        if (donutVal) donutVal.textContent = fmtDur(totalSec);
        if (donutLbl) donutLbl.textContent = 'Tracked Apps';
      });
      seg.addEventListener('click', () => {
        stState.appCategory = (stState.appCategory === c.category) ? 'All' : c.category;
        document.querySelectorAll('#st-cat-pills .st-cat-pill').forEach(b => {
          b.classList.toggle('active', b.getAttribute('data-cat') === stState.appCategory);
        });
        renderAppsSection();
      });
      offset += segLen;
    });
  }

  if (legendEl) {
    if (categories.length === 0) {
      legendEl.innerHTML = `<div style="text-align:center;font-size:11.5px;color:var(--text-subtle);">Categories appear as you switch apps</div>`;
    } else {
      legendEl.innerHTML = categories.map(c => `
        <div class="st-cat-leg-row">
          <span class="st-cat-leg-left"><i class="st-dot" style="background:${escapeHtml(c.color)};"></i>${escapeHtml(c.category)}</span>
          <span class="st-cat-leg-val">${c.percent}% • ${fmtDur(c.seconds)}</span>
        </div>
      `).join('');
    }
  }

  // Filter & Sort apps
  let filtered = allApps.slice();
  if (stState.appCategory !== 'All') {
    filtered = filtered.filter(a => a.category === stState.appCategory);
  }
  if (stState.appSearch) {
    filtered = filtered.filter(a =>
      a.name.toLowerCase().includes(stState.appSearch) ||
      a.exe.toLowerCase().includes(stState.appSearch) ||
      a.category.toLowerCase().includes(stState.appSearch)
    );
  }
  if (stState.appSort === 'switches') {
    filtered.sort((a, b) => (b.switches || 0) - (a.switches || 0));
  } else if (stState.appSort === 'name') {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  } else {
    filtered.sort((a, b) => b.seconds - a.seconds);
  }

  if (filtered.length === 0) {
    listEl.innerHTML = `<div class="st-apps-empty">
      ${allApps.length === 0
        ? `<strong>Per-app tracking is ready &amp; live!</strong><br>Use your laptop normally while Apex runs in the background — every app you switch to will appear here automatically with time, share %, and switch counts.`
        : `No apps match your current filter or search.`}
    </div>`;
    return;
  }

  const maxAppSec = Math.max(1, ...filtered.map(a => a.seconds));
  listEl.innerHTML = filtered.map(a => {
    const pctBar = Math.max(2, (a.seconds / maxAppSec) * 100);
    const initial = escapeHtml((a.name || '?').trim().charAt(0).toUpperCase());
    return `
      <div class="st-app-row">
        <div class="st-app-icon" style="background:${escapeHtml(a.color)};">${initial}</div>
        <div class="st-app-main">
          <div class="st-app-top">
            <span class="st-app-name">${escapeHtml(a.name)}</span>
            <span class="st-app-cat-tag">${escapeHtml(a.category)}</span>
          </div>
          <div class="st-app-bar-track">
            <div class="st-app-bar-fill" style="width:${pctBar.toFixed(1)}%;background:${escapeHtml(a.color)};"></div>
          </div>
        </div>
        <div class="st-app-right">
          <span class="st-app-dur">${fmtDurLong(a.seconds)}</span>
          <span class="st-app-meta">${a.percent}% • ${a.switches || 0} switches</span>
        </div>
      </div>
    `;
  }).join('');
}
