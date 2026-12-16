// ============================================================================
// KONFIGURASI SUPABASE & HELPER GLOBAL (v3)
// Ganti DEFAULT_SUPABASE_URL & DEFAULT_SUPABASE_ANON_KEY dengan milikmu
// (Project Settings -> Data API / API di Supabase)
// ============================================================================

const DEFAULT_SUPABASE_URL = "https://dqqgqozsccsxawatzsji.supabase.co";
const DEFAULT_SUPABASE_ANON_KEY = "sb_publishable_DLoUfoYi4D0D-rQq_UKK5w_aVbruaj5";

const STORAGE_BUCKET = "couple-media";

function normalizeSupabaseUrl(rawUrl) {
  const trimmed = String(rawUrl || '').trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    return parsed.origin; // Pastikan bersih hanya https://xxxxx.supabase.co
  } catch (_) {
    return trimmed.replace(/\/+$/, '');
  }
}

function getSupabaseConfig() {
  const custom = JSON.parse(localStorage.getItem('ourFutureSupabaseCfg') || '{}');
  return {
    url: normalizeSupabaseUrl(custom.url || DEFAULT_SUPABASE_URL || ''),
    key: String(custom.key || DEFAULT_SUPABASE_ANON_KEY || '').trim()
  };
}

function isSupabaseConfigured() {
  const cfg = getSupabaseConfig();
  return (
    cfg.url.startsWith('https://') &&
    !cfg.url.includes('GANTI-PROJECT-ID') &&
    cfg.key.length > 20 &&
    !cfg.key.includes('GANTI-DENGAN')
  );
}

window.sb = null;

function initSupabaseClient() {
  if (!isSupabaseConfigured()) {
    window.sb = null;
    return false;
  }
  const cfg = getSupabaseConfig();
  window.sb = window.supabase.createClient(cfg.url, cfg.key, {
    auth: {
      persistSession: true,
      autoRefreshToken: true
    }
  });
  return true;
}

const cachedSettings = JSON.parse(localStorage.getItem('ourFutureSettings') || '{}');

