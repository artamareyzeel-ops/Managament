// ============================================================================
// OUR FUTURE v27 — CINEMATIC UNLOCK PORTALS (32 THEMES) & LIVE2D-LITE 2.5D WELCOME
// - 4 Portal Pembuka Adaptif GPU 60fps: Heart Iris, Domain Ripple, Comet Split, Frost Melt
// - Gabungan A+B: Sprite 6-Frame Melambai/Berkedip/Headpat untuk Signature + Squishy Motion untuk 10 Anime
// - 3-Layer 2.5D Parallax (Tilt HP + Pointer), Haptic Feedback, & Interactive Headpat (Elus Kepala)
// - Secret Welcome Whisper (Titip Pesan Rahasia ke Mulut Avatar) + Tombol Balas Peluk/Cium Langsung
// - Auto-Selebrasi Anniversary/Mensiversary + Smart Cooldown 10 Menit saat PIN Mati (0 Byte Storage!)
// ============================================================================

const WELCOME_COOLDOWN_KEY = 'ourFutureLastWelcomeAt';
const WELCOME_COOLDOWN_MS = 10 * 60 * 1000; // 10 menit anti-ganggu saat bolak-balik WA

const THEME_TO_UNLOCK_PORTAL = {
  // 1. Heart Iris & Curtain (Romantis, Pastel, Cozy)
  sakura: 'heart_iris',
  velvet: 'heart_iris',
  kuromi: 'heart_iris',
  berry: 'heart_iris',
  spring_fairy: 'heart_iris',
  anime_forger: 'heart_iris',
  anime_ghibli: 'heart_iris',
  sunflower_summer: 'heart_iris',
  sunset_beach: 'heart_iris',

  // 2. Domain Expansion Ripple (Neon, Storm, Dramatis)
  anime_jjk: 'domain_ripple',
  real_storm: 'domain_ripple',
  anime_akatsuki: 'domain_ripple',
  midnight: 'domain_ripple',
  obsidian: 'domain_ripple',
  crimson: 'domain_ripple',

  // 3. Comet Split Slash (Senja Komet, Aksi Anime, Kunang-Kunang)
  anime_comet: 'comet_split',
  anime_frieren: 'comet_split',
  summer_firefly: 'comet_split',
  anime_konoha: 'comet_split',
  anime_hinokami: 'comet_split',
  anime_wisteria: 'comet_split',

  // 4. Frost / Mist Melt (Salju, Hujan, Awan, Laut, Hutan)
  real_snow: 'frost_melt',
  winter_aurora: 'frost_melt',
  real_rain: 'frost_melt',
  real_cloudy: 'frost_melt',
  summer_mermaid: 'frost_melt',
  after_rain_rainbow: 'frost_melt',
  misty_pine: 'frost_melt',
  real_autumn: 'frost_melt',
  autumn_maple: 'frost_melt',
  emerald: 'frost_melt',
  anime_grandline: 'frost_melt'
};

const ANIME_WELCOME_QUOTES = {
  anime_jjk:       '🔮 Domain Expansion: Ruang Kita Terbuka! Selamat datang kembali, {name}!',
  anime_konoha:    '🍃 Dattebayo! Selamat datang di desa Konoha kecil kita, {name}!',
  anime_akatsuki:  '☁️ Awan merah menjaga ruang privat kita. Selamat datang, {name}!',
  anime_wisteria:  '💜 Kelopak Wisteria menjaga hari kita tetap tenang. Selamat datang, {name}!',
  anime_hinokami:  '🌊🔥 Semangat membara hari ini! Selamat datang kembali, {name}!',
  anime_comet:     '☄️ Komet senja mempertemukan kita lagi. Selamat datang, {name}!',
  anime_forger:    '🕵️ Misi hari ini: bikin pasangan bahagia! Selamat datang, {name}!',
  anime_grandline: '🏴‍☠️ Angkat layar menuju impian kita! Selamat datang, {name}!',
  anime_ghibli:    '🌿 Angin padang rumput menyambutmu pulang. Selamat datang, {name}!',
  anime_frieren:   '🩵 Perjalanan paling indah adalah bersamamu. Selamat datang, {name}!'
};

