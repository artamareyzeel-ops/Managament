// ============================================================================
// CORE APP: SUPABASE AUTH, OPSIONAL PIN LOCK, PENGATURAN, REALTIME & NAVIGASI
// ============================================================================

let currentPin = '';
let tempCouplePhotoFile = null;
let tempCouplePhotoRemoved = false;
let tempSelectedTheme = 'sakura';
let realtimeChannel = null;

// ================= AMBIENT FLOATING PARTICLES =================

function initAmbientParticles(themeId) {
  const container = document.getElementById('ambientBg');
  if (!container) return;
  container.innerHTML = '';

  const themeObj = window.THEMES.find(t => t.id === themeId) || window.THEMES[0];
  const icons = themeObj.particles;

  for (let i = 0; i < 12; i++) {
    const el = document.createElement('span');
    el.className = 'ambient-heart';
    el.innerText = icons[i % icons.length];
    el.style.left = Math.random() * 92 + '%';
    el.style.fontSize = (11 + Math.random() * 10) + 'px';
    el.style.animationDuration = (9 + Math.random() * 10) + 's';
    el.style.animationDelay = (-Math.random() * 14) + 's';
    container.appendChild(el);
  }
}

// ================= AUTHENTICATION (SUPABASE AUTH) =================

function showAuthScreen() {
  const authEl = document.getElementById('authScreen');
  authEl.classList.remove('hidden');
  authEl.classList.add('flex');

  const notConfigured = !isSupabaseConfigured();
  document.getElementById('setupWarningBox').classList.toggle('hidden', !notConfigured);
  if (notConfigured) {
    document.getElementById('customConfigBox').classList.remove('hidden');
  }
}

function hideAuthScreen() {
  const authEl = document.getElementById('authScreen');
  authEl.classList.add('hidden');
  authEl.classList.remove('flex');
}

function toggleCustomConfig() {
  const box = document.getElementById('customConfigBox');
  box.classList.toggle('hidden');
  const cfg = getSupabaseConfig();
  if (!cfg.url.includes('GANTI-')) document.getElementById('cfgSupabaseUrl').value = cfg.url;
  if (!cfg.key.includes('GANTI-')) document.getElementById('cfgSupabaseKey').value = cfg.key;
}

function saveCustomConfig() {
  const url = document.getElementById('cfgSupabaseUrl').value.trim();
  const key = document.getElementById('cfgSupabaseKey').value.trim();
  if (!url.startsWith('https://') || key.length < 20) {
    return showToast('URL atau Anon Key Supabase tidak valid!');
  }
  localStorage.setItem('ourFutureSupabaseCfg', JSON.stringify({ url, key }));
  initSupabaseClient();
  document.getElementById('setupWarningBox').classList.add('hidden');
  document.getElementById('customConfigBox').classList.add('hidden');
  showToast('Koneksi Supabase tersimpan! Silakan login 💖');
}

async function handleLogin(e) {
  e.preventDefault();
  if (!window.sb) {
    showToast('Atur URL & Anon Key Supabase terlebih dahulu!');
    document.getElementById('customConfigBox').classList.remove('hidden');
    return;
  }

  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;
  const btn = document.getElementById('btnLoginSubmit');
  const errBox = document.getElementById('loginErrorMsg');

  errBox.classList.add('hidden');
  btn.disabled = true;
  btn.innerText = 'Membuka Ruang Kita...';

  try {
    const { data, error } = await window.sb.auth.signInWithPassword({ email, password });
    if (error) throw error;

    window.state.session = data.session;
    window.state.pinUnlocked = true; // Baru saja login dengan password -> langsung masuk
    hideAuthScreen();
    await loadAllData(false);
    setupRealtime();
    showToast('Selamat datang kembali 💖');
  } catch (err) {
    errBox.innerText = err.message === 'Invalid login credentials'
      ? 'Email atau password salah. Coba periksa lagi ya!'
      : (err.message || 'Gagal masuk. Cek koneksi internetmu.');
    errBox.classList.remove('hidden');
  } finally {
    btn.disabled = false;
    btn.innerText = 'Masuk ke Ruang Kita 💖';
  }
}

