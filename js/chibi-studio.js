// ============================================================================
// OUR FUTURE v26a — CHIBI PRO HD ENGINE & STUDIO (MODERN ANIME WEBP + NIQAB ASLI)
// - Menggantikan chibi garis SVG kaku v25 dengan Ilustrasi Anime Chibi Modern WebP HD
// - Cadar / Niqab Menjuntai Asli ke Dada (1-Ketuk ON/OFF ke Hijab Tanpa Cadar)
// - Pose Couple Dinamis: Sapa Casual, Bahagia Peace Sign, Peluk & Surat Cinta,
//   Satu Payung Hujan Berdua (Auto-Hujan), Hangat Salju (Auto-Salju), & Akad/Halal
// - Siap Auto-Ikut Tema Anime (Gojo JJK, Naruto-Hinata, Tanjiro-Nezuko, Loid-Yor, dll. di v26b)
// - 0 Byte Kuota Supabase • On-Demand Cache sw.js • 60fps Tanpa Lag
// ============================================================================

window.CHIBI_PRO_PACKS = [
  { id: 'auto',  name: '✨ Otomatis Pintar', sub: 'Ikut Mood & Cuaca Aktif', icon: '✨' },
  { id: 'greet', name: '👋 Casual Signature', sub: 'Sapaan Hangat Sehari-hari', icon: '🧥' },
  { id: 'happy', name: '✌️ Bahagia & Peace',  sub: 'Bersandar Manis & Hati', icon: '💖' },
  { id: 'hug',   name: '💌 Kangen & Peluk',   sub: 'Pelukan & Surat Cinta', icon: '💌' },
  { id: 'rain',  name: '☔ Payung Berdua',    sub: 'Satu Payung Hujan Syahdu', icon: '🌧️' },
  { id: 'snow',  name: '❄️ Musim Salju',      sub: 'Syal Rajut & Kristal Es', icon: '🌨️' },
  { id: 'halal', name: '💍 Akad / Halal',     sub: 'Busana Putih Menuju Halal', icon: '🤍' }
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

function clearChibiRenderCache() {
  // WebP assets are cached natively by browser & sw.js; kept for 100% API compatibility
}

function getDefaultPartnerChibiConfig(slot, forceGender) {
  const s = window.state?.settings || {};
  const gender = forceGender || (String(slot) === '2' ? (s.Partner2Gender || 'female') : (s.Partner1Gender || 'male'));
  return {
    version: 'pro26',
    avatarMode: 'studio', // 'studio' (Chibi Pro HD) | 'photo' (Galeri) | 'classic' (Stiker Lama)
    gender: gender === 'female' ? 'female' : 'male',
    niqab: gender === 'female',
    posePack: 'auto',     // 'auto' | 'greet' | 'happy' | 'hug' | 'rain' | 'snow' | 'halal'
    soloStyle: 'auto',    // 'auto' | 'casual' | 'happy' | 'halal'
    aura: 'original',     // 'original' | 'warm' | 'blush' | 'cool' | 'sunset'
    autoAnime: true       // Auto-switch to Main Anime Couple when an Anime 3D theme is active (v26b)
  };
}

function sanitizeChibiConfig(rawObj, slot) {
  const base = getDefaultPartnerChibiConfig(slot);
  if (!rawObj || typeof rawObj !== 'object') return base;

  // Seamless migration from v25 SVG studio configs!
  let migratedPose = rawObj.posePack || 'auto';
  if (!rawObj.posePack && rawObj.outfit) {
    if (rawObj.outfit === 'halal_suit' || rawObj.outfit === 'halal_bride') migratedPose = 'halal';
    else if (rawObj.outfit === 'winter_coat') migratedPose = 'snow';
  }
  const validPacks = window.CHIBI_PRO_PACKS.map(p => p.id);
  const validAuras = window.CHIBI_PRO_AURAS.map(a => a.id);

  return {
    version: 'pro26',
    avatarMode: ['studio', 'photo', 'classic'].includes(rawObj.avatarMode) ? rawObj.avatarMode : base.avatarMode,
    gender: rawObj.gender === 'female' || rawObj.gender === 'male' ? rawObj.gender : base.gender,
    niqab: typeof rawObj.niqab === 'boolean' ? rawObj.niqab : base.niqab,
    posePack: validPacks.includes(migratedPose) ? migratedPose : 'auto',
    soloStyle: ['auto', 'casual', 'happy', 'halal'].includes(rawObj.soloStyle) ? rawObj.soloStyle : 'auto',
    aura: validAuras.includes(rawObj.aura) ? rawObj.aura : 'original',
    autoAnime: rawObj.autoAnime !== false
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

function isCoupleNiqabActive(cfg2Override) {
  const c2 = cfg2Override ? sanitizeChibiConfig(cfg2Override, '2') : getPartnerChibiConfig('2');
  return Boolean(c2.niqab);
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

  // Explicit simulation override inside Studio
  if (opts.forcePose && opts.forcePose !== 'auto') {
    return opts.forcePose;
  }

  // If couple explicitly locked a specific pose/costume pack (e.g. Akad/Halal)
  const chosenPack = c2.posePack !== 'auto' ? c2.posePack : c1.posePack;
  if (chosenPack && chosenPack !== 'auto') {
    return chosenPack;
  }

  // 1. Check mutual gesture reply override ('hug', 'kiss', 'miss', 'cheer')
  if (poseHint === 'hug' || poseHint === 'miss') return 'hug';
  if (poseHint === 'kiss' || poseHint === 'cheer') return 'happy';

  // 2. Check Auto-Weather from active theme (or Studio weather tester)
  const autoWeather = opts.autoWeather !== undefined ? opts.autoWeather : (s.ChibiAutoWeather !== 'false');
  const weatherOverride = opts.weather;
  if (weatherOverride && weatherOverride !== 'auto') {
    if (weatherOverride === 'rain' || weatherOverride === 'storm') return 'rain';
    if (weatherOverride === 'snow') return 'snow';
  } else if (autoWeather) {
    const tid = typeof getActiveThemeId === 'function' ? getActiveThemeId() : (s.Theme || 'sakura');
    if (tid === 'real_rain' || tid === 'real_storm') return 'rain';
    if (tid === 'real_snow' || tid === 'winter_aurora') return 'snow';
  }

  // 3. Check Auto-Mood from active partner mood (or Studio mood tester)
  const autoMood = opts.autoMood !== undefined ? opts.autoMood : (s.ChibiAutoMood !== 'false');
  let mStr = opts.mood && opts.mood !== 'auto' ? String(opts.mood) : '';
  if (!mStr && autoMood) {
    const actorSlot = typeof getCurrentActorSlot === 'function' ? getCurrentActorSlot() : '1';
    mStr = actorSlot === '2' ? (s.Mood2 || '💖 Semangat') : (s.Mood1 || '🥰 Bahagia');
  }

  if (mStr.includes('Kangen') || mStr.includes('Butuh Peluk')) return 'hug';
  if (mStr.includes('Bahagia') || mStr.includes('Semangat') || mStr.includes('Santai')) return 'happy';
  return 'greet';
}

// Returns crisp 256x256 Solo Chibi Pro HD WebP URL for Partner 1 or Partner 2
function renderPartnerChibiDataUrl(slot = '1', opts = {}) {
  const s = window.state?.settings || {};
  const cfg = opts.customCfg ? sanitizeChibiConfig(opts.customCfg, slot) : getPartnerChibiConfig(slot);
  const gender = typeof getPartnerGender === 'function' ? getPartnerGender(slot) : (String(slot) === '2' ? 'female' : 'male');

  // Check theme anime override hook (ready for v26b anime solo avatars!)
  if (cfg.autoAnime && window.CHIBI_ANIME_THEME_ASSETS) {
    const tid = typeof getActiveThemeId === 'function' ? getActiveThemeId() : '';
    const animeEntry = window.CHIBI_ANIME_THEME_ASSETS[tid];
    if (animeEntry) {
      if (gender === 'female') {
        return (cfg.niqab && animeEntry.soloFemaleNiqab) ? animeEntry.soloFemaleNiqab : (animeEntry.soloFemale || './assets/chibi-pro/solo-female-niqab.webp');
      }
      return animeEntry.soloMale || './assets/chibi-pro/solo-male-casual.webp';
    }
  }

  const isHalal = cfg.posePack === 'halal' || cfg.soloStyle === 'halal';
  if (gender === 'female') {
    if (isHalal) {
      return cfg.niqab
        ? './assets/chibi-pro/solo-female-halal-niqab.webp'
        : './assets/chibi-pro/solo-female-halal-hijab.webp';
    }
    return cfg.niqab
      ? './assets/chibi-pro/solo-female-niqab.webp'
      : './assets/chibi-pro/solo-female-hijab.webp';
  }

  // Male Solo Chibi Pro HD
  if (isHalal) return './assets/chibi-pro/solo-male-halal.webp';
  if (cfg.soloStyle === 'happy' || cfg.posePack === 'happy') return './assets/chibi-pro/solo-male-happy.webp';

  const autoMood = s.ChibiAutoMood !== 'false';
  const moodStr = opts.mood || (autoMood ? (String(slot) === '2' ? s.Mood2 : s.Mood1) : '') || '';
  if (String(moodStr).includes('Bahagia') || String(moodStr).includes('Semangat')) {
    return './assets/chibi-pro/solo-male-happy.webp';
  }
  return './assets/chibi-pro/solo-male-casual.webp';
}

// Returns crisp 440x340 Couple Duo Chibi Pro HD WebP URL
function renderCoupleDuoChibiDataUrl(poseType = 'normal', opts = {}) {
  const c1 = opts.cfg1 ? sanitizeChibiConfig(opts.cfg1, '1') : getPartnerChibiConfig('1');
  const c2 = opts.cfg2 ? sanitizeChibiConfig(opts.cfg2, '2') : getPartnerChibiConfig('2');
  const niqabSuffix = c2.niqab ? 'niqab' : 'hijab';

  // Check theme anime override hook (ready for v26b 10 Anime 3D themes!)
  if ((c1.autoAnime || c2.autoAnime) && !opts.ignoreAnimeTheme && window.CHIBI_ANIME_THEME_ASSETS) {
    const tid = typeof getActiveThemeId === 'function' ? getActiveThemeId() : '';
    const animeEntry = window.CHIBI_ANIME_THEME_ASSETS[tid];
    if (animeEntry) {
      return (c2.niqab && animeEntry.duoNiqab) ? animeEntry.duoNiqab : (animeEntry.duo || `./assets/chibi-pro/duo-greet-${niqabSuffix}.webp`);
    }
  }

  const poseKey = resolveAutoDuoPoseKey(poseType, { ...opts, cfg1: c1, cfg2: c2 });
  const validKeys = ['greet', 'happy', 'hug', 'rain', 'snow', 'halal'];
  const finalKey = validKeys.includes(poseKey) ? poseKey : 'greet';
  return `./assets/chibi-pro/duo-${finalKey}-${niqabSuffix}.webp`;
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
// STUDIO CHIBI PRO MODAL CONTROLLER (#chibiStudioModal — v26a)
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
  renderChibiStudioStage();
}

function setChibiStudioSimWeather(val) {
  chibiStudioState.simWeather = val;
  renderChibiStudioStage();
}

function toggleStudioFlowingNiqab(checked) {
  chibiStudioState.cfgs['2'].niqab = Boolean(checked);
  chibiStudioState.cfgs['2'].avatarMode = 'studio';
  renderChibiStudioStage();
  renderChibiStudioControls();
}

function selectStudioPosePack(packId) {
  chibiStudioState.cfgs['1'].posePack = packId;
  chibiStudioState.cfgs['2'].posePack = packId;
  chibiStudioState.cfgs['1'].avatarMode = 'studio';
  chibiStudioState.cfgs['2'].avatarMode = 'studio';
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
    const url = renderCoupleDuoChibiDataUrl('normal', {
      cfg1: c1,
      cfg2: c2,
      mood: chibiStudioState.simMood,
      weather: chibiStudioState.simWeather,
      autoMood: chibiStudioState.autoMood,
      autoWeather: chibiStudioState.autoWeather
    });
    imgEl.src = url;
    imgEl.className = 'w-56 h-40 object-contain drop-shadow-md transition-all duration-200';
    const packObj = window.CHIBI_PRO_PACKS.find(p => p.id === c2.posePack) || window.CHIBI_PRO_PACKS[0];
    const niqTxt = c2.niqab ? 'Cadar Menjuntai' : 'Hijab Senyum';
    if (tagEl) tagEl.innerText = `${packObj.icon} ${packObj.name.replace(/^[^\s]+\s/, '')} • ${niqTxt}`;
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
      mood: chibiStudioState.simMood !== 'auto' ? chibiStudioState.simMood : undefined
    });
    imgEl.className = 'w-40 h-40 object-contain drop-shadow-md transition-all duration-200';
    if (tagEl) tagEl.innerText = `🎨 ${pName} • Chibi Pro HD${slot === '2' ? (cfg.niqab ? ' (Cadar Asli)' : ' (Hijab)') : ''}`;
  }
}

