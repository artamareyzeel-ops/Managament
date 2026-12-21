// ============================================================================
// OUR FUTURE v29 — MODE PERAYAAN (MENSIVERSARY & ANNIVERSARY) + PENGINGAT H-1/H
// 1:1 Exact Spec dengan Pratinjau (0 Byte Storage Supabase & 100% Hijab Senyum Bersih)
// ============================================================================

const DEFAULT_REMINDER_CONFIG = {
  enabled: true,
  specialDays: true,   // Anniversary (H-7, H-1, H), Mensiversary (H), Countdown (H-7, H-1, H)
  placesStay: true,    // Jalan-Jalan & Staycation (H-1 Outfit/Check-in & Hari-H)
  otherSched: true,    // Kalender Kustom, Kapsul Waktu, Deadline Target
  sendHMinus1: true,
  sendDayH: true
};

const EXACT_CAKE_MENSIV_SVG = `<svg class="w-[74px] h-[70px] shrink-0" viewBox="0 0 110 104" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="mGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FEF08A" stop-opacity="0.95"/>
      <stop offset="60%" stop-color="#FBCFE8" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#FBCFE8" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="mTier1" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#FCE7F3"/><stop offset="50%" stop-color="#FFF5F7"/><stop offset="100%" stop-color="#F9D0E3"/>
    </linearGradient>
    <linearGradient id="mTier2" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#FBCFE8"/><stop offset="50%" stop-color="#FFEAF2"/><stop offset="100%" stop-color="#F4B5D0"/>
    </linearGradient>
    <linearGradient id="mBow" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#F472B6"/><stop offset="50%" stop-color="#EC4899"/><stop offset="100%" stop-color="#BE185D"/>
    </linearGradient>
  </defs>
  <ellipse cx="55" cy="92" rx="46" ry="7" fill="#E5B8C8" opacity="0.55"/>
  <ellipse cx="55" cy="89" rx="43" ry="6" fill="#FFFFFF" stroke="#F4C2D7" stroke-width="1.5"/>
  <rect x="18" y="60" width="74" height="29" rx="8" fill="url(#mTier1)" stroke="#EAAEC6" stroke-width="1.4"/>
  <path d="M18 66 Q24 76 30 66 Q36 78 43 66 Q50 75 56 66 Q63 79 70 66 Q77 75 84 66 Q88 73 92 66 L92 62 Q92 59 88 59 L22 59 Q18 59 18 62 Z" fill="#F9A8D4"/>
  <circle cx="24" cy="87" r="2.6" fill="#FFF8F4" stroke="#EAB8CA" stroke-width="0.6"/>
  <circle cx="34" cy="88" r="2.6" fill="#FFF8F4" stroke="#EAB8CA" stroke-width="0.6"/>
  <circle cx="44" cy="88.5" r="2.6" fill="#FFF8F4" stroke="#EAB8CA" stroke-width="0.6"/>
  <circle cx="55" cy="89" r="2.6" fill="#FFF8F4" stroke="#EAB8CA" stroke-width="0.6"/>
  <circle cx="66" cy="88.5" r="2.6" fill="#FFF8F4" stroke="#EAB8CA" stroke-width="0.6"/>
  <circle cx="76" cy="88" r="2.6" fill="#FFF8F4" stroke="#EAB8CA" stroke-width="0.6"/>
  <circle cx="86" cy="87" r="2.6" fill="#FFF8F4" stroke="#EAB8CA" stroke-width="0.6"/>
  <path d="M55 77 L44 71 Q41 77 45 81 Z" fill="url(#mBow)"/>
  <path d="M55 77 L66 71 Q69 77 65 81 Z" fill="url(#mBow)"/>
  <circle cx="55" cy="77" r="3" fill="#FFF1F5" stroke="#DB2777" stroke-width="0.8"/>
  <rect x="30" y="37" width="50" height="24" rx="7" fill="url(#mTier2)" stroke="#E3A1BD" stroke-width="1.3"/>
  <path d="M30 43 Q37 51 43 43 Q49 52 55 43 Q62 50 68 43 Q74 51 80 43 L80 40 Q80 36 76 36 L34 36 Q30 36 30 40 Z" fill="#FFFFFF"/>
  <circle cx="38" cy="36" r="3.8" fill="#F43F5E"/>
  <circle cx="72" cy="36" r="3.8" fill="#F43F5E"/>
  <circle cx="55" cy="36" r="2.4" fill="#FDE047"/>
  <rect x="51.5" y="21" width="7" height="16" rx="2" fill="#FFF5F7" stroke="#EC4899" stroke-width="1"/>
  <line x1="51.5" y1="26" x2="58.5" y2="29" stroke="#F472B6" stroke-width="1.8"/>
  <line x1="51.5" y1="31" x2="58.5" y2="34" stroke="#F472B6" stroke-width="1.8"/>
  <g class="celeb-candle-glow"><circle cx="55" cy="13" r="12" fill="url(#mGlow)"/></g>
  <g class="celeb-candle-flame">
    <path d="M55 4 C59 10 60 15 55 19 C50 15 51 10 55 4 Z" fill="#F97316"/>
    <path d="M55 8 C57.2 12 57.5 15 55 17.5 C52.5 15 52.8 12 55 8 Z" fill="#FEF08A"/>
  </g>
</svg>`;