const HEADPAT_REPLIES = [
  'Ehehe~ makasih elusannya, makin sayang deh! 🥰💕',
  'Hihi geli tapi sukaa~ semangat ya hari ini! ✨💖',
  'Puk-puk balik! Kamu selalu jadi favoritku 🤍🌸',
  'Aaaa manis banget sih! Peluk dulu yuk 🤗💘'
];

const welcomeRuntime = {
  active: false,
  spriteTimer: null,
  typeTimer: null,
  autoCloseTimer: null,
  headpatResetTimer: null,
  portalTimer: null,
  frameStepIdx: 0,
  isSpriteMode: true,
  headpatCount: 0,
  hasLaunchedThisSession: false,
  tiltHandler: null,
  pointerHandler: null,
  pendingGesture: null
};

function triggerHapticPulse(pattern = [16, 26, 20]) {
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(pattern);
    }
  } catch (_) {}
}

function getUnlockPortalType(themeId) {
  const tid = themeId || (typeof getActiveThemeId === 'function' ? getActiveThemeId() : 'sakura');
  return THEME_TO_UNLOCK_PORTAL[tid] || 'heart_iris';
}

function parseWelcomeWhisper() {
  try {
    const raw = window.state?.settings?.WelcomeWhisper;
    if (!raw) return null;
    const obj = typeof raw === 'string' ? JSON.parse(raw) : raw;
    if (!obj || typeof obj !== 'object' || !String(obj.message || '').trim()) return null;
    return obj;
  } catch (_) {
    return null;
  }
}

function isTodaySpecialAnnivOrMensiv() {
  try {
    if (typeof getNextMensiversaryInfo === 'function') {
      const info = getNextMensiversaryInfo();
      if (info && info.diffDays === 0) {
        return { special: true, isYearly: Boolean(info.isYearly) };
      }
    }
  } catch (_) {}
  return { special: false, isYearly: false };
}

