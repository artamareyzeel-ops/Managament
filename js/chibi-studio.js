// ============================================================================
// OUR FUTURE v26b — CHIBI PRO HD ENGINE & STUDIO (100% HIJAB BERSIH HIJAB SENYUM)
// - 35 Ilustrasi Anime Chibi Modern WebP HD (16 Pose Couple Berdua + 19 Potret Solo)
// - SEMUA 8 Mood Aktif Penuh (Duo & Solo): Bahagia, Kangen, Semangat, Butuh Peluk,
//   Santai Kopi, Laper Ramen, Ngantuk zZz, & Lagi Sibuk Laptop
// - SEMUA 18 Tema Aktif Penuh: Salju, Payung Hujan/Petir, Sweater Gugur,
//   Bunga Sakura, Topi Pantai Cerah, & Malam Bintang Kunang-Kunang (+ Akad Halal)
// - Smart Reactive Focus: Ganti Mood langsung ubah ke Mood; Ganti Tema langsung ubah ke Musim Tema!
// - Siap Auto-Ikut Tema Anime (Gojo JJK, Naruto-Hinata, Tanjiro-Nezuko, dll. di v26b)
// ============================================================================

const CHIBI_FOCUS_STORAGE_KEY = 'ourFutureChibiFocus';         // 'mood' | 'weather'
const CHIBI_ACTIVE_SLOT_STORAGE_KEY = 'ourFutureActiveMoodSlot'; // '1' | '2'

window.CHIBI_PRO_PACKS = [
  { id: 'auto',       name: '✨ Otomatis Pintar',   sub: 'Ikut Mood & Tema Terakhir', group: 'smart',  icon: '✨' },
  { id: 'auto_mood',  name: '😊 Fokus Ikut Mood',   sub: 'Selalu Ikut 8 Mood Aktif',  group: 'smart',  icon: '😊' },
  { id: 'auto_theme', name: '🌦️ Fokus Ikut Tema',   sub: 'Selalu Ikut Musim 18 Tema', group: 'smart',  icon: '🌦️' },
  { id: 'halal',      name: '💍 Akad / Halal',      sub: 'Busana Putih Menuju Halal', group: 'outfit', icon: '💍' },
  { id: 'greet',      name: '👋 Casual Signature',  sub: 'Sapaan Hangat Sehari-hari', group: 'outfit', icon: '🧥' },
  { id: 'happy',      name: '🥰 Pose Bahagia',      sub: 'Peace Sign & Hati Manis',   group: 'mood',   icon: '🥰' },
  { id: 'miss',       name: '💌 Pose Kangen',       sub: 'Peluk & Surat Cinta',       group: 'mood',   icon: '💌' },
  { id: 'cheer',      name: '💖 Pose Semangat',     sub: 'Kepal Tangan & Bintang',    group: 'mood',   icon: '💖' },
  { id: 'hug',        name: '🥹 Pose Butuh Peluk',  sub: 'Pelukan Hangat Erat',       group: 'mood',   icon: '🥹' },
  { id: 'coffee',     name: '☕ Pose Ngopi Santai', sub: 'Cangkir Kopi Hangat Berdua',group: 'mood',   icon: '☕' },
  { id: 'hungry',     name: '🍜 Pose Laper Ramen',  sub: 'Makan Ramen Berdua',        group: 'mood',   icon: '🍜' },
  { id: 'sleepy',     name: '😴 Pose Ngantuk zZz',  sub: 'Bersandar Tidur Nyenyak',   group: 'mood',   icon: '😴' },
  { id: 'busy',       name: '💼 Pose Lagi Sibuk',   sub: 'Fokus Laptop & Ditemani',   group: 'mood',   icon: '💼' },
  { id: 'snow',       name: '❄️ Musim Salju',       sub: 'Syal Rajut & Kristal Es',   group: 'season', icon: '🌨️' },
  { id: 'rain',       name: '☔ Payung Hujan',      sub: 'Satu Payung Berdua',        group: 'season', icon: '🌧️' },
  { id: 'autumn',     name: '🍂 Musim Gugur',       sub: 'Sweater Rajut & Daun Maple',group: 'season', icon: '🍂' },
  { id: 'sakura',     name: '🌸 Musim Semi Sakura', sub: 'Pegang Bunga Sakura Mekar', group: 'season', icon: '🌸' },
  { id: 'summer',     name: '🏖️ Cerah & Pantai',    sub: 'Topi Jerami & Kacamata',    group: 'season', icon: '☁️' },
  { id: 'sunflower',  name: '🌻 Senja & Matahari',  sub: 'Bunga Matahari & Sunset',   group: 'season', icon: '🌻' },
  { id: 'rainbow',    name: '🌈 Pelangi & Pinus',   sub: 'Kardigan Hijau & Pelangi',  group: 'season', icon: '🌈' },
  { id: 'night',      name: '🌙 Malam Berbintang',  sub: 'Kunang-Kunang & Bulan Sabit',group:'season', icon: '✨' }
];

window.CHIBI_PRO_AURAS = [
  { id: 'original', name: '✨ Original HD', css: 'none', dot: '#F472B6' },
  { id: 'warm',     name: '🍑 Warm Peach',  css: 'saturate(1.06) sepia(0.08) brightness(1.02)', dot: '#FB923C' },
  { id: 'blush',    name: '🌸 Rose Blush',  css: 'saturate(1.1) hue-rotate(-6deg) brightness(1.02)', dot: '#EC4899' },
  { id: 'cool',     name: '❄️ Cool Frost',  css: 'saturate(1.04) hue-rotate(8deg) brightness(1.03)', dot: '#38BDF8' },
  { id: 'sunset',   name: '🌅 Golden Hour', css: 'saturate(1.12) sepia(0.14) contrast(1.02)', dot: '#F59E0B' }
];

window.CHIBI_ANIME_ROSTER_PREVIEW = [
  { id: 'naruto_konoha',   anime: 'Naruto • Konoha',    pair: 'Naruto & Hinata',         emoji: '🍃' },
  { id: 'naruto_akatsuki', anime: 'Naruto • Akatsuki',  pair: 'Couple Jubah Akatsuki',   emoji: '☁️' },
  { id: 'kimetsu',         anime: 'Kimetsu no Yaiba',   pair: 'Tanjiro & Nezuko',        emoji: '💜' },
  { id: 'jjk_gojo',        anime: 'Jujutsu Kaisen',     pair: 'Gojo & Partner JJK',      emoji: '🔮' },
  { id: 'kimi_no_na_wa',   anime: 'Kimi no Na wa',      pair: 'Taki & Mitsuha',          emoji: '☄️' },
  { id: 'spy_x_family',    anime: 'Spy x Family',       pair: 'Loid & Yor Forger',       emoji: '🕵️' },
  { id: 'one_piece',       anime: 'One Piece',          pair: 'Luffy & Nami',            emoji: '🏴‍☠️' },
  { id: 'ghibli',          anime: 'Studio Ghibli',      pair: 'Howl & Sophie',           emoji: '🌿' },
  { id: 'frieren',         anime: 'Frieren',            pair: 'Himmel & Frieren',        emoji: '🩵' }
];