const EXACT_CAKE_ANNIV_SVG = `<svg class="w-[74px] h-[70px] shrink-0" viewBox="0 0 110 104" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="aGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FEF08A" stop-opacity="0.98"/>
      <stop offset="60%" stop-color="#F59E0B" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="#F59E0B" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="aTier1" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#3C2342"/><stop offset="50%" stop-color="#58305C"/><stop offset="100%" stop-color="#2D1933"/>
    </linearGradient>
    <linearGradient id="aTier2" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#FAF2DF"/><stop offset="50%" stop-color="#FFFDF5"/><stop offset="100%" stop-color="#EAD8B1"/>
    </linearGradient>
    <linearGradient id="aGold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FEF08A"/><stop offset="50%" stop-color="#E5B95C"/><stop offset="100%" stop-color="#B47B2B"/>
    </linearGradient>
  </defs>
  <ellipse cx="55" cy="92" rx="46" ry="7" fill="#0B060D" opacity="0.7"/>
  <ellipse cx="55" cy="89" rx="43" ry="6" fill="url(#aGold)" stroke="#FFF3C4" stroke-width="1.2"/>
  <rect x="18" y="60" width="74" height="29" rx="8" fill="url(#aTier1)" stroke="#D4AF37" stroke-width="1.6"/>
  <path d="M18 66 Q24 77 30 66 Q37 79 44 66 Q50 75 56 66 Q63 79 70 66 Q77 75 84 66 Q88 73 92 66 L92 62 Q92 59 88 59 L22 59 Q18 59 18 62 Z" fill="url(#aGold)"/>
  <circle cx="25" cy="87" r="2.4" fill="#FEF08A"/><circle cx="35" cy="88" r="2.4" fill="#E5B95C"/>
  <circle cx="45" cy="88.5" r="2.4" fill="#FEF08A"/><circle cx="55" cy="89" r="2.6" fill="#FFFFFF"/>
  <circle cx="65" cy="88.5" r="2.4" fill="#FEF08A"/><circle cx="75" cy="88" r="2.4" fill="#E5B95C"/>
  <circle cx="85" cy="87" r="2.4" fill="#FEF08A"/>
  <rect x="30" y="37" width="50" height="24" rx="7" fill="url(#aTier2)" stroke="#D4AF37" stroke-width="1.5"/>
  <path d="M30 43 Q37 51 43 43 Q50 52 56 43 Q63 50 69 43 Q74 51 80 43 L80 40 Q80 36 76 36 L34 36 Q30 36 30 40 Z" fill="url(#aGold)"/>
  <path d="M47 36 L45 27 L51 31 L55 24 L59 31 L65 27 L63 36 Z" fill="url(#aGold)" stroke="#926018" stroke-width="0.8"/>
  <g class="celeb-candle-glow">
    <circle cx="41" cy="17" r="8" fill="url(#aGlow)"/>
    <circle cx="55" cy="12" r="9.5" fill="url(#aGlow)"/>
    <circle cx="69" cy="17" r="8" fill="url(#aGlow)"/>
  </g>
  <rect x="38.5" y="23" width="4.5" height="13" rx="1.5" fill="#FFFDF5" stroke="#D4AF37" stroke-width="0.8"/>
  <rect x="52.8" y="18" width="4.5" height="18" rx="1.5" fill="#FFFDF5" stroke="#D4AF37" stroke-width="0.8"/>
  <rect x="67" y="23" width="4.5" height="13" rx="1.5" fill="#FFFDF5" stroke="#D4AF37" stroke-width="0.8"/>
  <g class="celeb-candle-flame">
    <path d="M40.7 12 C43 16 43 19.5 40.7 21.8 C38.5 19.5 38.5 16 40.7 12 Z" fill="#F97316"/>
    <path d="M40.7 15 C41.9 17.5 41.9 19.5 40.7 20.8 C39.5 19.5 39.5 17.5 40.7 15 Z" fill="#FEF08A"/>
    <path d="M55 7 C57.6 11.5 57.6 14.5 55 17 C52.4 14.5 52.4 11.5 55 7 Z" fill="#F97316"/>
    <path d="M55 10 C56.3 12.5 56.3 14.5 55 15.8 C53.7 14.5 53.7 12.5 55 10 Z" fill="#FEF08A"/>
    <path d="M69.2 12 C71.5 16 71.5 19.5 69.2 21.8 C67 19.5 67 16 69.2 12 Z" fill="#F97316"/>
    <path d="M69.2 15 C70.4 17.5 70.4 19.5 69.2 20.8 C68 19.5 68 17.5 69.2 15 Z" fill="#FEF08A"/>
  </g>
</svg>`;

let celebrationPreviewOverride = null; // null | 'mensiv' | 'anniv'
let celebrationDismissedToday = false;
let editingCelebWishSlot = '1';

// ================= 1. DETEKSI MENSIVERSARY & ANNIVERSARY =================

function getLocalTodayYMD() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

function addDaysYMD(ymd, deltaDays) {
  const [y, m, d] = ymd.split('-').map(Number);
  const dt = new Date(y, m - 1, d + deltaDays);
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
}

function ordinalEn(n) {
  const v = n % 100;
  if (v >= 11 && v <= 13) return `${n}th`;
  if (n % 10 === 1) return `${n}st`;
  if (n % 10 === 2) return `${n}nd`;
  if (n % 10 === 3) return `${n}rd`;
  return `${n}th`;
}

function detectCelebrationForDate(dateYmd = getLocalTodayYMD()) {
  const anniv = cleanDate(window.state?.settings?.Anniversary);
  if (!anniv || anniv.split('-').length !== 3) return null;

  const [ay, am, ad] = anniv.split('-').map(Number);
  const [cy, cm, cd] = dateYmd.split('-').map(Number);
  const totalMonths = (cy - ay) * 12 + (cm - am);
  if (totalMonths <= 0) return null;

  const lastDayOfCurMonth = new Date(cy, cm, 0).getDate();
  const targetDay = Math.min(ad, lastDayOfCurMonth);
  if (cd !== targetDay) return null;

  const isYearly = (totalMonths % 12 === 0);
  return {
    kind: isYearly ? 'anniv' : 'mensiv',
    months: totalMonths,
    years: Math.floor(totalMonths / 12),
    periodKey: dateYmd.slice(0, 7),
    dateYmd
  };
}

function getActiveCelebrationState() {
  if (celebrationPreviewOverride === 'mensiv' || celebrationPreviewOverride === 'anniv') {
    const today = getLocalTodayYMD();
    const dur = getTogetherDuration(window.state?.settings?.Anniversary);
    return {
      kind: celebrationPreviewOverride,
      months: dur ? Math.max(1, dur.years * 12 + dur.months) : 26,
      years: dur ? Math.max(1, dur.years) : 3,
      periodKey: today.slice(0, 7),
      dateYmd: today,
      isPreview: true
    };
  }
  if (celebrationDismissedToday) return null;
  const real = detectCelebrationForDate(getLocalTodayYMD());
  return real ? { ...real, isPreview: false } : null;
}

// ================= 2. UCAPAN 2 SISI & TIUP LILIN =================

function parseCelebrationData() {
  try {
    const obj = JSON.parse(window.state?.settings?.CelebrationState || '{}');
    return obj && typeof obj === 'object' ? obj : {};
  } catch (_) {
    return {};
  }
}

function getPeriodCelebrationEntry(periodKey) {
  const all = parseCelebrationData();
  const entry = all[periodKey];
  if (entry && typeof entry === 'object') return entry;
  return { wish1: '', wish2: '', blownBy: [] };
}