function buildWelcomeContext() {
  const s = window.state?.settings || {};
  const mySlot = typeof getCurrentActorSlot === 'function' ? getCurrentActorSlot() : '1';
  const partnerSlot = mySlot === '1' ? '2' : '1';
  const myName = typeof getCurrentActorName === 'function' ? getCurrentActorName() : (s.Partner1 || 'Sayang');
  const partnerName = typeof getPartnerNameBySlot === 'function' ? getPartnerNameBySlot(partnerSlot) : (s.Partner2 || 'Pasangan');
  const tid = typeof getActiveThemeId === 'function' ? getActiveThemeId() : 'sakura';
  const portalType = getUnlockPortalType(tid);

  // Detect active Anime Couple (if autoAnime or manual anime lock is set)
  let animeEntry = null;
  if (typeof resolveActiveAnimeEntry === 'function' && typeof getPartnerChibiConfig === 'function') {
    const c1 = getPartnerChibiConfig('1');
    const c2 = getPartnerChibiConfig('2');
    if (c1.avatarMode === 'studio' || c2.avatarMode === 'studio') {
      animeEntry = resolveActiveAnimeEntry(c1, c2, {});
    }
  }

  // Check Anniversary / Mensiversary today
  const specialDay = isTodaySpecialAnnivOrMensiv();

  // Check Secret Welcome Whisper left by partner
  const whisper = parseWelcomeWhisper();
  const hasPartnerWhisper = Boolean(whisper && whisper.message && whisper.fromSlot && whisper.fromSlot !== mySlot);

  // Check Pending Partner Gesture (Peluk / Cium / Kangen / Semangat)
  let pendingGesture = null;
  let gestureMeta = null;
  if (typeof parseCoupleGesture === 'function') {
    const g = parseCoupleGesture();
    if (g && !g.replied && g.fromSlot && g.fromSlot !== mySlot) {
      pendingGesture = g;
      gestureMeta = typeof getGestureMeta === 'function' ? getGestureMeta(g.type) : null;
    }
  }

  // Build Smart Speech Bubble Text & Badge
  let badge = '✨ Ruang Kita Terbuka';
  let text = `${typeof getTimeGreeting === 'function' ? getTimeGreeting() : '💖 Halo'}, ${myName}! Senang lihat kamu mampir lagi hari ini 💕`;
  let useHalalCelebrate = false;
  let whisperToMarkRead = null;

  if (specialDay.special) {
    badge = specialDay.isYearly ? '🎉 Happy Anniversary!' : '💕 Happy Mensiversary!';
    text = specialDay.isYearly
      ? `Selamat Anniversary kita berdua, ${myName}! Terima kasih selalu berjalan bersama menuju masa depan 💍✨`
      : `Happy Mensiversary bulan ini, ${myName}! Semoga kita makin lengket & bahagia terus ya 💕💍`;
    useHalalCelebrate = true;
  } else if (hasPartnerWhisper) {
    const fromWho = whisper.fromName || partnerName;
    badge = `💌 Bisikan Rahasia dari ${fromWho}`;
    text = `Selamat datang, ${myName}! ${fromWho} nitip pesan: "${whisper.message}" 💕`;
    whisperToMarkRead = whisper;
  } else if (pendingGesture && gestureMeta) {
    const sender = pendingGesture.fromName || partnerName;
    badge = `${gestureMeta.icon} Ada Kabar dari ${sender}`;
    text = `Selamat datang, ${myName}! ${sender} baru saja ${gestureMeta.sendVerb} — mau langsung balas? 💖`;
  } else if (animeEntry && ANIME_WELCOME_QUOTES[tid]) {
    badge = `${animeEntry.emoji} ${animeEntry.pair}`;
    text = ANIME_WELCOME_QUOTES[tid].replace('{name}', myName);
  } else {
    const greet = typeof getTimeGreeting === 'function' ? getTimeGreeting() : '✨ Selamat Datang';
    badge = `💖 ${s.Partner1 || 'Aku'} & ${s.Partner2 || 'Kamu'}`;
    text = `${greet}, ${myName}! Semoga harimu manis & penuh berkah bareng ${partnerName} ✨`;
  }

  return {
    tid,
    portalType,
    mySlot,
    myName,
    partnerName,
    animeEntry,
    useHalalCelebrate,
    badge,
    text,
    whisperToMarkRead,
    pendingGesture,
    gestureMeta
  };
}

function clearWelcomeTimersAndListeners() {
  clearInterval(welcomeRuntime.spriteTimer);
  clearInterval(welcomeRuntime.typeTimer);
  clearTimeout(welcomeRuntime.autoCloseTimer);
  clearTimeout(welcomeRuntime.headpatResetTimer);
  clearTimeout(welcomeRuntime.portalTimer);
  welcomeRuntime.spriteTimer = null;
  welcomeRuntime.typeTimer = null;
  welcomeRuntime.autoCloseTimer = null;
  welcomeRuntime.headpatResetTimer = null;
  welcomeRuntime.portalTimer = null;

  if (welcomeRuntime.tiltHandler) {
    window.removeEventListener('deviceorientation', welcomeRuntime.tiltHandler);
    welcomeRuntime.tiltHandler = null;
  }
  if (welcomeRuntime.pointerHandler) {
    window.removeEventListener('pointermove', welcomeRuntime.pointerHandler);
    welcomeRuntime.pointerHandler = null;
  }
}

function setWelcomeSpriteFrame(frameIndex) {
  const el = document.getElementById('welcomeSpriteSheet');
  if (!el) return;
  const clamped = Math.max(0, Math.min(5, Number(frameIndex) || 0));
  const pct = clamped * 20; // 6 frames -> 0%, 20%, 40%, 60%, 80%, 100%
  el.style.backgroundPosition = `${pct}% 0%`;
}