// ================= 10 TEMA ANIME -> PASANGAN CHIBI UTAMA HD (v26b) =================
window.CHIBI_ANIME_THEME_ASSETS = {
  anime_konoha:    { key: 'konoha',    anime: 'Naruto • Konoha',    pair: 'Naruto & Hinata',       emoji: '🍃', duo: './assets/chibi-pro/duo-anime-konoha.webp',    soloMale: './assets/chibi-pro/solo-male-anime-konoha.webp',    soloFemale: './assets/chibi-pro/solo-female-anime-konoha.webp' },
  anime_akatsuki:  { key: 'akatsuki',  anime: 'Naruto • Akatsuki',  pair: 'Couple Akatsuki',       emoji: '☁️', duo: './assets/chibi-pro/duo-anime-akatsuki.webp',  soloMale: './assets/chibi-pro/solo-male-anime-akatsuki.webp',  soloFemale: './assets/chibi-pro/solo-female-anime-akatsuki.webp' },
  anime_wisteria:  { key: 'wisteria',  anime: 'Kimetsu • Wisteria', pair: 'Tanjiro & Nezuko',      emoji: '💜', duo: './assets/chibi-pro/duo-anime-wisteria.webp',  soloMale: './assets/chibi-pro/solo-male-anime-kimetsu.webp',   soloFemale: './assets/chibi-pro/solo-female-anime-kimetsu.webp' },
  anime_hinokami:  { key: 'hinokami',  anime: 'Kimetsu • Hinokami', pair: 'Tanjiro & Nezuko (Api)',emoji: '🌊', duo: './assets/chibi-pro/duo-anime-hinokami.webp',  soloMale: './assets/chibi-pro/solo-male-anime-kimetsu.webp',   soloFemale: './assets/chibi-pro/solo-female-anime-kimetsu.webp' },
  anime_comet:     { key: 'comet',     anime: 'Kimi no Na wa',      pair: 'Taki & Mitsuha',        emoji: '☄️', duo: './assets/chibi-pro/duo-anime-comet.webp',     soloMale: './assets/chibi-pro/solo-male-anime-comet.webp',     soloFemale: './assets/chibi-pro/solo-female-anime-comet.webp' },
  anime_forger:    { key: 'forger',    anime: 'Spy x Family',       pair: 'Loid & Yor Forger',     emoji: '🕵️', duo: './assets/chibi-pro/duo-anime-forger.webp',    soloMale: './assets/chibi-pro/solo-male-anime-forger.webp',    soloFemale: './assets/chibi-pro/solo-female-anime-forger.webp' },
  anime_jjk:       { key: 'jjk',       anime: 'Jujutsu Kaisen',     pair: 'Gojo & Partner JJK',    emoji: '🔮', duo: './assets/chibi-pro/duo-anime-jjk.webp',       soloMale: './assets/chibi-pro/solo-male-anime-jjk.webp',       soloFemale: './assets/chibi-pro/solo-female-anime-jjk.webp' },
  anime_grandline: { key: 'grandline', anime: 'One Piece',          pair: 'Luffy & Nami',          emoji: '🏴‍☠️', duo: './assets/chibi-pro/duo-anime-grandline.webp', soloMale: './assets/chibi-pro/solo-male-anime-grandline.webp', soloFemale: './assets/chibi-pro/solo-female-anime-grandline.webp' },
  anime_ghibli:    { key: 'ghibli',    anime: 'Studio Ghibli',      pair: 'Howl & Sophie',         emoji: '🌿', duo: './assets/chibi-pro/duo-anime-ghibli.webp',    soloMale: './assets/chibi-pro/solo-male-anime-ghibli.webp',    soloFemale: './assets/chibi-pro/solo-female-anime-ghibli.webp' },
  anime_frieren:   { key: 'frieren',   anime: 'Frieren',            pair: 'Himmel & Frieren',      emoji: '🩵', duo: './assets/chibi-pro/duo-anime-frieren.webp',   soloMale: './assets/chibi-pro/solo-male-anime-frieren.webp',   soloFemale: './assets/chibi-pro/solo-female-anime-frieren.webp' }
};

const THEME_TO_CHIBI_SEASON = {
  sunset_beach:       'sunflower',
  sunflower_summer:   'sunflower',
  after_rain_rainbow: 'rainbow',
  misty_pine:         'rainbow',
  real_snow:       'snow',
  winter_aurora:   'snow',
  real_rain:       'rain',
  real_storm:      'rain',
  real_autumn:     'autumn',
  autumn_maple:    'autumn',
  spring_fairy:    'sakura',
  sakura:          'sakura',
  berry:           'sakura',
  real_cloudy:     'summer',
  summer_mermaid:  'summer',
  emerald:         'summer',
  summer_firefly:  'night',
  midnight:        'night',
  velvet:          'night',
  kuromi:          'night',
  crimson:         'night',
  obsidian:        'night'
};

function clearChibiRenderCache() {}

function setChibiReactiveFocus(focusType = 'mood', moodSlot = '') {
  try {
    if (focusType === 'mood' || focusType === 'weather') {
      localStorage.setItem(CHIBI_FOCUS_STORAGE_KEY, focusType);
    }
    if (moodSlot === '1' || moodSlot === '2') {
      localStorage.setItem(CHIBI_ACTIVE_SLOT_STORAGE_KEY, moodSlot);
    }
  } catch (_) {}
}

function getChibiReactiveFocus() {
  try {
    const v = localStorage.getItem(CHIBI_FOCUS_STORAGE_KEY);
    return v === 'weather' ? 'weather' : 'mood';
  } catch (_) {
    return 'mood';
  }
}

function getActiveChibiMoodSlot() {
  try {
    const saved = localStorage.getItem(CHIBI_ACTIVE_SLOT_STORAGE_KEY);
    if (saved === '1' || saved === '2') return saved;
  } catch (_) {}
  return typeof getCurrentActorSlot === 'function' ? getCurrentActorSlot() : '1';
}