function getCelebrationRecapStats(kind) {
  const now = new Date();
  const cutoff = new Date(now.getFullYear(), now.getMonth() - (kind === 'anniv' ? 12 : 1), now.getDate());
  const inRange = (dStr) => {
    const c = cleanDate(dStr);
    if (!c) return false;
    const dt = new Date(c + 'T00:00:00');
    return !isNaN(dt.getTime()) && dt >= cutoff;
  };
  const mems = (window.state?.memories || []).filter(m => inRange(m.tanggal));
  const saves = (window.state?.transaksi || []).filter(t => t.tipe === 'NABUNG' && inRange(t.tanggal));
  const visited = (window.state?.places || []).filter(p => p.status === 'visited' && inRange(p.tanggal_kunjungan));
  return {
    photoCount: mems.length,
    saveCount: saves.length,
    placeCount: visited.length,
    topMemories: (mems.length ? mems : (window.state?.memories || [])).slice(0, 3)
  };
}

// ================= 3. RENDER TAKEOVER BERANDA & LOCKSCREEN (1:1) =================

function renderCelebrationTakeover() {
  const celeb = getActiveCelebrationState();
  const root = document.documentElement;
  const stageHost = document.getElementById('homeCelebrationStage');
  const headerBadge = document.getElementById('headerCelebrationBadge');
  const pinPill = document.getElementById('pinCelebrationPill');
  const pinDecos = document.getElementById('pinCelebrationDecos');
  const pinTitleEl = document.getElementById('pinTitle');
  const s = window.state?.settings || {};

  if (!celeb) {
    root.removeAttribute('data-celebration');
    const activeTheme = typeof getActiveThemeId === 'function' ? getActiveThemeId() : 'sakura';
    const tObj = window.THEMES?.find(t => t.id === activeTheme);
    if (tObj) root.setAttribute('data-mode', tObj.dark ? 'dark' : 'light');
    document.body.classList.remove('celebration-takeover-active');

    if (stageHost) { stageHost.classList.add('hidden'); stageHost.innerHTML = ''; }
    if (headerBadge) headerBadge.classList.add('hidden');
    if (pinPill) pinPill.classList.add('hidden');
    if (pinDecos) { pinDecos.classList.add('hidden'); pinDecos.innerHTML = ''; }
    if (pinTitleEl) {
      pinTitleEl.innerHTML = `${escapeHtml(s.AppTitle || 'Our Future')} <span class="text-accent animate-heartbeat">♥</span>`;
    }
    return;
  }

  const isAnniv = celeb.kind === 'anniv';
  root.setAttribute('data-celebration', celeb.kind);
  root.setAttribute('data-mode', isAnniv ? 'dark' : 'light');
  document.body.classList.add('celebration-takeover-active');

  const p1 = s.Partner1 || 'Aku';
  const p2 = s.Partner2 || 'Kamu';
  const dur = getTogetherDuration(s.Anniversary);
  const entry = getPeriodCelebrationEntry(celeb.periodKey);
  const blownList = Array.isArray(entry.blownBy) ? entry.blownBy : [];
  const isBlown = blownList.length > 0;
  const recap = getCelebrationRecapStats(celeb.kind);

  const couplePhotoUrl = getCachedMediaUrl(s.CouplePhoto);
  const heroMediaUrl = couplePhotoUrl || (isAnniv ? './assets/chibi-pro/duo-halal.webp' : './assets/chibi-pro/duo-happy.webp');

  // Update Header Edition Pill & Avatar
  if (headerBadge) {
    headerBadge.innerText = isAnniv ? '👑 Edisi Anniv' : '🎀 Edisi Mensiv';
    headerBadge.classList.remove('hidden');
  }
  const ha = document.getElementById('headerAvatar');
  if (ha && !couplePhotoUrl) {
    ha.innerHTML = `<img src="${heroMediaUrl}" class="w-full h-full rounded-full object-contain bg-white/85" alt="Couple">`;
  }

  // Update Lockscreen Edisi Spesial (1:1 Matched!)
  if (pinPill) {
    pinPill.innerText = isAnniv
      ? `👑 EDISI ANNIVERSARY • ${celeb.years} TAHUN`
      : `🎀 EDISI MENSIVERSARY • ${celeb.months} BULAN`;
    pinPill.classList.remove('hidden');
  }
  if (pinTitleEl) {
    pinTitleEl.innerHTML = isAnniv
      ? `Happy Anniversary <span class="text-accent animate-heartbeat">♥</span>`
      : `Happy Mensiversary <span class="text-accent animate-heartbeat">♥</span>`;
  }
  if (pinDecos) {
    const decoList = isAnniv
      ? [['✨','5%','5%'],['👑','12%','87%'],['💫','24%','4%'],['✨','26%','89%'],['💛','46%','5%'],['✨','48%','89%'],['🌟','76%','5%'],['✨','82%','90%']]
      : [['🌸','5%','5%'],['✨','12%','87%'],['💗','24%','4%'],['✨','26%','89%'],['🎀','46%','5%'],['🌸','48%','89%'],['💕','76%','5%'],['✨','82%','90%']];
    pinDecos.innerHTML = decoList.map(([em, top, left], idx) =>
      `<span class="pin-celeb-deco-item" style="top:${top}; left:${left}; animation-delay:${(-idx * 0.45).toFixed(2)}s;">${em}</span>`
    ).join('');
    pinDecos.classList.remove('hidden');
  }

  const pinFrame = document.getElementById('pinFrame');
  if (pinFrame && typeof renderCoupleFrameElement === 'function') {
    renderCoupleFrameElement(pinFrame, 'w-24 h-24 text-3xl animate-float', heroMediaUrl, isAnniv ? 'starlight' : 'royal');
  }

  if (!stageHost) return;
  stageHost.classList.remove('hidden');

  const headline = isAnniv
    ? `Happy ${ordinalEn(celeb.years)}<br>Anniversary!`
    : `Happy ${ordinalEn(celeb.months)}<br>Mensiversary!`;
  const sinceTxt = s.Anniversary ? ` • Sejak ${formatPrettyDate(s.Anniversary)}` : '';
  const togetherPill = isAnniv
    ? `👑 ${celeb.years} tahun bersama${sinceTxt}`
    : `💕 ${dur ? dur.compact : `${celeb.months} bln`} bersama${sinceTxt}`;

  const av1 = isAnniv ? './assets/chibi-pro/solo-male-halal.webp' : './assets/chibi-pro/solo-male-happy.webp';
  const av2 = isAnniv ? './assets/chibi-pro/solo-female-halal.webp' : './assets/chibi-pro/solo-female-happy.webp';
  const defaultWish1 = isAnniv
    ? `${celeb.years} tahun penuh syukur. Terima kasih jadi rumah ternyaman untukku 👑💛`
    : 'Makasih selalu sabar & nemenin hari-hariku dengan senyum manis 💖';
  const defaultWish2 = isAnniv
    ? 'Happy anniversary sayang! Semoga Allah berkahi langkah kita terus 💍'
    : 'Selamat mensiv sayang! Makin kompak wujudin semua impian kita ✨';

  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const nowD = new Date();
  const recapTag = isAnniv ? String(nowD.getFullYear()) : `${monthNames[nowD.getMonth()]} ${nowD.getFullYear()}`;
  const fallbackImgs = [
    { src: './assets/chibi-pro/duo-sakura.webp', label: 'Kencan Manis' },
    { src: './assets/chibi-pro/duo-coffee.webp', label: 'Ngopi Sore' },
    { src: './assets/chibi-pro/duo-rainbow.webp', label: 'Healing Berdua' }
  ];

  const polaroidsHtml = [0, 1, 2].map(i => {
    const m = recap.topMemories[i];
    const imgSrc = m ? (getCachedMediaUrl(m.foto_url) || fallbackImgs[i].src) : fallbackImgs[i].src;
    const lbl = m ? m.judul : fallbackImgs[i].label;
    return `
      <div ${m ? `onclick="openLightbox('${escapeHtml(m.id)}')"` : `onclick="switchTab('memories')"`} class="celeb-recap-polaroid cursor-pointer">
        <div class="h-14 rounded-md overflow-hidden ${isAnniv ? 'bg-[#382042]' : 'bg-pink-50/70'}">
          <img src="${escapeHtml(imgSrc)}" class="w-full h-full ${m && getCachedMediaUrl(m.foto_url) ? 'object-cover' : 'object-contain'}" alt="${escapeHtml(lbl)}">
        </div>
        <p class="text-[8.5px] font-bold truncate mt-1 px-0.5">${escapeHtml(lbl)}</p>
      </div>`;
  }).join('');

  const blownStatusText = isBlown
    ? `✨ ${blownList.join(' & ')} sudah tiup`
    : 'Belum ada yg tiup';

  const cakeSvg = (isAnniv ? EXACT_CAKE_ANNIV_SVG : EXACT_CAKE_MENSIV_SVG)
    .replace('shrink-0"', `shrink-0 ${isBlown ? 'celeb-candle-blown' : ''}"`);

  stageHost.innerHTML = `
    <div class="space-y-3.5">
      <!-- Top Mode Control Strip -->
      <div class="celeb-top-bar">
        <span class="text-[10.5px] font-extrabold text-strong truncate">
          ${isAnniv ? '👑 Mode Anniversary Aktif • 24 Jam' : '🎀 Mode Mensiversary Aktif • 24 Jam'}${celeb.isPreview ? ' (Pratinjau)' : ''}
        </span>
        <button type="button" onclick="exitCelebrationModeTemporarily()" class="celeb-mode-normal-btn">Mode Normal</button>
      </div>

      <!-- 1. Panggung Perayaan Utama + Bingkai 3D + Kue Tiup Lilin -->
      <div class="celeb-hero-stage space-y-2">
        <span class="celeb-edition-pill relative z-10">${isAnniv ? '👑 EDISI TAHUNAN ROYAL' : '🎀 EDISI BULANAN SPESIAL'}</span>

        <h2 class="font-serif-romantic text-[1.72rem] font-bold text-strong leading-[1.08] relative z-10">${headline}</h2>

        <div class="flex justify-center py-2 relative z-10">
          <div id="celebHeroCoupleFrame" class="w-24 h-24"></div>
        </div>

        <div class="relative z-10">
          <span class="celeb-date-pill">${escapeHtml(togetherPill)}</span>
        </div>

        <div class="celeb-cake-box relative z-10">
          ${cakeSvg}
          <div class="flex-1 min-w-0 space-y-1">
            <p class="text-[11.5px] font-extrabold text-strong leading-tight">${isAnniv ? '🎂 Tiup Lilin Tahun Ini!' : '🎂 Tiup Lilin Bulan Ini!'}</p>
            <p class="text-[9.5px] text-muted leading-snug">${isAnniv ? 'Doa terbaik untuk langkah kita menuju halal 💍' : 'Buat harapan manis lalu ketuk tombol di bawah ✨'}</p>
            <div class="flex flex-wrap items-center gap-2 pt-0.5">
              <button type="button" onclick="blowCelebrationCandle()" class="btn-primary px-3 py-1 rounded-full text-[9.5px] font-extrabold">${isBlown ? '✨ Tiup Lagi' : '🌬️ Tiup Lilin'}</button>
              <span class="text-[9px] font-bold text-muted truncate">${escapeHtml(blownStatusText)}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 2. Kartu Ucapan Spesial 2 Sisi -->
      <div class="celeb-wishes-card space-y-2.5">
        <div class="flex items-center justify-between gap-2">
          <h3 class="text-xs font-extrabold text-strong">💌 Kartu Ucapan Spesial</h3>
          <button type="button" onclick="openCelebrationShareCardWA()" class="btn-primary px-3 py-1 rounded-full text-[9.5px] font-extrabold">📸 Kartu WA</button>
        </div>

        <div class="grid grid-cols-2 gap-2.5">
          <div class="celeb-wish-col">
            <div class="space-y-1.5">
              <div class="flex items-center gap-1.5">
                <div class="partner-chibi-avatar w-7 h-7"><img src="${escapeHtml(av1)}" alt="${escapeHtml(p1)}"></div>
                <span class="text-[10.5px] font-extrabold text-accent truncate">${escapeHtml(p1)}</span>
              </div>
              <p class="text-[9.5px] text-strong italic leading-snug break-words">"${escapeHtml(entry.wish1 || defaultWish1)}"</p>
            </div>
            <button type="button" onclick="openCelebrationWishModal('1')" class="self-end text-[9px] font-bold text-accent">✏️ Edit</button>
          </div>

          <div class="celeb-wish-col">
            <div class="space-y-1.5">
              <div class="flex items-center gap-1.5">
                <div class="partner-chibi-avatar w-7 h-7"><img src="${escapeHtml(av2)}" alt="${escapeHtml(p2)}"></div>
                <span class="text-[10.5px] font-extrabold text-accent truncate">${escapeHtml(p2)}</span>
              </div>
              <p class="text-[9.5px] text-strong italic leading-snug break-words">"${escapeHtml(entry.wish2 || defaultWish2)}"</p>
            </div>
            <button type="button" onclick="openCelebrationWishModal('2')" class="self-end text-[9px] font-bold text-accent">✏️ Edit</button>
          </div>
        </div>
      </div>

      <!-- 3. Kilas Balik Bulan / Tahun Ini -->
      <div class="celeb-recap-card space-y-2.5">
        <div class="flex items-center justify-between gap-2">
          <h3 class="text-xs font-extrabold text-strong">${isAnniv ? '✨ Kilas Balik Tahun Ini' : '✨ Kilas Balik Bulan Ini'}</h3>
          <span class="text-[9px] font-extrabold theme-badge px-2.5 py-0.5 rounded-full">${escapeHtml(recapTag)}</span>
        </div>

        <div class="grid grid-cols-3 gap-1.5">
          <div class="celeb-stat-pill">📸 ${recap.photoCount} Foto</div>
          <div class="celeb-stat-pill">💖 ${recap.saveCount}x Nabung</div>
          <div class="celeb-stat-pill">🗺️ ${recap.placeCount} Tempat</div>
        </div>

        <div class="grid grid-cols-3 gap-2">${polaroidsHtml}</div>
      </div>

      <!-- 4. Status Strip Pengingat Otomatis -->
      <div class="celeb-reminder-foot">
        ${isAnniv
          ? '👑 Pengingat Anniversary (H-7, H-1 &amp; Hari-H) terkirim ke berdua ✓'
          : '🔔 Pengingat Hari-H (Push &amp; Email) terkirim ke berdua ✓'}
      </div>
    </div>`;

  const frameEl = document.getElementById('celebHeroCoupleFrame');
  if (frameEl && typeof renderCoupleFrameElement === 'function') {
    renderCoupleFrameElement(frameEl, 'w-24 h-24 text-3xl', heroMediaUrl, isAnniv ? 'starlight' : 'royal');
  }
}