function startWelcomeSpriteLoop() {
  clearInterval(welcomeRuntime.spriteTimer);
  const seq = [1, 2, 3, 4, 1, 2];
  welcomeRuntime.frameStepIdx = 0;
  setWelcomeSpriteFrame(0); // Frame 0: Squishy Jump Entry!

  setTimeout(() => {
    if (!welcomeRuntime.active || !welcomeRuntime.isSpriteMode) return;
    setWelcomeSpriteFrame(1);
    welcomeRuntime.spriteTimer = setInterval(() => {
      if (!welcomeRuntime.active || !welcomeRuntime.isSpriteMode) return;
      welcomeRuntime.frameStepIdx = (welcomeRuntime.frameStepIdx + 1) % seq.length;
      setWelcomeSpriteFrame(seq[welcomeRuntime.frameStepIdx]);
    }, 340);
  }, 320);
}

function runWelcomeTypewriter(fullText) {
  clearInterval(welcomeRuntime.typeTimer);
  const el = document.getElementById('welcomeSpeechText');
  if (!el) return;
  const chars = Array.from(String(fullText || ''));
  el.textContent = '';
  let idx = 0;
  const stepMs = chars.length > 75 ? 18 : 24;

  welcomeRuntime.typeTimer = setInterval(() => {
    idx += 2;
    if (idx >= chars.length) {
      el.textContent = fullText;
      clearInterval(welcomeRuntime.typeTimer);
      welcomeRuntime.typeTimer = null;
      return;
    }
    el.textContent = chars.slice(0, idx).join('');
  }, stepMs);
}

function bindWelcomeParallax() {
  const backLayer = document.getElementById('welcomeParallaxBack');
  const midLayer = document.getElementById('welcomeParallaxMid');
  const frontLayer = document.getElementById('welcomeParallaxFront');
  if (!backLayer || !midLayer || !frontLayer) return;

  const applyShift = (nx, ny) => {
    const cx = Math.max(-1, Math.min(1, nx));
    const cy = Math.max(-1, Math.min(1, ny));
    backLayer.style.transform = `translate3d(${(cx * -7).toFixed(1)}px, ${(cy * -7).toFixed(1)}px, 0)`;
    midLayer.style.transform = `translate3d(${(cx * 6).toFixed(1)}px, ${(cy * 5).toFixed(1)}px, 0)`;
    frontLayer.style.transform = `translate3d(${(cx * 12).toFixed(1)}px, ${(cy * 10).toFixed(1)}px, 0)`;
  };

  welcomeRuntime.pointerHandler = (ev) => {
    if (!welcomeRuntime.active) return;
    const nx = ((ev.clientX / Math.max(1, window.innerWidth)) - 0.5) * 2;
    const ny = ((ev.clientY / Math.max(1, window.innerHeight)) - 0.5) * 2;
    applyShift(nx, ny);
  };
  window.addEventListener('pointermove', welcomeRuntime.pointerHandler, { passive: true });

  welcomeRuntime.tiltHandler = (ev) => {
    if (!welcomeRuntime.active) return;
    if (ev.gamma === null || ev.beta === null) return;
    const nx = Math.max(-1, Math.min(1, ev.gamma / 28));
    const ny = Math.max(-1, Math.min(1, (ev.beta - 42) / 28));
    applyShift(nx, ny);
  };
  window.addEventListener('deviceorientation', welcomeRuntime.tiltHandler, { passive: true });
}

