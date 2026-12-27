// Apex Windows Optimizer Pro - Screen Time & Live App Usage Tracker
// Zero-dependency backend module combining Windows Event Log history with a
// lightweight resident foreground-app tracker (privacy-safe: process name only, no window titles).

const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const APP_DATA_FILE = path.join(__dirname, 'screentime.data.json');
const HISTORY_CACHE_FILE = path.join(__dirname, 'screentime.history.cache.json');
const CONFIG_FILE = path.join(__dirname, 'screentime.config.json');

const DEFAULT_CONFIG = {
    enabled: true,
    idleMinutes: 5,
    historyDays: 90
};

const APP_META = {
    // Coding & Dev
    code: { name: 'VS Code', category: 'Coding & Dev', color: '#007ACC' },
    cursor: { name: 'Cursor', category: 'Coding & Dev', color: '#6366F1' },
    antigravity: { name: 'Antigravity', category: 'Coding & Dev', color: '#38BDF8' },
    windsurf: { name: 'Windsurf', category: 'Coding & Dev', color: '#0EA5E9' },
    devenv: { name: 'Visual Studio', category: 'Coding & Dev', color: '#8B5CF6' },
    pycharm64: { name: 'PyCharm', category: 'Coding & Dev', color: '#22C55E' },
    idea64: { name: 'IntelliJ IDEA', category: 'Coding & Dev', color: '#EC4899' },
    webstorm64: { name: 'WebStorm', category: 'Coding & Dev', color: '#06B6D4' },
    clion64: { name: 'CLion', category: 'Coding & Dev', color: '#14B8A6' },
    androidstudio64: { name: 'Android Studio', category: 'Coding & Dev', color: '#16A34A' },
    windowsterminal: { name: 'Windows Terminal', category: 'Coding & Dev', color: '#334155' },
    wt: { name: 'Windows Terminal', category: 'Coding & Dev', color: '#334155' },
    powershell: { name: 'PowerShell', category: 'Coding & Dev', color: '#0284C7' },
    pwsh: { name: 'PowerShell 7', category: 'Coding & Dev', color: '#0369A1' },
    cmd: { name: 'Command Prompt', category: 'Coding & Dev', color: '#475569' },
    git: { name: 'Git', category: 'Coding & Dev', color: '#F97316' },
    githubdesktop: { name: 'GitHub Desktop', category: 'Coding & Dev', color: '#6D28D9' },
    postman: { name: 'Postman', category: 'Coding & Dev', color: '#F97316' },
    'docker desktop': { name: 'Docker Desktop', category: 'Coding & Dev', color: '#2563EB' },
    sublime_text: { name: 'Sublime Text', category: 'Coding & Dev', color: '#F59E0B' },
    'notepad++': { name: 'Notepad++', category: 'Coding & Dev', color: '#84CC16' },
    obsidian: { name: 'Obsidian', category: 'Coding & Dev', color: '#7C3AED' },
    // Browsers
    chrome: { name: 'Google Chrome', category: 'Browsers', color: '#2563EB' },
    msedge: { name: 'Microsoft Edge', category: 'Browsers', color: '#0EA5E9' },
    firefox: { name: 'Firefox', category: 'Browsers', color: '#EA580C' },
    brave: { name: 'Brave Browser', category: 'Browsers', color: '#F97316' },
    opera: { name: 'Opera', category: 'Browsers', color: '#EF4444' },
    vivaldi: { name: 'Vivaldi', category: 'Browsers', color: '#DC2626' },
    arc: { name: 'Arc Browser', category: 'Browsers', color: '#EC4899' },
    // Chat & Social
    whatsapp: { name: 'WhatsApp', category: 'Chat & Social', color: '#10B981' },
    'whatsapp.root': { name: 'WhatsApp', category: 'Chat & Social', color: '#10B981' },
    telegram: { name: 'Telegram', category: 'Chat & Social', color: '#0EA5E9' },
    discord: { name: 'Discord', category: 'Chat & Social', color: '#5865F2' },
    slack: { name: 'Slack', category: 'Chat & Social', color: '#E11D48' },
    teams: { name: 'Microsoft Teams', category: 'Chat & Social', color: '#4F46E5' },
    'ms-teams': { name: 'Microsoft Teams', category: 'Chat & Social', color: '#4F46E5' },
    zoom: { name: 'Zoom', category: 'Chat & Social', color: '#2563EB' },
    skype: { name: 'Skype', category: 'Chat & Social', color: '#0284C7' },
    signal: { name: 'Signal', category: 'Chat & Social', color: '#3B82F6' },
    // Media
    vlc: { name: 'VLC Media Player', category: 'Media', color: '#F97316' },
    spotify: { name: 'Spotify', category: 'Media', color: '#1DB954' },
    mpv: { name: 'mpv Player', category: 'Media', color: '#9333EA' },
    wmplayer: { name: 'Windows Media Player', category: 'Media', color: '#3B82F6' },
    photos: { name: 'Photos', category: 'Media', color: '#06B6D4' },
    obs64: { name: 'OBS Studio', category: 'Media', color: '#334155' },
    capcut: { name: 'CapCut', category: 'Media', color: '#0F172A' },
    audacity: { name: 'Audacity', category: 'Media', color: '#2563EB' },
    // Docs & Study
    winword: { name: 'Microsoft Word', category: 'Docs & Study', color: '#2563EB' },
    excel: { name: 'Microsoft Excel', category: 'Docs & Study', color: '#16A34A' },
    powerpnt: { name: 'PowerPoint', category: 'Docs & Study', color: '#EA580C' },
    onenote: { name: 'OneNote', category: 'Docs & Study', color: '#7C3AED' },
    acrord32: { name: 'Adobe Reader', category: 'Docs & Study', color: '#DC2626' },
    acrobat: { name: 'Adobe Acrobat', category: 'Docs & Study', color: '#DC2626' },
    sumatrapdf: { name: 'SumatraPDF', category: 'Docs & Study', color: '#D97706' },
    foxitpdfreader: { name: 'Foxit PDF Reader', category: 'Docs & Study', color: '#EA580C' },
    notion: { name: 'Notion', category: 'Docs & Study', color: '#475569' },
    anki: { name: 'Anki', category: 'Docs & Study', color: '#0EA5E9' },
    wps: { name: 'WPS Office', category: 'Docs & Study', color: '#EF4444' },
    notepad: { name: 'Notepad', category: 'Docs & Study', color: '#64748B' },
    wordpad: { name: 'WordPad', category: 'Docs & Study', color: '#64748B' },
    matlab: { name: 'MATLAB', category: 'Docs & Study', color: '#D97706' },
    // System & Utilities
    explorer: { name: 'File Explorer', category: 'System & Other', color: '#EAB308' },
    taskmgr: { name: 'Task Manager', category: 'System & Other', color: '#0EA5E9' },
    systemsettings: { name: 'Windows Settings', category: 'System & Other', color: '#64748B' },
    'flow.launcher': { name: 'Flow Launcher', category: 'System & Other', color: '#6366F1' },
    mmc: { name: 'System Console', category: 'System & Other', color: '#64748B' },
    regedit: { name: 'Registry Editor', category: 'System & Other', color: '#475569' }
};