function previewCelebrationMode(kind) {
  celebrationPreviewOverride = kind === 'anniv' ? 'anniv' : 'mensiv';
  celebrationDismissedToday = false;
  if (typeof toggleSettingsModal === 'function') toggleSettingsModal(false);
  if (typeof switchTab === 'function') switchTab('home');
  renderCelebrationTakeover();
  if (typeof triggerHeartBurst === 'function') {
    triggerHeartBurst(kind === 'anniv' ? ['👑', '✨', '💍', '💛'] : ['🎀', '🎂', '💖', '✨']);
  }
  showToast(`Pratinjau ${kind === 'anniv' ? 'Mode Anniversary Tahunan 👑' : 'Mode Mensiversary Bulanan 🎀'} aktif!`);
}

function exitCelebrationModeTemporarily() {
  celebrationPreviewOverride = null;
  celebrationDismissedToday = true;
  renderCelebrationTakeover();
  if (typeof refreshAllCoupleFrames === 'function') refreshAllCoupleFrames();
  showToast('Beralih sementara ke Mode Normal ✨');
}

async function blowCelebrationCandle() {
  const celeb = getActiveCelebrationState();
  if (!celeb) return;
  const actor = getCurrentActorName();
  if (typeof playAppSound === 'function') playAppSound('success');
  if (typeof triggerHeartBurst === 'function') {
    triggerHeartBurst(celeb.kind === 'anniv' ? ['🎂', '👑', '✨', '🎉', '💍'] : ['🎂', '🎀', '💖', '✨', '🎉']);
  }
  try {
    await safeMutateJsonSetting('CelebrationState', (latest) => {
      const map = (latest && typeof latest === 'object') ? { ...latest } : {};
      const cur = map[celeb.periodKey] || { wish1: '', wish2: '', blownBy: [] };
      const list = Array.isArray(cur.blownBy) ? [...cur.blownBy] : [];
      if (!list.includes(actor)) list.push(actor);
      map[celeb.periodKey] = { ...cur, blownBy: list };
      return map;
    }, {});
    renderCelebrationTakeover();
    showToast(`🎂 Yeay! ${actor} baru saja meniup lilin & berdoa ✨`);
    if (typeof recordCoupleActivity === 'function' && !celeb.isPreview) {
      await recordCoupleActivity('note', `meniup lilin ${celeb.kind === 'anniv' ? 'Anniversary' : 'Mensiversary'} 🎂✨`);
    }
  } catch (err) {
    showToast('Gagal menyimpan status tiup lilin: ' + err.message);
  }
}