window.state = {
  session: null,
  targets: [],
  transaksi: [],
  places: [],
  memories: [],
  settings: {
    PIN: cachedSettings.PIN || '123456',
    RequirePIN: cachedSettings.RequirePIN || 'false',
    AppTitle: cachedSettings.AppTitle || 'Our Future',
    Partner1: cachedSettings.Partner1 || 'Aku',
    Partner2: cachedSettings.Partner2 || 'Kamu',
    Partner1Email: cachedSettings.Partner1Email || '',
    Partner2Email: cachedSettings.Partner2Email || '',
    Partner1Gender: cachedSettings.Partner1Gender || 'male',
    Partner2Gender: cachedSettings.Partner2Gender || 'female',
    Partner1Avatar: cachedSettings.Partner1Avatar || '',
    Partner2Avatar: cachedSettings.Partner2Avatar || '',
    Partner1ChibiCfg: cachedSettings.Partner1ChibiCfg || '',
    Partner2ChibiCfg: cachedSettings.Partner2ChibiCfg || '',
    ChibiAutoMood: cachedSettings.ChibiAutoMood !== undefined ? cachedSettings.ChibiAutoMood : 'true',
    ChibiAutoWeather: cachedSettings.ChibiAutoWeather !== undefined ? cachedSettings.ChibiAutoWeather : 'true',
    ChibiUseCoupleHome: cachedSettings.ChibiUseCoupleHome !== undefined ? cachedSettings.ChibiUseCoupleHome : 'true',
    Anniversary: cachedSettings.Anniversary || '',
    Quote: cachedSettings.Quote || 'Langkah kecil hari ini, untuk masa depan kita berdua.',
    CouplePhoto: cachedSettings.CouplePhoto || '',
    FrameStyle: cachedSettings.FrameStyle || 'polaroid',
    Theme: cachedSettings.Theme || 'sakura',
    ShowAmbient: cachedSettings.ShowAmbient !== undefined ? cachedSettings.ShowAmbient : 'true',
    Mood1: cachedSettings.Mood1 || '🥰 Bahagia',
    Mood2: cachedSettings.Mood2 || '💖 Semangat',
    LastPoke: cachedSettings.LastPoke || '',
    CoupleGesture: cachedSettings.CoupleGesture || '',
    CountdownTitle: cachedSettings.CountdownTitle || '',
    CountdownDate: cachedSettings.CountdownDate || '',
    AlbumLayout: cachedSettings.AlbumLayout || 'magazine',
    LockBgPhoto: cachedSettings.LockBgPhoto || '',
    LockBgBlur: cachedSettings.LockBgBlur || 'soft',
    UsePinChibi: cachedSettings.UsePinChibi !== undefined ? cachedSettings.UsePinChibi : 'true',
    PinChibiPack: cachedSettings.PinChibiPack || '{}',
    UnlockAnim: cachedSettings.UnlockAnim || 'cinematic',
    WelcomeOnLaunch: cachedSettings.WelcomeOnLaunch !== undefined ? cachedSettings.WelcomeOnLaunch : 'true',
    WelcomeSpeed: cachedSettings.WelcomeSpeed || 'cinematic',
    WelcomeWhisper: cachedSettings.WelcomeWhisper || '',
    TapeStyle: cachedSettings.TapeStyle || 'polka',
    NoteSticker: cachedSettings.NoteSticker || '💌',
    SongTitle: cachedSettings.SongTitle || '',
    SongArtist: cachedSettings.SongArtist || '',
    SongUrl: cachedSettings.SongUrl || '',
    TimeCapsules: cachedSettings.TimeCapsules || '[]',
    CalendarEvents: cachedSettings.CalendarEvents || '[]',
    TargetChecklists: cachedSettings.TargetChecklists || '{}',
    PlaceItinerary: cachedSettings.PlaceItinerary || '[]',
    SpinWheelCustom: cachedSettings.SpinWheelCustom || '[]',
    CoupleWishlist: cachedSettings.CoupleWishlist || '[]',
    CoupleActivityLog: cachedSettings.CoupleActivityLog || '[]',
    WishlistPaper: cachedSettings.WishlistPaper || 'cream',
    EmailNotifEnabled: cachedSettings.EmailNotifEnabled || 'false',
    EmailWebhookUrl: cachedSettings.EmailWebhookUrl || '',
    EmailSecretToken: cachedSettings.EmailSecretToken || '',
    EmailNotif1: cachedSettings.EmailNotif1 || '',
    EmailNotif2: cachedSettings.EmailNotif2 || '',
    EmailTriggers: cachedSettings.EmailTriggers || '{"hug":true,"finance":true,"memory":true,"wishlist":true,"capsule":true,"place":true,"note":true,"mood":false}',
    PushEnabled: cachedSettings.PushEnabled || 'false',
    PushVapidPublicKey: cachedSettings.PushVapidPublicKey || '',
    PushSubscriptions: cachedSettings.PushSubscriptions || '{"1":[],"2":[]}',
    PushUnread: cachedSettings.PushUnread || '{"1":0,"2":0}',
    PushTriggers: cachedSettings.PushTriggers || '{"hug":true,"finance":true,"memory":true,"wishlist":true,"capsule":true,"place":true,"note":true,"mood":false}'
  },
  mediaCache: (() => { try { const m = JSON.parse(localStorage.getItem('ourFutureMediaCache') || '{}'); const now = Date.now(); const valid = {}; Object.keys(m).forEach(k => { if (m[k]?.url && m[k]?.expiresAt > now + 30000) valid[k] = m[k]; }); return valid; } catch (_) { return {}; } })(),
  currentTab: 'home',
  financeSubTab: 'targets',
  placeStatusFilter: 'all',
  placeCategoryFilter: 'all',
  memoryMoodFilter: 'all',
  pinUnlocked: false
};