const CATEGORY_COLORS = {
    'Coding & Dev': '#0052FF',
    'Browsers': '#0EA5E9',
    'Chat & Social': '#10B981',
    'Media': '#F59E0B',
    'Docs & Study': '#8B5CF6',
    'System & Other': '#64748B'
};

function formatLocalDate(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
}

function isValidDateStr(s) {
    return typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s);
}

function getAppInfo(exeRaw) {
    const exe = String(exeRaw || '').trim().toLowerCase().replace(/\.exe$/i, '');
    if (APP_META[exe]) {
        return { exe, ...APP_META[exe] };
    }
    const pretty = exe
        .replace(/[_\-.]+/g, ' ')
        .replace(/\b\w/g, c => c.toUpperCase())
        .trim() || 'Unknown App';
    return {
        exe,
        name: pretty,
        category: 'System & Other',
        color: CATEGORY_COLORS['System & Other']
    };
}

function loadJson(filePath, fallback) {
    try {
        if (fs.existsSync(filePath)) {
            return JSON.parse(fs.readFileSync(filePath, 'utf8'));
        }
    } catch {}
    return fallback;
}

function saveJson(filePath, data) {
    try {
        fs.writeFileSync(filePath, JSON.stringify(data));
    } catch {}
}

class ScreenTimeManager {
    constructor(runEngineFn, logActivityFn) {
        this.runEngine = runEngineFn;
        this.logActivity = logActivityFn || (() => {});

        this.config = { ...DEFAULT_CONFIG, ...loadJson(CONFIG_FILE, {}) };
        this.appData = loadJson(APP_DATA_FILE, {
            trackingStartedAt: new Date().toISOString(),
            days: {}
        });
        if (!this.appData || typeof this.appData !== 'object') {
            this.appData = { trackingStartedAt: new Date().toISOString(), days: {} };
        }
        if (!this.appData.days) this.appData.days = {};

        this.historyCache = loadJson(HISTORY_CACHE_FILE, null);
        this.historyRefreshing = false;

        this.trackerProc = null;
        this.lastTickTs = 0;
        this.lastExe = null;
        this.currentApp = null;
        this.currentIdle = false;
        this.currentIdleSec = 0;
        this.currentSessionSec = 0;
        this.dirty = false;

        this.saveTimer = setInterval(() => this.flushData(), 30000);
        this.historyTimer = setInterval(() => this.refreshHistory(true), 5 * 60 * 1000);

        // Clean shutdown hooks
        const cleanup = () => {
            this.stopTracker();
            this.flushData();
        };
        process.on('exit', cleanup);
        process.on('SIGINT', () => { cleanup(); process.exit(0); });
        process.on('SIGTERM', () => { cleanup(); process.exit(0); });
    }