function playCinematicUnlockTransition(options = {}) {
  const {
    withPortal = true,
    speed = '',
    onHideLockscreen = null,
    isTest = false
  } = options;

  clearWelcomeTimersAndListeners();
  welcomeRuntime.active = true;
  welcomeRuntime.headpatCount = 0;

  const s = window.state?.settings || {};
  const effSpeed = speed || s.WelcomeSpeed || 'cinematic';
  const isQuick = effSpeed === 'quick';
  const ctx = buildWelcomeContext();
  welcomeRuntime.pendingGesture = ctx.pendingGesture;

  if (!isTest) {
    try { localStorage.setItem(WELCOME_COOLDOWN_KEY, String(Date.now())); } catch (_) {}
  }

  // Mark partner whisper as read quietly once shown (skip during manual Settings preview)
  if (ctx.whisperToMarkRead && !isTest && !ctx.whisperToMarkRead.readAt) {
    const marked = { ...ctx.whisperToMarkRead, readAt: new Date().toISOString() };
    upsertSettingsKeys({ WelcomeWhisper: JSON.stringify(marked) }).catch(() => {});
  }

  const portalOverlay = document.getElementById('welcomePortalOverlay');
  const stageOverlay = document.getElementById('welcomeStageOverlay');

  // --- PHASE 1 & 2: THEME-ADAPTIVE GPU PORTAL ---
  const showWelcomeStageNow = () => {
    if (!welcomeRuntime.active) return;
    if (portalOverlay) {
      portalOverlay.classList.add('hidden');
      portalOverlay.className = 'welcome-portal-overlay hidden';
    }
    openWelcomeAvatarStage(ctx, isQuick);
  };

  if (withPortal && portalOverlay) {
    triggerHapticPulse([16, 26, 22]);
    if (typeof playAppSound === 'function') {
      const soundMap = {
        heart_iris: 'unlock_heart',
        domain_ripple: 'unlock_domain',
        comet_split: 'unlock_comet',
        frost_melt: 'unlock_frost'
      };
      playAppSound(soundMap[ctx.portalType] || 'unlock_heart');
    }

    const portalBadge = document.getElementById('welcomePortalLockIcon');
    const portalSub = document.getElementById('welcomePortalSub');
    if (portalBadge) portalBadge.innerText = '🔓';
    if (portalSub) {
      const subMap = {
        heart_iris: 'PIN Terbuka • Membuka Ruang Kita ♥',
        domain_ripple: 'Domain Expansion • Ruang Kita Terbuka!',
        comet_split: 'Cahaya Komet • Membuka Pintu Kenangan ✨',
        frost_melt: 'Embun Mencair • Selamat Datang ❄️'
      };
      portalSub.innerText = subMap[ctx.portalType] || 'PIN Terbuka • Membuka Ruang Kita ♥';
    }

    portalOverlay.className = `welcome-portal-overlay portal-${ctx.portalType}`;
    void portalOverlay.offsetWidth;
    portalOverlay.classList.add('playing');

    // Hide lockscreen neatly underneath once portal covers screen
    setTimeout(() => {
      if (typeof onHideLockscreen === 'function') onHideLockscreen();
    }, 110);

    const burstIcons = ctx.useHalalCelebrate
      ? ['🎉', '💍', '💖', '✨']
      : (ctx.portalType === 'domain_ripple' ? ['🔮', '⚡', '🩵', '✨']
        : (ctx.portalType === 'comet_split' ? ['☄️', '✨', '💫', '💖']
          : (ctx.portalType === 'frost_melt' ? ['❄️', '✨', '🩵', '🫧'] : ['💖', '🌸', '✨', '💕'])));
    if (typeof triggerHeartBurst === 'function') triggerHeartBurst(burstIcons);

    welcomeRuntime.portalTimer = setTimeout(showWelcomeStageNow, isQuick ? 440 : 620);
  } else {
    if (typeof onHideLockscreen === 'function') onHideLockscreen();
    triggerHapticPulse([14]);
    if (typeof playAppSound === 'function') playAppSound('unlock_heart');
    if (stageOverlay) openWelcomeAvatarStage(ctx, isQuick);
  }
}