window.THEMES = [
  // === 5 TEMA MUSIM & CUACA NYATA / REAL WEATHER (v24 — HIDUP DI APP & LOCKSCREEN) ===
  { id: 'real_snow', name: 'Salju Nyata', seasonTag: 'Musim Salju', emoji: '🌨️', dark: false, realWeather: true, seasonal: false, physics: 'real_snowfall', colors: ['#EEF5FB', '#0284C7', '#93C5FD'], particles: ['❄️', '❅', '❆', '🤍', '❄️'] },
  { id: 'real_rain', name: 'Hujan Rintik', seasonTag: 'Hujan Syahdu', emoji: '🌧️', dark: true, realWeather: true, seasonal: false, physics: 'real_rain', colors: ['#131E29', '#38BDF8', '#94A3B8'], particles: ['💧', '🌧️', '🫧', '💧', '✨'] },
  { id: 'real_autumn', name: 'Gugur Alami', seasonTag: 'Angin Gugur', emoji: '🍂', dark: false, realWeather: true, seasonal: false, physics: 'real_autumn', colors: ['#FBF4EB', '#C2410C', '#D97706'], particles: ['🍂', '🍁', '🍃', '🍂', '✨'] },
  { id: 'real_cloudy', name: 'Berawan Adem', seasonTag: 'Awan Berjalan', emoji: '☁️', dark: false, realWeather: true, seasonal: false, physics: 'real_cloudy', colors: ['#ECF6FE', '#0284C7', '#93C5FD'], particles: ['☁️', '🌤️', '🤍', '☁️', '✨'] },
  { id: 'real_storm', name: 'Mendung Petir', seasonTag: 'Badai & Kilat', emoji: '⛈️', dark: true, realWeather: true, seasonal: false, physics: 'real_storm', colors: ['#0E131F', '#818CF8', '#38BDF8'], particles: ['⚡', '⛈️', '💧', '⚡', '✨'] },

  // === 5 TEMA MUSIM FANTASY ROMANTIS & LUCU (v22 — TERSIMPAN LOKAL PER HP) ===
  { id: 'spring_fairy', name: 'Fairy Sakura', seasonTag: 'Musim Semi', emoji: '🌸', dark: false, seasonal: true, physics: 'breeze_petals', colors: ['#FFF6FA', '#EC4899', '#86EFAC'], particles: ['🌸', '🦋', '🌷', '✨', '🌸'] },
  { id: 'summer_mermaid', name: 'Mermaid Lagoon', seasonTag: 'Panas Pastel', emoji: '🫧', dark: false, seasonal: true, physics: 'mermaid_bubbles', colors: ['#F1FCFD', '#0284C7', '#FB7185'], particles: ['🫧', '🐚', '✨', '🫧', '🤍'] },
  { id: 'summer_firefly', name: 'Firefly Starlight', seasonTag: 'Malam Panas', emoji: '✨', dark: true, seasonal: true, physics: 'firefly_glow', colors: ['#10162B', '#FBBF24', '#F472B6'], particles: ['✨', '🌟', '💫', '✨', '⭐'] },
  { id: 'autumn_maple', name: 'Maple & Clover', seasonTag: 'Musim Gugur', emoji: '🍁', dark: false, seasonal: true, physics: 'breeze_autumn', colors: ['#FFF9F0', '#D97706', '#65A30D'], particles: ['🍀', '🍁', '🍂', '🍀', '✨'] },
  { id: 'winter_aurora', name: 'Frost Aurora', seasonTag: 'Musim Dingin', emoji: '❄️', dark: true, seasonal: true, physics: 'winter_snow', colors: ['#0B172A', '#38BDF8', '#C084FC'], particles: ['❄️', '❅', '🩵', '✨', '❄️'] },

  // === 8 KOLEKSI TEMA KLASIK ===
  { id: 'sakura', name: 'Blush Sakura', emoji: '🌸', dark: false, seasonal: false, colors: ['#FFF8FA', '#DB2777', '#F472B6'], particles: ['💗', '🌸', '✨', '💕', '🤍'] },
  { id: 'velvet', name: 'Velvet Night', emoji: '🌙', dark: true, seasonal: false, colors: ['#160F1D', '#EC6D9A', '#F3B89A'], particles: ['✨', '🌙', '💫', '💗', '⭐'] },
  { id: 'kuromi', name: 'Kuromi Blush', emoji: '🎀', dark: true, seasonal: false, colors: ['#150E1C', '#FF7EB6', '#FFC2DC'], particles: ['🎀', '🩷', '✨', '🌙', '💕'] },
  { id: 'berry', name: 'Berry Milkshake', emoji: '🍓', dark: true, seasonal: false, colors: ['#1B0D14', '#FF6B9D', '#FFD1E3'], particles: ['🍓', '🌸', '💖', '✨', '🎀'] },
  { id: 'midnight', name: 'Midnight Star', emoji: '🌌', dark: true, seasonal: false, colors: ['#0E1528', '#818CF8', '#7DD3FC'], particles: ['✨', '🌌', '⭐', '💙', '🌙'] },
  { id: 'crimson', name: 'Crimson Noir', emoji: '🥀', dark: true, seasonal: false, colors: ['#1A0D13', '#FB7185', '#F5CBA7'], particles: ['🥀', '✨', '❤️', '💫', '🌙'] },
  { id: 'emerald', name: 'Emerald Dusk', emoji: '🌲', dark: true, seasonal: false, colors: ['#0D1916', '#34D399', '#FDE68A'], particles: ['✨', '🌿', '💚', '🌙', '💫'] },
  { id: 'obsidian', name: 'Obsidian Gold', emoji: '🖤', dark: true, seasonal: false, colors: ['#131118', '#EAB308', '#F9A8D4'], particles: ['✨', '🖤', '💛', '💫', '⭐'] },

  // === 4 TEMA ALAM & MUSIM 3D BARU (v26b — MASUK TAB 🌦️ CUACA & ALAM) ===
  { id: 'sunset_beach', name: 'Golden Sunset 3D', seasonTag: 'Senja Pantai', emoji: '🌅', dark: false, nature3d: true, seasonal: false, physics: 'sunset_dust', colors: ['#FFF3E6', '#EA580C', '#FB7185'], particles: ['🌅', '✨', '🌴', '🧡', '✨'] },
  { id: 'sunflower_summer', name: 'Sunflower Summer 3D', seasonTag: 'Bunga Matahari', emoji: '🌻', dark: false, nature3d: true, seasonal: false, physics: 'breeze_petals', colors: ['#FFFBEB', '#D97706', '#65A30D'], particles: ['🌻', '✨', '🦋', '💛', '🌿'] },
  { id: 'after_rain_rainbow', name: 'After Rain Rainbow 3D', seasonTag: 'Pelangi Cerah', emoji: '🌈', dark: false, nature3d: true, seasonal: false, physics: 'real_cloudy', colors: ['#F2FAFF', '#0EA5E9', '#F472B6'], particles: ['🌈', '💧', '☁️', '✨', '🩵'] },
  { id: 'misty_pine', name: 'Misty Pine Forest 3D', seasonTag: 'Hutan Kabut', emoji: '🌿', dark: true, nature3d: true, seasonal: false, physics: 'mist_drift', colors: ['#0C1917', '#34D399', '#A7F3D0'], particles: ['🌿', '🍃', '✨', '🌫️', '💚'] },

  // === 10 TEMA ANIME 3D BARU (v26b — MASUK TAB 🎌 ANIME 3D + AUTO-CHIBI UTAMA) ===
  { id: 'anime_konoha', name: 'Konoha Breeze', seasonTag: 'Naruto', emoji: '🍃', dark: false, anime3d: true, seasonal: false, physics: 'breeze_autumn', colors: ['#FFF7ED', '#EA580C', '#22C55E'], particles: ['🍃', '✨', '🧡', '🍥', '🌿'] },
  { id: 'anime_akatsuki', name: 'Akatsuki Cloud', seasonTag: 'Naruto', emoji: '☁️', dark: true, anime3d: true, seasonal: false, physics: 'akatsuki_cloud', colors: ['#120B10', '#EF4444', '#FCA5A5'], particles: ['☁️', '🔥', '❤️', '✨', '🌙'] },
  { id: 'anime_wisteria', name: 'Wisteria Sanctuary', seasonTag: 'Kimetsu no Yaiba', emoji: '💜', dark: true, anime3d: true, seasonal: false, physics: 'wisteria_fall', colors: ['#130D24', '#C084FC', '#F0ABFC'], particles: ['💜', '🦋', '🌸', '✨', '🪻'] },
  { id: 'anime_hinokami', name: 'Hinokami & Water', seasonTag: 'Kimetsu no Yaiba', emoji: '🌊', dark: true, anime3d: true, seasonal: false, physics: 'hinokami_sparks', colors: ['#0C1726', '#38BDF8', '#FB923C'], particles: ['🌊', '🔥', '✨', '💧', '🧡'] },
  { id: 'anime_comet', name: 'Twilight Comet', seasonTag: 'Kimi no Na wa', emoji: '☄️', dark: true, anime3d: true, seasonal: false, physics: 'comet_streak', colors: ['#13112B', '#F472B6', '#38BDF8'], particles: ['☄️', '✨', '💫', '🌸', '⭐'] },
  { id: 'anime_forger', name: 'Forger Rose & Stella', seasonTag: 'Spy x Family', emoji: '🕵️', dark: false, anime3d: true, seasonal: false, physics: 'classic', colors: ['#F9F6EE', '#2F6F55', '#E11D48'], particles: ['⭐', '🌹', '✨', '💚', '💖'] },
  { id: 'anime_jjk', name: 'Infinite Void', seasonTag: 'Jujutsu Kaisen', emoji: '🔮', dark: true, anime3d: true, seasonal: false, physics: 'jjk_void', colors: ['#080B1A', '#38BDF8', '#C084FC'], particles: ['🔮', '⚡', '🩵', '✨', '💜'] },
  { id: 'anime_grandline', name: 'Grand Line Sunny', seasonTag: 'One Piece', emoji: '🏴‍☠️', dark: false, anime3d: true, seasonal: false, physics: 'mermaid_bubbles', colors: ['#F0F9FF', '#0284C7', '#F59E0B'], particles: ['🌊', '☀️', '✨', '⚓', '💙'] },
  { id: 'anime_ghibli', name: 'Ghibli Meadow & Soot', seasonTag: 'Studio Ghibli', emoji: '🌿', dark: false, anime3d: true, seasonal: false, physics: 'breeze_petals', colors: ['#F4FBF4', '#16A34A', '#F59E0B'], particles: ['🌿', '🌼', '✨', '🍀', '⭐'] },
  { id: 'anime_frieren', name: 'Blue Moon Meadow', seasonTag: 'Frieren', emoji: '🩵', dark: true, anime3d: true, seasonal: false, physics: 'comet_streak', colors: ['#0B142A', '#60A5FA', '#E0F2FE'], particles: ['🩵', '✨', '💫', '🌸', '⭐'] }
];