    init() {
        // Warm history in background without blocking HTTP startup
        this.refreshHistory(true);
        if (this.config.enabled) {
            this.startTracker();
        }
    }

    flushData() {
        if (!this.dirty) return;
        this.dirty = false;
        saveJson(APP_DATA_FILE, this.appData);
    }

    saveConfig() {
        saveJson(CONFIG_FILE, this.config);
    }

    async refreshHistory(silent = false) {
        if (this.historyRefreshing) {
            return this.historyCache;
        }
        this.historyRefreshing = true;
        try {
            const res = await this.runEngine('GetScreenTimeHistory', { Mode: String(this.config.historyDays || 90) });
            if (res && res.success && Array.isArray(res.days)) {
                this.historyCache = res;
                saveJson(HISTORY_CACHE_FILE, res);
                if (!silent) {
                    this.logActivity(`Screen Time: Synced ${res.daysCount} days of Windows session history.`);
                }
            }
        } catch (err) {
            if (!silent) {
                this.logActivity(`Screen Time: History sync failed (${err.message}).`);
            }
        } finally {
            this.historyRefreshing = false;
        }
        return this.historyCache;
    }

    startTracker() {
        if (this.trackerProc || process.platform !== 'win32') return;

        // Lightweight Win32 foreground + idle watcher (no window titles read for privacy)
        const psScript = `
$ErrorActionPreference = 'SilentlyContinue'
Add-Type -TypeDefinition @"
using System;
using System.Runtime.InteropServices;
public static class ApexFocusMon {
    [StructLayout(LayoutKind.Sequential)]
    public struct LASTINPUTINFO {
        public uint cbSize;
        public uint dwTime;
    }
    [DllImport("user32.dll")] public static extern IntPtr GetForegroundWindow();
    [DllImport("user32.dll")] public static extern uint GetWindowThreadProcessId(IntPtr hWnd, out uint lpdwProcessId);
    [DllImport("user32.dll")] public static extern bool GetLastInputInfo(ref LASTINPUTINFO plii);
    public static uint GetIdleSeconds() {
        LASTINPUTINFO lii = new LASTINPUTINFO();
        lii.cbSize = (uint)Marshal.SizeOf(typeof(LASTINPUTINFO));
        if (!GetLastInputInfo(ref lii)) return 0;
        uint tick = unchecked((uint)Environment.TickCount);
        uint diff = unchecked(tick - lii.dwTime);
        return diff / 1000u;
    }
}
"@
while ($true) {
    $hwnd = [ApexFocusMon]::GetForegroundWindow()
    $idle = [ApexFocusMon]::GetIdleSeconds()
    $exe = ''
    $pidOut = 0
    if ($hwnd -ne [IntPtr]::Zero) {
        [uint32]$procId = 0
        [void][ApexFocusMon]::GetWindowThreadProcessId($hwnd, [ref]$procId)
        $pidOut = $procId
        if ($procId -gt 0) {
            $p = Get-Process -Id $procId -ErrorAction SilentlyContinue
            if ($p -and $p.ProcessName) { $exe = $p.ProcessName.ToLowerInvariant() }
        }
    }
    [Console]::Out.WriteLine("{""exe"":""$exe"",""pid"":$pidOut,""idle"":$idle}")
    [Console]::Out.Flush()
    Start-Sleep -Seconds 3
}
`;
        try {
            const proc = spawn('powershell.exe', [
                '-NoProfile',
                '-ExecutionPolicy', 'Bypass',
                '-WindowStyle', 'Hidden',
                '-Command', psScript
            ], { windowsHide: true, stdio: ['ignore', 'pipe', 'ignore'] });

            this.trackerProc = proc;
            this.lastTickTs = Date.now();
            let buffer = '';

            proc.stdout.on('data', chunk => {
                buffer += chunk.toString('utf8');
                const lines = buffer.split(/\r?\n/);
                buffer = lines.pop() || '';
                for (const line of lines) {
                    const trimmed = line.trim();
                    if (!trimmed.startsWith('{')) continue;
                    try {
                        const evt = JSON.parse(trimmed);
                        this.handleTick(evt);
                    } catch {}
                }
            });

            proc.on('close', () => {
                this.trackerProc = null;
                this.currentApp = null;
            });

            proc.on('error', () => {
                this.trackerProc = null;
            });
        } catch {
            this.trackerProc = null;
        }
    }