async function handleLogout() {
  if (!confirm('Keluar dari akun ini di perangkat ini?')) return;
  try {
    if (realtimeChannel && window.sb) {
      window.sb.removeChannel(realtimeChannel);
      realtimeChannel = null;
    }
    if (window.sb) await window.sb.auth.signOut();
    window.state.session = null;
    window.state.pinUnlocked = false;
    toggleSettingsModal(false);
    hidePinScreen();
    showAuthScreen();
    showToast('Berhasil keluar 👋');
  } catch (err) {
    showToast('Gagal keluar: ' + err.message);
  }
}

// ================= OPSIONAL PIN LOCK 6 DIGIT =================

function showPinScreen() {
  currentPin = '';
  updatePinDots();
  const screen = document.getElementById('pinScreen');
  screen.style.opacity = '1';
  screen.style.transform = 'scale(1)';
  screen.classList.remove('hidden');
  screen.classList.add('flex');
}

function hidePinScreen() {
  const screen = document.getElementById('pinScreen');
  screen.classList.add('hidden');
  screen.classList.remove('flex');
}

function lockAppManually() {
  window.state.pinUnlocked = false;
  showPinScreen();
}

function pressPin(num) {
  if (currentPin.length >= 6) return;
  currentPin += num;
  updatePinDots();
  if (currentPin.length === 6) {
    setTimeout(() => {
      const validPin = String(window.state.settings.PIN || '123456');
      if (currentPin === validPin) {
        window.state.pinUnlocked = true;
        const screen = document.getElementById('pinScreen');
        screen.style.opacity = '0';
        screen.style.transform = 'scale(1.06)';
        setTimeout(() => hidePinScreen(), 380);
      } else {
        const dots = document.getElementById('pinDots');
        dots.classList.add('animate-shake');
        setTimeout(() => {
          dots.classList.remove('animate-shake');
          currentPin = '';
          updatePinDots();
        }, 380);
      }
    }, 130);
  }
}

function clearPin() {
  currentPin = currentPin.slice(0, -1);
  updatePinDots();
}

function updatePinDots() {
  const dots = document.getElementById('pinDots')?.children;
  if (!dots) return;
  for (let i = 0; i < 6; i++) {
    dots[i].className = i < currentPin.length
      ? 'w-3.5 h-3.5 rounded-full bg-accent scale-110 transition-all duration-200'
      : 'w-3.5 h-3.5 rounded-full border-2 border-theme transition-all duration-200';
  }
}

// ================= LOAD DATA & REALTIME SYNC =================

async function loadAllData(silent = false) {
  if (!window.sb || !window.state.session) return;
  const syncBtn = document.getElementById('syncBtn');
  if (syncBtn) syncBtn.innerText = '⏳';

  try {
    const [setRes, tarRes, txRes, plcRes, memRes] = await Promise.all([
      window.sb.from('settings').select('*'),
      window.sb.from('targets').select('*').order('created_at', { ascending: true }),
      window.sb.from('transaksi').select('*').order('tanggal', { ascending: false }).order('created_at', { ascending: false }),
      window.sb.from('places').select('*').order('created_at', { ascending: false }),
      window.sb.from('memories').select('*').order('tanggal', { ascending: false }).order('created_at', { ascending: false })
    ]);

    if (setRes.error) throw setRes.error;
    if (tarRes.error) throw tarRes.error;
    if (txRes.error) throw txRes.error;
    if (plcRes.error) throw plcRes.error;
    if (memRes.error) throw memRes.error;

    const settingsObj = { ...window.state.settings };
    (setRes.data || []).forEach(row => { settingsObj[row.key] = String(row.value ?? ''); });
    window.state.settings = settingsObj;
    localStorage.setItem('ourFutureSettings', JSON.stringify(settingsObj));

    window.state.targets = tarRes.data || [];
    window.state.transaksi = txRes.data || [];
    window.state.places = plcRes.data || [];
    window.state.memories = memRes.data || [];

    // Prefetch semua Signed URL foto privat secara paralel
    const allMediaPaths = [
      settingsObj.CouplePhoto,
      ...window.state.places.map(p => p.foto_url),
      ...window.state.memories.map(m => m.foto_url)
    ];
    await prefetchMediaUrls(allMediaPaths);

    renderAll();

    // Tampilkan layar PIN jika diaktifkan & belum terbuka
    if (settingsObj.RequirePIN === 'true' && !window.state.pinUnlocked) {
      showPinScreen();
    }

    if (!silent) showToast('Tersinkronisasi dengan ruang kita 💖');
  } catch (err) {
    console.error(err);
    showToast('Gagal memuat data: ' + (err.message || 'Cek koneksi'));
  } finally {
    if (syncBtn) syncBtn.innerText = '↻';
  }
}