function openCelebrationWishModal(slot) {
  const celeb = getActiveCelebrationState();
  if (!celeb) return;
  editingCelebWishSlot = slot === '2' ? '2' : '1';
  const entry = getPeriodCelebrationEntry(celeb.periodKey);
  const name = getPartnerNameBySlot(editingCelebWishSlot);

  const titleEl = document.getElementById('celebWishModalTitle');
  const inp = document.getElementById('celebWishInput');
  if (titleEl) titleEl.innerText = `💌 Ucapan Spesial ${name}`;
  if (inp) inp.value = editingCelebWishSlot === '2' ? (entry.wish2 || '') : (entry.wish1 || '');

  const m = document.getElementById('celebWishModal');
  if (m) {
    m.classList.remove('hidden');
    m.classList.add('flex');
    setTimeout(() => inp?.focus(), 100);
  }
}

function closeCelebrationWishModal() {
  const m = document.getElementById('celebWishModal');
  if (!m) return;
  m.classList.add('hidden');
  m.classList.remove('flex');
}

async function saveCelebrationWish(e) {
  if (e) e.preventDefault();
  const celeb = getActiveCelebrationState();
  if (!celeb) return;
  const text = (document.getElementById('celebWishInput')?.value || '').trim().slice(0, 180);
  const name = getPartnerNameBySlot(editingCelebWishSlot);
  try {
    await safeMutateJsonSetting('CelebrationState', (latest) => {
      const map = (latest && typeof latest === 'object') ? { ...latest } : {};
      const cur = map[celeb.periodKey] || { wish1: '', wish2: '', blownBy: [] };
      if (editingCelebWishSlot === '2') cur.wish2 = text;
      else cur.wish1 = text;
      map[celeb.periodKey] = cur;
      return map;
    }, {});
    closeCelebrationWishModal();
    renderCelebrationTakeover();
    if (typeof playAppSound === 'function') playAppSound('success');
    showToast(`Ucapan spesial ${name} tersimpan 💌`);
  } catch (err) {
    showToast('Gagal menyimpan ucapan: ' + err.message);
  }
}