function mapMoodStringToPoseKey(moodStr) {
  const m = String(moodStr || '');
  if (m.includes('Laper'))       return 'hungry';
  if (m.includes('Ngantuk'))     return 'sleepy';
  if (m.includes('Santai'))      return 'coffee';
  if (m.includes('Sibuk'))       return 'busy';
  if (m.includes('Semangat'))    return 'cheer';
  if (m.includes('Butuh Peluk')) return 'hug';
  if (m.includes('Kangen'))      return 'miss';
  if (m.includes('Bahagia'))     return 'happy';
  return 'happy';
}

function mapWeatherKeyToPoseKey(wKey) {
  const map = {
    snow:      'snow',
    rain:      'rain',
    storm:     'rain',
    autumn:    'autumn',
    sakura:    'sakura',
    summer:    'summer',
    mermaid:   'summer',
    cloudy:    'summer',
    sunflower: 'sunflower',
    sunset:    'sunflower',
    rainbow:   'rainbow',
    pine:      'rainbow',
    night:     'night',
    starlight: 'night'
  };
  return map[wKey] || '';
}

function getThemeSeasonalPoseKey(themeId) {
  const tid = themeId || (typeof getActiveThemeId === 'function' ? getActiveThemeId() : 'sakura');
  return THEME_TO_CHIBI_SEASON[tid] || 'sakura';
}

function getDefaultPartnerChibiConfig(slot, forceGender) {
  const s = window.state?.settings || {};
  const gender = forceGender || (String(slot) === '2' ? (s.Partner2Gender || 'female') : (s.Partner1Gender || 'male'));
  return {
    version: 'pro26v2',
    avatarMode: 'studio', // 'studio' (Chibi Pro HD) | 'photo' (Galeri) | 'classic' (Stiker Lama)
    gender: gender === 'female' ? 'female' : 'male',
    posePack: 'auto',     // 'auto' | 'auto_mood' | 'auto_theme' | any specific pose key
    soloStyle: 'auto',    // 'auto' | 'casual' | 'happy' | 'halal'
    aura: 'original',
    autoAnime: true,
    animeChoice: 'auto'
  };
}

function sanitizeChibiConfig(rawObj, slot) {
  const base = getDefaultPartnerChibiConfig(slot);
  if (!rawObj || typeof rawObj !== 'object') return base;

  let migratedPose = rawObj.posePack || 'auto';
  if (!rawObj.posePack && rawObj.outfit) {
    if (rawObj.outfit === 'halal_suit' || rawObj.outfit === 'halal_bride') migratedPose = 'halal';
    else if (rawObj.outfit === 'winter_coat') migratedPose = 'snow';
  }
  const validPacks = window.CHIBI_PRO_PACKS.map(p => p.id);
  const validAuras = window.CHIBI_PRO_AURAS.map(a => a.id);

  return {
    version: 'pro26v2',
    avatarMode: ['studio', 'photo', 'classic'].includes(rawObj.avatarMode) ? rawObj.avatarMode : base.avatarMode,
    gender: rawObj.gender === 'female' || rawObj.gender === 'male' ? rawObj.gender : base.gender,
    posePack: validPacks.includes(migratedPose) ? migratedPose : 'auto',
    soloStyle: ['auto', 'casual', 'happy', 'halal'].includes(rawObj.soloStyle) ? rawObj.soloStyle : 'auto',
    aura: validAuras.includes(rawObj.aura) ? rawObj.aura : 'original',
    autoAnime: rawObj.autoAnime !== false,
    animeChoice: (rawObj.animeChoice === 'auto' || rawObj.animeChoice === 'none' || Boolean(window.CHIBI_ANIME_THEME_ASSETS?.[rawObj.animeChoice]))
      ? rawObj.animeChoice
      : 'auto'
  };
}

function getPartnerChibiConfig(slot) {
  const s = window.state?.settings || {};
  const raw = String(slot) === '2' ? s.Partner2ChibiCfg : s.Partner1ChibiCfg;
  if (!raw) return getDefaultPartnerChibiConfig(slot);
  try {
    const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
    return sanitizeChibiConfig(parsed, slot);
  } catch (_) {
    return getDefaultPartnerChibiConfig(slot);
  }
}

function getActiveChibiAuraFilter(cfgOverride) {
  const c = cfgOverride || getPartnerChibiConfig('2');
  const found = window.CHIBI_PRO_AURAS.find(a => a.id === c.aura);
  return found ? found.css : 'none';
}

function applyChibiAuraToElements() {
  const cssFilter = getActiveChibiAuraFilter();
  ['homeChibiBuddyImg', 'unlockChibiImg', 'moodAvatar1', 'moodAvatar2', 'settingsActiveAvatar'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.filter = cssFilter === 'none' ? '' : cssFilter;
  });
}

function resolveAutoDuoPoseKey(poseHint = 'normal', opts = {}) {
  const s = window.state?.settings || {};
  const c1 = opts.cfg1 ? sanitizeChibiConfig(opts.cfg1, '1') : getPartnerChibiConfig('1');
  const c2 = opts.cfg2 ? sanitizeChibiConfig(opts.cfg2, '2') : getPartnerChibiConfig('2');

  // 1. Explicit simulator overrides inside Studio Modal ALWAYS win immediately!
  if (opts.forcePose && opts.forcePose !== 'auto') return opts.forcePose;
  if (opts.mood && opts.mood !== 'auto') return mapMoodStringToPoseKey(opts.mood);
  if (opts.weather && opts.weather !== 'auto' && opts.weather !== 'none') {
    const mappedW = mapWeatherKeyToPoseKey(opts.weather);
    if (mappedW) return mappedW;
  }

  // 2. Mutual Gesture Reply override on Home ('hug', 'kiss', 'miss', 'cheer')
  if (poseHint === 'hug')   return 'hug';
  if (poseHint === 'miss')  return 'miss';
  if (poseHint === 'cheer') return 'cheer';
  if (poseHint === 'kiss')  return 'happy';

  // 3. Check Couple's chosen Pose Pack if locked to a specific pose or focus mode
  const chosenPack = c2.posePack !== 'auto' ? c2.posePack : c1.posePack;
  if (chosenPack && !['auto', 'auto_mood', 'auto_theme'].includes(chosenPack)) {
    return chosenPack;
  }

  const autoMood = opts.autoMood !== undefined ? opts.autoMood : (s.ChibiAutoMood !== 'false');
  const autoWeather = opts.autoWeather !== undefined ? opts.autoWeather : (s.ChibiAutoWeather !== 'false');

  const activeMoodSlot = getActiveChibiMoodSlot();
  const activeMoodStr = activeMoodSlot === '2' ? (s.Mood2 || '💖 Semangat') : (s.Mood1 || '🥰 Bahagia');
  const moodPose = mapMoodStringToPoseKey(activeMoodStr);
  const seasonPose = getThemeSeasonalPoseKey();

  if (opts.weather === 'none') {
    return autoMood ? moodPose : 'greet';
  }
  if (chosenPack === 'auto_mood')  return moodPose;
  if (chosenPack === 'auto_theme') return seasonPose;

  // Smart Hybrid Priority:
  // - Both ON -> follows whichever the user interacted with most recently (Mood vs Theme)!
  // - Only Auto-Mood ON -> always follows Mood across all 18 themes
  // - Only Auto-Weather ON -> always follows Theme Season across all 18 themes
  if (autoMood && autoWeather) {
    return getChibiReactiveFocus() === 'weather' ? seasonPose : moodPose;
  }
  if (autoMood) return moodPose;
  if (autoWeather) return seasonPose;
  return 'greet';
}