    stopTracker() {
        if (this.trackerProc) {
            try { this.trackerProc.kill(); } catch {}
            this.trackerProc = null;
        }
        this.currentApp = null;
        this.lastTickTs = 0;
        this.lastExe = null;
        this.currentSessionSec = 0;
    }

    handleTick(evt) {
        if (!this.config.enabled) return;
        const nowTs = Date.now();
        const rawDelta = this.lastTickTs > 0 ? (nowTs - this.lastTickTs) / 1000 : 0;
        this.lastTickTs = nowTs;

        // Guard against sleep/hibernate jumps (max 8s per 3s tick)
        const deltaSec = (rawDelta > 0 && rawDelta <= 10) ? rawDelta : 3;

        const idleSec = Number(evt.idle) || 0;
        this.currentIdleSec = idleSec;

        const exe = String(evt.exe || '').trim().toLowerCase();
        const idleThresholdSec = this.config.idleMinutes > 0 ? this.config.idleMinutes * 60 : Infinity;

        // Skip lock screen, empty foreground, idle shell, or AFK
        const isLocked = exe === 'lockapp' || exe === 'logonui';
        const isIdle = isLocked || idleSec >= idleThresholdSec || !exe || exe === 'idle';

        this.currentIdle = isIdle;

        if (isIdle) {
            this.lastExe = null;
            this.currentApp = null;
            this.currentSessionSec = 0;
            return;
        }

        const info = getAppInfo(exe);
        const isSwitch = (this.lastExe !== info.exe);
        if (isSwitch) {
            this.lastExe = info.exe;
            this.currentSessionSec = deltaSec;
        } else {
            this.currentSessionSec += deltaSec;
        }

        this.currentApp = {
            exe: info.exe,
            name: info.name,
            category: info.category,
            color: info.color,
            sessionSec: Math.round(this.currentSessionSec)
        };

        const nowDate = new Date(nowTs);
        const dateKey = formatLocalDate(nowDate);
        const hour = nowDate.getHours();

        if (!this.appData.days[dateKey]) {
            this.appData.days[dateKey] = {};
        }
        const dayApps = this.appData.days[dateKey];
        if (!dayApps[info.exe]) {
            dayApps[info.exe] = {
                exe: info.exe,
                name: info.name,
                category: info.category,
                color: info.color,
                seconds: 0,
                switches: 0,
                hourlySec: new Array(24).fill(0)
            };
        }
        const entry = dayApps[info.exe];
        entry.name = info.name;
        entry.category = info.category;
        entry.color = info.color;
        entry.seconds += deltaSec;
        if (!Array.isArray(entry.hourlySec) || entry.hourlySec.length !== 24) {
            entry.hourlySec = new Array(24).fill(0);
        }
        entry.hourlySec[hour] += deltaSec;
        if (isSwitch) entry.switches += 1;
        this.dirty = true;
    }