window.MOOD_OPTIONS = [
  '🥰 Bahagia',
  '💌 Kangen',
  '💖 Semangat',
  '🥹 Butuh Peluk',
  '☕ Santai',
  '🍜 Laper',
  '😴 Ngantuk',
  '💼 Lagi Sibuk'
];

// ================= HELPER FUNCTIONS =================

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatRp(num) {
  return 'Rp ' + Number(num || 0).toLocaleString('id-ID');
}

function formatCurrencyInput(el) {
  const raw = el.value.replace(/\D/g, '');
  el.value = raw ? Number(raw).toLocaleString('id-ID') : '';
}

function parseCurrency(val) {
  return Number(String(val || '').replace(/\D/g, '')) || 0;
}

function cleanDate(d) {
  return String(d || '').slice(0, 10);
}

function formatPrettyDate(dateStr) {
  const clean = cleanDate(dateStr);
  if (!clean) return '-';
  const parts = clean.split('-');
  if (parts.length !== 3) return clean;
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const m = months[Number(parts[1]) - 1] || parts[1];
  return `${Number(parts[2])} ${m} ${parts[0]}`;
}

function getTimeGreeting() {
  const h = new Date().getHours();
  if (h < 11) return '☀️ Selamat Pagi';
  if (h < 15) return '🌤️ Selamat Siang';
  if (h < 18) return '🌅 Selamat Sore';
  return '🌙 Selamat Malam';
}