function setupRealtime() {
  if (!window.sb || realtimeChannel) return;
  let debounceTimer = null;
  const triggerRefresh = () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => loadAllData(true), 450);
  };

  realtimeChannel = window.sb
    .channel('couple-space-realtime')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'settings' }, triggerRefresh)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'targets' }, triggerRefresh)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'transaksi' }, triggerRefresh)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'places' }, triggerRefresh)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'memories' }, triggerRefresh)
    .subscribe();
}

// ================= RENDER BRANDING, HERO & SEMUA TAB =================

function applyBrandingAndHero() {
  const s = window.state.settings;
  const title = s.AppTitle || 'Our Future';
  const p1 = s.Partner1 || 'Aku';
  const p2 = s.Partner2 || 'Kamu';
  const photoUrl = getCachedMediaUrl(s.CouplePhoto);
  const styleClass = s.FrameStyle === 'circle' ? 'frame-circle' : 'frame-polaroid';

  applyTheme(s.Theme || 'sakura');
  document.title = `${title} — Ruang Kita Berdua`;

  const titleHTML = `${escapeHtml(title)} <span class="text-accent animate-heartbeat">♥</span>`;
  ['startupTitle', 'authTitle', 'pinTitle', 'headerTitle'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = titleHTML;
  });

  ['startupPartners', 'headerPartners', 'heroPartners'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.innerText = `${p1} & ${p2}`;
  });

  // Anniversary & Penghitung Hari Bersama
  const days = daysTogether(s.Anniversary);
  const annivBadge = document.getElementById('heroDaysBadge');
  const startupAnniv = document.getElementById('startupAnniv');
  if (days) {
    if (annivBadge) {
      annivBadge.innerText = `💕 Hari ke-${days.toLocaleString('id-ID')} bersama`;
      annivBadge.classList.remove('hidden');
    }
    if (startupAnniv) {
      startupAnniv.innerText = `Hari ke-${days.toLocaleString('id-ID')} bersama sejak ${formatPrettyDate(s.Anniversary)}`;
      startupAnniv.classList.remove('hidden');
    }
  } else {
    annivBadge?.classList.add('hidden');
    startupAnniv?.classList.add('hidden');
  }

  // Bingkai Foto Pasangan (Startup, PIN, Header, Hero Beranda)
  const contentHTML = photoUrl
    ? `<img src="${photoUrl}" class="w-full h-full object-cover" alt="Couple">`
    : `<div class="frame-placeholder w-full h-full flex items-center justify-center text-white" style="background: var(--hero-grad);">👩‍❤️‍👨</div>`;

  const applyFrame = (id, sizeClasses) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.className = `${styleClass} ${sizeClasses} flex items-center justify-center overflow-hidden`;
    el.innerHTML = contentHTML;
  };

  applyFrame('startupFrame', 'w-32 h-32 text-5xl');
  applyFrame('pinFrame', 'w-24 h-24 text-3xl animate-float');
  applyFrame('heroCoupleFrame', 'w-24 h-24 text-3xl shrink-0');

  const ha = document.getElementById('headerAvatar');
  if (ha) {
    ha.innerHTML = photoUrl
      ? `<img src="${photoUrl}" class="w-full h-full rounded-full object-cover" alt="Couple">`
      : `<div class="w-full h-full rounded-full flex items-center justify-center text-base theme-soft">👩‍❤️‍👨</div>`;
  }

  // Quote / Love Note
  const quoteEl = document.getElementById('displayQuote');
  if (quoteEl) quoteEl.innerText = `"${s.Quote || 'Langkah kecil hari ini, untuk masa depan kita berdua.'}"`;

  // Tombol Lock Manual di Header (tampil jika RequirePIN aktif)
  const lockBtn = document.getElementById('manualLockBtn');
  if (lockBtn) lockBtn.classList.toggle('hidden', s.RequirePIN !== 'true');

  // Ambient visibility
  const ambientEl = document.getElementById('ambientBg');
  if (ambientEl) ambientEl.style.display = s.ShowAmbient === 'false' ? 'none' : 'block';
}

function renderAll() {
  applyBrandingAndHero();
  renderFinance();
  renderPlaces();
  renderMemories();
}