    getStatus() {
        return {
            enabled: this.config.enabled,
            trackerRunning: Boolean(this.trackerProc),
            idleMinutes: this.config.idleMinutes,
            isIdle: this.currentIdle,
            idleSec: this.currentIdleSec,
            currentApp: this.currentApp,
            trackingStartedAt: this.appData.trackingStartedAt,
            historyReady: Boolean(this.historyCache && Array.isArray(this.historyCache.days)),
            historyRefreshing: this.historyRefreshing,
            historyUpdatedAt: this.historyCache ? this.historyCache.generatedAt : null,
            oldestLogDate: this.historyCache ? this.historyCache.oldestLogDate : null
        };
    }

    updateConfig(body = {}) {
        if (typeof body.enabled === 'boolean') {
            this.config.enabled = body.enabled;
            if (body.enabled) {
                this.startTracker();
                this.logActivity('Screen Time: Live app tracking resumed.');
            } else {
                this.stopTracker();
                this.flushData();
                this.logActivity('Screen Time: Live app tracking paused.');
            }
        }
        if (typeof body.idleMinutes === 'number' && Number.isFinite(body.idleMinutes)) {
            const allowed = [0, 2, 5, 10, 15, 30];
            this.config.idleMinutes = allowed.includes(body.idleMinutes)
                ? body.idleMinutes
                : Math.min(60, Math.max(0, Math.round(body.idleMinutes)));
        }
        this.saveConfig();
        return this.getStatus();
    }

    clearAppData() {
        this.appData = {
            trackingStartedAt: new Date().toISOString(),
            days: {}
        };
        this.dirty = true;
        this.flushData();
        this.logActivity('Screen Time: Recorded per-app usage history cleared.');
        return { success: true, trackingStartedAt: this.appData.trackingStartedAt };
    }

    aggregateApps(dateKeys) {
        const map = {};
        let totalSec = 0;
        for (const k of dateKeys) {
            const dayApps = this.appData.days[k];
            if (!dayApps) continue;
            for (const exe of Object.keys(dayApps)) {
                const a = dayApps[exe];
                if (!map[exe]) {
                    const meta = getAppInfo(exe);
                    map[exe] = {
                        exe: meta.exe,
                        name: meta.name,
                        category: meta.category,
                        color: meta.color,
                        seconds: 0,
                        switches: 0
                    };
                }
                map[exe].seconds += Number(a.seconds) || 0;
                map[exe].switches += Number(a.switches) || 0;
                totalSec += Number(a.seconds) || 0;
            }
        }

        const apps = Object.values(map)
            .map(a => ({
                ...a,
                seconds: Math.round(a.seconds),
                percent: totalSec > 0 ? Math.round((a.seconds / totalSec) * 1000) / 10 : 0
            }))
            .sort((a, b) => b.seconds - a.seconds);

        const catMap = {};
        for (const a of apps) {
            if (!catMap[a.category]) {
                catMap[a.category] = {
                    category: a.category,
                    color: CATEGORY_COLORS[a.category] || '#64748B',
                    seconds: 0,
                    percent: 0
                };
            }
            catMap[a.category].seconds += a.seconds;
        }
        const categories = Object.values(catMap)
            .map(c => ({
                ...c,
                percent: totalSec > 0 ? Math.round((c.seconds / totalSec) * 1000) / 10 : 0
            }))
            .sort((a, b) => b.seconds - a.seconds);

        return {
            totalAppSec: Math.round(totalSec),
            apps,
            categories
        };
    }