function daysTogether(annivDate) {
  const clean = cleanDate(annivDate);
  if (!clean) return null;
  const start = new Date(clean + 'T00:00:00');
  if (isNaN(start.getTime())) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diff = Math.floor((today - start) / (1000 * 60 * 60 * 24));
  return diff >= 0 ? diff + 1 : null;
}

function daysUntil(targetDateStr) {
  const clean = cleanDate(targetDateStr);
  if (!clean) return null;
  const target = new Date(clean + 'T00:00:00');
  if (isNaN(target.getTime())) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.ceil((target - today) / (1000 * 60 * 60 * 24));
}


function diffCalendarYMD(fromDate, toDate) {
  const start = new Date(fromDate.getFullYear(), fromDate.getMonth(), fromDate.getDate());
  const end = new Date(toDate.getFullYear(), toDate.getMonth(), toDate.getDate());
  const totalDays = Math.round((end - start) / (1000 * 60 * 60 * 24));
  if (totalDays < 0) return null;

  let years = end.getFullYear() - start.getFullYear();
  let months = end.getMonth() - start.getMonth();
  let days = end.getDate() - start.getDate();

  if (days < 0) {
    // Jumlah hari pada bulan sebelum 'end'
    const prevMonthLastDay = new Date(end.getFullYear(), end.getMonth(), 0).getDate();
    days += prevMonthLastDay;
    months -= 1;
  }
  if (months < 0) {
    months += 12;
    years -= 1;
  }

  return { years, months, days, totalDays };
}