function openWelcomeAvatarStage(ctx, isQuick) {
  const stage = document.getElementById('welcomeStageOverlay');
  if (!stage) return;

  const badgeEl = document.getElementById('welcomeStageBadge');
  const spriteEl = document.getElementById('welcomeSpriteSheet');
  const imgEl = document.getElementById('welcomeAvatarStaticImg');
  const blushEl = document.getElementById('welcomeHeadpatGlow');
  const gestureBtn = document.getElementById('welcomeInstantReplyBtn');
  const hintEl = document.getElementById('welcomeTapHint');
  const frontParticles = document.getElementById('welcomeParallaxFront');

  if (badgeEl) badgeEl.innerText = ctx.badge;
  if (blushEl) blushEl.classList.remove('active');

  // Decide Sprite 6-Frame (Signature) vs Static Anime/Halal HD with Squishy Live2D-Lite motion
  const useSprite = !ctx.animeEntry && !ctx.useHalalCelebrate;
  welcomeRuntime.isSpriteMode = useSprite;

  if (spriteEl && imgEl) {
    if (useSprite) {
      spriteEl.classList.remove('hidden');
      imgEl.classList.add('hidden');
      startWelcomeSpriteLoop();
    } else {
      spriteEl.classList.add('hidden');
      imgEl.classList.remove('hidden');
      imgEl.src = ctx.useHalalCelebrate
        ? './assets/chibi-pro/duo-halal.webp'
        : (ctx.animeEntry?.duo || './assets/chibi-pro/duo-happy.webp');
    }
  }

  // Front Parallax Sparkles matched to Theme
  if (frontParticles) {
    const tObj = window.THEMES?.find(t => t.id === ctx.tid);
    const pts = tObj?.particles || ['💖', '✨', '🌸', '💕'];
    frontParticles.innerHTML = `
      <span class="welcome-float-deco" style="top:10%; left:8%; animation-delay:0s;">${pts[0] || '✨'}</span>
      <span class="welcome-float-deco" style="top:16%; right:9%; animation-delay:-0.8s;">${pts[1] || '💖'}</span>
      <span class="welcome-float-deco" style="bottom:20%; left:10%; animation-delay:-1.4s;">${pts[2] || '💕'}</span>
      <span class="welcome-float-deco" style="bottom:16%; right:11%; animation-delay:-0.4s;">${pts[3] || '✨'}</span>
    `;
  }

  // Instant Gesture Reply Button if partner sent a Hug / Kiss / Miss / Cheer!
  if (gestureBtn) {
    if (ctx.pendingGesture && ctx.gestureMeta) {
      gestureBtn.innerText = `${ctx.gestureMeta.btnReply} Sekarang`;
      gestureBtn.classList.remove('hidden');
    } else {
      gestureBtn.classList.add('hidden');
    }
  }

  if (hintEl) {
    hintEl.innerText = '✨ Ketuk kepala avatar untuk mengelus • Ketuk luar untuk lanjut';
  }

  stage.classList.remove('hidden', 'closing');
  stage.classList.add('flex');
  bindWelcomeParallax();
  runWelcomeTypewriter(ctx.text);

  if (ctx.useHalalCelebrate && typeof triggerHeartBurst === 'function') {
    setTimeout(() => triggerHeartBurst(['🎉', '💍', '💖', '🌸', '✨']), 240);
  }

  // Auto-close timer (longer if there is a whisper or pending gesture so user can read/reply comfortably!)
  const holdMs = isQuick
    ? 2000
    : ((ctx.whisperToMarkRead || ctx.pendingGesture || ctx.useHalalCelebrate) ? 5200 : 3400);

  welcomeRuntime.autoCloseTimer = setTimeout(() => {
    closeWelcomeStageOverlay(true);
  }, holdMs);
}

function tapWelcomeAvatar(ev) {
  if (ev) ev.stopPropagation();
  if (!welcomeRuntime.active) return;

  welcomeRuntime.headpatCount++;
  triggerHapticPulse([14]);
  if (typeof playAppSound === 'function') playAppSound('headpat');
  if (typeof triggerHeartBurst === 'function') triggerHeartBurst(['💕', '💖', '✨', '🥰']);

  const avatarWrap = document.getElementById('welcomeAvatarInteractiveWrap');
  const blushEl = document.getElementById('welcomeHeadpatGlow');
  if (avatarWrap) {
    avatarWrap.classList.remove('headpat-pop');
    void avatarWrap.offsetWidth;
    avatarWrap.classList.add('headpat-pop');
  }
  if (blushEl) {
    blushEl.classList.add('active');
  }

  // Switch Signature sprite directly to Frame 5 (Headpat reaction!)
  if (welcomeRuntime.isSpriteMode) {
    clearInterval(welcomeRuntime.spriteTimer);
    setWelcomeSpriteFrame(5);
    clearTimeout(welcomeRuntime.headpatResetTimer);
    welcomeRuntime.headpatResetTimer = setTimeout(() => {
      if (welcomeRuntime.active && welcomeRuntime.isSpriteMode) {
        if (blushEl) blushEl.classList.remove('active');
        startWelcomeSpriteLoop();
      }
    }, 1150);
  } else {
    clearTimeout(welcomeRuntime.headpatResetTimer);
    welcomeRuntime.headpatResetTimer = setTimeout(() => {
      if (blushEl) blushEl.classList.remove('active');
    }, 950);
  }

  // Show cute headpat speech reply & extend auto-close timer
  const replyLine = HEADPAT_REPLIES[(welcomeRuntime.headpatCount - 1) % HEADPAT_REPLIES.length];
  runWelcomeTypewriter(replyLine);

  clearTimeout(welcomeRuntime.autoCloseTimer);
  welcomeRuntime.autoCloseTimer = setTimeout(() => {
    closeWelcomeStageOverlay(true);
  }, 2600);
}