function resolveActiveAnimeEntry(c1, c2, opts = {}) {
  if (opts.ignoreAnimeTheme) return null;
  if (opts.mood && opts.mood !== 'auto') return null;
  if (opts.weather && opts.weather !== 'auto') return null;
  const choice = (c2?.animeChoice && c2.animeChoice !== 'auto') ? c2.animeChoice : (c1?.animeChoice || 'auto');
  if (choice === 'none') return null;
  if (choice !== 'auto' && window.CHIBI_ANIME_THEME_ASSETS[choice]) {
    return window.CHIBI_ANIME_THEME_ASSETS[choice];
  }
  const autoOn = (c2?.autoAnime !== false) || (c1?.autoAnime !== false);
  if (!autoOn) return null;
  const tid = typeof getActiveThemeId === 'function' ? getActiveThemeId() : '';
  return window.CHIBI_ANIME_THEME_ASSETS[tid] || null;
}

// Returns crisp 256x256 Solo Chibi Pro HD WebP URL for Partner 1 or Partner 2 (ALL 8 MOODS!)
function renderPartnerChibiDataUrl(slot = '1', opts = {}) {
  const s = window.state?.settings || {};
  const cfg = opts.customCfg ? sanitizeChibiConfig(opts.customCfg, slot) : getPartnerChibiConfig(slot);
  const gender = typeof getPartnerGender === 'function' ? getPartnerGender(slot) : (String(slot) === '2' ? 'female' : 'male');

  // Theme Anime or Manual Anime Couple override (v26b!)
  const c1Ref = opts.customCfg && String(slot) === '1' ? cfg : getPartnerChibiConfig('1');
  const c2Ref = opts.customCfg && String(slot) === '2' ? cfg : getPartnerChibiConfig('2');
  const animeEntry = resolveActiveAnimeEntry(c1Ref, c2Ref, opts);
  if (animeEntry) {
    return gender === 'female'
      ? (animeEntry.soloFemale || './assets/chibi-pro/solo-female-happy.webp')
      : (animeEntry.soloMale || './assets/chibi-pro/solo-male-casual.webp');
  }

  // Explicit Studio Mood Simulator test
  if (opts.mood && opts.mood !== 'auto') {
    const simKey = mapMoodStringToPoseKey(opts.mood);
    return `./assets/chibi-pro/solo-${gender}-${simKey}.webp`;
  }

  const isHalal = cfg.posePack === 'halal' || cfg.soloStyle === 'halal';
  if (isHalal) {
    return `./assets/chibi-pro/solo-${gender}-halal.webp`;
  }

  if (cfg.soloStyle === 'casual') {
    return gender === 'female' ? './assets/chibi-pro/solo-female-happy.webp' : './assets/chibi-pro/solo-male-casual.webp';
  }
  if (cfg.soloStyle === 'happy') {
    return `./assets/chibi-pro/solo-${gender}-happy.webp`;
  }

  // If couple locked a specific mood pack in Studio, reflect it
  const directMoodPacks = ['happy', 'miss', 'cheer', 'hug', 'coffee', 'hungry', 'sleepy', 'busy'];
  if (directMoodPacks.includes(cfg.posePack)) {
    return `./assets/chibi-pro/solo-${gender}-${cfg.posePack}.webp`;
  }

  const autoMood = opts.autoMood !== undefined ? opts.autoMood : (s.ChibiAutoMood !== 'false');
  if (autoMood) {
    const partnerMood = String(slot) === '2' ? (s.Mood2 || '💖 Semangat') : (s.Mood1 || '🥰 Bahagia');
    const moodKey = mapMoodStringToPoseKey(partnerMood);
    return `./assets/chibi-pro/solo-${gender}-${moodKey}.webp`;
  }

  return gender === 'female'
    ? './assets/chibi-pro/solo-female-happy.webp'
    : './assets/chibi-pro/solo-male-casual.webp';
}

// Returns crisp 440x340 Couple Duo Chibi Pro HD WebP URL (16 Poses, HIJAB SENYUM)
function renderCoupleDuoChibiDataUrl(poseType = 'normal', opts = {}) {
  const c1 = opts.cfg1 ? sanitizeChibiConfig(opts.cfg1, '1') : getPartnerChibiConfig('1');
  const c2 = opts.cfg2 ? sanitizeChibiConfig(opts.cfg2, '2') : getPartnerChibiConfig('2');

  const animeEntry = resolveActiveAnimeEntry(c1, c2, opts);
  if (animeEntry && animeEntry.duo) {
    return animeEntry.duo;
  }

  const poseKey = resolveAutoDuoPoseKey(poseType, { ...opts, cfg1: c1, cfg2: c2 });
  const validKeys = [
    'greet', 'happy', 'miss', 'cheer', 'hug', 'coffee', 'hungry', 'sleepy', 'busy',
    'rain', 'snow', 'autumn', 'sakura', 'summer', 'sunflower', 'rainbow', 'night', 'halal'
  ];
  const finalKey = validKeys.includes(poseKey) ? poseKey : 'greet';
  return `./assets/chibi-pro/duo-${finalKey}.webp`;
}

function shouldUseCoupleHomeChibi() {
  const s = window.state?.settings || {};
  if (s.ChibiUseCoupleHome === 'false') return false;
  const c1 = getPartnerChibiConfig('1');
  const c2 = getPartnerChibiConfig('2');
  return c1.avatarMode === 'studio' || c2.avatarMode === 'studio';
}