    getOverview(query = {}) {
        const allDays = (this.historyCache && Array.isArray(this.historyCache.days))
            ? this.historyCache.days
            : [];
        const todayStr = formatLocalDate(new Date());

        let filtered = allDays;
        let fromDate = null;
        let toDate = null;

        if (isValidDateStr(query.from) && isValidDateStr(query.to)) {
            fromDate = query.from <= query.to ? query.from : query.to;
            toDate = query.from <= query.to ? query.to : query.from;
            filtered = allDays.filter(d => d.date >= fromDate && d.date <= toDate);
        } else if (query.range === 'all') {
            filtered = allDays;
        } else if (query.range === 'today') {
            filtered = allDays.filter(d => d.date === todayStr);
        } else {
            const daysNum = Math.min(365, Math.max(1, parseInt(query.days || '49', 10) || 49));
            if (query.includeToday === 'false') {
                filtered = allDays.filter(d => d.date < todayStr).slice(-daysNum);
            } else {
                filtered = allDays.slice(-daysNum);
            }
        }

        const dateKeys = filtered.map(d => d.date);
        // Also calculate previous equivalent period for trend %
        let prevDeltaPct = null;
        if (filtered.length > 0 && allDays.length > filtered.length) {
            const firstIdx = allDays.findIndex(d => d.date === filtered[0].date);
            const len = filtered.length;
            if (firstIdx >= len) {
                const prevSlice = allDays.slice(firstIdx - len, firstIdx);
                const prevSum = prevSlice.reduce((s, d) => s + (d.screenOnSec || 0), 0);
                const curSum = filtered.reduce((s, d) => s + (d.screenOnSec || 0), 0);
                if (prevSum > 0) {
                    prevDeltaPct = Math.round(((curSum - prevSum) / prevSum) * 1000) / 10;
                }
            }
        }

        const totalScreenOnSec = filtered.reduce((s, d) => s + (d.screenOnSec || 0), 0);
        const totalDisplayOffSec = filtered.reduce((s, d) => s + (d.displayOffSec || 0), 0);
        const totalSleepSec = filtered.reduce((s, d) => s + (d.sleepSec || 0), 0);
        const totalAwakeSec = totalScreenOnSec + totalDisplayOffSec;
        const avgScreenOnSec = filtered.length > 0 ? Math.round(totalScreenOnSec / filtered.length) : 0;

        let peakDay = null;
        let lowDay = null;
        for (const d of filtered) {
            if (!peakDay || d.screenOnSec > peakDay.screenOnSec) peakDay = d;
            if (!lowDay || d.screenOnSec < lowDay.screenOnSec) lowDay = d;
        }

        // Day-of-week average (0=Sun..6=Sat, returned Mon..Sun)
        const dowBuckets = Array.from({ length: 7 }, () => ({ sum: 0, count: 0 }));
        for (const d of filtered) {
            const parts = d.date.split('-').map(Number);
            const dt = new Date(parts[0], parts[1] - 1, parts[2]);
            const dow = dt.getDay();
            dowBuckets[dow].sum += d.screenOnSec || 0;
            dowBuckets[dow].count += 1;
        }
        const dowOrder = [1, 2, 3, 4, 5, 6, 0];
        const dowNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        const weekdayPattern = dowOrder.map(i => ({
            day: dowNames[i],
            avgSec: dowBuckets[i].count > 0 ? Math.round(dowBuckets[i].sum / dowBuckets[i].count) : 0,
            daysCount: dowBuckets[i].count
        }));

        // App usage for the selected date range
        const appAgg = this.aggregateApps(dateKeys);
        // Strip heavy sessions array from overview list (loaded via /day endpoint)
        const compactDays = filtered.map(d => ({
            date: d.date,
            screenOnSec: d.screenOnSec,
            displayOffSec: d.displayOffSec,
            sleepSec: d.sleepSec,
            totalAwakeSec: d.totalAwakeSec,
            isPartial: Boolean(d.isPartial),
            hasAppData: Boolean(this.appData.days[d.date] && Object.keys(this.appData.days[d.date]).length > 0),
            trackedAppSec: this.appData.days[d.date]
                ? Math.round(Object.values(this.appData.days[d.date]).reduce((s, a) => s + (a.seconds || 0), 0))
                : 0
        }));

        return {
            success: true,
            status: this.getStatus(),
            range: {
                from: compactDays.length ? compactDays[0].date : null,
                to: compactDays.length ? compactDays[compactDays.length - 1].date : null,
                count: compactDays.length,
                availableMin: allDays.length ? allDays[0].date : null,
                availableMax: allDays.length ? allDays[allDays.length - 1].date : null
            },
            summary: {
                totalScreenOnSec,
                totalDisplayOffSec,
                totalAwakeSec,
                totalSleepSec,
                avgScreenOnSec,
                prevDeltaPct,
                peakDay: peakDay ? { date: peakDay.date, screenOnSec: peakDay.screenOnSec } : null,
                lowDay: lowDay ? { date: lowDay.date, screenOnSec: lowDay.screenOnSec } : null,
                topApp: appAgg.apps.length ? appAgg.apps[0] : null
            },
            weekdayPattern,
            days: compactDays,
            apps: appAgg.apps,
            categories: appAgg.categories,
            totalAppSec: appAgg.totalAppSec
        };
    }