function formatYMDCompact(ymd) {
  if (!ymd) return '';
  const parts = [];
  if (ymd.years > 0) parts.push(`${ymd.years} thn`);
  if (ymd.months > 0) parts.push(`${ymd.months} bln`);
  if (ymd.days > 0 || parts.length === 0) parts.push(`${ymd.days} hr`);
  return parts.join(' ');
}

function getTogetherDuration(annivDate) {
  const clean = cleanDate(annivDate);
  if (!clean) return null;
  const start = new Date(clean + 'T00:00:00');
  if (isNaN(start.getTime())) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const ymd = diffCalendarYMD(start, today);
  if (!ymd) return null;
  // Total hari inklusif (hari ke-1 = hari jadian)
  return {
    ...ymd,
    inclusiveDays: ymd.totalDays + 1,
    compact: ymd.totalDays === 0 ? 'Hari ke-1' : formatYMDCompact(ymd)
  };
}

function getCountdownDuration(targetDateStr) {
  const clean = cleanDate(targetDateStr);
  if (!clean) return null;
  const target = new Date(clean + 'T00:00:00');
  if (isNaN(target.getTime())) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const ymd = diffCalendarYMD(today, target);
  if (!ymd) return null;
  return {
    ...ymd,
    compact: ymd.totalDays === 0 ? 'Hari ini' : formatYMDCompact(ymd)
  };
}

function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

function getPartnerEmail(slot) {
  const s = window.state.settings || {};
  const isP2 = String(slot) === '2';
  const primary = normalizeEmail(isP2 ? s.Partner2Email : s.Partner1Email);
  if (primary) return primary;
  return normalizeEmail(isP2 ? s.EmailNotif2 : s.EmailNotif1);
}

// Deteksi akurat slot login berdasarkan Gmail aktif: '1', '2', atau '' jika belum tertaut
function getDetectedActorSlot() {
  const s = window.state.settings || {};
  const myEmail = normalizeEmail(window.state.session?.user?.email);
  if (!myEmail) return '';
  const p1Email = normalizeEmail(s.Partner1Email);
  const p2Email = normalizeEmail(s.Partner2Email);
  if (p1Email && myEmail === p1Email && p1Email !== p2Email) return '1';
  if (p2Email && myEmail === p2Email && p1Email !== p2Email) return '2';
  // Kompatibilitas transisi jika email baru tersimpan di EmailNotif1/2
  const n1 = normalizeEmail(s.EmailNotif1);
  const n2 = normalizeEmail(s.EmailNotif2);
  if (!p1Email && n1 && myEmail === n1 && n1 !== n2) return '1';
  if (!p2Email && n2 && myEmail === n2 && n1 !== n2) return '2';
  return '';
}

function getCurrentActorSlot() {
  const detected = getDetectedActorSlot();
  if (detected === '1' || detected === '2') return detected;

  const myEmail = normalizeEmail(window.state.session?.user?.email);
  const savedSlot = localStorage.getItem('ourFutureActiveSlot');
  const savedEmail = normalizeEmail(localStorage.getItem('ourFutureActiveSlotEmail'));
  if (myEmail && savedEmail === myEmail && (savedSlot === '1' || savedSlot === '2')) {
    return savedSlot;
  }
  return '1';
}

function getCurrentActorName() {
  const s = window.state.settings || {};
  const slot = getCurrentActorSlot();
  return slot === '2' ? (s.Partner2 || 'Kamu') : (s.Partner1 || 'Aku');
}

function getPartnerNameBySlot(slot) {
  const s = window.state.settings || {};
  return String(slot) === '2' ? (s.Partner2 || 'Kamu') : (s.Partner1 || 'Aku');
}

function getPartnerGender(slot) {
  const s = window.state.settings || {};
  const raw = String(slot) === '2' ? (s.Partner2Gender || 'female') : (s.Partner1Gender || 'male');
  return raw === 'female' ? 'female' : 'male';
}

function getPartnerDefaultChibiUrl(slot) {
  return getPartnerGender(slot) === 'female'
    ? './assets/chibi/chibi-female.png'
    : './assets/chibi/chibi-male.png';
}