async function openCelebrationShareCardWA() {
  const celeb = getActiveCelebrationState();
  if (!celeb || typeof openShareCardPreviewModal !== 'function') return;
  const s = window.state?.settings || {};
  const p1 = s.Partner1 || 'Aku';
  const p2 = s.Partner2 || 'Kamu';
  const isAnniv = celeb.kind === 'anniv';
  const title = isAnniv ? `Happy ${ordinalEn(celeb.years)} Anniversary!` : `Happy ${ordinalEn(celeb.months)} Mensiversary!`;

  await openShareCardPreviewModal({
    title: isAnniv ? '👑 Kartu Anniversary WA' : '🎀 Kartu Mensiversary WA',
    filename: `OurFuture_${celeb.kind}_${celeb.periodKey}.png`,
    shareCaption: `${isAnniv ? '👑' : '🎀'} ${title} — ${p1} & ${p2} ♥`,
    rendererFn: async (canvas, pal) => {
      const ctx = canvas.getContext('2d');
      const W = canvas.width, H = canvas.height;
      const cardPal = isAnniv
        ? { isDark: true, bg1: '#150B20', bg2: '#251336', bg3: '#12081B', dot: 'rgba(242,201,107,0.1)', paper: '#221332', paperSoft: '#2E1B43', paperSoft2: '#35204B', border: '#D4A84E', text: '#FFF4DC', muted: '#CDBBD0', accent: '#F2C96B', accent2: '#FDE68A', grad1: '#9A6B1C', grad2: '#E2B44F', tape: 'rgba(242,201,107,0.52)' }
        : pal;
      const entry = getPeriodCelebrationEntry(celeb.periodKey);
      const [duoObj, av1, av2] = await Promise.all([
        loadCanvasSafeImage(isAnniv ? './assets/chibi-pro/duo-halal.webp' : './assets/chibi-pro/duo-happy.webp'),
        loadCanvasSafeImage(isAnniv ? './assets/chibi-pro/solo-male-halal.webp' : './assets/chibi-pro/solo-male-happy.webp'),
        loadCanvasSafeImage(isAnniv ? './assets/chibi-pro/solo-female-halal.webp' : './assets/chibi-pro/solo-female-happy.webp')
      ]);
      try {
        drawBoutiqueCardBase(ctx, W, H, cardPal);
        ctx.textAlign = 'center';
        ctx.fillStyle = cardPal.accent;
        ctx.font = '800 22px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(isAnniv ? '👑  EDISI TAHUNAN ROYAL  👑' : '🎀  EDISI BULANAN SPESIAL  🎀', W / 2, 155);

        ctx.fillStyle = cardPal.text;
        ctx.font = '700 60px "Playfair Display", Georgia, serif';
        ctx.fillText(title, W / 2, 232);

        if (duoObj?.img) {
          ctx.drawImage(duoObj.img, W / 2 - 190, 260, 380, 294);
        }

        const bY = 590, bW = 410, bH = 390;
        const drawWishBox = (x, av, nm, txt) => {
          ctx.fillStyle = cardPal.paperSoft;
          drawBoutiqueRoundedRect(ctx, x, bY, bW, bH, 30);
          ctx.fill();
          ctx.strokeStyle = cardPal.border;
          ctx.lineWidth = 1.6;
          ctx.stroke();
          drawCanvasAvatarCircle(ctx, av, x + bW / 2, bY + 66, 44, cardPal);
          ctx.fillStyle = cardPal.accent;
          ctx.font = '800 25px "Plus Jakarta Sans", sans-serif';
          ctx.fillText(nm, x + bW / 2, bY + 148);
          ctx.fillStyle = cardPal.text;
          ctx.font = '600 23px "Plus Jakarta Sans", sans-serif';
          wrapCanvasText(ctx, txt, bW - 50, 5).forEach((ln, i) => {
            ctx.fillText(ln, x + bW / 2, bY + 194 + i * 34);
          });
        };
        drawWishBox(112, av1, p1, entry.wish1 || 'Terima kasih selalu ada di sisiku setiap hari ♥');
        drawWishBox(W - 112 - bW, av2, p2, entry.wish2 || 'Semoga semua doa & rencana baik kita segera terwujud ✨');

        ctx.fillStyle = cardPal.accent;
        ctx.font = '800 23px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(`${(s.AppTitle || 'Our Future').toUpperCase()}  •  ${p1.toUpperCase()} ♥ ${p2.toUpperCase()}`, W / 2, 1185);
      } finally {
        [duoObj, av1, av2].forEach(o => { if (o?.objUrl) URL.revokeObjectURL(o.objUrl); });
      }
    }
  });
}

// ================= 4. MESIN PENGINGAT OTOMATIS H-1 & HARI-H (LAPIS 1) =================

function parseReminderConfig() {
  try {
    const obj = JSON.parse(window.state?.settings?.ReminderConfig || '{}');
    return { ...DEFAULT_REMINDER_CONFIG, ...(obj && typeof obj === 'object' ? obj : {}) };
  } catch (_) {
    return { ...DEFAULT_REMINDER_CONFIG };
  }
}

function parseReminderSentLog() {
  try {
    const obj = JSON.parse(window.state?.settings?.ReminderSentLog || '{}');
    return obj && typeof obj === 'object' ? obj : {};
  } catch (_) {
    return {};
  }
}