function getCoupleShareCardChibiUrl(poseType = 'cheer') {
  if (shouldUseCoupleHomeChibi()) {
    return renderCoupleDuoChibiDataUrl(poseType);
  }
  return typeof getChibiUrlForDigit === 'function' ? getChibiUrlForDigit('5') : './assets/chibi/chibi-5.png';
}

function refreshAllChibiAvatarsInDOM() {
  const m1Av = document.getElementById('moodAvatar1');
  const m2Av = document.getElementById('moodAvatar2');
  if (m1Av && typeof getPartnerAvatarUrl === 'function') m1Av.src = getPartnerAvatarUrl('1');
  if (m2Av && typeof getPartnerAvatarUrl === 'function') m2Av.src = getPartnerAvatarUrl('2');

  const setActAv = document.getElementById('settingsActiveAvatar');
  if (setActAv && typeof getCurrentActorSlot === 'function' && typeof getPartnerAvatarUrl === 'function') {
    setActAv.src = getPartnerAvatarUrl(getCurrentActorSlot());
  }
  applyChibiAuraToElements();

  if (typeof renderLivingChibiBuddy === 'function') {
    renderLivingChibiBuddy(false);
  }
  if (typeof renderSettingsPartnerAvatars === 'function' && !document.getElementById('settingsModal')?.classList.contains('hidden')) {
    renderSettingsPartnerAvatars();
  }
  if (window.state?.currentTab === 'wishlist' && typeof renderWishlistPage === 'function') {
    renderWishlistPage();
  }
  if (window.state?.currentTab === 'places' && typeof renderPlaces === 'function') {
    renderPlaces();
  }
}

// ============================================================================
// STUDIO CHIBI PRO MODAL CONTROLLER (#chibiStudioModal — v26a-v2)
// ============================================================================

const chibiStudioState = {
  activeSlot: 'duo',   // 'duo' | '1' | '2'
  activeTab: 'pose',   // 'pose' | 'anime' | 'mode' | 'smart'
  cfgs: { '1': null, '2': null },
  autoMood: true,
  autoWeather: true,
  useCoupleHome: true,
  simMood: 'auto',
  simWeather: 'auto'
};

function openChibiStudioModal(initialSlot = 'duo') {
  const s = window.state?.settings || {};
  chibiStudioState.activeSlot = ['1', '2', 'duo'].includes(String(initialSlot)) ? String(initialSlot) : 'duo';
  chibiStudioState.activeTab = chibiStudioState.activeSlot === 'duo' ? 'pose' : 'mode';
  chibiStudioState.cfgs = {
    '1': getPartnerChibiConfig('1'),
    '2': getPartnerChibiConfig('2')
  };
  chibiStudioState.autoMood = s.ChibiAutoMood !== 'false';
  chibiStudioState.autoWeather = s.ChibiAutoWeather !== 'false';
  chibiStudioState.useCoupleHome = s.ChibiUseCoupleHome !== 'false';
  chibiStudioState.simMood = 'auto';
  chibiStudioState.simWeather = 'auto';

  const selM = document.getElementById('chibiStudioSimMoodSelect');
  const selW = document.getElementById('chibiStudioSimWeatherSelect');
  if (selM) selM.value = 'auto';
  if (selW) selW.value = 'auto';

  renderChibiStudioModal();
  const m = document.getElementById('chibiStudioModal');
  if (m) {
    m.classList.remove('hidden');
    m.classList.add('flex');
  }
}

function closeChibiStudioModal() {
  const m = document.getElementById('chibiStudioModal');
  if (!m) return;
  m.classList.add('hidden');
  m.classList.remove('flex');
}

function switchChibiStudioSlot(slot) {
  chibiStudioState.activeSlot = slot;
  renderChibiStudioModal();
}

function switchChibiStudioTab(tab) {
  chibiStudioState.activeTab = tab;
  renderChibiStudioTabPills();
  renderChibiStudioControls();
}

function setChibiStudioSimMood(val) {
  chibiStudioState.simMood = val;
  if (val !== 'auto') {
    chibiStudioState.simWeather = 'auto';
    const selW = document.getElementById('chibiStudioSimWeatherSelect');
    if (selW) selW.value = 'auto';
  }
  renderChibiStudioStage();
}

function setChibiStudioSimWeather(val) {
  chibiStudioState.simWeather = val;
  if (val !== 'auto') {
    chibiStudioState.simMood = 'auto';
    const selM = document.getElementById('chibiStudioSimMoodSelect');
    if (selM) selM.value = 'auto';
    if (chibiStudioState.activeSlot !== 'duo' && val !== 'none') {
      chibiStudioState.activeSlot = 'duo';
      renderChibiStudioModal();
      return;
    }
  }
  renderChibiStudioStage();
}

function selectStudioPosePack(packId) {
  chibiStudioState.cfgs['1'].posePack = packId;
  chibiStudioState.cfgs['2'].posePack = packId;
  if (chibiStudioState.cfgs['2'].animeChoice && chibiStudioState.cfgs['2'].animeChoice !== 'auto') {
    chibiStudioState.cfgs['1'].animeChoice = 'none';
    chibiStudioState.cfgs['2'].animeChoice = 'none';
  }
  chibiStudioState.cfgs['1'].avatarMode = 'studio';
  chibiStudioState.cfgs['2'].avatarMode = 'studio';
  // Clear temporary simulator overrides so user immediately sees the chosen pack!
  chibiStudioState.simMood = 'auto';
  chibiStudioState.simWeather = 'auto';
  const selM = document.getElementById('chibiStudioSimMoodSelect');
  const selW = document.getElementById('chibiStudioSimWeatherSelect');
  if (selM) selM.value = 'auto';
  if (selW) selW.value = 'auto';
  renderChibiStudioStage();
  renderChibiStudioControls();
}

function selectStudioAura(auraId) {
  chibiStudioState.cfgs['1'].aura = auraId;
  chibiStudioState.cfgs['2'].aura = auraId;
  renderChibiStudioStage();
  renderChibiStudioControls();
}

function setStudioPartnerAvatarMode(slot, mode) {
  if (!chibiStudioState.cfgs[slot]) return;
  chibiStudioState.cfgs[slot].avatarMode = mode;
  renderChibiStudioStage();
  renderChibiStudioControls();
}