// ================= NAVIGASI & QUICK ACTION SHEET =================

function switchTab(tab) {
  window.state.currentTab = tab;
  document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
  document.getElementById('tab-' + tab)?.classList.add('active');

  ['home', 'finance', 'places', 'memories'].forEach(id => {
    document.getElementById('nav-' + id)?.classList.toggle('active', id === tab);
  });

  if (tab === 'finance' && window.state.financeSubTab === 'report') {
    renderHistoryAndChart();
  }
  document.getElementById('mainScroll')?.scrollTo({ top: 0, behavior: 'smooth' });
}

function openQuickAddSheet() {
  const s = document.getElementById('quickAddSheet');
  s.classList.remove('hidden');
  s.classList.add('flex');
}

function closeQuickAddSheet() {
  const s = document.getElementById('quickAddSheet');
  s.classList.add('hidden');
  s.classList.remove('flex');
}

// ================= PUSAT PENGATURAN LENGKAP =================

function renderThemeSwatches() {
  const container = document.getElementById('themeSwatchGrid');
  if (!container) return;
  container.innerHTML = window.THEMES.map(t => `
    <button type="button" onclick="selectThemeOption('${t.id}')"
      class="theme-swatch theme-soft p-2.5 rounded-2xl text-left flex flex-col gap-1.5 ${tempSelectedTheme === t.id ? 'selected' : ''}">
      <div class="flex items-center justify-between">
        <span class="text-base">${t.emoji}</span>
        <div class="flex -space-x-1">
          ${t.colors.map(c => `<span class="w-3.5 h-3.5 rounded-full border border-white/60" style="background:${c}"></span>`).join('')}
        </div>
      </div>
      <span class="text-[11px] font-bold text-strong truncate">${t.name}</span>
    </button>
  `).join('');
}

function selectThemeOption(themeId) {
  tempSelectedTheme = themeId;
  applyTheme(themeId);
  renderThemeSwatches();
}

function toggleSettingsModal(show) {
  const m = document.getElementById('settingsModal');
  if (show) {
    const s = window.state.settings;
    tempCouplePhotoFile = null;
    tempCouplePhotoRemoved = false;
    tempSelectedTheme = s.Theme || 'sakura';

    document.getElementById('setAppTitle').value = s.AppTitle || 'Our Future';
    document.getElementById('setPartner1').value = s.Partner1 || 'Aku';
    document.getElementById('setPartner2').value = s.Partner2 || 'Kamu';
    document.getElementById('setPartner1Email').value = s.Partner1Email || '';
    document.getElementById('setPartner2Email').value = s.Partner2Email || '';
    document.getElementById('setAnniversary').value = cleanDate(s.Anniversary);
    document.getElementById('setQuote').value = s.Quote || '';
    document.getElementById('setFrameStyle').value = s.FrameStyle || 'polaroid';
    document.getElementById('setRequirePin').checked = s.RequirePIN === 'true';
    document.getElementById('setPin').value = s.PIN || '123456';
    document.getElementById('setShowAmbient').checked = s.ShowAmbient !== 'false';
    document.getElementById('loggedInEmailDisplay').innerText = window.state.session?.user?.email || '-';

    renderThemeSwatches();
    renderSettingsPhotoPreview();
  } else {
    // Kembalikan tema tersimpan jika batal
    applyTheme(window.state.settings.Theme || 'sakura');
  }
  m.classList.toggle('hidden', !show);
  m.classList.toggle('flex', show);
}

function handleCouplePhotoUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  tempCouplePhotoFile = file;
  tempCouplePhotoRemoved = false;
  renderSettingsPhotoPreview();
  showToast('Foto pasangan siap! Klik Simpan Semua ✨');
}

function removeCouplePhoto() {
  tempCouplePhotoFile = null;
  tempCouplePhotoRemoved = true;
  renderSettingsPhotoPreview();
}

function previewFrameStyle() {
  renderSettingsPhotoPreview();
}