function collectUpcomingReminderAgenda(daysAhead = 30) {
  const s = window.state?.settings || {};
  const cfg = parseReminderConfig();
  const today = getLocalTodayYMD();
  const p1 = s.Partner1 || 'Aku';
  const p2 = s.Partner2 || 'Kamu';
  const items = [];

  const pushItem = (ev) => {
    const dLeft = daysUntil(ev.date);
    if (dLeft === null || dLeft < 0 || dLeft > daysAhead) return;
    items.push({ ...ev, daysLeft: dLeft });
  };

  if (cfg.specialDays) {
    for (let offset = 0; offset <= daysAhead; offset++) {
      const checkDate = addDaysYMD(today, offset);
      const hit = detectCelebrationForDate(checkDate);
      if (hit) {
        const isAnniv = hit.kind === 'anniv';
        pushItem({
          key: `${hit.kind}_${checkDate}`,
          category: 'specialDays',
          icon: isAnniv ? '👑' : '🎀',
          title: isAnniv ? `Anniversary ke-${hit.years} Tahun` : `Mensiversary ke-${hit.months}`,
          date: checkDate,
          sub: 'Push + Email ke berdua',
          detail: isAnniv
            ? `Happy ${ordinalEn(hit.years)} Anniversary, ${p1} & ${p2}! Buka app untuk tiup lilin & baca ucapan spesial 👑💍`
            : `Happy ${ordinalEn(hit.months)} Mensiversary, ${p1} & ${p2}! Buka app untuk tiup lilin & tulis ucapan bulan ini 🎂💕`,
          notifyOffsets: isAnniv ? [7, 1, 0] : [0]
        });
      }
    }
    if (cleanDate(s.CountdownDate)) {
      pushItem({
        key: `countdown_${cleanDate(s.CountdownDate)}`,
        category: 'specialDays',
        icon: '⏳',
        title: s.CountdownTitle || 'Hari Spesial Kita',
        date: cleanDate(s.CountdownDate),
        sub: 'Countdown Hari-H',
        detail: `Persiapan menuju ${s.CountdownTitle || 'Hari Spesial Kita'} semakin dekat! ✨`,
        notifyOffsets: [7, 1, 0]
      });
    }
  }

  if (cfg.placesStay) {
    let staysMap = {};
    try { staysMap = JSON.parse(s.PlaceStays || '{}'); } catch (_) {}
    (window.state?.places || []).forEach(p => {
      if (p.status === 'visited') return;
      const d = cleanDate(p.tanggal_kunjungan);
      if (!d) return;
      const stay = staysMap[p.id];
      const outfit = typeof getPlaceOutfitData === 'function' ? getPlaceOutfitData(p.id) : null;
      const palMeta = outfit && typeof getDresscodePaletteMeta === 'function' ? getDresscodePaletteMeta(outfit.palette) : null;

      const bits = [];
      if (stay?.nights) bits.push(`${stay.nights} Mlm`);
      if (stay?.checkInTime) bits.push(`Check-in ${stay.checkInTime}`);
      if (stay?.roomType) bits.push(stay.roomType);
      if (palMeta && palMeta.id !== 'none') bits.push(`Dresscode ${palMeta.label}`);
      if (outfit?.items?.length) bits.push(`Bawa: ${outfit.items.join(', ')}`);

      pushItem({
        key: `place_${p.id}_${d}`,
        category: 'placesStay',
        icon: stay?.enabled ? '🏨' : '🗺️',
        title: stay?.enabled ? `Staycation ${p.nama} (${stay.nights || 1} Mlm)` : `Jadwal Jalan: ${p.nama}`,
        date: d,
        sub: bits.slice(0, 2).join(' • ') || (p.lokasi || p.kategori || 'Rencana Kencan'),
        detail: bits.join(' • ') || `Lokasi: ${p.lokasi || 'Cek rute di tab Jalan-Jalan!'}`,
        notifyOffsets: [1, 0]
      });
    });
  }

  if (cfg.otherSched) {
    (typeof parseCalendarEvents === 'function' ? parseCalendarEvents() : []).forEach(ev => {
      const d = cleanDate(ev.date);
      if (!d) return;
      pushItem({
        key: `cal_${ev.id}_${d}`,
        category: 'otherSched',
        icon: ev.icon || '📅',
        title: `Jadwal: ${ev.title}`,
        date: d,
        sub: 'Kalender Momen Kita',
        detail: `Pengingat jadwal kencan "${ev.title}" pada ${formatPrettyDate(d)}.`,
        notifyOffsets: [1, 0]
      });
    });
    (typeof parseTimeCapsules === 'function' ? parseTimeCapsules() : []).forEach(c => {
      if (c.opened) return;
      const d = cleanDate(c.openDate);
      if (!d) return;
      pushItem({
        key: `cap_${c.id}_${d}`,
        category: 'otherSched',
        icon: '💌',
        title: `Kapsul Waktu: ${c.title}`,
        date: d,
        sub: 'Siap dibuka segelnya',
        detail: `Amplop rahasia "${c.title}" dari ${c.author || 'Kita'} siap dibuka hari ini!`,
        notifyOffsets: [0]
      });
    });
    (window.state?.targets || []).forEach(t => {
      const d = cleanDate(t.deadline);
      if (!d || Number(t.terkumpul) >= Number(t.target_nominal)) return;
      pushItem({
        key: `target_${t.id}_${d}`,
        category: 'otherSched',
        icon: t.ikon || '🎯',
        title: `Deadline Target: ${t.nama}`,
        date: d,
        sub: `Terkumpul ${formatRp(t.terkumpul)} / ${formatRp(t.target_nominal)}`,
        detail: `Pengingat deadline celengan impian "${t.nama}".`,
        notifyOffsets: [1, 0]
      });
    });
  }

  return items.sort((a, b) => a.daysLeft - b.daysLeft);
}

async function checkAndDispatchDueRemindersInApp() {
  if (!window.sb || !window.state?.session) return;
  const cfg = parseReminderConfig();
  if (!cfg.enabled) return;

  const sentLog = parseReminderSentLog();
  const agenda = collectUpcomingReminderAgenda(7);
  const due = agenda.filter(ev => {
    if (!ev.notifyOffsets.includes(ev.daysLeft)) return false;
    if (ev.daysLeft === 1 && !cfg.sendHMinus1) return false;
    if (ev.daysLeft === 0 && !cfg.sendDayH) return false;
    const logKey = `${ev.key}_d${ev.daysLeft}`;
    return !sentLog[logKey];
  });
  if (!due.length) return;

  const s = window.state.settings || {};
  const appTitle = s.AppTitle || 'Our Future';
  const m1 = getPartnerEmail('1');
  const m2 = getPartnerEmail('2');
  const recipients = [...new Set([m1, m2].filter(Boolean))];
  const newLogEntries = {};

  for (const ev of due.slice(0, 4)) {
    const logKey = `${ev.key}_d${ev.daysLeft}`;
    const prefix = ev.daysLeft === 0 ? 'Hari Ini' : (ev.daysLeft === 1 ? 'Besok' : `H-${ev.daysLeft}`);
    const titleLine = `${ev.icon} ${prefix}: ${ev.title}`;
    newLogEntries[logKey] = new Date().toISOString();

    if (s.PushEnabled === 'true') {
      const allSubs = typeof parsePushSubscriptions === 'function' ? parsePushSubscriptions() : { '1': [], '2': [] };
      ['1', '2'].forEach(slot => {
        if ((allSubs[slot] || []).length > 0) {
          window.sb.functions.invoke('send-push', {
            body: {
              targetSlot: slot,
              subscriptions: allSubs[slot],
              title: `${appTitle} — ${prefix}`,
              body: `${titleLine} • ${ev.detail}`.slice(0, 180),
              badge: 1,
              url: typeof getBaseSiteUrl === 'function' ? getBaseSiteUrl() : './',
              tag: `reminder-${logKey}`
            }
          }).catch(() => {});
        }
      });
    }

    if (s.EmailNotifEnabled === 'true' && typeof sendPartnerEmailNotif === 'function') {
      recipients.forEach(toEmail => {
        sendPartnerEmailNotif('note', `${prefix}: ${ev.title}`, ev.detail, toEmail);
      });
    }
  }

  try {
    await safeMutateJsonSetting('ReminderSentLog', (latest) => {
      const merged = { ...(latest && typeof latest === 'object' ? latest : {}), ...newLogEntries };
      const keys = Object.keys(merged).slice(-80);
      const trimmed = {};
      keys.forEach(k => { trimmed[k] = merged[k]; });
      return trimmed;
    }, {});
  } catch (_) {}
}