function setStudioSoloStyle(slot, styleId) {
  if (!chibiStudioState.cfgs[slot]) return;
  chibiStudioState.cfgs[slot].soloStyle = styleId;
  chibiStudioState.cfgs[slot].avatarMode = 'studio';
  renderChibiStudioStage();
  renderChibiStudioControls();
}

function toggleStudioAutoAnime(checked) {
  chibiStudioState.cfgs['1'].autoAnime = Boolean(checked);
  chibiStudioState.cfgs['2'].autoAnime = Boolean(checked);
  if (checked && chibiStudioState.cfgs['2'].animeChoice === 'none') {
    chibiStudioState.cfgs['1'].animeChoice = 'auto';
    chibiStudioState.cfgs['2'].animeChoice = 'auto';
  }
  renderChibiStudioStage();
  renderChibiStudioControls();
}

function selectStudioAnimeChoice(themeKey) {
  chibiStudioState.cfgs['1'].animeChoice = themeKey;
  chibiStudioState.cfgs['2'].animeChoice = themeKey;
  chibiStudioState.cfgs['1'].avatarMode = 'studio';
  chibiStudioState.cfgs['2'].avatarMode = 'studio';
  chibiStudioState.simMood = 'auto';
  chibiStudioState.simWeather = 'auto';
  const selM = document.getElementById('chibiStudioSimMoodSelect');
  const selW = document.getElementById('chibiStudioSimWeatherSelect');
  if (selM) selM.value = 'auto';
  if (selW) selW.value = 'auto';
  renderChibiStudioStage();
  renderChibiStudioControls();
}

function renderChibiStudioModal() {
  const s = window.state?.settings || {};
  const p1 = s.Partner1 || 'Aku';
  const p2 = s.Partner2 || 'Kamu';

  const slotBar = document.getElementById('chibiStudioSlotTabs');
  if (slotBar) {
    const items = [
      { id: 'duo', label: '💑 Pose Berdua' },
      { id: '1',   label: `👨 ${p1}` },
      { id: '2',   label: `👩 ${p2}` }
    ];
    slotBar.innerHTML = items.map(it => `
      <button type="button" onclick="switchChibiStudioSlot('${it.id}')"
        class="flex-1 py-1.5 px-2.5 rounded-xl text-[11px] font-bold transition truncate ${chibiStudioState.activeSlot === it.id ? 'btn-primary shadow-sm' : 'theme-soft text-muted'}">
        ${escapeHtml(it.label)}
      </button>
    `).join('');
  }

  renderChibiStudioStage();
  renderChibiStudioTabPills();
  renderChibiStudioControls();
}

function renderChibiStudioStage() {
  const imgEl = document.getElementById('chibiStudioPreviewImg');
  const tagEl = document.getElementById('chibiStudioStageLabel');
  if (!imgEl) return;

  const s = window.state?.settings || {};
  const c1 = chibiStudioState.cfgs['1'];
  const c2 = chibiStudioState.cfgs['2'];
  const auraObj = window.CHIBI_PRO_AURAS.find(a => a.id === c2.aura) || window.CHIBI_PRO_AURAS[0];
  imgEl.style.filter = auraObj.css === 'none' ? '' : auraObj.css;

  if (chibiStudioState.activeSlot === 'duo') {
    const animePreview = resolveActiveAnimeEntry(c1, c2, {
      mood: chibiStudioState.simMood,
      weather: chibiStudioState.simWeather
    });
    if (animePreview && animePreview.duo) {
      imgEl.src = animePreview.duo;
      imgEl.className = 'w-56 h-40 object-contain drop-shadow-md transition-all duration-200';
      if (tagEl) tagEl.innerText = `${animePreview.emoji} ${animePreview.pair} (${animePreview.anime})`;
      return;
    }

    const resolvedKey = resolveAutoDuoPoseKey('normal', {
      cfg1: c1,
      cfg2: c2,
      mood: chibiStudioState.simMood,
      weather: chibiStudioState.simWeather,
      autoMood: chibiStudioState.autoMood,
      autoWeather: chibiStudioState.autoWeather
    });
    imgEl.src = `./assets/chibi-pro/duo-${resolvedKey}.webp`;
    imgEl.className = 'w-56 h-40 object-contain drop-shadow-md transition-all duration-200';
    const shownPack = window.CHIBI_PRO_PACKS.find(p => p.id === resolvedKey) || window.CHIBI_PRO_PACKS[0];
    if (tagEl) {
      if (chibiStudioState.simMood !== 'auto') {
        tagEl.innerText = `😊 Pratinjau Mood: ${chibiStudioState.simMood}`;
      } else if (chibiStudioState.simWeather !== 'auto' && chibiStudioState.simWeather !== 'none') {
        tagEl.innerText = `${shownPack.icon} Pratinjau Musim: ${shownPack.name.replace(/^[^\s]+\s/, '')}`;
      } else {
        const selPack = window.CHIBI_PRO_PACKS.find(p => p.id === c2.posePack) || window.CHIBI_PRO_PACKS[0];
        tagEl.innerText = `${selPack.icon} ${selPack.name.replace(/^[^\s]+\s/, '')} • ${shownPack.name.replace(/^[^\s]+\s/, '')}`;
      }
    }
    return;
  }

  const slot = chibiStudioState.activeSlot;
  const cfg = chibiStudioState.cfgs[slot];
  const pName = slot === '2' ? (s.Partner2 || 'Kamu') : (s.Partner1 || 'Aku');

  if (cfg.avatarMode === 'photo') {
    const customPath = slot === '2' ? s.Partner2Avatar : s.Partner1Avatar;
    const url = (typeof getCachedMediaUrl === 'function' && getCachedMediaUrl(customPath)) || getPartnerDefaultChibiUrl(slot);
    imgEl.src = url;
    imgEl.className = 'w-32 h-32 rounded-full object-cover border-2 border-white shadow-md';
    if (tagEl) tagEl.innerText = `📷 ${pName} • Foto Galeri`;
  } else if (cfg.avatarMode === 'classic') {
    imgEl.src = getPartnerDefaultChibiUrl(slot);
    imgEl.className = 'w-36 h-36 object-contain drop-shadow-md';
    if (tagEl) tagEl.innerText = `🧸 ${pName} • Stiker Klasik`;
  } else {
    imgEl.src = renderPartnerChibiDataUrl(slot, {
      customCfg: cfg,
      mood: chibiStudioState.simMood,
      autoMood: chibiStudioState.autoMood
    });
    imgEl.className = 'w-40 h-40 object-contain drop-shadow-md transition-all duration-200';
    const activeMoodLbl = chibiStudioState.simMood !== 'auto'
      ? chibiStudioState.simMood
      : (slot === '2' ? (s.Mood2 || '💖 Semangat') : (s.Mood1 || '🥰 Bahagia'));
    if (tagEl) tagEl.innerText = `🎨 ${pName} • ${activeMoodLbl}`;
  }
}