    getDayDetail(dateStr) {
        if (!isValidDateStr(dateStr)) {
            return { success: false, error: 'Invalid date format (expected YYYY-MM-DD)' };
        }
        const allDays = (this.historyCache && Array.isArray(this.historyCache.days))
            ? this.historyCache.days
            : [];
        const dayHist = allDays.find(d => d.date === dateStr) || {
            date: dateStr,
            screenOnSec: 0,
            displayOffSec: 0,
            sleepSec: 0,
            totalAwakeSec: 0,
            hourlyMin: new Array(24).fill(0),
            hourlyOffMin: new Array(24).fill(0),
            sessions: [],
            isPartial: dateStr === formatLocalDate(new Date())
        };

        const appAgg = this.aggregateApps([dateStr]);
        return {
            success: true,
            date: dateStr,
            screenOnSec: dayHist.screenOnSec,
            displayOffSec: dayHist.displayOffSec,
            sleepSec: dayHist.sleepSec,
            totalAwakeSec: dayHist.totalAwakeSec,
            hourlyMin: dayHist.hourlyMin || new Array(24).fill(0),
            hourlyOffMin: dayHist.hourlyOffMin || new Array(24).fill(0),
            sessions: dayHist.sessions || [],
            isPartial: Boolean(dayHist.isPartial),
            apps: appAgg.apps,
            categories: appAgg.categories,
            totalAppSec: appAgg.totalAppSec
        };
    }

    buildCsv(query = {}) {
        const ov = this.getOverview(query);
        const lines = [
            'Date,Screen On (Hours),Screen On (Minutes),Display Off Awake (Minutes),Sleep (Minutes),Tracked App Usage (Minutes),Top App'
        ];
        for (const d of ov.days) {
            const topAppObj = this.aggregateApps([d.date]).apps[0];
            const topName = topAppObj ? `"${topAppObj.name.replace(/"/g, '""')}"` : '';
            lines.push([
                d.date,
                (d.screenOnSec / 3600).toFixed(2),
                Math.round(d.screenOnSec / 60),
                Math.round(d.displayOffSec / 60),
                Math.round(d.sleepSec / 60),
                Math.round((d.trackedAppSec || 0) / 60),
                topName
            ].join(','));
        }
        return lines.join('\r\n');
    }
}

module.exports = { ScreenTimeManager };