function renderChibiStudioTabPills() {
  const bar = document.getElementById('chibiStudioCategoryTabs');
  if (!bar) return;
  const tabs = [
    { id: 'pose',  label: '💑 Kostum' },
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
  const c1 = chibiStudioState.cfgs['1'];
  const c2 = chibiStudioState.cfgs['2'];
  const s = window.state?.settings || {};

  if (chibiStudioState.activeTab === 'pose') {
    body.innerHTML = `
      <div class="space-y-3">
        <!-- 1-Tap Long Flowing Niqab Toggle -->
        <div class="theme-soft p-3 rounded-2xl flex items-center justify-between gap-2 border border-theme">
          <div class="min-w-0">
            <p class="text-[11px] font-extrabold text-strong">🧕 Cadar / Niqab Menjuntai Asli</p>
            <p class="text-[9.5px] text-muted leading-snug">Menjuntai anggun menutupi dada (bukan masker). Matikan untuk opsi Hijab Senyum.</p>
          </div>
          <input type="checkbox" ${c2.niqab ? 'checked' : ''} onchange="toggleStudioFlowingNiqab(this.checked)" class="w-5 h-5 accent-pink-600 shrink-0 cursor-pointer">
        </div>

        <!-- Pose & Costume Packs -->
        <div>
          <p class="text-[10.5px] font-bold text-muted mb-1.5">Pilih Paket Pose &amp; Kostum Couple HD</p>
          <div class="grid grid-cols-2 gap-1.5">
            ${window.CHIBI_PRO_PACKS.map(pk => `
              <button type="button" onclick="selectStudioPosePack('${pk.id}')"
                class="chibi-opt-tile flex-col !items-start !gap-0.5 ${c2.posePack === pk.id ? 'active' : ''}">
                <span class="text-[10.5px] font-extrabold truncate w-full">${escapeHtml(pk.name)}</span>
                <span class="text-[9px] text-muted font-medium truncate w-full">${escapeHtml(pk.sub)}</span>
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    `;
    return;
  }

  if (chibiStudioState.activeTab === 'anime') {
    body.innerHTML = `
      <div class="space-y-2.5">
        <div class="theme-soft p-3 rounded-2xl flex items-center justify-between gap-2 border border-theme">
          <div class="min-w-0">
            <p class="text-[11px] font-extrabold text-strong">✨ Auto-Ikut Tema Anime</p>
            <p class="text-[9.5px] text-muted leading-snug">Otomatis berubah jadi pasangan karakter utama anime saat memakai Tema Anime 3D.</p>
          </div>
          <input type="checkbox" ${c2.autoAnime !== false ? 'checked' : ''} onchange="toggleStudioAutoAnime(this.checked)" class="w-5 h-5 accent-pink-600 shrink-0 cursor-pointer">
        </div>

        <div class="space-y-1.5">
          <div class="flex items-center justify-between px-0.5">
            <p class="text-[10px] font-bold text-muted">Roster Pasangan Utama Anime</p>
            <span class="text-[8.5px] font-bold theme-badge px-2 py-0.5 rounded-full">Siap untuk Tema Anime 3D</span>
          </div>
          <div class="grid grid-cols-1 gap-1.5">
            ${window.CHIBI_ANIME_ROSTER_PREVIEW.map(item => `
              <div class="theme-soft px-3 py-2 rounded-xl flex items-center justify-between gap-2 text-[10.5px]">
                <div class="flex items-center gap-2 min-w-0">
                  <span class="text-sm shrink-0">${item.emoji}</span>
                  <div class="min-w-0">
                    <p class="font-bold text-strong truncate">${escapeHtml(item.pair)}</p>
                    <p class="text-[9px] text-muted truncate">${escapeHtml(item.anime)}</p>
                  </div>
                </div>
                <span class="text-[9px] font-bold text-accent shrink-0">${c2.autoAnime !== false ? '✓ Auto' : 'Nonaktif'}</span>
              </div>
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
          ${sl === '1' && cfg.avatarMode === 'studio' ? `
            <div class="flex gap-1 pt-1">
              ${[
                { id: 'auto', label: '✨ Auto' },
                { id: 'casual', label: '👋 Sapa' },
                { id: 'happy', label: '✌️ Senyum' },
                { id: 'halal', label: '💍 Akad' }
              ].map(st => `
                <button type="button" onclick="setStudioSoloStyle('1','${st.id}')" class="flex-1 py-1 rounded-lg text-[9px] font-bold ${cfg.soloStyle === st.id ? 'theme-badge text-accent' : 'bg-white/40 dark:bg-black/15 text-muted'}">${st.label}</button>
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
          <p class="text-[10.5px] font-bold text-strong">🌈 Filter Nuansa Warna Halus (Tanpa Merusak Line-Art)</p>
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

  // Tab 4: Smart Auto-Reactive Toggles
  body.innerHTML = `
    <div class="space-y-2.5">
      <div class="theme-soft p-3 rounded-2xl space-y-2">
        <p class="text-[11px] font-bold text-accent">⚡ Perilaku Pintar Chibi Pro HD</p>
        <label class="flex items-center justify-between text-[10.5px] font-semibold text-strong py-1 cursor-pointer">
          <span>😊 Pose Otomatis Ikut Mood (Peluk/Surat/Peace)</span>
          <input type="checkbox" ${chibiStudioState.autoMood ? 'checked' : ''} onchange="chibiStudioState.autoMood=this.checked; renderChibiStudioStage()" class="w-4 h-4 accent-pink-600">
        </label>
        <label class="flex items-center justify-between text-[10.5px] font-semibold text-strong py-1 cursor-pointer">
          <span>☔ Satu Payung Hujan &amp; Syal Salju Ikut Tema</span>
          <input type="checkbox" ${chibiStudioState.autoWeather ? 'checked' : ''} onchange="chibiStudioState.autoWeather=this.checked; renderChibiStudioStage()" class="w-4 h-4 accent-pink-600">
        </label>
        <label class="flex items-center justify-between text-[10.5px] font-semibold text-strong py-1 cursor-pointer">
          <span>💑 Tampil Berdua di Love Note, PIN &amp; Kartu WA</span>
          <input type="checkbox" ${chibiStudioState.useCoupleHome ? 'checked' : ''} onchange="chibiStudioState.useCoupleHome=this.checked" class="w-4 h-4 accent-pink-600">
        </label>
      </div>
      <p class="text-[9.5px] text-muted px-1 leading-relaxed">
        💡 Tip: Pilih paket <b>✨ Otomatis Pintar</b> di tab Kostum agar pose kalian berganti sendiri saat hujan, salju, lagi kangen, atau habis saling balas peluk!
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