function renderReminderSettingsPanel() {
  const host = document.getElementById('reminderSettingsHost');
  if (!host) return;
  const cfg = parseReminderConfig();
  const agenda = collectUpcomingReminderAgenda(30).slice(0, 5);

  const agendaHtml = agenda.length
    ? agenda.map(ev => {
        const bCls = ev.daysLeft === 0 ? 'today' : (ev.daysLeft === 1 ? 'tomorrow' : 'upcoming');
        const bTxt = ev.daysLeft === 0 ? 'Hari-H' : (ev.daysLeft === 1 ? 'H-1 Besok' : `H-${ev.daysLeft}`);
        return `
          <div class="reminder-agenda-row">
            <div class="min-w-0">
              <p class="text-[11px] font-extrabold text-strong truncate">${ev.icon} ${escapeHtml(ev.title)}</p>
              <p class="text-[9.5px] text-muted truncate">${formatPrettyDate(ev.date)} • ${escapeHtml(ev.sub)}</p>
            </div>
            <span class="reminder-day-badge ${bCls}">${bTxt}</span>
          </div>`;
      }).join('')
    : '<p class="text-[10.5px] text-muted text-center py-2">Belum ada jadwal terdekat dalam 30 hari ke depan.</p>';

  host.innerHTML = `
    <div class="theme-soft p-3.5 rounded-2xl space-y-2.5">
      <div class="flex items-center justify-between gap-2">
        <p class="text-xs font-extrabold text-strong">⏰ Pengingat Otomatis (H-1 &amp; H)</p>
        <button type="button" onclick="sendTestReminderBoth()" class="text-[10px] font-bold text-accent bg-white/80 dark:bg-black/25 px-2.5 py-1 rounded-full border border-theme active:scale-95 transition">🔔 Tes Pengingat</button>
      </div>

      <div class="theme-card p-3 rounded-2xl space-y-2 text-[10.5px] font-semibold text-strong">
        <label class="flex items-center justify-between gap-2 cursor-pointer">
          <span>🎀 Hari Besar (Anniv, Mensiv &amp; Countdown)</span>
          <input type="checkbox" id="remCfg_specialDays" ${cfg.specialDays ? 'checked' : ''} onchange="saveReminderToggleChange()" class="w-4 h-4 accent-pink-600 shrink-0">
        </label>
        <label class="flex items-center justify-between gap-2 cursor-pointer">
          <span>🏨 Jalan-Jalan &amp; Staycation (Outfit + Check-in)</span>
          <input type="checkbox" id="remCfg_placesStay" ${cfg.placesStay ? 'checked' : ''} onchange="saveReminderToggleChange()" class="w-4 h-4 accent-pink-600 shrink-0">
        </label>
        <label class="flex items-center justify-between gap-2 cursor-pointer">
          <span>📅 Kalender, Kapsul Waktu &amp; Deadline Target</span>
          <input type="checkbox" id="remCfg_otherSched" ${cfg.otherSched ? 'checked' : ''} onchange="saveReminderToggleChange()" class="w-4 h-4 accent-pink-600 shrink-0">
        </label>
        <label class="flex items-center justify-between gap-2 pt-2 border-t border-dashed border-theme cursor-pointer">
          <span>Kirim H-1 (Persiapan) &amp; Hari-H (07:00 WIB)</span>
          <input type="checkbox" id="remCfg_sendHMinus1" ${cfg.sendHMinus1 ? 'checked' : ''} onchange="saveReminderToggleChange()" class="w-4 h-4 accent-pink-600 shrink-0">
        </label>
      </div>

      <div class="space-y-1.5">
        <p class="text-[10.5px] font-extrabold text-strong">📋 Agenda Pengingat Terdekat</p>
        ${agendaHtml}
      </div>

      <div class="theme-card px-3 py-2 rounded-xl text-[9.5px] text-muted leading-snug">
        ✅ <b>Anti-Dobel:</b> Tercatat otomatis di <code>ReminderSentLog</code> — dijamin hanya terkirim 1× per momen (0 byte Storage Supabase).
      </div>

      <div class="grid grid-cols-2 gap-1.5 pt-1">
        <button type="button" onclick="previewCelebrationMode('mensiv')" class="btn-soft py-2 rounded-xl text-[10px] font-extrabold">🎀 Tes Mode Mensiv</button>
        <button type="button" onclick="previewCelebrationMode('anniv')" class="btn-soft py-2 rounded-xl text-[10px] font-extrabold">👑 Tes Mode Anniv</button>
      </div>
    </div>`;
}

async function saveReminderToggleChange() {
  const next = {
    enabled: true,
    specialDays: Boolean(document.getElementById('remCfg_specialDays')?.checked),
    placesStay: Boolean(document.getElementById('remCfg_placesStay')?.checked),
    otherSched: Boolean(document.getElementById('remCfg_otherSched')?.checked),
    sendHMinus1: Boolean(document.getElementById('remCfg_sendHMinus1')?.checked),
    sendDayH: true
  };
  try {
    await upsertSettingsKeys({ ReminderConfig: JSON.stringify(next) });
    renderReminderSettingsPanel();
    showToast('Pengaturan pengingat disimpan ⏰✨');
  } catch (err) {
    showToast('Gagal menyimpan: ' + err.message);
  }
}

async function sendTestReminderBoth() {
  const s = window.state?.settings || {};
  const m1 = getPartnerEmail('1');
  const m2 = getPartnerEmail('2');
  const recips = [...new Set([m1, m2].filter(Boolean))];
  if (typeof playAppSound === 'function') playAppSound('notif');
  if (s.EmailNotifEnabled === 'true' && typeof sendPartnerEmailNotif === 'function') {
    recips.forEach(em => {
      sendPartnerEmailNotif('test', 'Tes Pengingat Otomatis (H-1 & Hari-H)!', 'Pengingat Anniversary, Mensiversary, Staycation (Outfit & Check-in) dan jadwal siap berjalan di kedua HP & Gmail!', em);
    });
  }
  if (typeof testPushOnThisDevice === 'function') {
    await testPushOnThisDevice();
  } else {
    showToast('🔔 Tes pengingat terkirim!');
  }
}