function renderSettingsPhotoPreview() {
  const preview = document.getElementById('settingsPhotoPreview');
  const styleClass = document.getElementById('setFrameStyle').value === 'circle' ? 'frame-circle' : 'frame-polaroid';
  preview.className = `${styleClass} w-24 h-24 flex items-center justify-center text-3xl overflow-hidden`;

  let src = '';
  if (tempCouplePhotoFile) {
    src = URL.createObjectURL(tempCouplePhotoFile);
  } else if (!tempCouplePhotoRemoved) {
    src = getCachedMediaUrl(window.state.settings.CouplePhoto);
  }

  preview.innerHTML = src
    ? `<img src="${src}" class="w-full h-full object-cover">`
    : `<div class="frame-placeholder w-full h-full flex items-center justify-center text-white" style="background: var(--hero-grad);">👩‍❤️‍👨</div>`;
}

async function saveSettings(e) {
  if (e) e.preventDefault();
  const requirePin = document.getElementById('setRequirePin').checked;
  const pin = document.getElementById('setPin').value.trim();
  if (requirePin && !/^\d{6}$/.test(pin)) {
    return showToast('PIN harus 6 digit angka!');
  }

  const btn = document.getElementById('btnSaveSettings');
  btn.disabled = true;
  btn.innerText = 'Menyimpan...';

  try {
    let couplePhotoPath = window.state.settings.CouplePhoto || '';
    if (tempCouplePhotoRemoved) {
      if (couplePhotoPath) await deleteMedia(couplePhotoPath);
      couplePhotoPath = '';
    } else if (tempCouplePhotoFile) {
      const oldPath = couplePhotoPath;
      couplePhotoPath = await uploadMedia(tempCouplePhotoFile, 'couple', { maxDim: 420, square: true, quality: 0.82 });
      if (oldPath) await deleteMedia(oldPath);
    }

    const updates = {
      AppTitle: document.getElementById('setAppTitle').value.trim() || 'Our Future',
      Partner1: document.getElementById('setPartner1').value.trim() || 'Aku',
      Partner2: document.getElementById('setPartner2').value.trim() || 'Kamu',
      Partner1Email: document.getElementById('setPartner1Email').value.trim(),
      Partner2Email: document.getElementById('setPartner2Email').value.trim(),
      Anniversary: document.getElementById('setAnniversary').value,
      Quote: document.getElementById('setQuote').value.trim(),
      CouplePhoto: couplePhotoPath,
      FrameStyle: document.getElementById('setFrameStyle').value,
      Theme: tempSelectedTheme,
      RequirePIN: String(requirePin),
      PIN: /^\d{6}$/.test(pin) ? pin : (window.state.settings.PIN || '123456'),
      ShowAmbient: String(document.getElementById('setShowAmbient').checked)
    };

    const rows = Object.entries(updates).map(([key, value]) => ({ key, value: String(value) }));
    const { error } = await window.sb.from('settings').upsert(rows, { onConflict: 'key' });
    if (error) throw error;

    window.state.settings = { ...window.state.settings, ...updates };
    localStorage.setItem('ourFutureSettings', JSON.stringify(window.state.settings));

    toggleSettingsModal(false);
    renderAll();
    showToast('Semua pengaturan tersimpan 💖');
  } catch (err) {
    console.error(err);
    showToast('Gagal menyimpan pengaturan: ' + err.message);
  } finally {
    btn.disabled = false;
    btn.innerText = 'Simpan Semua';
  }
}

// ================= INISIALISASI APLIKASI =================

async function initApp() {
  applyBrandingAndHero();

  const now = new Date();
  const filterMonth = document.getElementById('filterMonth');
  if (filterMonth) {
    filterMonth.value = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  }

  // Sembunyikan splash screen setelah animasi singkat
  setTimeout(() => {
    const startup = document.getElementById('startupScreen');
    if (startup) {
      startup.style.opacity = '0';
      startup.style.transform = 'scale(1.04)';
      setTimeout(() => startup.style.display = 'none', 550);
    }
  }, 1700);

  if (!initSupabaseClient()) {
    showAuthScreen();
    return;
  }

  try {
    const { data: { session } } = await window.sb.auth.getSession();
    if (session) {
      window.state.session = session;
      hideAuthScreen();
      await loadAllData(true);
      setupRealtime();
    } else {
      showAuthScreen();
    }
  } catch (err) {
    console.error(err);
    showAuthScreen();
  }

  // Pantau perubahan status sesi (misalnya sesi kedaluwarsa)
  window.sb.auth.onAuthStateChange((event, session) => {
    window.state.session = session;
    if (event === 'SIGNED_OUT') {
      showAuthScreen();
    }
  });
}

document.addEventListener('DOMContentLoaded', initApp);