function renderChibiStudioTabPills() {
  const bar = document.getElementById('chibiStudioCategoryTabs');
  if (!bar) return;
  const tabs = [
    { id: 'pose',  label: '💑 Pose & Kostum' },
    { id: 'anime', label: '🎌 Anime' },
    { id: 'mode',  label: '🎨 Mode' },
    { id: 'smart', label: '⚡ Pintar' }
  ];
  bar.innerHTML = tabs.map(t => `
    <button type="button" onclick="switchChibiStudioTab('${t.id}')"
      class="flex-1 py-1.5 px-2 rounded-xl text-[10.5px] font-bold transition whitespace-nowrap ${chibiStudioState.activeTab === t.id ? 'theme-badge text-accent border border-pink-400/40' : 'theme-soft text-muted'}">
      ${t.label}
    </button>
  `).join('');
}

function renderChibiStudioControls() {
  const body = document.getElementById('chibiStudioControlsBody');
  if (!body) return;
  const c2 = chibiStudioState.cfgs['2'];
  const s = window.state?.settings || {};

  if (chibiStudioState.activeTab === 'pose') {
    const smartPacks = window.CHIBI_PRO_PACKS.filter(p => p.group === 'smart' || p.group === 'outfit');
    const moodPacks = window.CHIBI_PRO_PACKS.filter(p => p.group === 'mood');
    const seasonPacks = window.CHIBI_PRO_PACKS.filter(p => p.group === 'season');

    const renderGrid = (arr) => `
      <div class="grid grid-cols-2 gap-1.5">
        ${arr.map(pk => `
          <button type="button" onclick="selectStudioPosePack('${pk.id}')"
            class="chibi-opt-tile flex-col !items-start !gap-0.5 ${c2.posePack === pk.id ? 'active' : ''}">
            <span class="text-[10.5px] font-extrabold truncate w-full">${escapeHtml(pk.name)}</span>
            <span class="text-[9px] text-muted font-medium truncate w-full">${escapeHtml(pk.sub)}</span>
          </button>
        `).join('')}
      </div>`;

    body.innerHTML = `
      <div class="space-y-3">
        <div>
          <p class="text-[10px] font-extrabold text-accent mb-1.5">✨ Mode Otomatis &amp; Kostum Spesial</p>
          ${renderGrid(smartPacks)}
        </div>
        <div>
          <p class="text-[10px] font-bold text-muted mb-1.5">😊 Kunci Pose Ekspresi Mood (8 Mood Lengkap)</p>
          ${renderGrid(moodPacks)}
        </div>
        <div>
          <p class="text-[10px] font-bold text-muted mb-1.5">🌦️ Kunci Pose Musim &amp; Cuaca Tema (6 Musim)</p>
          ${renderGrid(seasonPacks)}
        </div>
      </div>
    `;
    return;
  }

  if (chibiStudioState.activeTab === 'anime') {
    const curChoice = c2.animeChoice || 'auto';
    const entries = Object.entries(window.CHIBI_ANIME_THEME_ASSETS || {});
    body.innerHTML = `
      <div class="space-y-2.5">
        <div class="theme-soft p-3 rounded-2xl flex items-center justify-between gap-2 border border-theme">
          <div class="min-w-0">
            <p class="text-[11px] font-extrabold text-strong">✨ Auto-Ikut Tema Anime</p>
            <p class="text-[9.5px] text-muted leading-snug">Otomatis berubah jadi pasangan anime saat memakai 10 Tema Anime 3D.</p>
          </div>
          <input type="checkbox" ${c2.autoAnime !== false ? 'checked' : ''} onchange="toggleStudioAutoAnime(this.checked)" class="w-5 h-5 accent-pink-600 shrink-0 cursor-pointer">
        </div>

        <div class="grid grid-cols-2 gap-1.5">
          <button type="button" onclick="selectStudioAnimeChoice('auto')"
            class="chibi-opt-tile justify-center ${curChoice === 'auto' ? 'active' : ''}">✨ Auto Ikut Tema</button>
          <button type="button" onclick="selectStudioAnimeChoice('none')"
            class="chibi-opt-tile justify-center ${curChoice === 'none' ? 'active' : ''}">💑 Kunci Signature</button>
        </div>

        <div class="space-y-1.5">
          <p class="text-[10px] font-bold text-muted px-0.5">Atau Kunci Pasangan Anime Favorit (10 Pilihan HD)</p>
          <div class="grid grid-cols-2 gap-1.5">
            ${entries.map(([tid, item]) => `
              <button type="button" onclick="selectStudioAnimeChoice('${tid}')"
                class="chibi-opt-tile !p-2 ${curChoice === tid ? 'active' : ''}">
                <img src="${item.duo}" class="w-9 h-7 object-contain shrink-0" alt="${escapeHtml(item.pair)}">
                <div class="min-w-0">
                  <p class="text-[10px] font-extrabold truncate">${item.emoji} ${escapeHtml(item.pair)}</p>
                  <p class="text-[8.5px] text-muted truncate">${escapeHtml(item.anime)}</p>
                </div>
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    `;
    return;
  }

  if (chibiStudioState.activeTab === 'mode') {
    const targetSlot = chibiStudioState.activeSlot === '1' ? '1' : (chibiStudioState.activeSlot === '2' ? '2' : '');
    const p1Name = s.Partner1 || 'Aku';
    const p2Name = s.Partner2 || 'Kamu';

    const renderPartnerModeRow = (sl, nm) => {
      const cfg = chibiStudioState.cfgs[sl];
      return `
        <div class="theme-soft p-2.5 rounded-2xl space-y-1.5">
          <p class="text-[10.5px] font-bold text-strong">${sl === '1' ? '👨' : '👩'} Mode Avatar ${escapeHtml(nm)}</p>
          <div class="grid grid-cols-3 gap-1">
            <button type="button" onclick="setStudioPartnerAvatarMode('${sl}','studio')" class="py-1.5 rounded-xl text-[9.5px] font-bold ${cfg.avatarMode === 'studio' ? 'btn-primary' : 'bg-white/60 dark:bg-black/20 text-muted'}">🎨 Chibi Pro</button>
            <button type="button" onclick="setStudioPartnerAvatarMode('${sl}','photo')" class="py-1.5 rounded-xl text-[9.5px] font-bold ${cfg.avatarMode === 'photo' ? 'btn-primary' : 'bg-white/60 dark:bg-black/20 text-muted'}">📷 Foto</button>
            <button type="button" onclick="setStudioPartnerAvatarMode('${sl}','classic')" class="py-1.5 rounded-xl text-[9.5px] font-bold ${cfg.avatarMode === 'classic' ? 'btn-primary' : 'bg-white/60 dark:bg-black/20 text-muted'}">🧸 Klasik</button>
          </div>
          ${cfg.avatarMode === 'studio' ? `
            <div class="flex gap-1 pt-1">
              ${[
                { id: 'auto',   label: '✨ Ikut Mood' },
                { id: 'casual', label: '👋 Santai' },
                { id: 'happy',  label: '🥰 Senyum' },
                { id: 'halal',  label: '💍 Akad' }
              ].map(st => `
                <button type="button" onclick="setStudioSoloStyle('${sl}','${st.id}')" class="flex-1 py-1 rounded-lg text-[9px] font-bold ${cfg.soloStyle === st.id ? 'theme-badge text-accent' : 'bg-white/40 dark:bg-black/15 text-muted'}">${st.label}</button>
              `).join('')}
            </div>
          ` : ''}
        </div>
      `;
    };

    body.innerHTML = `
      <div class="space-y-2.5">
        ${(!targetSlot || targetSlot === '1') ? renderPartnerModeRow('1', p1Name) : ''}
        ${(!targetSlot || targetSlot === '2') ? renderPartnerModeRow('2', p2Name) : ''}

        <div class="theme-soft p-2.5 rounded-2xl space-y-1.5">
          <p class="text-[10.5px] font-bold text-strong">🌈 Filter Nuansa Warna Halus</p>
          <div class="flex flex-wrap gap-1.5">
            ${window.CHIBI_PRO_AURAS.map(au => `
              <button type="button" onclick="selectStudioAura('${au.id}')"
                class="chibi-opt-tile !py-1.5 !px-2.5 ${c2.aura === au.id ? 'active' : ''}">
                <span class="w-2.5 h-2.5 rounded-full inline-block" style="background:${au.dot}"></span>
                <span>${escapeHtml(au.name)}</span>
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    `;
    return;
  }

  body.innerHTML = `
    <div class="space-y-2.5">
      <div class="theme-soft p-3 rounded-2xl space-y-2">
        <p class="text-[11px] font-bold text-accent">⚡ Perilaku Pintar Chibi Pro HD</p>
        <label class="flex items-center justify-between text-[10.5px] font-semibold text-strong py-1 cursor-pointer">
          <span>😊 Otomatis Ikut Semua 8 Mood (Laper, Ngantuk, dll.)</span>
          <input type="checkbox" ${chibiStudioState.autoMood ? 'checked' : ''} onchange="chibiStudioState.autoMood=this.checked; renderChibiStudioStage()" class="w-4 h-4 accent-pink-600">
        </label>
        <label class="flex items-center justify-between text-[10.5px] font-semibold text-strong py-1 cursor-pointer">
          <span>🌦️ Otomatis Ikut Musim &amp; Anime di 32 Tema</span>
          <input type="checkbox" ${chibiStudioState.autoWeather ? 'checked' : ''} onchange="chibiStudioState.autoWeather=this.checked; renderChibiStudioStage()" class="w-4 h-4 accent-pink-600">
        </label>
        <label class="flex items-center justify-between text-[10.5px] font-semibold text-strong py-1 cursor-pointer">
          <span>💑 Tampil Berdua di Love Note, PIN &amp; Kartu WA</span>
          <input type="checkbox" ${chibiStudioState.useCoupleHome ? 'checked' : ''} onchange="chibiStudioState.useCoupleHome=this.checked" class="w-4 h-4 accent-pink-600">
        </label>
      </div>
      <div class="grid grid-cols-2 gap-1.5">
        <button type="button" onclick="closeChibiStudioModal(); openWelcomeWhisperModal()" class="btn-soft py-2 px-2.5 rounded-xl text-[10px] font-bold">💌 Titip Bisikan</button>
        <button type="button" onclick="closeChibiStudioModal(); setTimeout(() => playCinematicUnlockTransition({ withPortal: true, isTest: true }), 140)" class="btn-primary py-2 px-2.5 rounded-xl text-[10px] font-bold">▶ Tes Sambutan</button>
      </div>
      <p class="text-[9.5px] text-muted px-1 leading-relaxed">
        💡 Dalam mode <b>✨ Otomatis Pintar</b>: saat kamu mengganti <b>Mood</b>, chibi langsung menampilkan pose mood tersebut; saat kamu mengganti <b>Tema</b>, chibi langsung berganti ke kostum musim/anime tema itu!
      </p>
    </div>
  `;
}

async function saveChibiStudioChanges() {
  const btn = document.getElementById('btnSaveChibiStudio');
  if (btn) {
    btn.disabled = true;
    btn.innerText = 'Menyimpan Chibi Pro...';
  }
  try {
    const c1 = sanitizeChibiConfig(chibiStudioState.cfgs['1'], '1');
    const c2 = sanitizeChibiConfig(chibiStudioState.cfgs['2'], '2');

    if (c2.posePack === 'auto_mood') setChibiReactiveFocus('mood');
    else if (c2.posePack === 'auto_theme') setChibiReactiveFocus('weather');

    const updates = {
      Partner1ChibiCfg: JSON.stringify(c1),
      Partner2ChibiCfg: JSON.stringify(c2),
      ChibiAutoMood: String(Boolean(chibiStudioState.autoMood)),
      ChibiAutoWeather: String(Boolean(chibiStudioState.autoWeather)),
      ChibiUseCoupleHome: String(Boolean(chibiStudioState.useCoupleHome))
    };

    await upsertSettingsKeys(updates);
    closeChibiStudioModal();

    if (typeof renderAll === 'function') renderAll();
    refreshAllChibiAvatarsInDOM();

    if (typeof playAppSound === 'function') playAppSound('success');
    if (typeof triggerHeartBurst === 'function') triggerHeartBurst(['💖', '✨', '🥰', '💕']);
    if (typeof showToast === 'function') showToast('Chibi Pro HD berhasil disimpan! ✨💖', 3200);
  } catch (err) {
    if (typeof showToast === 'function') showToast('Gagal menyimpan Chibi: ' + (err.message || 'Cek koneksi'));
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.innerText = '💾 Simpan Chibi Pro ✨';
    }
  }
}