function getPartnerAvatarUrl(slot, opts = {}) {
  const s = window.state.settings || {};
  const customPath = String(slot) === '2' ? s.Partner2Avatar : s.Partner1Avatar;

  if (typeof getPartnerChibiConfig === 'function' && typeof renderPartnerChibiDataUrl === 'function') {
    const cfg = getPartnerChibiConfig(slot);
    if (cfg.avatarMode === 'photo') {
      if (customPath) {
        const signed = getCachedMediaUrl(customPath);
        if (signed) return signed;
      }
      return renderPartnerChibiDataUrl(slot, opts);
    }
    if (cfg.avatarMode === 'classic') {
      return getPartnerDefaultChibiUrl(slot);
    }
    return renderPartnerChibiDataUrl(slot, opts);
  }

  if (customPath) {
    const signed = getCachedMediaUrl(customPath);
    if (signed) return signed;
  }
  return getPartnerDefaultChibiUrl(slot);
}

function getSlotByActorName(actorName, explicitSlot = '') {
  if (explicitSlot === '1' || explicitSlot === '2') return explicitSlot;
  const s = window.state.settings || {};
  const clean = String(actorName || '').trim().toLowerCase();
  const p2 = String(s.Partner2 || 'Kamu').trim().toLowerCase();
  if (clean && p2 && clean === p2) return '2';
  return '1';
}

function showToast(msg, duration = 2600) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.innerText = msg;
  t.style.opacity = '1';
  t.style.transform = 'translate(-50%, 0)';
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => {
    t.style.opacity = '0';
    t.style.transform = 'translate(-50%, -8px)';
  }, duration);
}

const LOCAL_THEME_KEY = 'ourFutureLocalTheme';

function getActiveThemeId() {
  const local = localStorage.getItem(LOCAL_THEME_KEY);
  if (local && window.THEMES.some(t => t.id === local)) return local;
  const saved = window.state?.settings?.Theme || 'sakura';
  return window.THEMES.some(t => t.id === saved) ? saved : 'sakura';
}

function applyTheme(themeId) {
  const targetId = themeId || getActiveThemeId();
  const themeObj = window.THEMES.find(t => t.id === targetId) || window.THEMES.find(t => t.id === 'sakura') || window.THEMES[0];
  const valid = themeObj.id;
  document.documentElement.setAttribute('data-theme', valid);
  document.documentElement.setAttribute('data-mode', themeObj.dark ? 'dark' : 'light');
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme && themeObj) metaTheme.setAttribute('content', themeObj.dark ? themeObj.colors[0] : themeObj.colors[1]);
  if (typeof renderSeasonCornerDecor === 'function') {
    renderSeasonCornerDecor(valid);
  }
  if (typeof initAmbientParticles === 'function') {
    initAmbientParticles(valid);
  }
  if (typeof renderPinScreenThemeAtmosphere === 'function') {
    renderPinScreenThemeAtmosphere(valid);
  }
  if (typeof updatePlacesMapTiles === 'function') {
    updatePlacesMapTiles(valid);
  }
  if (typeof refreshAllChibiAvatarsInDOM === 'function') {
    refreshAllChibiAvatarsInDOM();
  }
}

function triggerHeartBurst(customIcons) {
  const themeObj = window.THEMES.find(t => t.id === getActiveThemeId()) || window.THEMES[0];
  const icons = customIcons || themeObj.particles;
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight / 2;
  for (let i = 0; i < 18; i++) {
    const el = document.createElement('span');
    el.className = 'burst-heart';
    el.innerText = icons[i % icons.length];
    el.style.left = cx + 'px';
    el.style.top = cy + 'px';
    const angle = (Math.PI * 2 * i) / 18;
    const dist = 70 + Math.random() * 95;
    el.style.setProperty('--tx', Math.cos(angle) * dist + 'px');
    el.style.setProperty('--ty', (Math.sin(angle) * dist - 40) + 'px');
    el.style.setProperty('--rot', (Math.random() * 60 - 30) + 'deg');
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1400);
  }
}

// ================= MEDIA COMPRESSION & PRIVATE SUPABASE STORAGE =================