async function handleWelcomeInstantReply(ev) {
  if (ev) ev.stopPropagation();
  clearTimeout(welcomeRuntime.autoCloseTimer);
  const btn = document.getElementById('welcomeInstantReplyBtn');
  if (btn) {
    btn.disabled = true;
    btn.innerText = 'Mengirim balasan...';
  }
  try {
    if (typeof replyCoupleGesture === 'function') {
      await replyCoupleGesture();
    }
    if (welcomeRuntime.isSpriteMode) {
      clearInterval(welcomeRuntime.spriteTimer);
      setWelcomeSpriteFrame(5);
    }
    runWelcomeTypewriter('Yeay! Sapaan hangat pasanganmu langsung terbalas! 💕✨');
    if (btn) btn.classList.add('hidden');
    welcomeRuntime.autoCloseTimer = setTimeout(() => closeWelcomeStageOverlay(true), 1250);
  } catch (_) {
    if (btn) {
      btn.disabled = false;
      btn.innerText = '🤗 Balas Sekarang';
    }
  }
}

function closeWelcomeStageOverlay(playHomeCascade = true) {
  if (!welcomeRuntime.active) return;
  welcomeRuntime.active = false;
  clearWelcomeTimersAndListeners();

  const portal = document.getElementById('welcomePortalOverlay');
  if (portal) {
    portal.classList.add('hidden');
    portal.className = 'welcome-portal-overlay hidden';
  }

  const stage = document.getElementById('welcomeStageOverlay');
  if (stage && !stage.classList.contains('hidden')) {
    stage.classList.add('closing');
    setTimeout(() => {
      stage.classList.add('hidden');
      stage.classList.remove('flex', 'closing');
    }, 260);
  }

  if (playHomeCascade) {
    const homeSec = document.getElementById('tab-home');
    if (homeSec) {
      homeSec.classList.remove('home-stagger-active');
      void homeSec.offsetWidth;
      homeSec.classList.add('home-stagger-active');
      setTimeout(() => homeSec.classList.remove('home-stagger-active'), 650);
    }
  }
}

function maybePlayLaunchWelcome() {
  if (welcomeRuntime.hasLaunchedThisSession) return;
  const s = window.state?.settings || {};
  if (s.RequirePIN === 'true') return;
  if (s.WelcomeOnLaunch === 'false') return;
  if ((s.UnlockAnim || 'cinematic') === 'none') return;

  // Do not interrupt Identity Picker modal
  const idModal = document.getElementById('identityPickerModal');
  if (idModal && !idModal.classList.contains('hidden')) return;

  // Smart Cooldown (10 menit) so switching briefly to WhatsApp does not replay welcome
  const lastAt = Number(localStorage.getItem(WELCOME_COOLDOWN_KEY) || '0');
  if (lastAt && (Date.now() - lastAt) < WELCOME_COOLDOWN_MS) {
    welcomeRuntime.hasLaunchedThisSession = true;
    return;
  }

  welcomeRuntime.hasLaunchedThisSession = true;
  setTimeout(() => {
    const idCheck = document.getElementById('identityPickerModal');
    if (idCheck && !idCheck.classList.contains('hidden')) return;
    playCinematicUnlockTransition({ withPortal: true, isTest: false });
  }, 380);
}