function compressImageToBlob(file, { maxDim = 1080, square = false, quality = 0.82 } = {}) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Gagal membaca file gambar'));
    reader.onload = (e) => {
      const img = new Image();
      img.onerror = () => reject(new Error('Format gambar tidak valid'));
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (square) {
          const minSide = Math.min(img.width, img.height);
          const size = Math.min(maxDim, minSide);
          canvas.width = size;
          canvas.height = size;
          ctx.drawImage(
            img,
            (img.width - minSide) / 2,
            (img.height - minSide) / 2,
            minSide,
            minSide,
            0,
            0,
            size,
            size
          );
        } else {
          let w = img.width;
          let h = img.height;
          if (w > maxDim || h > maxDim) {
            if (w > h) {
              h = Math.round((h * maxDim) / w);
              w = maxDim;
            } else {
              w = Math.round((w * maxDim) / h);
              h = maxDim;
            }
          }
          canvas.width = w;
          canvas.height = h;
          ctx.drawImage(img, 0, 0, w, h);
        }
        canvas.toBlob(
          (blob) => {
            if (!blob) reject(new Error('Gagal mengompres gambar'));
            else resolve(blob);
          },
          'image/jpeg',
          quality
        );
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}

async function uploadMedia(file, folder = 'memories', opts = {}) {
  if (!window.sb) throw new Error('Supabase belum terhubung');
  const blob = await compressImageToBlob(file, opts);
  const rand = Math.random().toString(36).slice(2, 8);
  const path = `${folder}/${Date.now()}-${rand}.jpg`;

  const { error } = await window.sb.storage
    .from(STORAGE_BUCKET)
    .upload(path, blob, { contentType: 'image/jpeg', upsert: false });

  if (error) throw error;
  await resolveMediaUrl(path);
  return path;
}


async function uploadBlobMedia(blob, folder = 'chibi', ext = 'png', contentType = 'image/png') {
  if (!window.sb) throw new Error('Supabase belum terhubung');
  const rand = Math.random().toString(36).slice(2, 8);
  const path = `${folder}/${Date.now()}-${rand}.${ext}`;
  const { error } = await window.sb.storage
    .from(STORAGE_BUCKET)
    .upload(path, blob, { contentType, upsert: false });
  if (error) throw error;
  await resolveMediaUrl(path);
  return path;
}

async function deleteMedia(path) {
  if (!window.sb || !path) return;
  if (path.startsWith('http') || path.startsWith('data:')) return;
  try {
    await window.sb.storage.from(STORAGE_BUCKET).remove([path]);
    delete window.state.mediaCache[path];
  } catch (_) {}
}

async function resolveMediaUrl(pathOrUrl) {
  if (!pathOrUrl) return '';
  if (pathOrUrl.startsWith('http') || pathOrUrl.startsWith('data:')) return pathOrUrl;

  const cached = window.state.mediaCache[pathOrUrl];
  if (cached && cached.expiresAt > Date.now() + 60000) return cached.url;
  if (!window.sb) return '';

  const { data, error } = await window.sb.storage
    .from(STORAGE_BUCKET)
    .createSignedUrl(pathOrUrl, 3600);

  if (error || !data?.signedUrl) return '';
  window.state.mediaCache[pathOrUrl] = {
    url: data.signedUrl,
    expiresAt: Date.now() + 50 * 60 * 1000
  };
  persistMediaCache();
  return data.signedUrl;
}

async function prefetchMediaUrls(paths) {
  if (!window.sb) return;
  const uniquePaths = [...new Set(
    (paths || []).filter(p => p && !p.startsWith('http') && !p.startsWith('data:'))
  )].filter(p => {
    const c = window.state.mediaCache[p];
    return !(c && c.expiresAt > Date.now() + 60000);
  });

  if (!uniquePaths.length) return;

  const { data, error } = await window.sb.storage
    .from(STORAGE_BUCKET)
    .createSignedUrls(uniquePaths, 3600);

  if (!error && Array.isArray(data)) {
    const expiresAt = Date.now() + 50 * 60 * 1000;
    data.forEach(item => {
      if (item.path && item.signedUrl) {
        window.state.mediaCache[item.path] = { url: item.signedUrl, expiresAt };
      }
    });
    persistMediaCache();
  }
}

function getCachedMediaUrl(pathOrUrl) {
  if (!pathOrUrl) return '';
  if (pathOrUrl.startsWith('http') || pathOrUrl.startsWith('data:')) return pathOrUrl;
  return window.state.mediaCache[pathOrUrl]?.url || '';
}


function persistMediaCache() {
  try {
    const now = Date.now();
    const compact = {};
    Object.entries(window.state.mediaCache || {}).forEach(([k, v]) => {
      if (v && v.url && v.expiresAt > now + 30000) compact[k] = v;
    });
    localStorage.setItem('ourFutureMediaCache', JSON.stringify(compact));
  } catch (_) {}
}