// ================= SECRET WELCOME WHISPER CONTROLLER =================

function renderWelcomeWhisperStatus(targetElId = 'welcomeWhisperStatusText') {
  const el = document.getElementById(targetElId);
  if (!el) return;
  const w = parseWelcomeWhisper();
  const mySlot = typeof getCurrentActorSlot === 'function' ? getCurrentActorSlot() : '1';
  const partnerName = typeof getPartnerNameBySlot === 'function' ? getPartnerNameBySlot(mySlot === '1' ? '2' : '1') : 'Pasangan';

  if (!w) {
    el.innerText = `Belum ada bisikan aktif. Tulis pesan manis biar avatar membacakannya pas ${partnerName} buka app!`;
    return;
  }
  if (w.fromSlot === mySlot) {
    el.innerText = w.readAt
      ? `✓ Bisikanmu ("${w.message.slice(0, 42)}") sudah dibaca ${partnerName}!`
      : `⏳ Menunggu ${partnerName} buka app: "${w.message.slice(0, 46)}"`;
  } else {
    el.innerText = `💌 Ada bisikan dari ${w.fromName || partnerName}: "${w.message.slice(0, 48)}"`;
  }
}

function openWelcomeWhisperModal() {
  const w = parseWelcomeWhisper();
  const mySlot = typeof getCurrentActorSlot === 'function' ? getCurrentActorSlot() : '1';
  const inp = document.getElementById('welcomeWhisperModalInput');
  if (inp) {
    inp.value = (w && w.fromSlot === mySlot) ? w.message : '';
  }
  renderWelcomeWhisperStatus('welcomeWhisperModalStatus');
  const m = document.getElementById('welcomeWhisperModal');
  if (m) {
    m.classList.remove('hidden');
    m.classList.add('flex');
    setTimeout(() => inp?.focus(), 100);
  }
}

function closeWelcomeWhisperModal() {
  const m = document.getElementById('welcomeWhisperModal');
  if (!m) return;
  m.classList.add('hidden');
  m.classList.remove('flex');
}

async function saveWelcomeWhisperFromInput(inputId = 'welcomeWhisperModalInput', fromModal = true) {
  const inp = document.getElementById(inputId);
  const msg = String(inp?.value || '').trim().slice(0, 110);
  const mySlot = typeof getCurrentActorSlot === 'function' ? getCurrentActorSlot() : '1';
  const myName = typeof getCurrentActorName === 'function' ? getCurrentActorName() : 'Aku';

  try {
    if (!msg) {
      await upsertSettingsKeys({ WelcomeWhisper: '' });
      renderWelcomeWhisperStatus('welcomeWhisperStatusText');
      renderWelcomeWhisperStatus('welcomeWhisperModalStatus');
      if (fromModal) closeWelcomeWhisperModal();
      if (typeof showToast === 'function') showToast('Bisikan sambutan dihapus');
      return;
    }
    const payload = {
      fromSlot: mySlot,
      fromName: myName,
      message: msg,
      createdAt: new Date().toISOString(),
      readAt: ''
    };
    await upsertSettingsKeys({ WelcomeWhisper: JSON.stringify(payload) });
    renderWelcomeWhisperStatus('welcomeWhisperStatusText');
    renderWelcomeWhisperStatus('welcomeWhisperModalStatus');
    if (fromModal) closeWelcomeWhisperModal();
    if (typeof playAppSound === 'function') playAppSound('success');
    if (typeof triggerHeartBurst === 'function') triggerHeartBurst(['💌', '✨', '💖']);
    if (typeof showToast === 'function') showToast('💌 Bisikan rahasia dititipkan ke avatar sambutan!', 3200);
  } catch (err) {
    if (typeof showToast === 'function') showToast('Gagal menitipkan pesan: ' + (err.message || 'Cek koneksi'));
  }
}
