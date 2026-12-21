// ============================================================================
// MODUL EXTRAS v10 — CHIBI HIDUP, SCRAPBOOK WASHI TAPE, MINI VINYL OUR SONG,
// KAPSUL WAKTU (TIME CAPSULE) & KALENDER MOMEN + MENSIVERSARY
// ============================================================================

const TAPE_STYLES = [
  { id: 'pastel', label: '🌸 Polos' },
  { id: 'polka', label: '🫧 Polkadot' },
  { id: 'gingham', label: '🎀 Kotak' },
  { id: 'stripes', label: '🍬 Garis' },
  { id: 'ribbon', label: '✨ Pita' }
];

const NOTE_STICKERS = ['💌', '🎀', '🧸', '🌸', '🍓', '🦋', '💍', '✨'];

const MOOD_TO_CHIBI_DIGIT = {
  '🥰 Bahagia': '1',
  '💌 Kangen': '0',
  '💖 Semangat': '5',
  '🥹 Butuh Peluk': '0',
  '☕ Santai': '3',
  '🍜 Laper': '3',
  '😴 Ngantuk': '4',
  '💼 Lagi Sibuk': '7'
};

const CHIBI_DIALOGUES = {
  '🥰 Bahagia': [
    'Yeay, hari ini lagi bahagia banget! Jangan lupa senyum terus ya 💕',
    'Aura bahagianya sampai sini nih ✨ Semoga hari kita selalu manis!',
    'Lagi happy gini enak buat nabung dikit atau foto lucu berdua 📸'
  ],
  '💌 Kangen': [
    'Kangen banget yaa... sini peluk virtual dulu yang erat! 🤗💖',
    'Kalau lagi kangen, coba buka Album Kenangan kita yuk 📸',
    'Sabar ya, sebentar lagi ketemu! Kirim peluk ke pasangan yuk 💌'
  ],
  '💖 Semangat': [
    'Semangat terus hari ini! Impian kita makin dekat tiap langkahnya 🚀',
    'Keren banget energinya hari ini! Jangan lupa minum air putih ya 💧✨',
    'Pelan-pelan tapi pasti, kita wujudkan semua rencana masa depan! 💍'
  ],
  '🥹 Butuh Peluk': [
    'Sini-sini peluk hangat dulu 🤗 Semua bakal baik-baik aja ya sayang!',
    'Capek ya hari ini? Istirahat sebentar, kamu sudah hebat banget 💖',
    'Peluk jauh dari ruang kita berdua — semangat pelan-pelan ya 🤍'
  ],
  '☕ Santai': [
    'Waktunya ngopi santai sambil lihat wishlist jalan-jalan kita ☕🗺️',
    'Hari yang tenang paling enak dinikmati bareng lagu favorit 🎵',
    'Santai dulu yuk, nikmati momen kecil hari ini ✨'
  ],
  '🍜 Laper': [
    'Laper nih! Mau jajan apa hari ini? Cek daftar kafe di tab Jalan yuk 🍜',
    'Jangan telat makan ya! Biar tetap kuat mengejar masa depan kita 💖',
    'Kopi + cemilan sore bareng kayaknya seru banget deh ☕🍰'
  ],
  '😴 Ngantuk': [
    'Hoaaam... jangan begadang terus ya, istirahat yang cukup 🌙✨',
    'Sini sandaran dulu, rebahan sebentar biar segar lagi 🤍',
    'Selamat istirahat nanti malam, mimpi indah tentang kita ya 💕'
  ],
  '💼 Lagi Sibuk': [
    'Semangat kerja & aktivitasnya! Rezeki lancar buat celengan impian 💼✨',
    'Walau lagi sibuk, tetap saling ingat ya — kamu hebat banget! 💖',
    'Tarik napas sebentar di sela kesibukan, jangan lupa makan siang 🍱'
  ]
};

let chibiTalkIndex = 0;
let isVinylSpinning = true;
let tempQuickTape = 'polka';
let tempQuickSticker = '💌';

// Time Capsule state
let tempCapsuleFile = null;
let activeCapsuleId = null;

// Calendar state
let calViewYear = new Date().getFullYear();
let calViewMonth = new Date().getMonth(); // 0..11
let calSelectedDate = new Date().toISOString().slice(0, 10);

// ================= 1. SCRAPBOOK WASHI TAPE & NOTE STICKER =================

function applyTapeStyle(styleId) {
  const s = window.state.settings || {};
  const valid = TAPE_STYLES.some(t => t.id === (styleId || s.TapeStyle)) ? (styleId || s.TapeStyle) : 'polka';
  document.documentElement.setAttribute('data-tape', valid);
}

function renderQuickNotePickers() {
  const tapeWrap = document.getElementById('quickTapePicker');
  if (tapeWrap) {
    tapeWrap.innerHTML = TAPE_STYLES.map(t => `
      <button type="button" onclick="selectQuickTape('${t.id}')"
        class="cat-chip ${tempQuickTape === t.id ? 'active' : ''} text-[10px] font-bold px-2.5 py-1 rounded-full active:scale-95">
        ${t.label}
      </button>
    `).join('');
  }

  const stickerWrap = document.getElementById('quickStickerPicker');
  if (stickerWrap) {
    stickerWrap.innerHTML = NOTE_STICKERS.map(st => `
      <button type="button" onclick="selectQuickSticker('${st}')"
        class="w-8 h-8 rounded-xl flex items-center justify-center text-base transition active:scale-90 ${tempQuickSticker === st ? 'btn-primary' : 'theme-soft'}">
        ${st}
      </button>
    `).join('');
  }
}

function selectQuickTape(id) {
  tempQuickTape = id;
  applyTapeStyle(id);
  renderQuickNotePickers();
}

function selectQuickSticker(emoji) {
  tempQuickSticker = emoji;
  renderQuickNotePickers();
}

// ================= 2. LIVING INTERACTIVE CHIBI BUDDY =================

function getActiveMoodAndActor() {
  const s = window.state.settings || {};
  const slot = typeof getActiveChibiMoodSlot === 'function'
    ? getActiveChibiMoodSlot()
    : (getCurrentActorName() === (s.Partner2 || 'Kamu') ? '2' : '1');
  const isP2 = String(slot) === '2';
  const actor = isP2 ? (s.Partner2 || 'Kamu') : (s.Partner1 || 'Aku');
  const mood = isP2 ? (s.Mood2 || '💖 Semangat') : (s.Mood1 || '🥰 Bahagia');
  const partnerName = isP2 ? (s.Partner1 || 'Aku') : (s.Partner2 || 'Kamu');
  return { actor, partnerName, mood };
}

let dismissedGestureReplyStamp = '';

function getRecentRepliedGestureInfo() {
  try {
    if (typeof parseCoupleGesture !== 'function') return null;
    const g = parseCoupleGesture();
    if (!g || !g.replied || !g.repliedAt) return null;
    if (dismissedGestureReplyStamp === g.repliedAt) return null;
    const ageMs = Date.now() - new Date(g.repliedAt).getTime();
    if (!isFinite(ageMs) || ageMs < 0 || ageMs > 45 * 60 * 1000) return null;
    return g;
  } catch (_) {
    return null;
  }
}

function renderLivingChibiBuddy(animateHop = false) {
  const imgEl = document.getElementById('homeChibiBuddyImg');
  const speechEl = document.getElementById('homeChibiSpeech');
  const moodTagEl = document.getElementById('homeChibiMoodTag');
  if (!imgEl || !speechEl) return;

  const useDuo = typeof shouldUseCoupleHomeChibi === 'function' && shouldUseCoupleHomeChibi();
  imgEl.classList.toggle('duo-mode', useDuo);

  const recentReply = getRecentRepliedGestureInfo();
  if (recentReply && typeof getGestureMeta === 'function') {
    const meta = getGestureMeta(recentReply.type);
    const hugUrl = useDuo
      ? renderCoupleDuoChibiDataUrl(recentReply.type || 'hug')
      : (typeof getChibiUrlForDigit === 'function' ? getChibiUrlForDigit('0') : './assets/chibi/chibi-0.png');
    if (imgEl.getAttribute('src') !== hugUrl) imgEl.src = hugUrl;
    speechEl.innerText = meta.chibiQuote;
    if (moodTagEl) moodTagEl.innerText = `${meta.icon} Saling Balas`;
  } else {
    const { mood } = getActiveMoodAndActor();
    const digit = MOOD_TO_CHIBI_DIGIT[mood] || '1';
    const url = useDuo
      ? renderCoupleDuoChibiDataUrl('normal')
      : (typeof getChibiUrlForDigit === 'function' ? getChibiUrlForDigit(digit) : `./assets/chibi/chibi-${digit}.png`);
    if (imgEl.getAttribute('src') !== url) imgEl.src = url;

    const lines = CHIBI_DIALOGUES[mood] || CHIBI_DIALOGUES['🥰 Bahagia'];
    const text = lines[chibiTalkIndex % lines.length];
    speechEl.innerText = text;
    if (moodTagEl) moodTagEl.innerText = useDuo ? `💑 ${mood}` : mood;
  }

  if (animateHop) {
    imgEl.classList.remove('chibi-buddy-hop');
    void imgEl.offsetWidth;
    imgEl.classList.add('chibi-buddy-hop');
  }
}

function tapHomeChibiBuddy() {
  const recentReply = getRecentRepliedGestureInfo();
  if (recentReply) {
    dismissedGestureReplyStamp = recentReply.repliedAt;
  } else {
    chibiTalkIndex++;
  }
  renderLivingChibiBuddy(true);
  triggerHeartBurst(['💖', '✨', '💕']);
}

// ================= 3. MINI VINYL / OUR SONG PLAYER =================

function renderVinylWidget() {
  const s = window.state.settings || {};
  const titleEl = document.getElementById('vinylSongTitle');
  const artistEl = document.getElementById('vinylSongArtist');
  const discEl = document.getElementById('vinylDisc');
  const wrapEl = document.getElementById('vinylDiscWrap');
  const linkBtn = document.getElementById('vinylOpenLinkBtn');

  const hasSong = Boolean((s.SongTitle || '').trim());
  if (titleEl) titleEl.innerText = hasSong ? s.SongTitle : 'Pilih Lagu Favorit Kita';
  if (artistEl) artistEl.innerText = hasSong ? (s.SongArtist || 'Soundtrack Kita berdua') : 'Ketuk ✏️ untuk pasang lagu Spotify / YouTube';

  if (discEl) discEl.classList.toggle('paused', !isVinylSpinning || !hasSong);
  if (wrapEl) wrapEl.classList.toggle('paused', !isVinylSpinning || !hasSong);

  if (linkBtn) {
    const rawUrl = (s.SongUrl || '').trim();
    if (rawUrl && /^https?:\/\//i.test(rawUrl)) {
      linkBtn.href = rawUrl;
      linkBtn.classList.remove('hidden');
    } else {
      linkBtn.classList.add('hidden');
    }
  }
}

function toggleVinylSpin() {
  const s = window.state.settings || {};
  if (!(s.SongTitle || '').trim()) {
    openSongModal();
    return;
  }
  isVinylSpinning = !isVinylSpinning;
  renderVinylWidget();
  showToast(isVinylSpinning ? '🎵 Vinyl berputar...' : '⏸️ Vinyl dijeda');
}

function openSongModal() {
  const s = window.state.settings || {};
  document.getElementById('songTitleInput').value = s.SongTitle || '';
  document.getElementById('songArtistInput').value = s.SongArtist || '';
  document.getElementById('songUrlInput').value = s.SongUrl || '';
  const m = document.getElementById('songModal');
  m.classList.remove('hidden');
  m.classList.add('flex');
  setTimeout(() => document.getElementById('songTitleInput')?.focus(), 100);
}

function closeSongModal() {
  const m = document.getElementById('songModal');
  m.classList.add('hidden');
  m.classList.remove('flex');
}

async function saveOurSong(e) {
  e.preventDefault();
  const title = document.getElementById('songTitleInput').value.trim();
  const artist = document.getElementById('songArtistInput').value.trim();
  const url = document.getElementById('songUrlInput').value.trim();
  try {
    await upsertSettingsKeys({ SongTitle: title, SongArtist: artist, SongUrl: url });
    if (typeof recordCoupleActivity === 'function') await recordCoupleActivity('song', `memasang lagu "${title}"`);
    isVinylSpinning = true;
    closeSongModal();
    renderVinylWidget();
    triggerHeartBurst(['🎵', '✨', '💖']);
    showToast('Soundtrack kita tersimpan 🎵');
  } catch (err) {
    showToast('Gagal menyimpan lagu: ' + err.message);
  }
}

// ================= 4. KAPSUL WAKTU (LOVE TIME CAPSULE) =================

function parseTimeCapsules() {
  try {
    const arr = JSON.parse(window.state.settings.TimeCapsules || '[]');
    return Array.isArray(arr) ? arr : [];
  } catch (_) {
    return [];
  }
}

function getCapsuleStatus(cap) {
  const todayStr = new Date().toISOString().slice(0, 10);
  const openStr = cleanDate(cap.openDate);
  if (cap.opened) return 'opened';
  if (!openStr || todayStr >= openStr) return 'ready';
  return 'locked';
}

function renderCapsuleHomeSummary() {
  const capsules = parseTimeCapsules();
  const statusEl = document.getElementById('homeCapsuleStatus');
  const dotEl = document.getElementById('homeCapsuleReadyDot');
  if (!statusEl) return;

  const readyCount = capsules.filter(c => getCapsuleStatus(c) === 'ready').length;
  const lockedCount = capsules.filter(c => getCapsuleStatus(c) === 'locked').length;

  if (dotEl) dotEl.classList.toggle('hidden', readyCount === 0);

  if (readyCount > 0) {
    statusEl.innerText = `✨ ${readyCount} siap!`;
  } else if (lockedCount > 0) {
    statusEl.innerText = `🔒 ${lockedCount} segel`;
  } else if (capsules.length > 0) {
    statusEl.innerText = `${capsules.length} surat`;
  } else {
    statusEl.innerText = 'Tulis surat';
  }
}

function openCapsuleModal() {
  renderCapsulesList();
  const m = document.getElementById('capsuleModal');
  m.classList.remove('hidden');
  m.classList.add('flex');
}

function closeCapsuleModal() {
  const m = document.getElementById('capsuleModal');
  m.classList.add('hidden');
  m.classList.remove('flex');
}

function renderCapsulesList() {
  const listEl = document.getElementById('capsulesList');
  if (!listEl) return;
  const capsules = parseTimeCapsules().sort((a, b) => String(a.openDate || '').localeCompare(String(b.openDate || '')));

  if (!capsules.length) {
    listEl.innerHTML = `
      <div class="theme-soft p-6 rounded-3xl text-center space-y-2">
        <div class="text-3xl animate-float">💌🔒</div>
        <p class="font-serif-romantic text-base font-bold text-strong">Belum Ada Kapsul Waktu</p>
        <p class="text-[11px] text-muted leading-relaxed">Tulis surat rahasia hari ini dan segel sampai hari anniversary atau hari H spesial kita!</p>
      </div>`;
    return;
  }

  listEl.innerHTML = capsules.map(c => {
    const status = getCapsuleStatus(c);
    const safeId = escapeHtml(c.id);
    const cd = typeof getCountdownDuration === 'function' ? getCountdownDuration(c.openDate) : null;

    let badge = '';
    let actionBtn = '';
    if (status === 'locked') {
      badge = `<span class="text-[10px] font-bold bg-amber-500/15 text-amber-600 px-2.5 py-0.5 rounded-full">🔒 ${cd ? cd.compact + ' lagi' : 'Tersegel'}</span>`;
      actionBtn = `<button type="button" onclick="showToast('Sabar ya! Amplop baru bisa dibuka ${escapeHtml(formatPrettyDate(c.openDate))} 🔒')" class="btn-soft text-[11px] font-bold px-3 py-1.5 rounded-xl opacity-80">🔒 Masih Tersegel</button>`;
    } else if (status === 'ready') {
      badge = `<span class="text-[10px] font-bold theme-badge px-2.5 py-0.5 rounded-full animate-pulse">✨ Siap Dibuka!</span>`;
      actionBtn = `<button type="button" onclick="openCapsuleLetter('${safeId}')" class="btn-primary text-[11px] font-bold px-3.5 py-1.5 rounded-xl">✨ Buka Segel Surat</button>`;
    } else {
      badge = `<span class="text-[10px] font-bold bg-emerald-500/15 text-emerald-600 px-2.5 py-0.5 rounded-full">📖 Sudah Dibuka</span>`;
      actionBtn = `<button type="button" onclick="openCapsuleLetter('${safeId}')" class="btn-soft text-[11px] font-bold px-3 py-1.5 rounded-xl">📖 Baca Lagi</button>`;
    }

    return `
      <div class="capsule-envelope ${status === 'ready' ? 'ready' : ''}">
        <div class="capsule-flap"></div>
        <div class="p-3.5 space-y-2.5">
          <div class="flex items-start justify-between gap-2">
            <div class="flex items-center gap-2.5 min-w-0">
              <div class="capsule-wax-seal shrink-0">${status === 'locked' ? '🔒' : (status === 'ready' ? '💗' : '💌')}</div>
              <div class="min-w-0">
                <h4 class="font-serif-romantic text-sm font-bold text-strong truncate">${escapeHtml(c.title)}</h4>
                <p class="text-[10px] text-muted">Dari ${escapeHtml(c.author || 'Kita')} • Buka ${formatPrettyDate(c.openDate)}</p>
              </div>
            </div>
            ${badge}
          </div>
          <div class="flex items-center justify-between gap-2 pt-1 border-t border-dashed border-theme">
            ${actionBtn}
            <button type="button" onclick="deleteCapsule('${safeId}')" class="text-[11px] bg-rose-500/10 text-rose-500 px-2.5 py-1.5 rounded-xl" title="Hapus">🗑️</button>
          </div>
        </div>
      </div>`;
  }).join('');
}

function openCapsuleCreateModal() {
  tempCapsuleFile = null;
  document.getElementById('capsuleForm').reset();
  // Default open date: 30 hari dari hari ini
  const nextMonth = new Date();
  nextMonth.setDate(nextMonth.getDate() + 30);
  document.getElementById('capOpenDate').value = nextMonth.toISOString().slice(0, 10);
  document.getElementById('capPhotoPreview').innerHTML = '<span class="text-[11px] text-muted">📷 Sisipkan foto rahasia (opsional)</span>';

  const m = document.getElementById('capsuleCreateModal');
  m.classList.remove('hidden');
  m.classList.add('flex');
}

function closeCapsuleCreateModal() {
  const m = document.getElementById('capsuleCreateModal');
  m.classList.add('hidden');
  m.classList.remove('flex');
}

function handleCapsulePhotoChange(e) {
  const file = e.target.files[0];
  if (!file) return;
  tempCapsuleFile = file;
  const url = URL.createObjectURL(file);
  document.getElementById('capPhotoPreview').innerHTML = `<img src="${url}" class="w-full h-full object-cover rounded-xl">`;
}

async function saveNewCapsule(e) {
  e.preventDefault();
  const title = document.getElementById('capTitle').value.trim();
  const openDate = document.getElementById('capOpenDate').value;
  const message = document.getElementById('capMessage').value.trim();
  if (!title || !openDate || !message) return showToast('Lengkapi judul, tanggal buka, dan isi surat ya 💌');

  const btn = document.getElementById('btnSaveCapsule');
  btn.disabled = true;
  btn.innerText = 'Menyegel Surat...';

  try {
    let photoPath = '';
    if (tempCapsuleFile) {
      photoPath = await uploadMedia(tempCapsuleFile, 'capsules', { maxDim: 1080, quality: 0.82 });
    }

    const newCap = {
      id: 'cap-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      title,
      openDate,
      message,
      photoPath,
      author: getCurrentActorName(),
      createdAt: new Date().toISOString().slice(0, 10),
      opened: false
    };
    await safeMutateJsonSetting('TimeCapsules', (latest) => [...(Array.isArray(latest) ? latest : []), newCap], []);
    if (typeof recordCoupleActivity === 'function') await recordCoupleActivity('capsule', `menyegel kapsul waktu "${title}"`);
    closeCapsuleCreateModal();
    renderCapsulesList();
    renderCapsuleHomeSummary();
    triggerHeartBurst(['💌', '🔒', '✨', '💖']);
    showToast(`Surat disegel hingga ${formatPrettyDate(openDate)} 💌`);
  } catch (err) {
    console.error(err);
    showToast('Gagal menyegel surat: ' + err.message);
  } finally {
    btn.disabled = false;
    btn.innerText = 'Segel Kapsul Waktu 💌';
  }
}

async function openCapsuleLetter(id) {
  const capsules = parseTimeCapsules();
  const cap = capsules.find(c => c.id === id);
  if (!cap) return;

  const status = getCapsuleStatus(cap);
  if (status === 'locked') {
    showToast(`Sabar ya! Baru bisa dibuka ${formatPrettyDate(cap.openDate)} 🔒`);
    return;
  }

  activeCapsuleId = id;
  if (!cap.opened) {
    cap.opened = true;
    if (typeof playAppSound === 'function') playAppSound('success');
    triggerHeartBurst(['💌', '🎉', '💖', '✨', '🌸']);
    try {
      await upsertSettingsKeys({ TimeCapsules: JSON.stringify(capsules) });
    } catch (_) {}
    renderCapsulesList();
    renderCapsuleHomeSummary();
  }

  document.getElementById('capReadTitle').innerText = cap.title;
  document.getElementById('capReadMeta').innerText = `Ditulis oleh ${cap.author || 'Kita'} pada ${formatPrettyDate(cap.createdAt)} • Dibuka ${formatPrettyDate(cap.openDate)}`;
  document.getElementById('capReadBody').innerText = cap.message;

  const photoWrap = document.getElementById('capReadPhotoWrap');
  const photoImg = document.getElementById('capReadPhoto');
  if (cap.photoPath) {
    const url = getCachedMediaUrl(cap.photoPath) || await resolveMediaUrl(cap.photoPath);
    if (url) {
      photoImg.src = url;
      photoWrap.classList.remove('hidden');
    } else {
      photoWrap.classList.add('hidden');
    }
  } else {
    photoWrap.classList.add('hidden');
  }

  const m = document.getElementById('capsuleReaderModal');
  m.classList.remove('hidden');
  m.classList.add('flex');
}

function closeCapsuleReaderModal() {
  const m = document.getElementById('capsuleReaderModal');
  m.classList.add('hidden');
  m.classList.remove('flex');
  activeCapsuleId = null;
}

async function deleteCapsule(id) {
  const capsules = parseTimeCapsules();
  const cap = capsules.find(c => c.id === id);
  if (!confirm(`Hapus kapsul waktu "${cap?.title || 'surat ini'}"?`)) return;
  try {
    if (cap?.photoPath) await deleteMedia(cap.photoPath);
    const next = capsules.filter(c => c.id !== id);
    await upsertSettingsKeys({ TimeCapsules: JSON.stringify(next) });
    renderCapsulesList();
    renderCapsuleHomeSummary();
    showToast('Kapsul waktu dihapus');
  } catch (err) {
    showToast('Gagal menghapus: ' + err.message);
  }
}

// ================= 5. KALENDER MOMEN & MENSIVERSARY =================

function parseCalendarEvents() {
  try {
    const arr = JSON.parse(window.state.settings.CalendarEvents || '[]');
    return Array.isArray(arr) ? arr : [];
  } catch (_) {
    return [];
  }
}

function getNextMensiversaryInfo() {
  const anniv = cleanDate(window.state.settings.Anniversary);
  if (!anniv) return null;
  const parts = anniv.split('-');
  if (parts.length !== 3) return null;
  const annivMonth = Number(parts[1]) - 1;
  const annivDay = Number(parts[2]);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let y = today.getFullYear();
  let m = today.getMonth();
  let maxDay = new Date(y, m + 1, 0).getDate();
  let candidate = new Date(y, m, Math.min(annivDay, maxDay));
  if (candidate < today) {
    m += 1;
    if (m > 11) { m = 0; y += 1; }
    maxDay = new Date(y, m + 1, 0).getDate();
    candidate = new Date(y, m, Math.min(annivDay, maxDay));
  }
  const diffDays = Math.round((candidate - today) / (1000 * 60 * 60 * 24));
  const isYearly = candidate.getMonth() === annivMonth;
  return { date: candidate, diffDays, isYearly, dayNum: annivDay };
}

function renderCalendarHomeSummary() {
  const el = document.getElementById('homeCalendarStatus');
  if (!el) return;
  const info = getNextMensiversaryInfo();
  if (info) {
    if (info.diffDays === 0) {
      el.innerText = info.isYearly ? '🎉 Anniv!' : '💕 Mensiv!';
    } else {
      el.innerText = `${info.isYearly ? '🎉' : '💕'} ${info.diffDays} hr lagi`;
    }
  } else {
    const events = parseCalendarEvents();
    el.innerText = events.length ? `${events.length} jadwal` : 'Momen kita';
  }
}

function buildCalendarDayMap(year, month) {
  // Returns map: 'YYYY-MM-DD' -> { mensiv, anniversary, memories:[], places:[], targets:[], capsules:[], events:[] }
  const map = {};
  const pad2 = n => String(n).padStart(2, '0');
  const ymPrefix = `${year}-${pad2(month + 1)}-`;
  const ensure = (dStr) => {
    if (!map[dStr]) map[dStr] = { mensiv: false, anniversary: false, memories: [], places: [], targets: [], capsules: [], events: [] };
    return map[dStr];
  };

  // 1. Mensiversary / Yearly Anniversary
  const anniv = cleanDate(window.state.settings.Anniversary);
  if (anniv && anniv.split('-').length === 3) {
    const [ay, am, ad] = anniv.split('-').map(Number);
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const dStr = `${ymPrefix}${pad2(Math.min(ad, daysInMonth))}`;
    if (year > ay || (year === ay && (month + 1) >= am)) {
      const slot = ensure(dStr);
      slot.mensiv = true;
      if ((month + 1) === am && year > ay) slot.anniversary = true;
    }
  }

  // 2. Countdown Hari H
  const cdDate = cleanDate(window.state.settings.CountdownDate);
  if (cdDate && cdDate.startsWith(ymPrefix)) {
    ensure(cdDate).targets.push({
      nama: window.state.settings.CountdownTitle || 'Hari Spesial Kita',
      ikon: '💍',
      isCountdown: true
    });
  }

  // 3. Target Deadlines
  (window.state.targets || []).forEach(t => {
    const d = cleanDate(t.deadline);
    if (d && d.startsWith(ymPrefix)) ensure(d).targets.push(t);
  });

  // 4. Places (v28: Mendukung rentang penuh Check-in sampai Check-out untuk Staycation / Multi-Hari!)
  (window.state.places || []).forEach(p => {
    const stay = typeof getPlaceStayData === 'function' ? getPlaceStayData(p.id) : null;
    if (stay && stay.checkIn && stay.checkOut && stay.checkOut > stay.checkIn) {
      const startD = new Date(stay.checkIn + 'T00:00:00');
      const endD = new Date(stay.checkOut + 'T00:00:00');
      if (!isNaN(startD.getTime()) && !isNaN(endD.getTime())) {
        const spanDays = Math.min(31, Math.max(1, Math.round((endD - startD) / (1000 * 60 * 60 * 24))));
        for (let step = 0; step <= spanDays; step++) {
          const cur = new Date(startD.getFullYear(), startD.getMonth(), startD.getDate() + step);
          const curStr = `${cur.getFullYear()}-${pad2(cur.getMonth() + 1)}-${pad2(cur.getDate())}`;
          if (curStr.startsWith(ymPrefix)) {
            const stayRole = step === 0
              ? `🏨 Check-in (${stay.nights} Malam)`
              : (step === spanDays ? '🧳 Check-out' : `🛏️ Menginap Hari ke-${step + 1}`);
            ensure(curStr).places.push({ ...p, _stayDayRole: stayRole, _stayInfo: stay });
          }
        }
        return;
      }
    }
    const d = cleanDate(p.tanggal_kunjungan);
    if (d && d.startsWith(ymPrefix)) ensure(d).places.push(p);
  });

  // 5. Memories
  (window.state.memories || []).forEach(m => {
    const d = cleanDate(m.tanggal);
    if (d && d.startsWith(ymPrefix)) ensure(d).memories.push(m);
  });

  // 6. Time Capsules
  parseTimeCapsules().forEach(c => {
    const d = cleanDate(c.openDate);
    if (d && d.startsWith(ymPrefix)) ensure(d).capsules.push(c);
  });

  // 7. Custom Calendar Events
  parseCalendarEvents().forEach(ev => {
    const d = cleanDate(ev.date);
    if (d && d.startsWith(ymPrefix)) ensure(d).events.push(ev);
  });

  return map;
}

function openCalendarModal() {
  const now = new Date();
  calViewYear = now.getFullYear();
  calViewMonth = now.getMonth();
  calSelectedDate = now.toISOString().slice(0, 10);
  renderCalendarModal();
  const m = document.getElementById('calendarModal');
  m.classList.remove('hidden');
  m.classList.add('flex');
}

function closeCalendarModal() {
  const m = document.getElementById('calendarModal');
  m.classList.add('hidden');
  m.classList.remove('flex');
}

function shiftCalendarMonth(delta) {
  calViewMonth += delta;
  if (calViewMonth < 0) { calViewMonth = 11; calViewYear -= 1; }
  if (calViewMonth > 11) { calViewMonth = 0; calViewYear += 1; }
  renderCalendarModal();
}

function jumpCalendarToday() {
  const now = new Date();
  calViewYear = now.getFullYear();
  calViewMonth = now.getMonth();
  calSelectedDate = now.toISOString().slice(0, 10);
  renderCalendarModal();
}

function selectCalendarDate(dateStr) {
  calSelectedDate = dateStr;
  renderCalendarModal();
}

function renderCalendarModal() {
  const monthNames = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  const labelEl = document.getElementById('calMonthLabel');
  if (labelEl) labelEl.innerText = `${monthNames[calViewMonth]} ${calViewYear}`;

  const pad2 = n => String(n).padStart(2, '0');
  const todayStr = new Date().toISOString().slice(0, 10);
  const firstDow = new Date(calViewYear, calViewMonth, 1).getDay(); // 0=Sun
  const daysInMonth = new Date(calViewYear, calViewMonth + 1, 0).getDate();
  const dayMap = buildCalendarDayMap(calViewYear, calViewMonth);

  const gridEl = document.getElementById('calendarGrid');
  if (gridEl) {
    let cells = '';
    for (let i = 0; i < firstDow; i++) {
      cells += '<div></div>';
    }
    for (let day = 1; day <= daysInMonth; day++) {
      const dStr = `${calViewYear}-${pad2(calViewMonth + 1)}-${pad2(day)}`;
      const info = dayMap[dStr];
      const isToday = dStr === todayStr;
      const isSel = dStr === calSelectedDate;
      const isMensiv = info?.mensiv;

      const dots = [];
      if (info?.mensiv) dots.push('<span class="cal-dot bg-pink-500"></span>');
      if (info?.memories?.length) dots.push('<span class="cal-dot bg-amber-400"></span>');
      if (info?.places?.length || info?.events?.length) dots.push('<span class="cal-dot bg-emerald-500"></span>');
      if (info?.targets?.length || info?.capsules?.length) dots.push('<span class="cal-dot bg-violet-500"></span>');

      cells += `
        <button type="button" onclick="selectCalendarDate('${dStr}')"
          class="cal-day-btn ${isToday ? 'today' : ''} ${isMensiv ? 'mensiv' : ''} ${isSel ? 'selected' : ''}">
          <span>${day}</span>
          <div class="cal-day-dots">${dots.slice(0, 4).join('')}</div>
        </button>`;
    }
    gridEl.innerHTML = cells;
  }

  // Render details for selected date
  const selLabel = document.getElementById('calSelectedDateLabel');
  if (selLabel) selLabel.innerText = formatPrettyDate(calSelectedDate);

  const detailEl = document.getElementById('calDayDetails');
  if (!detailEl) return;

  // Re-build map for calSelectedDate's month if user navigated away from selected date
  const selParts = calSelectedDate.split('-').map(Number);
  const selMap = (selParts.length === 3 && (selParts[0] !== calViewYear || selParts[1] - 1 !== calViewMonth))
    ? buildCalendarDayMap(selParts[0], selParts[1] - 1)
    : dayMap;
  const info = selMap[calSelectedDate];

  const itemsHtml = [];

  if (info?.mensiv) {
    itemsHtml.push(`
      <div class="theme-soft p-2.5 rounded-2xl flex items-center gap-2.5">
        <span class="text-lg">${info.anniversary ? '🎉' : '💕'}</span>
        <div>
          <p class="text-xs font-bold text-strong">${info.anniversary ? 'Hari Anniversary Kita!' : 'Hari Mensiversary Bulanan'}</p>
          <p class="text-[10px] text-muted">Jangan lupa ucapin manis ke pasangan hari ini ✨</p>
        </div>
      </div>`);
  }

  (info?.targets || []).forEach(t => {
    itemsHtml.push(`
      <div class="theme-soft p-2.5 rounded-2xl flex items-center gap-2.5">
        <span class="text-lg">${escapeHtml(t.ikon || '🎯')}</span>
        <div class="min-w-0">
          <p class="text-xs font-bold text-strong truncate">${t.isCountdown ? 'Hari H: ' : 'Deadline Target: '}${escapeHtml(t.nama)}</p>
          <p class="text-[10px] text-accent font-semibold">Target impian kita berdua</p>
        </div>
      </div>`);
  });

  (info?.capsules || []).forEach(c => {
    itemsHtml.push(`
      <div onclick="closeCalendarModal(); openCapsuleModal();" class="theme-soft p-2.5 rounded-2xl flex items-center justify-between gap-2 cursor-pointer active:scale-[0.98] transition">
        <div class="flex items-center gap-2.5 min-w-0">
          <span class="text-lg">💌</span>
          <div class="min-w-0">
            <p class="text-xs font-bold text-strong truncate">Buka Kapsul: ${escapeHtml(c.title)}</p>
            <p class="text-[10px] text-muted">Dari ${escapeHtml(c.author || 'Kita')}</p>
          </div>
        </div>
        <span class="text-[10px] font-bold text-accent shrink-0">Lihat →</span>
      </div>`);
  });

  (info?.places || []).forEach(p => {
    const outfitInfo = typeof getPlaceOutfitData === 'function' ? getPlaceOutfitData(p.id) : null;
    const palMeta = (outfitInfo && typeof getDresscodePaletteMeta === 'function')
      ? getDresscodePaletteMeta(outfitInfo.palette)
      : null;
    const s = window.state.settings || {};
    const p1Name = s.Partner1 || 'Aku';
    const p2Name = s.Partner2 || 'Kamu';
    const hasOutfitDetails = Boolean(
      outfitInfo && (
        (palMeta && palMeta.id !== 'none') ||
        outfitInfo.outfit1 ||
        outfitInfo.outfit2 ||
        (Array.isArray(outfitInfo.items) && outfitInfo.items.length)
      )
    );

    const dotsHtml = (palMeta && palMeta.colors?.length)
      ? `<span class="dresscode-dots ml-1">${palMeta.colors.map(c => `<span class="dresscode-dot" style="background:${c};width:10px;height:10px;"></span>`).join('')}</span>`
      : '';

    const stayInfo = p._stayInfo || (typeof getPlaceStayData === 'function' ? getPlaceStayData(p.id) : null);
    const stayTag = p._stayDayRole || (stayInfo ? `🏨 Staycation (${stayInfo.nights} Malam)` : '');
    const stayRangeLbl = (stayInfo && typeof formatStayDateRangeShort === 'function')
      ? formatStayDateRangeShort(stayInfo.checkIn, stayInfo.checkOut)
      : '';
    const stayTotalLbl = stayInfo && stayInfo.totalCost > 0
      ? `💰 ${formatRp(stayInfo.totalCost)} (~${formatRp(Math.ceil(stayInfo.totalCost / 2))}/org)`
      : '';

    itemsHtml.push(`
      <div onclick="closeCalendarModal(); switchTab('places'); focusPlaceOnMap('${escapeHtml(p.id)}', true);" class="theme-soft p-2.5 rounded-2xl space-y-1.5 cursor-pointer active:scale-[0.98] transition">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2.5 min-w-0">
            <span class="text-lg">${stayInfo ? '🏨' : '🗺️'}</span>
            <div class="min-w-0">
              <p class="text-xs font-bold text-strong truncate">${escapeHtml(p.nama)}</p>
              <p class="text-[10px] text-muted">${stayTag ? escapeHtml(stayTag) : (p.status === 'visited' ? '✓ Sudah Dikunjungi' : '✨ Rencana Jalan-Jalan')}${p.lokasi ? ' • ' + escapeHtml(p.lokasi) : ''}</p>
            </div>
          </div>
          <span class="text-[10px] font-bold text-accent shrink-0">Peta →</span>
        </div>
        ${stayInfo ? `
          <div class="theme-card px-2.5 py-1.5 rounded-xl space-y-0.5 text-[10px]">
            <p class="font-bold text-accent truncate">📅 ${escapeHtml(stayRangeLbl)} • 🕒 ${escapeHtml(stayInfo.checkInTime)}–${escapeHtml(stayInfo.checkOutTime)}</p>
            ${stayInfo.roomType ? `<p class="text-strong truncate">🛏️ ${escapeHtml(stayInfo.roomType)}</p>` : ''}
            ${stayTotalLbl ? `<p class="text-muted truncate">${escapeHtml(stayTotalLbl)}</p>` : ''}
          </div>
        ` : ''}
        ${hasOutfitDetails ? `
          <div class="theme-card px-2.5 py-1.5 rounded-xl space-y-1 text-[10px]">
            ${palMeta && palMeta.id !== 'none' ? `<div class="flex items-center gap-1 font-bold text-accent"><span>👗 Dresscode: ${palMeta.icon} ${escapeHtml(palMeta.label)}</span>${dotsHtml}</div>` : ''}
            ${outfitInfo.outfit1 ? `<p class="text-strong truncate"><b>${escapeHtml(p1Name)}:</b> ${escapeHtml(outfitInfo.outfit1)}</p>` : ''}
            ${outfitInfo.outfit2 ? `<p class="text-strong truncate"><b>${escapeHtml(p2Name)}:</b> ${escapeHtml(outfitInfo.outfit2)}</p>` : ''}
            ${Array.isArray(outfitInfo.items) && outfitInfo.items.length ? `<p class="text-muted truncate">🎒 Bawa: ${outfitInfo.items.map(x => escapeHtml(x)).join(' • ')}</p>` : ''}
          </div>
        ` : ''}
      </div>`);
  });

  (info?.memories || []).forEach(m => {
    const imgUrl = getCachedMediaUrl(m.foto_url);
    itemsHtml.push(`
      <div onclick="closeCalendarModal(); openLightbox('${escapeHtml(m.id)}');" class="theme-soft p-2.5 rounded-2xl flex items-center gap-2.5 cursor-pointer active:scale-[0.98] transition">
        <div class="w-11 h-11 rounded-xl overflow-hidden bg-pink-100 shrink-0 flex items-center justify-center">
          ${imgUrl ? `<img src="${imgUrl}" class="w-full h-full object-cover" alt="Mem">` : '📸'}
        </div>
        <div class="flex-1 min-w-0">
          <p class="text-xs font-bold text-strong truncate">📸 ${escapeHtml(m.judul)}</p>
          <p class="text-[10px] text-muted truncate">${escapeHtml(m.mood || '💖')}${m.lokasi ? ' • ' + escapeHtml(m.lokasi) : ''}</p>
        </div>
        <span class="text-[10px] font-bold text-accent shrink-0">Buka →</span>
      </div>`);
  });

  (info?.events || []).forEach(ev => {
    itemsHtml.push(`
      <div class="theme-soft p-2.5 rounded-2xl flex items-center justify-between gap-2">
        <div class="flex items-center gap-2.5 min-w-0">
          <span class="text-lg">${escapeHtml(ev.icon || '📌')}</span>
          <div class="min-w-0">
            <p class="text-xs font-bold text-strong truncate">${escapeHtml(ev.title)}</p>
            <p class="text-[10px] text-muted truncate">Jadwal oleh ${escapeHtml(ev.author || 'Kita')}</p>
          </div>
        </div>
        <button type="button" onclick="deleteCalendarEvent('${escapeHtml(ev.id)}')" class="text-rose-500 text-xs px-1.5" title="Hapus">✕</button>
      </div>`);
  });

  detailEl.innerHTML = itemsHtml.length
    ? itemsHtml.join('')
    : '<p class="text-[11px] text-muted text-center py-2">Belum ada momen di tanggal ini. Tambahkan jadwal kencan di bawah!</p>';
}

async function addCalendarEvent(e) {
  e.preventDefault();
  const titleEl = document.getElementById('calEventTitleInput');
  const iconEl = document.getElementById('calEventIconSelect');
  const title = titleEl?.value.trim();
  if (!title) return showToast('Tulis nama jadwal dulu ya 📅');

  try {
    const newEv = {
      id: 'ev-' + Date.now() + '-' + Math.random().toString(36).slice(2, 5),
      date: calSelectedDate,
      title,
      icon: iconEl?.value || '💖',
      author: getCurrentActorName()
    };
    await safeMutateJsonSetting('CalendarEvents', (latest) => [...(Array.isArray(latest) ? latest : []), newEv], []);
    if (typeof recordCoupleActivity === 'function') await recordCoupleActivity('calendar', `menambah jadwal "${title}"`);
    if (titleEl) titleEl.value = '';
    renderCalendarModal();
    renderCalendarHomeSummary();
    showToast('Jadwal ditambahkan ke kalender 📅✨');
  } catch (err) {
    showToast('Gagal menambah jadwal: ' + err.message);
  }
}

async function deleteCalendarEvent(id) {
  try {
    const next = parseCalendarEvents().filter(e => e.id !== id);
    await upsertSettingsKeys({ CalendarEvents: JSON.stringify(next) });
    renderCalendarModal();
    renderCalendarHomeSummary();
    showToast('Jadwal dihapus');
  } catch (err) {
    showToast('Gagal menghapus: ' + err.message);
  }
}

// ================= MASTER RENDER HOOK =================

function renderHomeExtras() {
  applyTapeStyle();
  const stickerEl = document.getElementById('loveNoteStickerBadge');
  if (stickerEl) stickerEl.innerText = window.state.settings.NoteSticker || '💌';
  renderLivingChibiBuddy(false);
  renderVinylWidget();
  renderCapsuleHomeSummary();
  renderCalendarHomeSummary();
  renderWishlistPage();
  renderHomeSpotlightUI();
  renderActivityBell();
}



// ============================================================================
// 6. RODA PENENTU SERBAGUNA (CUSTOM SPIN WHEEL v11 — 60FPS HTML5 CANVAS)
// ============================================================================

const SPIN_WHEEL_PRESETS = [
  { id: 'food', label: '🍽️ Makan Apa?', items: ['Bakso / Mie', 'Sushi / Ramen', 'Kafe Kopi', 'Nasi Goreng', 'Ayam Bakar', 'Masak Bareng'] },
  { id: 'activity', label: '🎬 Ngapain?', items: ['Nonton Film', 'Ngopi Sore', 'Jalan Santai', 'Main Game', 'Foto Lucu', 'Kuliner Malam'] },
  { id: 'treat', label: '☕ Siapa Traktir?', dynamic: 'treat' },
  { id: 'wishlist', label: '🗺️ Wishlist Jalan', dynamic: 'wishlist' },
  { id: 'custom', label: '✨ Kustom Kita', dynamic: 'custom' }
];

const SPIN_SLICE_COLORS = [
  '#F9A8D4', '#FDE68A', '#A5F3FC', '#C4B5FD',
  '#FDBA74', '#86EFAC', '#FDA4AF', '#93C5FD',
  '#DDD6FE', '#FCD34D', '#FBCFE8', '#6EE7B7'
];

const spinState = {
  presetId: 'food',
  items: [],
  rotation: 0, // radians
  isSpinning: false,
  rafId: null,
  lastWinner: ''
};

function parseCustomSpinItems() {
  try {
    const arr = JSON.parse(window.state.settings.SpinWheelCustom || '[]');
    if (Array.isArray(arr) && arr.length) return arr.map(x => String(x).trim()).filter(Boolean);
  } catch (_) {}
  return ['Es Kopi Susu', 'Nonton Bioskop', 'Jalan Sore', 'Makan Ramen'];
}

function getPresetSpinItems(presetId) {
  const s = window.state.settings || {};
  const p1 = s.Partner1 || 'Aku';
  const p2 = s.Partner2 || 'Kamu';

  if (presetId === 'treat') {
    return [p1, p2, 'Patungan 50:50', p1, p2, 'Patungan 50:50'];
  }
  if (presetId === 'wishlist') {
    const wl = (window.state.places || []).filter(p => p.status === 'wishlist').map(p => p.nama);
    if (wl.length >= 2) return wl.slice(0, 12);
    const allPl = (window.state.places || []).map(p => p.nama);
    if (allPl.length >= 2) return allPl.slice(0, 12);
    return ['Ngopi Kafe Baru', 'Pantai Sunset', 'Staycation Santai', 'Kuliner Malam'];
  }
  if (presetId === 'custom') {
    return parseCustomSpinItems();
  }
  const found = SPIN_WHEEL_PRESETS.find(p => p.id === presetId);
  return found && Array.isArray(found.items) ? [...found.items] : ['Pilihan 1', 'Pilihan 2'];
}

function openSpinWheelModal(presetId = null) {
  closeQuickAddSheet();
  if (presetId) spinState.presetId = presetId;
  spinState.items = getPresetSpinItems(spinState.presetId);
  spinState.lastWinner = '';

  const resBox = document.getElementById('spinResultBox');
  if (resBox) resBox.classList.add('hidden');

  renderSpinWheelUI();
  const m = document.getElementById('spinWheelModal');
  m.classList.remove('hidden');
  m.classList.add('flex');
  requestAnimationFrame(() => drawSpinWheelCanvas());
}

function closeSpinWheelModal() {
  if (spinState.rafId) {
    cancelAnimationFrame(spinState.rafId);
    spinState.rafId = null;
  }
  spinState.isSpinning = false;
  const m = document.getElementById('spinWheelModal');
  m.classList.add('hidden');
  m.classList.remove('flex');
}

function selectSpinPreset(presetId) {
  if (spinState.isSpinning) return;
  spinState.presetId = presetId;
  spinState.items = getPresetSpinItems(presetId);
  spinState.lastWinner = '';
  document.getElementById('spinResultBox')?.classList.add('hidden');
  renderSpinWheelUI();
  drawSpinWheelCanvas();
}

function renderSpinWheelUI() {
  const presetsWrap = document.getElementById('spinPresetChips');
  if (presetsWrap) {
    presetsWrap.innerHTML = SPIN_WHEEL_PRESETS.map(p => `
      <button type="button" onclick="selectSpinPreset('${p.id}')"
        class="cat-chip ${spinState.presetId === p.id ? 'active' : ''} text-[10px] font-bold px-3 py-1.5 rounded-full active:scale-95">
        ${p.label}
      </button>
    `).join('');
  }

  const itemsWrap = document.getElementById('spinItemsList');
  if (itemsWrap) {
    itemsWrap.innerHTML = spinState.items.map((txt, idx) => `
      <span class="spin-option-pill">
        <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:${SPIN_SLICE_COLORS[idx % SPIN_SLICE_COLORS.length]}"></span>
        <span class="max-w-[115px] truncate">${escapeHtml(txt)}</span>
        <button type="button" onclick="removeSpinItem(${idx})" class="text-muted hover:text-rose-500 font-bold leading-none ml-0.5" title="Hapus">×</button>
      </span>
    `).join('');
  }

  const centerBtn = document.getElementById('btnSpinWheelCenter');
  const mainBtn = document.getElementById('btnSpinWheelMain');
  if (centerBtn) centerBtn.disabled = spinState.isSpinning;
  if (mainBtn) {
    mainBtn.disabled = spinState.isSpinning;
    mainBtn.innerText = spinState.isSpinning ? '🎡 Sedang Berputar...' : '🎡 Putar Roda Sekarang!';
  }
}

async function persistSpinCustomIfNeeded() {
  if (spinState.presetId !== 'custom') return;
  try {
    await upsertSettingsKeys({ SpinWheelCustom: JSON.stringify(spinState.items) });
  } catch (_) {}
}

async function addSpinItem(e) {
  if (e) e.preventDefault();
  if (spinState.isSpinning) return;
  const input = document.getElementById('spinNewItemInput');
  const val = input?.value.trim();
  if (!val) return showToast('Tulis pilihan dulu ya 🎡');
  if (spinState.items.length >= 12) return showToast('Maksimal 12 pilihan agar tulisan tetap terbaca ✨');

  spinState.items.push(val);
  if (input) input.value = '';

  // Jika user menambahkan item di preset lain, otomatis simpan ke Kustom Kita jika sedang di tab custom
  await persistSpinCustomIfNeeded();
  renderSpinWheelUI();
  drawSpinWheelCanvas();
}

async function removeSpinItem(index) {
  if (spinState.isSpinning) return;
  if (spinState.items.length <= 2) {
    return showToast('Minimal harus ada 2 pilihan di roda ya 🎡');
  }
  spinState.items.splice(index, 1);
  await persistSpinCustomIfNeeded();
  renderSpinWheelUI();
  drawSpinWheelCanvas();
}

async function saveCurrentSpinAsCustom() {
  if (spinState.isSpinning) return;
  try {
    await upsertSettingsKeys({ SpinWheelCustom: JSON.stringify(spinState.items) });
    spinState.presetId = 'custom';
    renderSpinWheelUI();
    showToast('Daftar roda tersimpan ke Kustom Kita ✨');
  } catch (err) {
    showToast('Gagal menyimpan daftar: ' + err.message);
  }
}

function drawSpinWheelCanvas() {
  const canvas = document.getElementById('spinWheelCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const size = 600;
  if (canvas.width !== size || canvas.height !== size) {
    canvas.width = size;
    canvas.height = size;
  }

  const cx = size / 2;
  const cy = size / 2;
  const radius = size / 2 - 8;
  const items = spinState.items.length ? spinState.items : ['Pilihan 1', 'Pilihan 2'];
  const n = items.length;
  const sliceAngle = (Math.PI * 2) / n;

  ctx.clearRect(0, 0, size, size);

  for (let i = 0; i < n; i++) {
    const startA = spinState.rotation + i * sliceAngle;
    const endA = startA + sliceAngle;

    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, startA, endA);
    ctx.closePath();
    ctx.fillStyle = SPIN_SLICE_COLORS[i % SPIN_SLICE_COLORS.length];
    ctx.fill();

    ctx.lineWidth = 4;
    ctx.strokeStyle = '#FFFFFF';
    ctx.stroke();

    // Label teks radial
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(startA + sliceAngle / 2);
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#3B182C';
    const fontSize = n > 8 ? 22 : (n > 5 ? 26 : 30);
    ctx.font = `700 ${fontSize}px "Plus Jakarta Sans", sans-serif`;
    const rawLabel = String(items[i] || '');
    const maxChars = n > 8 ? 11 : 13;
    const label = rawLabel.length > maxChars ? rawLabel.slice(0, maxChars - 1) + '…' : rawLabel;
    ctx.fillText(label, radius - 26, 0);
    ctx.restore();
  }

  // Soft gloss highlight ring
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.lineWidth = 8;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
  ctx.stroke();
}

function spinTheWheel() {
  if (spinState.isSpinning) return;
  if (spinState.items.length < 2) return showToast('Tambahkan minimal 2 pilihan dulu ya!');

  spinState.isSpinning = true;
  document.getElementById('spinResultBox')?.classList.add('hidden');
  renderSpinWheelUI();

  const startRot = spinState.rotation;
  const extraSpins = 5 + Math.random() * 3; // 5 to 8 full spins
  const randomOffset = Math.random() * Math.PI * 2;
  const totalDelta = extraSpins * Math.PI * 2 + randomOffset;
  const duration = 3400; // ms
  const startTime = performance.now();

  const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);

  const step = (now) => {
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / duration);
    spinState.rotation = startRot + totalDelta * easeOutQuart(progress);
    drawSpinWheelCanvas();

    if (progress < 1) {
      spinState.rafId = requestAnimationFrame(step);
    } else {
      spinState.isSpinning = false;
      spinState.rafId = null;
      // Normalisasi rotasi agar tidak membesar terus
      spinState.rotation = ((spinState.rotation % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      drawSpinWheelCanvas();

      // Hitung slice tepat di bawah jarum atas (-PI/2)
      const n = spinState.items.length;
      const sliceAngle = (Math.PI * 2) / n;
      const pointerAngle = ((-Math.PI / 2 - spinState.rotation) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
      const winIndex = Math.floor(pointerAngle / sliceAngle) % n;
      const winner = spinState.items[winIndex] || spinState.items[0];
      spinState.lastWinner = winner;

      const resBox = document.getElementById('spinResultBox');
      const resText = document.getElementById('spinWinnerText');
      if (resText) resText.innerText = winner;
      if (resBox) resBox.classList.remove('hidden');

      renderSpinWheelUI();
      triggerHeartBurst(['🎡', '🎉', '✨', '💖']);
    }
  };

  spinState.rafId = requestAnimationFrame(step);
}

function shareSpinWinnerWA() {
  if (!spinState.lastWinner) return;
  const preset = SPIN_WHEEL_PRESETS.find(p => p.id === spinState.presetId);
  const title = window.state.settings.AppTitle || 'Our Future';
  const text = `🎡 *Hasil Roda Penentu (${preset?.label || 'Pilihan Kita'})*\n\nTakdir memilih: *${spinState.lastWinner}* ✨\n\n— ${title} 💖`;
  window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
}



// ============================================================================
// 7. WISHLIST ESTETIK BERDUA (BUCKET LIST & WISH TO BUY v12)
// ============================================================================

const WISHLIST_CATEGORIES = [
  { id: 'all', label: 'Semua', icon: '✨' },
  { id: 'do', label: 'Mau Lakuin', icon: '🎯' },
  { id: 'buy', label: 'Mau Beli', icon: '🛍️' },
  { id: 'watch', label: 'Mau Tonton', icon: '🎬' },
  { id: 'try', label: 'Mau Coba', icon: '🍜' },
  { id: 'other', label: 'Lainnya', icon: '🎁' }
];

const WISHLIST_PRIORITIES = {
  high: { label: '🔥 Pengen Banget', cls: 'bg-rose-500/15 text-rose-500', cardCls: 'prio-high' },
  medium: { label: '💖 Santai', cls: 'theme-badge', cardCls: 'prio-medium' },
  low: { label: '✨ Suatu Hari', cls: 'bg-violet-500/15 text-violet-500', cardCls: 'prio-low' }
};

const QUICK_WISHLIST_IDEAS = [
  { title: 'Masak ramen tengah malam bareng', cat: 'do', prio: 'high' },
  { title: 'Foto studio / photobox couple', cat: 'do', prio: 'high' },
  { title: 'Nonton maraton film favorit', cat: 'watch', prio: 'medium' },
  { title: 'Beli barang couple lucu', cat: 'buy', prio: 'medium' },
  { title: 'Coba kafe dessert viral', cat: 'try', prio: 'medium' }
];

const WISHLIST_REACTIONS = [
  '😍 Gas!',
  '💖 Setuju',
  '🔥 Pengen Juga',
  '💸 Nabung Dulu',
  '😂 Lucu'
];

let wlStatusFilter = 'all'; // 'all' | 'pending' | 'done'
let wlCatFilter = 'all';
let wlPickedRandomId = null;
let openReactionPickerWlId = null;

function buildWishlistReactionChipsHTML(item, compact = false) {
  const rx = (item && item.reactions && typeof item.reactions === 'object') ? item.reactions : {};
  const mySlot = getCurrentActorSlot();
  const chips = [];
  ['1', '2'].forEach(slot => {
    const val = String(rx[slot] || '').trim();
    if (!val) return;
    const av = getPartnerAvatarUrl(slot);
    const pName = getPartnerNameBySlot(slot);
    chips.push(`
      <span onclick="event.stopPropagation(); toggleWishlistReactionPicker('${escapeHtml(item.id)}')"
        class="wl-reaction-badge ${slot === mySlot ? 'mine' : ''}"
        title="Reaksi ${escapeHtml(pName)}: ${escapeHtml(val)}">
        <img src="${escapeHtml(av)}" alt="${escapeHtml(pName)}" onerror="this.src='./assets/chibi/chibi-0.png'">
        <span>${escapeHtml(val)}</span>
      </span>`);
  });
  if (!compact) {
    const myRx = String(rx[mySlot] || '').trim();
    chips.push(`
      <button type="button" onclick="toggleWishlistReactionPicker('${escapeHtml(item.id)}')"
        class="wl-react-trigger" title="Beri reaksi ke pasangan">
        ${myRx ? '😊 Ubah' : '😊+ Reaksi'}
      </button>`);
  }
  return chips.length ? `<div class="flex flex-wrap items-center gap-1 pt-0.5">${chips.join('')}</div>` : '';
}

function toggleWishlistReactionPicker(itemId) {
  openReactionPickerWlId = (openReactionPickerWlId === itemId) ? null : itemId;
  renderWishlistPage();
}

async function setWishlistReaction(itemId, reactionText) {
  const mySlot = getCurrentActorSlot();
  let targetTitle = '';
  let finalReaction = '';

  try {
    await safeMutateJsonSetting('CoupleWishlist', (latest) => {
      const list = Array.isArray(latest) ? [...latest] : [];
      const found = list.find(x => x && x.id === itemId);
      if (!found) return list;
      targetTitle = found.title || 'wishlist';
      if (!found.reactions || typeof found.reactions !== 'object') {
        found.reactions = {};
      }
      if (found.reactions[mySlot] === reactionText) {
        delete found.reactions[mySlot];
        finalReaction = '';
      } else {
        found.reactions[mySlot] = reactionText;
        finalReaction = reactionText;
      }
      return list;
    }, []);

    openReactionPickerWlId = null;
    renderWishlistPage();

    if (finalReaction) {
      if (typeof playAppSound === 'function') playAppSound('react');
      const leadEmoji = finalReaction.split(' ')[0] || '💖';
      triggerHeartBurst([leadEmoji, '💖', '✨']);
      showToast(`Reaksi "${finalReaction}" dikirim! ✨`);
      if (typeof recordCoupleActivity === 'function') {
        await recordCoupleActivity('wishlist', `bereaksi ${finalReaction} di wishlist "${targetTitle}"`);
      }
    } else {
      showToast('Reaksi dihapus');
    }
  } catch (err) {
    showToast('Gagal menyimpan reaksi: ' + (err.message || 'Cek koneksi'));
  }
}

function parseCoupleWishlist() {
  try {
    const arr = JSON.parse(window.state.settings.CoupleWishlist || '[]');
    return Array.isArray(arr) ? arr : [];
  } catch (_) {
    return [];
  }
}

function getWishlistCatMeta(catId) {
  return WISHLIST_CATEGORIES.find(c => c.id === catId) || WISHLIST_CATEGORIES[WISHLIST_CATEGORIES.length - 1];
}

// ================= BERANDA SOROTAN KITA (GAYA 1 — 4 TAB MINI) =================

let homeSpotlightTab = 'wishlist'; // 'wishlist' | 'targets' | 'places' | 'memories'

function switchHomeSpotlight(sub) {
  homeSpotlightTab = sub;
  renderHomeSpotlightUI();
  renderActivityBell();
}

function goHomeSpotlightTab() {
  const map = { wishlist: 'wishlist', targets: 'finance', places: 'places', memories: 'memories' };
  switchTab(map[homeSpotlightTab] || 'wishlist');
}

function renderHomeSpotlightUI() {
  const subs = ['wishlist', 'targets', 'places', 'memories'];
  subs.forEach(s => {
    document.getElementById(`btnSpot_${s}`)?.classList.toggle('active', s === homeSpotlightTab);
    document.getElementById(`homeSpot_${s}`)?.classList.toggle('hidden', s !== homeSpotlightTab);
  });

  const linkBtn = document.getElementById('homeSpotAllBtn');
  if (linkBtn) {
    const labels = {
      wishlist: 'Semua Wishlist →',
      targets: 'Semua Impian →',
      places: 'Semua Destinasi →',
      memories: 'Album Foto →'
    };
    linkBtn.innerText = labels[homeSpotlightTab] || 'Semua →';
  }

  renderHomePriorityWishlist();
}

const WISHLIST_PAPER_STYLES = [
  { id: 'cream', label: 'Krem', color: '#FFFBF0' },
  { id: 'pink', label: 'Pink', color: '#FFE4EE' },
  { id: 'blue', label: 'Biru', color: '#E6F0FF' }
];

const DIARY_CAT_PILL_STYLE = {
  buy: 'background:#FCE7F3; color:#BE185D;',
  do: 'background:#FEF3C7; color:#B45309;',
  watch: 'background:#E0E7FF; color:#4338CA;',
  try: 'background:#DCFCE7; color:#15803D;',
  other: 'background:#F3E8FF; color:#7E22CE;'
};

const LOCAL_WISHLIST_PAPER_KEY = 'ourFutureLocalWishlistPaper';

function getCurrentWishlistPaper() {
  const local = localStorage.getItem(LOCAL_WISHLIST_PAPER_KEY);
  if (local && WISHLIST_PAPER_STYLES.some(p => p.id === local)) return local;
  const saved = window.state.settings.WishlistPaper || 'cream';
  return WISHLIST_PAPER_STYLES.some(p => p.id === saved) ? saved : 'cream';
}

function setWishlistPaper(paperId) {
  if (!WISHLIST_PAPER_STYLES.some(p => p.id === paperId)) return;
  localStorage.setItem(LOCAL_WISHLIST_PAPER_KEY, paperId);
  window.state.settings.WishlistPaper = paperId;
  renderWishlistPage();
}

function renderHomePriorityWishlist() {
  const wrap = document.getElementById('homePriorityWishlist');
  if (!wrap) return;

  const list = parseCoupleWishlist();
  const prioRank = { high: 0, medium: 1, low: 2 };
  const pendingTop = list
    .filter(x => !x.done)
    .sort((a, b) => {
      const pa = prioRank[a.priority] ?? 1;
      const pb = prioRank[b.priority] ?? 1;
      if (pa !== pb) return pa - pb;
      return String(b.createdAt || '').localeCompare(String(a.createdAt || ''));
    })
    .slice(0, 2);

  if (!pendingTop.length) {
    const allDone = list.length > 0;
    wrap.innerHTML = `
      <div onclick="switchTab('wishlist')" class="home-diary-mini p-4 text-center space-y-1 cursor-pointer active:scale-[0.98] transition">
        <div class="text-2xl">${allDone ? '🎉💖' : '📖✨'}</div>
        <p class="font-handwriting text-xl font-bold leading-tight">${allDone ? `Semua ${list.length} catatan impian terwujud!` : 'Buku Catatan Impian Masih Kosong'}</p>
        <p class="text-[11px] opacity-75">${allDone ? 'Ketuk untuk tulis keinginan manis berikutnya!' : 'Ketuk untuk tulis wishlist seru berdua!'}</p>
      </div>`;
    return;
  }

  wrap.innerHTML = pendingTop.map(item => {
    const catMeta = getWishlistCatMeta(item.cat);
    const pillStyle = DIARY_CAT_PILL_STYLE[item.cat] || DIARY_CAT_PILL_STYLE.other;
    const safeId = escapeHtml(item.id);
    return `
      <div class="home-diary-mini flex items-center gap-3">
        <button type="button" onclick="toggleWishlistDone('${safeId}')" class="diary-heart-btn" title="Tandai Terwujud">♡</button>
        <div onclick="switchTab('wishlist')" class="flex-1 min-w-0 cursor-pointer space-y-0.5">
          <div class="flex flex-wrap items-center gap-1">
            <span class="text-[9px] font-bold px-2 py-0.5 rounded-full" style="${pillStyle}">${catMeta.icon} ${catMeta.label}</span>
            ${item.priority === 'high' ? '<span class="text-[9px] font-bold px-2 py-0.5 rounded-full" style="background:#FFE4E6;color:#E11D48;">🔥 Pengen Banget</span>' : ''}
          </div>
          <p class="diary-item-title truncate">${escapeHtml(item.title)}</p>
          ${item.price > 0 ? `<p class="text-[10px] font-bold" style="color:#C2410C;">💰 ${formatRp(item.price)}</p>` : (item.note ? `<p class="text-[10px] italic truncate" style="color:#8C5A70;">"${escapeHtml(item.note)}"</p>` : '')}
          ${buildWishlistReactionChipsHTML(item, true)}
        </div>
        <button type="button" onclick="switchTab('wishlist')" class="text-xs font-bold shrink-0 px-1" style="color:#DB2777;">→</button>
      </div>`;
  }).join('');
}

function renderWishlistHomeSummary() {
  renderHomePriorityWishlist();
}

function openWishlistModal() {
  closeQuickAddSheet();
  switchTab('wishlist');
}

function closeWishlistModal() {}

function setWishlistStatusFilter(st) {
  wlStatusFilter = st;
  renderWishlistPage();
}

function setWishlistCatFilter(cat) {
  wlCatFilter = cat;
  renderWishlistPage();
}

function renderWishlistPage() {
  const all = parseCoupleWishlist();
  const s = window.state.settings || {};
  const p1 = s.Partner1 || 'Aku';
  const p2 = s.Partner2 || 'Kamu';

  const total = all.length;
  const doneList = all.filter(x => x.done);
  const pendingList = all.filter(x => !x.done);
  const doneCnt = doneList.length;
  const pct = total > 0 ? Math.round((doneCnt / total) * 100) : 0;
  const estPendingPrice = pendingList.reduce((sum, x) => sum + Number(x.price || 0), 0);

  const fmtCompact = (n) => {
    if (typeof formatCompactRp === 'function') return formatCompactRp(n);
    if (n >= 1000000) return `Rp ${(n / 1000000).toFixed(1).replace('.', ',')}jt`;
    if (n >= 1000) return `Rp ${Math.round(n / 1000)}rb`;
    return `Rp ${n}`;
  };

  const setText = (id, val) => { const el = document.getElementById(id); if (el) el.innerText = val; };
  setText('wlCoupleLabel', `${p1} & ${p2} • Buku Impian Kecil`);

  const progText = document.getElementById('wlProgressText');
  const progPct = document.getElementById('wlProgressPct');
  const progBar = document.getElementById('wlProgressBar');
  if (progText) {
    const estPart = estPendingPrice > 0 ? ` • Est. ${fmtCompact(estPendingPrice)}` : '';
    progText.innerText = total ? `${doneCnt} dari ${total} terwujud${estPart}` : 'Yuk tulis impian kecil pertama kita!';
  }
  if (progPct) progPct.innerText = `${pct}%`;
  if (progBar) progBar.style.width = `${pct}%`;

  // Status filter pills
  ['all', 'pending', 'done'].forEach(st => {
    document.getElementById(`wlStatus_${st}`)?.classList.toggle('active', wlStatusFilter === st);
  });

  // Category filter chips
  const catWrap = document.getElementById('wlCategoryChips');
  if (catWrap) {
    catWrap.innerHTML = WISHLIST_CATEGORIES.map(c => `
      <button type="button" onclick="setWishlistCatFilter('${c.id}')"
        class="cat-chip ${wlCatFilter === c.id ? 'active' : ''} text-[11px] font-bold px-3.5 py-1.5 rounded-full active:scale-95">
        ${c.icon} ${c.label}
      </button>
    `).join('');
  }

  // Filter & sort
  const prioRank = { high: 0, medium: 1, low: 2 };
  const filtered = all
    .filter(item => {
      if (wlStatusFilter === 'pending' && item.done) return false;
      if (wlStatusFilter === 'done' && !item.done) return false;
      if (wlCatFilter !== 'all' && item.cat !== wlCatFilter) return false;
      return true;
    })
    .sort((a, b) => {
      if (Boolean(a.done) !== Boolean(b.done)) return a.done ? 1 : -1;
      const pa = prioRank[a.priority] ?? 1;
      const pb = prioRank[b.priority] ?? 1;
      if (pa !== pb) return pa - pb;
      return String(b.createdAt || '').localeCompare(String(a.createdAt || ''));
    });

  const stageEl = document.getElementById('wishlistItemsList');
  if (stageEl) {
    const paperStyle = getCurrentWishlistPaper();
    const chibiUrl = typeof getChibiUrlForDigit === 'function' ? getChibiUrlForDigit('4') : './assets/chibi/chibi-4.png';

    const paperDotsHtml = WISHLIST_PAPER_STYLES.map(ps => `
      <button type="button" onclick="setWishlistPaper('${ps.id}')"
        class="diary-paper-dot ${paperStyle === ps.id ? 'active' : ''}"
        style="background:${ps.color};" title="Kertas ${ps.label}"></button>
    `).join('');

    let rowsHtml = '';
    if (!filtered.length) {
      rowsHtml = `
        <div class="py-5 text-center space-y-3">
          <div class="text-3xl">📖✨</div>
          <div class="space-y-1">
            <p class="font-handwriting text-2xl font-bold" style="color:#831843;">${total ? 'Belum ada catatan di filter ini' : 'Halaman buku masih kosong!'}</p>
            <p class="text-[11px] leading-relaxed" style="color:#8C5A70;">Tulis hal seru yang mau dilakukan, barang impian, tontonan, atau makanan yang pengen dicoba bareng!</p>
          </div>
          ${!total ? `
            <div class="flex flex-wrap justify-center gap-1.5 pt-1">
              ${QUICK_WISHLIST_IDEAS.map(idea => `
                <button type="button" onclick="quickAddWishlistIdea('${escapeHtml(idea.title)}', '${idea.cat}', '${idea.prio}')"
                  class="text-[10px] font-bold px-3 py-1.5 rounded-full active:scale-95 transition"
                  style="background:#FCE7F3; color:#9D174D;">
                  + ${escapeHtml(idea.title)}
                </button>
              `).join('')}
            </div>
          ` : ''}
        </div>`;
    } else {
      rowsHtml = filtered.map(item => {
        const catMeta = getWishlistCatMeta(item.cat);
        const pillStyle = DIARY_CAT_PILL_STYLE[item.cat] || DIARY_CAT_PILL_STYLE.other;
        const safeId = escapeHtml(item.id);
        const hasLink = item.link && /^https?:\/\//i.test(item.link);
        const isHighlighted = wlPickedRandomId === item.id;

        return `
          <div class="diary-row ${isHighlighted ? 'highlighted' : ''}">
            <div class="flex items-start gap-2.5">
              <button type="button" onclick="toggleWishlistDone('${safeId}')"
                class="diary-heart-btn ${item.done ? 'checked' : ''} mt-0.5"
                title="${item.done ? 'Tandai Belum' : 'Tandai Terwujud'}">
                ${item.done ? '♥' : '♡'}
              </button>

              <div class="flex-1 min-w-0 space-y-1">
                <div class="flex flex-wrap items-center gap-1">
                  <span class="text-[9px] font-bold px-2 py-0.5 rounded-full" style="${pillStyle}">${catMeta.icon} ${catMeta.label}</span>
                  ${!item.done && item.priority === 'high' ? '<span class="text-[9px] font-bold px-2 py-0.5 rounded-full" style="background:#FFE4E6;color:#E11D48;">🔥 Pengen Banget</span>' : ''}
                  ${item.price > 0 ? `<span class="text-[9px] font-bold px-2 py-0.5 rounded-full" style="background:#FFF5E6;color:#C2410C;border:1px solid #FDBA74;">${formatRp(item.price)}</span>` : ''}
                  ${item.done ? '<span class="diary-done-stamp">TERWUJUD ✓</span>' : ''}
                </div>

                <div>
                  <h4 class="diary-item-title ${item.done ? 'done-text' : ''} break-words">${escapeHtml(item.title)}</h4>
                </div>

                ${item.note ? `<p class="text-[11px] italic leading-snug break-words" style="color:#8C5A70;">"${escapeHtml(item.note)}"</p>` : ''}

                ${buildWishlistReactionChipsHTML(item, false)}

                ${openReactionPickerWlId === item.id ? (() => {
                  const myRx = String(item.reactions?.[getCurrentActorSlot()] || '');
                  return `
                    <div class="wl-reaction-tray">
                      ${WISHLIST_REACTIONS.map(r => `
                        <button type="button" onclick="setWishlistReaction('${safeId}', '${escapeHtml(r)}')"
                          class="wl-reaction-choice ${myRx === r ? 'active' : ''}">${escapeHtml(r)}</button>
                      `).join('')}
                    </div>`;
                })() : ''}

                <div class="flex flex-wrap items-center justify-between gap-1.5 pt-1">
                  <span class="text-[9.5px]" style="color:#A77A8D;">
                    ${item.done && item.doneDate ? `🎉 terwujud ${formatPrettyDate(item.doneDate)}` : (item.author ? `ditulis ${escapeHtml(item.author)}` : '')}
                  </span>
                  <div class="flex items-center gap-1">
                    ${hasLink ? `<a href="${escapeHtml(item.link)}" target="_blank" rel="noopener" class="text-[9.5px] font-bold px-2 py-0.5 rounded-lg" style="background:#DB2777;color:#FFFFFF;">🔗 Link</a>` : ''}
                    <button type="button" onclick="shareWishlistItemWA('${safeId}')" class="text-[9.5px] font-bold px-2 py-0.5 rounded-lg" style="background:#FCE7F3;color:#9D174D;">WA</button>
                    <button type="button" onclick="openWishlistFormModal('${safeId}')" class="text-[9.5px] font-bold px-2 py-0.5 rounded-lg" style="background:#FCE7F3;color:#9D174D;" title="Edit">✏️</button>
                    <button type="button" onclick="deleteWishlistItem('${safeId}')" class="text-[9.5px] font-bold px-2 py-0.5 rounded-lg" style="background:#FFE4E6;color:#E11D48;" title="Hapus">🗑️</button>
                  </div>
                </div>
              </div>
            </div>
          </div>`;
      }).join('');
    }

    stageEl.innerHTML = `
      <div class="diary-wrapper">
        <div class="diary-washi-tape"></div>
        <img src="${chibiUrl}" class="diary-chibi-peek" alt="Chibi" onerror="this.style.display='none'">

        <div class="diary-paper paper-${paperStyle}">
          <div class="diary-spiral-rail"></div>

          <div class="pb-2.5 mb-1 pr-14" style="border-bottom: 1.5px dashed rgba(219, 39, 119, 0.24);">
            <h3 class="font-serif-romantic italic text-base font-bold leading-snug" style="color:#831843;">Catatan Impian ${escapeHtml(p1)} &amp; ${escapeHtml(p2)}</h3>
            <div class="flex items-center justify-between gap-2 mt-1">
              <p class="text-[10px]" style="color:#A0647E;">Ketuk ♡ kalau sudah terwujud bareng!</p>
              <div class="flex items-center gap-1.5 shrink-0">${paperDotsHtml}</div>
            </div>
          </div>

          <div>${rowsHtml}</div>

          <p class="text-center text-[10px] italic mt-3 pt-1" style="color:#B47D95;">~ setiap hal kecil terasa indah kalau dilakukan berdua ~</p>
        </div>

        <div class="diary-stack-1"></div>
        <div class="diary-stack-2"></div>
      </div>`;
  }

  renderHomePriorityWishlist();
}

function renderWishlistModal() {
  renderWishlistPage();
}

function quickAddWishlistIdea(title, cat, prio) {
  openWishlistFormModal();
  document.getElementById('wlTitleInput').value = title;
  document.getElementById('wlCatInput').value = cat;
  document.getElementById('wlPrioInput').value = prio;
}

function openWishlistFormModal(editId = '') {
  closeQuickAddSheet();
  document.getElementById('wishlistForm').reset();
  document.getElementById('wlEditId').value = editId;

  if (editId) {
    const item = parseCoupleWishlist().find(x => x.id === editId);
    if (!item) return;
    document.getElementById('wlFormTitle').innerText = 'Edit Wishlist ✏️';
    document.getElementById('wlTitleInput').value = item.title || '';
    document.getElementById('wlCatInput').value = item.cat || 'do';
    document.getElementById('wlPrioInput').value = item.priority || 'medium';
    document.getElementById('wlPriceInput').value = item.price ? Number(item.price).toLocaleString('id-ID') : '';
    document.getElementById('wlLinkInput').value = item.link || '';
    document.getElementById('wlNoteInput').value = item.note || '';
  } else {
    document.getElementById('wlFormTitle').innerText = 'Tambah Wishlist Baru ✨';
    document.getElementById('wlCatInput').value = wlCatFilter !== 'all' ? wlCatFilter : 'do';
    document.getElementById('wlPrioInput').value = 'medium';
  }

  const m = document.getElementById('wishlistFormModal');
  m.classList.remove('hidden');
  m.classList.add('flex');
  setTimeout(() => document.getElementById('wlTitleInput')?.focus(), 100);
}

function closeWishlistFormModal() {
  const m = document.getElementById('wishlistFormModal');
  m.classList.add('hidden');
  m.classList.remove('flex');
}

async function saveWishlistItem(e) {
  e.preventDefault();
  const editId = document.getElementById('wlEditId').value;
  const title = document.getElementById('wlTitleInput').value.trim();
  if (!title) return showToast('Tulis nama wishlist dulu ya ✨');

  const btn = document.getElementById('btnSaveWishlist');
  btn.disabled = true;
  btn.innerText = 'Menyimpan...';

  try {
    const payload = {
      title,
      cat: document.getElementById('wlCatInput').value || 'do',
      priority: document.getElementById('wlPrioInput').value || 'medium',
      price: parseCurrency(document.getElementById('wlPriceInput').value),
      link: document.getElementById('wlLinkInput').value.trim(),
      note: document.getElementById('wlNoteInput').value.trim()
    };

    await safeMutateJsonSetting('CoupleWishlist', (latest) => {
      const list = Array.isArray(latest) ? [...latest] : [];
      if (editId) {
        const idx = list.findIndex(x => x.id === editId);
        if (idx >= 0) list[idx] = { ...list[idx], ...payload };
      } else {
        list.unshift({
          id: 'wl-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
          ...payload,
          done: false,
          doneDate: '',
          author: getCurrentActorName(),
          createdAt: new Date().toISOString()
        });
      }
      return list;
    }, []);
    if (typeof recordCoupleActivity === 'function') await recordCoupleActivity('wishlist', `${editId ? 'mengubah' : 'menambah'} wishlist "${title}"`);
    closeWishlistFormModal();
    renderWishlistModal();
    renderWishlistHomeSummary();
    if (!editId) triggerHeartBurst(['✨', '💖', '🛍️', '🎯']);
    showToast(editId ? 'Wishlist diperbarui ✨' : 'Masuk papan Wishlist kita! ✨');
  } catch (err) {
    showToast('Gagal menyimpan wishlist: ' + err.message);
  } finally {
    btn.disabled = false;
    btn.innerText = 'Simpan Wishlist ✨';
  }
}

async function toggleWishlistDone(id) {
  const curList = parseCoupleWishlist();
  const curItem = curList.find(x => x.id === id);
  if (!curItem) return;
  const nextDone = !curItem.done;
  const item = { ...curItem, done: nextDone, doneDate: nextDone ? new Date().toISOString().slice(0, 10) : '' };

  try {
    await safeMutateJsonSetting('CoupleWishlist', (latest) => {
      const list = Array.isArray(latest) ? [...latest] : [];
      const found = list.find(x => x.id === id);
      if (found) {
        found.done = nextDone;
        found.doneDate = item.doneDate;
      }
      return list;
    }, []);
    if (typeof recordCoupleActivity === 'function') await recordCoupleActivity('wishlist', `${item.done ? 'mencentang terwujud' : 'membuka centang'} wishlist "${item.title}"`);
    renderWishlistModal();
    renderWishlistHomeSummary();
    if (item.done) {
      if (typeof playAppSound === 'function') playAppSound('success');
      triggerHeartBurst(['🎉', '✅', '💖', '✨']);
      showToast(`Yeay! "${item.title}" terwujud! 🎉`);
    } else {
      showToast('Dikembalikan ke daftar belum terwujud');
    }
  } catch (err) {
    showToast('Gagal memperbarui wishlist: ' + err.message);
  }
}

async function deleteWishlistItem(id) {
  const list = parseCoupleWishlist();
  const item = list.find(x => x.id === id);
  if (!confirm(`Hapus wishlist "${item?.title || 'ini'}"?`)) return;
  try {
    await safeMutateJsonSetting('CoupleWishlist', (latest) => (Array.isArray(latest) ? latest : []).filter(x => x.id !== id), []);
    if (wlPickedRandomId === id) {
      wlPickedRandomId = null;
      document.getElementById('wlRandomBanner')?.classList.add('hidden');
    }
    renderWishlistModal();
    renderWishlistHomeSummary();
    showToast('Wishlist dihapus');
  } catch (err) {
    showToast('Gagal menghapus: ' + err.message);
  }
}

function pickRandomWishlist() {
  const pending = parseCoupleWishlist().filter(x => !x.done && (wlCatFilter === 'all' || x.cat === wlCatFilter));
  if (!pending.length) {
    return showToast('Tidak ada wishlist yang belum terwujud di kategori ini ✨');
  }
  const chosen = pending[Math.floor(Math.random() * pending.length)];
  wlPickedRandomId = chosen.id;
  wlStatusFilter = 'all';

  const banner = document.getElementById('wlRandomBanner');
  const textEl = document.getElementById('wlRandomText');
  const catMeta = getWishlistCatMeta(chosen.cat);
  if (textEl) textEl.innerText = `${catMeta.icon} ${chosen.title}`;
  if (banner) banner.classList.remove('hidden');

  renderWishlistModal();
  triggerHeartBurst(['🎲', '✨', '💖', catMeta.icon]);
}

function shareWishlistItemWA(id) {
  const item = parseCoupleWishlist().find(x => x.id === id);
  if (!item) return;
  const catMeta = getWishlistCatMeta(item.cat);
  const title = window.state.settings.AppTitle || 'Our Future';
  const lines = [
    `✨ *Wishlist ${title}*`,
    `${catMeta.icon} *${item.title}*`
  ];
  if (item.price > 0) lines.push(`💰 Estimasi: ${formatRp(item.price)}`);
  if (item.note) lines.push(`📝 Catatan: "${item.note}"`);
  if (item.link) lines.push(`🔗 Link: ${item.link}`);
  lines.push(item.done ? '✅ Status: Sudah terwujud! 🎉' : '💖 Yuk kita wujudkan bareng!');
  window.open(`https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`, '_blank');
}



// ============================================================================
// 8. PELACAK INTERAKSI PASANGAN (ACTIVITY BELL & LAST SEEN v15)
// ============================================================================

const ACTIVITY_LAST_SEEN_KEY = 'ourFutureLastSeenMap';
const ACTIVITY_SEEN_AT_KEY = 'ourFutureBellLastOpenedAt';

function parseActivityLog() {
  try {
    const arr = JSON.parse(window.state.settings.CoupleActivityLog || '[]');
    return Array.isArray(arr) ? arr : [];
  } catch (_) {
    return [];
  }
}

function formatRelativeTimeId(isoStr) {
  if (!isoStr) return 'belum tercatat';
  const diffSec = Math.max(0, Math.floor((Date.now() - new Date(isoStr).getTime()) / 1000));
  if (diffSec < 60) return 'baru saja';
  const mins = Math.floor(diffSec / 60);
  if (mins < 60) return `${mins} mnt lalu`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs} jam lalu`;
  const days = Math.floor(hrs / 24);
  return `${days} hr lalu`;
}

const DEFAULT_EMAIL_TRIGGERS = {
  hug: true,
  finance: true,
  memory: true,
  wishlist: true,
  capsule: true,
  place: true,
  note: true,
  mood: false
};

function parseEmailTriggers() {
  try {
    const obj = JSON.parse(window.state.settings.EmailTriggers || '{}');
    return { ...DEFAULT_EMAIL_TRIGGERS, ...(obj && typeof obj === 'object' ? obj : {}) };
  } catch (_) {
    return { ...DEFAULT_EMAIL_TRIGGERS };
  }
}

function getPartnerTargetEmail() {
  const slot = getCurrentActorSlot();
  const mail1 = getPartnerEmail('1');
  const mail2 = getPartnerEmail('2');
  // Kirim notifikasi ke Gmail asli pasangan (disatukan dari Pengaturan Profil)
  if (slot === '1') return mail2 || mail1 || '';
  return mail1 || mail2 || '';
}

function getBaseSiteUrl() {
  try {
    return window.location.origin + window.location.pathname.replace(/\/[^/]*$/, '/');
  } catch (_) {
    return '';
  }
}

function sendPartnerEmailNotif(type, text, detailText = '', overrideToEmail = '', extraOpts = null) {
  try {
    const s = window.state.settings || {};
    const isTest = extraOpts && typeof extraOpts.isTest === 'boolean'
      ? extraOpts.isTest
      : (type === 'test');
    const bypassTriggers = Boolean(isTest || extraOpts?.bypassTriggers);
    if (!bypassTriggers && s.EmailNotifEnabled !== 'true') return false;

    const webhookUrl = String(s.EmailWebhookUrl || '').trim();
    const secret = String(s.EmailSecretToken || '').trim();
    if (!webhookUrl.startsWith('https://') || !secret) return false;

    if (!bypassTriggers) {
      const triggers = parseEmailTriggers();
      const mapKey = (type === 'song' || type === 'calendar') ? 'note' : type;
      if (triggers[mapKey] === false) return false;
    }

    const toEmail = (overrideToEmail || getPartnerTargetEmail()).trim();
    const actorSlot = getCurrentActorSlot();
    const actor = getCurrentActorName();
    const appTitle = s.AppTitle || 'Our Future';
    const coupleNames = `${s.Partner1 || 'Aku'} & ${s.Partner2 || 'Kamu'}`;

    // v30: 100% Chibi Pro HD WebP (senyum bersih, tanpa versi lama!)
    const metaByType = {
      hug: { icon: '🤗', badge: 'Sapaan & Peluk Hangat', action: 'Kirim Peluk / Sapaan', chibi: 'duo-hug.webp' },
      finance: { icon: '💖', badge: 'Update Tabungan Impian', action: 'Catatan Keuangan', chibi: 'duo-cheer.webp' },
      memory: { icon: '📸', badge: 'Kenangan Baru Diabadikan', action: 'Album Kenangan', chibi: 'duo-sakura.webp' },
      wishlist: { icon: '✨', badge: 'Buku Catatan Wishlist', action: 'Wishlist Berdua', chibi: 'duo-happy.webp' },
      capsule: { icon: '💌', badge: 'Kapsul Waktu Bersegel', action: 'Kapsul Waktu', chibi: 'duo-miss.webp' },
      place: { icon: '🗺️', badge: 'Destinasi Jalan-Jalan', action: 'Jalan-Jalan Kita', chibi: 'duo-sunflower.webp' },
      note: { icon: '📝', badge: 'Catatan & Musik Kita', action: 'Love Note / Lagu', chibi: 'duo-coffee.webp' },
      mood: { icon: '🥰', badge: 'Update Mood Hari Ini', action: 'Mood Pasangan', chibi: 'duo-happy.webp' },
      test: { icon: '✉️', badge: 'Tes Koneksi Email Berhasil', action: 'Tes Notifikasi Email', chibi: 'duo-greet.webp' }
    };
    const meta = metaByType[type] || metaByType.note;
    const baseUrl = getBaseSiteUrl();
    const chibiFile = extraOpts?.chibiFile || meta.chibi;
    const chibiUrl = baseUrl ? `${baseUrl}assets/chibi-pro/${chibiFile}` : '';

    const payload = {
      secret,
      to: toEmail,
      actorSlot,
      isTest,
      template: extraOpts?.template || 'default',
      appTitle,
      coupleNames,
      actor,
      badge: extraOpts?.badge || meta.badge,
      headline: extraOpts?.headline || (isTest ? 'Notifikasi Email Sudah Aktif!' : `Ada Kabar Manis Dari ${actor}!`),
      subject: extraOpts?.subject || `[${appTitle}] ${meta.icon} ${actor} ${String(text || '').slice(0, 70)}`,
      message: extraOpts?.message || `${actor} ${text}`,
      detail: detailText || 'Yuk mampir sebentar ke ruang kita untuk melihat detailnya.',
      actionLabel: extraOpts?.actionLabel || meta.action,
      siteUrl: baseUrl,
      chibiUrl,
      meta: extraOpts?.meta || {}
    };

    // Gunakan text/plain + no-cors agar bebas hambatan CORS preflight di Google Apps Script
    fetch(webhookUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    }).catch(() => {});

    return true;
  } catch (_) {
    return false;
  }
}

// v30: Pengirim Email Tematik Khusus (Staycation, Kafe, Alam, Kota, Anniv, Mensiv, Countdown, Kapsul, Target)
function sendThemedReminderEmail(emailSpec, toEmail = '') {
  try {
    const s = window.state.settings || {};
    const webhookUrl = String(s.EmailWebhookUrl || '').trim();
    const secret = String(s.EmailSecretToken || '').trim();
    if (!webhookUrl.startsWith('https://') || !secret) return false;
    if (!emailSpec?.forceSend && s.EmailNotifEnabled !== 'true') return false;

    const appTitle = s.AppTitle || 'Our Future';
    const coupleNames = `${s.Partner1 || 'Aku'} & ${s.Partner2 || 'Kamu'}`;
    const baseUrl = getBaseSiteUrl();
    const chibiFile = emailSpec?.chibiFile || emailSpec?.meta?.chibiFile || 'duo-happy.webp';
    const chibiUrl = baseUrl ? `${baseUrl}assets/chibi-pro/${chibiFile}` : '';

    const payload = {
      secret,
      to: String(toEmail || '').trim(),
      actorSlot: getCurrentActorSlot(),
      isTest: false,
      template: emailSpec?.template || 'city',
      appTitle,
      coupleNames,
      actor: coupleNames,
      badge: emailSpec?.badge || '⏰ Pengingat Otomatis',
      headline: emailSpec?.headline || 'Pengingat Jadwal Kita',
      subject: emailSpec?.subject || `[${appTitle}] ${emailSpec?.headline || 'Pengingat Jadwal Kita'}`,
      message: emailSpec?.message || '',
      detail: emailSpec?.detail || '',
      actionLabel: emailSpec?.actionLabel || 'Pengingat Otomatis',
      siteUrl: baseUrl,
      chibiUrl,
      meta: emailSpec?.meta || {}
    };

    fetch(webhookUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    }).catch(() => {});

    return true;
  } catch (_) {
    return false;
  }
}

async function testPartnerEmailNotif() {
  const url = document.getElementById('setEmailWebhookUrl')?.value.trim() || window.state.settings.EmailWebhookUrl || '';
  const secret = document.getElementById('setEmailSecretToken')?.value.trim() || window.state.settings.EmailSecretToken || '';
  const mail1 = normalizeEmail(document.getElementById('setPartner1Email')?.value) || getPartnerEmail('1');
  const mail2 = normalizeEmail(document.getElementById('setPartner2Email')?.value) || getPartnerEmail('2');

  if (!url.startsWith('https://')) {
    return showToast('Tempel Web App URL Google Apps Script dulu ya 📧');
  }
  if (!secret) {
    return showToast('Isi Secret Token yang sama dengan di skrip Google ya 🔐');
  }

  const slot = getCurrentActorSlot();
  const targetEmail = (slot === '2' ? (mail2 || mail1) : (mail1 || mail2)).trim();

  if (!targetEmail) {
    return showToast('Isi dulu Gmail Partner 1 & 2 di Profil & Hari Spesial 📧');
  }

  const prevUrl = window.state.settings.EmailWebhookUrl;
  const prevSec = window.state.settings.EmailSecretToken;
  window.state.settings.EmailWebhookUrl = url;
  window.state.settings.EmailSecretToken = secret;

  const ok = sendPartnerEmailNotif(
    'test',
    'berhasil menghubungkan notifikasi email otomatis!',
    'Mulai sekarang setiap kali pasangan berinteraksi, email manis ini akan otomatis mendarat di kotak masukmu.',
    targetEmail
  );

  window.state.settings.EmailWebhookUrl = prevUrl;
  window.state.settings.EmailSecretToken = prevSec;

  if (ok) {
    triggerHeartBurst(['✉️', '💖', '✨']);
    showToast(`✉️ Email tes dikirim ke ${targetEmail}! Cek inbox ~10 detik`, 3800);
  } else {
    showToast('Gagal mengirim tes email. Cek kembali URL & Token!');
  }
}

async function recordCoupleActivity(type, text, emailDetail = '') {
  try {
    const actor = getCurrentActorName();
    const mySlot = getCurrentActorSlot();
    const targetSlot = mySlot === '1' ? '2' : '1';
    const nowIso = new Date().toISOString();
    const entry = {
      id: 'act-' + Date.now() + '-' + Math.random().toString(36).slice(2, 5),
      actor,
      actorSlot: mySlot,
      type: type || 'info',
      text: String(text || '').slice(0, 120),
      at: nowIso
    };

    const seenMap = JSON.parse(localStorage.getItem(ACTIVITY_LAST_SEEN_KEY) || '{}');
    seenMap[actor] = nowIso;
    localStorage.setItem(ACTIVITY_LAST_SEEN_KEY, JSON.stringify(seenMap));

    let nextTargetBadge = 1;
    await safeMutateMultipleJsonSettings(['CoupleActivityLog', 'PushUnread'], (freshMap) => {
      const curLog = Array.isArray(freshMap.CoupleActivityLog) ? freshMap.CoupleActivityLog : parseActivityLog();
      const nextLog = [entry, ...curLog.filter(x => x && x.id !== entry.id)].slice(0, 25);
      const curUnread = (freshMap.PushUnread && typeof freshMap.PushUnread === 'object') ? freshMap.PushUnread : parsePushUnread();
      const u1 = Math.max(0, Number(curUnread['1']) || 0);
      const u2 = Math.max(0, Number(curUnread['2']) || 0);
      const nextUnread = { '1': u1, '2': u2 };
      nextTargetBadge = Math.min(99, nextUnread[targetSlot] + 1);
      nextUnread[targetSlot] = nextTargetBadge;
      return { CoupleActivityLog: nextLog, PushUnread: nextUnread };
    });
    renderActivityBell();
    sendPartnerPushNotif(type, text, emailDetail, targetSlot, nextTargetBadge);
    sendPartnerEmailNotif(type, text, emailDetail);
  } catch (_) {}
}

function getPartnerLastSeenText() {
  const s = window.state.settings || {};
  const me = getCurrentActorName();
  const partner = me === (s.Partner1 || 'Aku') ? (s.Partner2 || 'Kamu') : (s.Partner1 || 'Aku');
  const log = parseActivityLog();
  const partnerAct = log.find(x => x.actor === partner);
  const seenMap = JSON.parse(localStorage.getItem(ACTIVITY_LAST_SEEN_KEY) || '{}');
  const latestIso = partnerAct?.at || seenMap[partner] || '';

  if (!latestIso) {
    return { partner, label: `Terakhir mampir ${partner}: belum ada aktivitas baru`, short: '' };
  }
  const rel = formatRelativeTimeId(latestIso);
  return {
    partner,
    label: `${partner} aktif ${rel}${partnerAct?.text ? ` • ${partnerAct.text}` : ''}`,
    short: `✨ ${partner} aktif ${rel}`
  };
}

function renderActivityBell() {
  const badgeEl = document.getElementById('activityBellBadge');
  const log = parseActivityLog();
  const me = getCurrentActorName();
  const lastOpened = Number(localStorage.getItem(ACTIVITY_SEEN_AT_KEY) || '0');

  const logUnread = log.filter(item => {
    if (!item || item.actor === me) return false;
    const ts = new Date(item.at || 0).getTime();
    return ts > lastOpened;
  }).length;

  const mySlot = getCurrentActorSlot();
  const pushUnread = Number(parsePushUnread()[mySlot] || 0);
  const unreadCount = Math.max(logUnread, pushUnread);

  if (badgeEl) {
    if (unreadCount > 0) {
      badgeEl.innerText = unreadCount > 9 ? '9+' : String(unreadCount);
      badgeEl.classList.remove('hidden');
    } else {
      badgeEl.classList.add('hidden');
    }
  }
  syncAppIconBadge(unreadCount);

  const partnerStatusEl = document.getElementById('homePartnerStatusPill');
  if (partnerStatusEl) {
    const info = getPartnerLastSeenText();
    if (info.short) {
      partnerStatusEl.innerText = info.short;
      partnerStatusEl.classList.remove('hidden');
    } else {
      partnerStatusEl.classList.add('hidden');
    }
  }
}

function openActivityModal() {
  localStorage.setItem(ACTIVITY_SEEN_AT_KEY, String(Date.now()));
  clearMyPushUnreadBadge();
  renderActivityBell();

  const seenInfo = getPartnerLastSeenText();
  const statusBox = document.getElementById('activityPartnerStatusBox');
  if (statusBox) {
    statusBox.innerText = `💕 ${seenInfo.label}`;
  }

  const listEl = document.getElementById('activityFeedList');
  const log = parseActivityLog();
  const typeIconMap = {
    mood: '🥰',
    hug: '🤗',
    note: '💌',
    song: '🎵',
    capsule: '⏳',
    calendar: '📅',
    wishlist: '🛍️',
    finance: '💖',
    memory: '📸',
    place: '🗺️'
  };

  if (listEl) {
    if (!log.length) {
      listEl.innerHTML = '<div class="theme-soft p-5 rounded-2xl text-center text-xs text-muted">Belum ada catatan aktivitas terbaru. Setiap mood, peluk, wishlist, atau jadwal akan muncul di sini!</div>';
    } else {
      listEl.innerHTML = log.map(item => {
        const ic = typeIconMap[item.type] || '💖';
        const actSlot = getSlotByActorName(item.actor, item.actorSlot || '');
        const chibiUrl = getPartnerAvatarUrl(actSlot);
        return `
          <div class="theme-soft p-3 rounded-2xl flex items-start gap-2.5">
            <div class="relative w-10 h-10 shrink-0">
              <div class="partner-chibi-avatar w-10 h-10">
                <img src="${escapeHtml(chibiUrl)}" alt="${escapeHtml(item.actor || 'Pasangan')}" onerror="this.src='./assets/chibi/chibi-0.png'">
              </div>
              <span class="activity-type-pill">${ic}</span>
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-xs text-strong leading-snug"><b class="text-accent">${escapeHtml(item.actor || 'Pasangan')}</b> ${escapeHtml(item.text || '')}</p>
              <p class="text-[10px] text-muted mt-0.5">${formatRelativeTimeId(item.at)}</p>
            </div>
          </div>`;
      }).join('');
    }
  }

  const m = document.getElementById('activityModal');
  m.classList.remove('hidden');
  m.classList.add('flex');
}

function closeActivityModal() {
  const m = document.getElementById('activityModal');
  m.classList.add('hidden');
  m.classList.remove('flex');
}



// ============================================================================
// 9. WEB PUSH NOTIFICATION & APP ICON BADGE (OPSI P2 — iOS PWA & ANDROID v18)
// ============================================================================

let swRegistrationRef = null;

function parsePushSubscriptions() {
  try {
    const obj = JSON.parse(window.state.settings.PushSubscriptions || '{"1":[],"2":[]}');
    return {
      '1': Array.isArray(obj?.['1']) ? obj['1'] : [],
      '2': Array.isArray(obj?.['2']) ? obj['2'] : []
    };
  } catch (_) {
    return { '1': [], '2': [] };
  }
}

function parsePushUnread() {
  try {
    const obj = JSON.parse(window.state.settings.PushUnread || '{"1":0,"2":0}');
    return {
      '1': Math.max(0, Number(obj?.['1']) || 0),
      '2': Math.max(0, Number(obj?.['2']) || 0)
    };
  } catch (_) {
    return { '1': 0, '2': 0 };
  }
}

function parsePushTriggers() {
  try {
    const obj = JSON.parse(window.state.settings.PushTriggers || '{}');
    return { ...DEFAULT_EMAIL_TRIGGERS, ...(obj && typeof obj === 'object' ? obj : {}) };
  } catch (_) {
    return { ...DEFAULT_EMAIL_TRIGGERS };
  }
}

function isStandalonePWA() {
  return window.matchMedia?.('(display-mode: standalone)')?.matches || window.navigator.standalone === true;
}

function isIosDevice() {
  return /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

function getDeviceShortLabel() {
  const ua = navigator.userAgent || '';
  if (/iPhone/.test(ua)) return 'iPhone';
  if (/iPad/.test(ua)) return 'iPad';
  if (/Android/.test(ua)) return 'Android';
  if (/Macintosh/.test(ua)) return 'Mac';
  if (/Windows/.test(ua)) return 'Windows';
  return 'Perangkat';
}

function urlBase64ToUint8Array(base64String) {
  const clean = String(base64String || '').trim();
  const padding = '='.repeat((4 - (clean.length % 4)) % 4);
  const base64 = (clean + padding).replace(/-/g, '+').replace(/_/g, '/');
  const rawData = window.atob(base64);
  const out = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; i++) {
    out[i] = rawData.charCodeAt(i);
  }
  return out;
}

function bytesToBase64Url(bytes) {
  let bin = '';
  for (let i = 0; i < bytes.length; i++) {
    bin += String.fromCharCode(bytes[i]);
  }
  return window.btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

async function registerOurFutureSW() {
  if (!('serviceWorker' in navigator)) return null;
  try {
    const reg = await navigator.serviceWorker.register('./sw.js', { scope: './' });
    swRegistrationRef = reg;
    navigator.serviceWorker.addEventListener('message', (event) => {
      if (event.data?.type === 'PUSH_OPENED') {
        loadAllData(true);
      }
    });
    return reg;
  } catch (err) {
    console.warn('Service Worker register gagal:', err);
    return null;
  }
}

async function getSwRegistration() {
  if (swRegistrationRef) return swRegistrationRef;
  if (!('serviceWorker' in navigator)) return null;
  try {
    const existing = await navigator.serviceWorker.getRegistration('./');
    if (existing) {
      swRegistrationRef = existing;
      return existing;
    }
    return await registerOurFutureSW();
  } catch (_) {
    return null;
  }
}

function syncAppIconBadge(count) {
  const n = Math.max(0, Number(count) || 0);
  try {
    if ('setAppBadge' in navigator) {
      if (n > 0) navigator.setAppBadge(n).catch(() => {});
      else if ('clearAppBadge' in navigator) navigator.clearAppBadge().catch(() => {});
    }
    if (navigator.serviceWorker?.controller) {
      navigator.serviceWorker.controller.postMessage(
        n > 0 ? { type: 'SET_BADGE', count: n } : { type: 'CLEAR_BADGE' }
      );
    }
  } catch (_) {}
}

async function clearMyPushUnreadBadge() {
  syncAppIconBadge(0);
  try {
    const reg = await getSwRegistration();
    if (reg?.getNotifications) {
      const activeNotifs = await reg.getNotifications();
      activeNotifs.forEach(n => n.close());
    }
  } catch (_) {}

  try {
    const mySlot = getCurrentActorSlot();
    const unreadMap = parsePushUnread();
    if (Number(unreadMap[mySlot]) > 0) {
      unreadMap[mySlot] = 0;
      await upsertSettingsKeys({ PushUnread: JSON.stringify(unreadMap) });
    }
  } catch (_) {}
}

// 1-Click Generator Kunci VAPID P-256 langsung di browser (tanpa CLI / website luar!)
async function generateVapidKeypairInBrowser() {
  if (!window.crypto?.subtle) {
    return showToast('Browser ini tidak mendukung Web Crypto untuk membuat kunci VAPID.');
  }
  try {
    const kp = await window.crypto.subtle.generateKey(
      { name: 'ECDSA', namedCurve: 'P-256' },
      true,
      ['sign', 'verify']
    );
    const pubRaw = new Uint8Array(await window.crypto.subtle.exportKey('raw', kp.publicKey));
    const privJwk = await window.crypto.subtle.exportKey('jwk', kp.privateKey);

    const publicKey = bytesToBase64Url(pubRaw);
    const privateKey = privJwk.d;

    const pubInput = document.getElementById('setPushVapidPublicKey');
    if (pubInput) pubInput.value = publicKey;

    const enableCb = document.getElementById('setPushEnabled');
    if (enableCb) enableCb.checked = true;

    const box = document.getElementById('vapidGeneratedBox');
    const pubOut = document.getElementById('genVapidPubOut');
    const privOut = document.getElementById('genVapidPrivOut');
    if (pubOut) pubOut.value = publicKey;
    if (privOut) privOut.value = privateKey;
    if (box) box.classList.remove('hidden');

    showToast('✨ Kunci VAPID baru siap! Salin ke Supabase Secrets lalu klik Simpan Perubahan', 4200);
  } catch (err) {
    console.error(err);
    showToast('Gagal membuat kunci VAPID: ' + err.message);
  }
}

function copyTextById(elId, label) {
  const el = document.getElementById(elId);
  if (!el || !el.value) return;
  navigator.clipboard?.writeText(el.value).then(
    () => showToast(`${label} disalin ke clipboard 📋`),
    () => {
      el.select();
      document.execCommand('copy');
      showToast(`${label} disalin 📋`);
    }
  );
}

// Pindahkan langganan Push HP ini ke slot identitas yang benar (bereskan bug numpuk di Slot 1!)
async function rebindPushSubscriptionToSlot(targetSlot, silent = false) {
  if (targetSlot !== '1' && targetSlot !== '2') return false;
  if (!('serviceWorker' in navigator) || !('PushManager' in window)) return false;
  try {
    const reg = await getSwRegistration();
    const sub = reg ? await reg.pushManager.getSubscription() : null;
    if (!sub) return false;

    const subJson = sub.toJSON();
    if (!subJson?.endpoint || !subJson?.keys?.p256dh || !subJson?.keys?.auth) return false;

    const allSubs = parsePushSubscriptions();
    const otherSlot = targetSlot === '1' ? '2' : '1';
    const alreadyOnlyInTarget =
      allSubs[targetSlot].some(x => x.endpoint === subJson.endpoint) &&
      !allSubs[otherSlot].some(x => x.endpoint === subJson.endpoint);
    if (alreadyOnlyInTarget) return true;

    const cleanEntry = {
      endpoint: subJson.endpoint,
      keys: { p256dh: subJson.keys.p256dh, auth: subJson.keys.auth },
      device: getDeviceShortLabel(),
      updatedAt: new Date().toISOString()
    };

    allSubs['1'] = allSubs['1'].filter(x => x.endpoint !== cleanEntry.endpoint);
    allSubs['2'] = allSubs['2'].filter(x => x.endpoint !== cleanEntry.endpoint);
    allSubs[targetSlot].unshift(cleanEntry);
    allSubs[targetSlot] = allSubs[targetSlot].slice(0, 3);

    await upsertSettingsKeys({ PushSubscriptions: JSON.stringify(allSubs) });
    if (!silent) {
      refreshPushSettingsUI();
    }
    return true;
  } catch (err) {
    console.warn('Rebind push subscription gagal:', err);
    return false;
  }
}

async function syncCurrentDevicePushSlotIfNeeded(detectedSlot) {
  if (detectedSlot !== '1' && detectedSlot !== '2') return;
  if (!('serviceWorker' in navigator) || !('PushManager' in window)) return;
  try {
    const reg = await getSwRegistration();
    const sub = reg ? await reg.pushManager.getSubscription() : null;
    if (!sub) return;
    const allSubs = parsePushSubscriptions();
    const otherSlot = detectedSlot === '1' ? '2' : '1';
    const inOther = allSubs[otherSlot].some(x => x.endpoint === sub.endpoint);
    if (inOther) {
      await rebindPushSubscriptionToSlot(detectedSlot, true);
    }
  } catch (_) {}
}

async function refreshPushSettingsUI() {
  const statusEl = document.getElementById('pushDeviceStatusText');
  const btnSub = document.getElementById('btnTogglePushDevice');
  const countBox = document.getElementById('pushRegisteredCountBox');
  const emailSummaryEl = document.getElementById('emailSyncedSummary');
  if (!statusEl || !btnSub) return;

  const s = window.state.settings || {};
  const p1 = s.Partner1 || 'Aku';
  const p2 = s.Partner2 || 'Kamu';
  const mySlot = getCurrentActorSlot();
  const myName = getCurrentActorName();
  const allSubs = parsePushSubscriptions();

  if (countBox) {
    const av1 = getPartnerAvatarUrl('1');
    const av2 = getPartnerAvatarUrl('2');
    const c1 = allSubs['1'].length;
    const c2 = allSubs['2'].length;
    countBox.innerHTML = `
      <div class="grid grid-cols-2 gap-1.5 pt-1">
        <div class="theme-soft px-2 py-1.5 rounded-xl flex items-center gap-2 ${mySlot === '1' ? 'ring-1 ring-pink-400/70' : ''}">
          <div class="partner-chibi-avatar w-7 h-7 shrink-0"><img src="${escapeHtml(av1)}" alt="${escapeHtml(p1)}"></div>
          <div class="min-w-0">
            <p class="text-[10px] font-bold text-strong truncate">${escapeHtml(p1)}</p>
            <p class="text-[9px] ${c1 > 0 ? 'text-emerald-500 font-bold' : 'text-muted'}">${c1 > 0 ? `${c1} HP aktif` : 'Belum aktif'}</p>
          </div>
        </div>
        <div class="theme-soft px-2 py-1.5 rounded-xl flex items-center gap-2 ${mySlot === '2' ? 'ring-1 ring-pink-400/70' : ''}">
          <div class="partner-chibi-avatar w-7 h-7 shrink-0"><img src="${escapeHtml(av2)}" alt="${escapeHtml(p2)}"></div>
          <div class="min-w-0">
            <p class="text-[10px] font-bold text-strong truncate">${escapeHtml(p2)}</p>
            <p class="text-[9px] ${c2 > 0 ? 'text-emerald-500 font-bold' : 'text-muted'}">${c2 > 0 ? `${c2} HP aktif` : 'Belum aktif'}</p>
          </div>
        </div>
      </div>`;
  }

  if (emailSummaryEl) {
    const m1 = getPartnerEmail('1');
    const m2 = getPartnerEmail('2');
    emailSummaryEl.innerHTML = `
      <div class="flex items-center justify-between gap-2 text-[10px]">
        <span class="text-muted shrink-0">${escapeHtml(p1)}:</span>
        <span class="font-semibold text-strong truncate">${escapeHtml(m1 || 'Belum diisi di Profil')}</span>
      </div>
      <div class="flex items-center justify-between gap-2 text-[10px] mt-0.5">
        <span class="text-muted shrink-0">${escapeHtml(p2)}:</span>
        <span class="font-semibold text-strong truncate">${escapeHtml(m2 || 'Belum diisi di Profil')}</span>
      </div>`;
  }

  if (!('serviceWorker' in navigator) || !('PushManager' in window)) {
    if (isIosDevice() && !isStandalonePWA()) {
      statusEl.innerText = '📲 Buka Our Future dari ikon Layar Utama (mode app web) agar notifikasi & lencana iPhone aktif.';
    } else {
      statusEl.innerText = '⚠️ Browser ini belum mendukung Web Push.';
    }
    btnSub.innerText = '🔔 Aktifkan di HP Ini';
    return;
  }

  const reg = await getSwRegistration();
  const sub = reg ? await reg.pushManager.getSubscription() : null;
  const isSavedInDb = Boolean(sub && allSubs[mySlot].some(x => x.endpoint === sub.endpoint));

  if (sub && Notification.permission === 'granted') {
    statusEl.innerText = isSavedInDb
      ? `✅ HP ini aktif untuk ${myName} (${getDeviceShortLabel()})`
      : `⚠️ HP ini diizinkan — ketuk tombol di bawah agar terdaftar sebagai ${myName}.`;
    btnSub.innerText = isSavedInDb ? '🔕 Nonaktifkan di HP Ini' : `🔄 Sinkronkan HP Ini (${myName})`;
  } else if (Notification.permission === 'denied') {
    statusEl.innerText = '🚫 Izin notifikasi diblokir. Aktifkan lagi lewat Pengaturan HP -> Notifikasi -> Our Future.';
    btnSub.innerText = '🔔 Aktifkan di HP Ini';
  } else {
    statusEl.innerText = `⏳ HP ini (${myName}) belum mengaktifkan notifikasi & lencana ikon.`;
    btnSub.innerText = '🔔 Aktifkan di HP Ini';
  }
}

async function togglePushOnThisDevice() {
  if (isIosDevice() && !isStandalonePWA()) {
    return showToast('Buka dulu Our Future dari ikon Layar Utama iPhone ya! 📲', 3800);
  }
  if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) {
    return showToast('Browser / perangkat ini belum mendukung Web Push.');
  }

  const vapidPublicKey = (document.getElementById('setPushVapidPublicKey')?.value || window.state.settings.PushVapidPublicKey || '').trim();
  if (vapidPublicKey.length < 40) {
    return showToast('Klik "✨ Buat Kunci VAPID" atau isi VAPID Public Key dulu ya!');
  }

  const reg = await getSwRegistration();
  if (!reg) return showToast('Service Worker gagal dimuat. Muat ulang halaman lalu coba lagi.');

  const mySlot = getCurrentActorSlot();
  const allSubs = parsePushSubscriptions();
  const existingSub = await reg.pushManager.getSubscription();
  const isAlreadySynced = Boolean(existingSub && allSubs[mySlot].some(x => x.endpoint === existingSub.endpoint));

  // Jika sudah aktif & tersinkron -> nonaktifkan
  if (existingSub && isAlreadySynced) {
    try {
      await existingSub.unsubscribe();
      allSubs[mySlot] = allSubs[mySlot].filter(x => x.endpoint !== existingSub.endpoint);
      await upsertSettingsKeys({ PushSubscriptions: JSON.stringify(allSubs) });
      await clearMyPushUnreadBadge();
      refreshPushSettingsUI();
      showToast('Notifikasi Push di HP ini dinonaktifkan 🔕');
    } catch (err) {
      showToast('Gagal menonaktifkan: ' + err.message);
    }
    return;
  }

  // Aktifkan / Sinkronkan Push
  const btn = document.getElementById('btnTogglePushDevice');
  if (btn) { btn.disabled = true; btn.innerText = 'Mengaktifkan...'; }

  try {
    const perm = await Notification.requestPermission();
    if (perm !== 'granted') {
      return showToast('Izin notifikasi ditolak. Pilih "Izinkan / Allow" ya! 🔔', 3400);
    }

    let sub = existingSub;
    if (!sub) {
      sub = await reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(vapidPublicKey)
      });
    }

    const subJson = sub.toJSON();
    if (!subJson?.endpoint || !subJson?.keys?.p256dh || !subJson?.keys?.auth) {
      throw new Error('Data langganan push tidak lengkap');
    }

    const cleanEntry = {
      endpoint: subJson.endpoint,
      keys: { p256dh: subJson.keys.p256dh, auth: subJson.keys.auth },
      device: getDeviceShortLabel(),
      updatedAt: new Date().toISOString()
    };

    // Hapus endpoint yang sama dari slot manapun (jika ganti akun di HP yang sama)
    allSubs['1'] = allSubs['1'].filter(x => x.endpoint !== cleanEntry.endpoint);
    allSubs['2'] = allSubs['2'].filter(x => x.endpoint !== cleanEntry.endpoint);
    allSubs[mySlot].unshift(cleanEntry);
    allSubs[mySlot] = allSubs[mySlot].slice(0, 3);

    const enableCb = document.getElementById('setPushEnabled');
    if (enableCb) enableCb.checked = true;

    await upsertSettingsKeys({
      PushEnabled: 'true',
      PushVapidPublicKey: vapidPublicKey,
      PushSubscriptions: JSON.stringify(allSubs)
    });

    triggerHeartBurst(['🔔', '💖', '✨']);
    showToast('Notifikasi & Lencana Ikon aktif di HP ini! 🎉', 3400);
    refreshPushSettingsUI();
  } catch (err) {
    console.error(err);
    showToast('Gagal mengaktifkan Push: ' + (err.message || 'Cek VAPID Public Key'));
  } finally {
    if (btn) btn.disabled = false;
    refreshPushSettingsUI();
  }
}

async function sendPartnerPushNotif(type, text, detailText = '', targetSlot = '2', badgeCount = 1) {
  try {
    const s = window.state.settings || {};
    if (s.PushEnabled !== 'true' || !window.sb || !window.state.session) return false;

    const triggers = parsePushTriggers();
    const mapKey = (type === 'song' || type === 'calendar') ? 'note' : type;
    if (triggers[mapKey] === false) return false;

    const allSubs = parsePushSubscriptions();
    const targets = allSubs[targetSlot] || [];
    if (!targets.length) return false;

    const actor = getCurrentActorName();
    const appTitle = s.AppTitle || 'Our Future';
    const iconByType = {
      hug: '🤗', finance: '💖', memory: '📸', wishlist: '✨',
      capsule: '💌', place: '🗺️', note: '📝', mood: '🥰'
    };
    const ic = iconByType[type] || '💖';
    const chibiByType = {
      hug: 'duo-hug.webp', finance: 'duo-cheer.webp', memory: 'duo-sakura.webp', wishlist: 'duo-happy.webp',
      capsule: 'duo-miss.webp', place: 'duo-sunflower.webp', note: 'duo-coffee.webp', mood: 'duo-happy.webp'
    };
    const baseUrl = getBaseSiteUrl();
    const chibiUrl = baseUrl ? `${baseUrl}assets/chibi-pro/${chibiByType[type] || 'duo-happy.webp'}` : './assets/chibi-pro/duo-happy.webp';

    const bodyLine = `${actor} ${text}` + (detailText ? ` — ${detailText}` : '');

    window.sb.functions.invoke('send-push', {
      body: {
        targetSlot,
        subscriptions: targets,
        title: `${ic} ${appTitle}`,
        body: bodyLine.slice(0, 180),
        badge: Math.max(1, Number(badgeCount) || 1),
        url: baseUrl || './',
        icon: chibiUrl,
        tag: `our-future-${type || 'activity'}`
      }
    }).catch(() => {});

    return true;
  } catch (_) {
    return false;
  }
}

async function testPushOnThisDevice() {
  if (!window.sb || !window.state.session) {
    return showToast('Login Supabase dulu ya!');
  }
  const reg = await getSwRegistration();
  const sub = reg ? await reg.pushManager?.getSubscription() : null;
  if (!sub) {
    return showToast('Tekan "🔔 Aktifkan di HP Ini" terlebih dahulu ya!', 3200);
  }

  const btn = document.getElementById('btnTestPushDevice');
  if (btn) { btn.disabled = true; btn.innerText = 'Mengirim...'; }

  try {
    const appTitle = window.state.settings.AppTitle || 'Our Future';
    const baseUrl = getBaseSiteUrl();
    const { data, error } = await window.sb.functions.invoke('send-push', {
      body: {
        isTest: true,
        subscription: sub.toJSON(),
        title: `💖 ${appTitle}`,
        body: 'Yeay! Notifikasi layar kunci & lencana angka ikon (1) sudah aktif di HP ini!',
        badge: 1,
        url: baseUrl || './',
        icon: baseUrl ? `${baseUrl}assets/chibi-pro/duo-happy.webp` : './assets/chibi-pro/duo-happy.webp',
        tag: 'our-future-test'
      }
    });

    if (error) throw error;
    if (data && data.ok === false) {
      throw new Error(data.error || 'Edge Function mengembalikan error');
    }

    syncAppIconBadge(1);
    triggerHeartBurst(['🔔', '✨', '💖']);
    showToast('🔔 Push & lencana (1) terkirim! Cek layar utama HP-mu', 4000);
  } catch (err) {
    console.error(err);
    const msg = String(err?.message || err || '');
    if (/404|not found|Failed to send a request/i.test(msg)) {
      showToast('Edge Function "send-push" belum di-deploy di Supabase Dashboard!', 4200);
    } else {
      showToast('Gagal tes push: ' + msg, 4200);
    }
  } finally {
    if (btn) { btn.disabled = false; btn.innerText = '🔔 Tes Push'; }
  }
}



// ============================================================================
// 10. NADA KHAS DI DALAM APLIKASI (IN-APP SOUND ENGINE v21 — 0 KB MP3)
// ============================================================================

const LOCAL_SOUND_THEME_KEY = 'ourFutureSoundTheme';
let appAudioCtx = null;

function getCurrentSoundTheme() {
  const local = localStorage.getItem(LOCAL_SOUND_THEME_KEY);
  if (local && ['musicbox', 'crystal', 'cute', 'off'].includes(local)) return local;
  const fromSet = window.state?.settings?.SoundTheme;
  if (fromSet && ['musicbox', 'crystal', 'cute', 'off'].includes(fromSet)) return fromSet;
  return 'musicbox';
}

function setSoundTheme(themeId, playPreview = false) {
  const valid = ['musicbox', 'crystal', 'cute', 'off'].includes(themeId) ? themeId : 'musicbox';
  localStorage.setItem(LOCAL_SOUND_THEME_KEY, valid);
  if (window.state?.settings) window.state.settings.SoundTheme = valid;
  const sel = document.getElementById('setSoundTheme');
  if (sel && sel.value !== valid) sel.value = valid;
  if (playPreview && valid !== 'off') {
    playAppSound('notif', valid);
  }
}

function previewSelectedSoundTheme() {
  const sel = document.getElementById('setSoundTheme');
  const chosen = sel?.value || getCurrentSoundTheme();
  setSoundTheme(chosen, false);
  if (chosen === 'off') {
    showToast('🔇 Nada aplikasi disetel ke Senyap');
  } else {
    playAppSound('notif', chosen);
    const names = {
      musicbox: '🎶 Kotak Musik Romantis',
      crystal: '🔔 Lonceng Kristal',
      cute: '🧸 Pop Chibi Lucu'
    };
    showToast(`Nada aktif: ${names[chosen] || chosen}`);
  }
}

function ensureAppAudioContext() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!appAudioCtx) {
    try {
      appAudioCtx = new AudioCtx();
    } catch (_) {
      return null;
    }
  }
  if (appAudioCtx.state === 'suspended') {
    appAudioCtx.resume().catch(() => {});
  }
  return appAudioCtx;
}

['pointerdown', 'touchstart', 'keydown'].forEach(evtName => {
  document.addEventListener(evtName, function unlockOnce() {
    ensureAppAudioContext();
    document.removeEventListener(evtName, unlockOnce);
  }, { passive: true, once: true });
});

function playAppSound(kind = 'notif', forceTheme = '') {
  try {
    const theme = forceTheme || getCurrentSoundTheme();
    if (theme === 'off') return;
    const ctx = ensureAppAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime + 0.015;
    let notes = [];

    if (kind === 'success') {
      notes = [
        { f: 523.25, t: 0.00, d: 0.24 },
        { f: 659.25, t: 0.09, d: 0.24 },
        { f: 783.99, t: 0.18, d: 0.28 },
        { f: 1046.50, t: 0.28, d: 0.48 }
      ];
    } else if (kind === 'unlock_heart') {
      notes = [
        { f: 523.25, t: 0.00, d: 0.22 },
        { f: 659.25, t: 0.08, d: 0.24 },
        { f: 783.99, t: 0.16, d: 0.26 },
        { f: 987.77, t: 0.24, d: 0.32 },
        { f: 1046.50, t: 0.34, d: 0.55 }
      ];
    } else if (kind === 'unlock_domain') {
      notes = [
        { f: 220.00, t: 0.00, d: 0.34 },
        { f: 440.00, t: 0.09, d: 0.28 },
        { f: 659.25, t: 0.18, d: 0.30 },
        { f: 1174.66, t: 0.28, d: 0.52 }
      ];
    } else if (kind === 'unlock_comet') {
      notes = [
        { f: 1318.51, t: 0.00, d: 0.20 },
        { f: 1046.50, t: 0.07, d: 0.22 },
        { f: 880.00, t: 0.14, d: 0.26 },
        { f: 1174.66, t: 0.23, d: 0.48 }
      ];
    } else if (kind === 'unlock_frost') {
      notes = [
        { f: 1046.50, t: 0.00, d: 0.22 },
        { f: 1318.51, t: 0.09, d: 0.24 },
        { f: 1567.98, t: 0.18, d: 0.46 }
      ];
    } else if (kind === 'headpat') {
      notes = [
        { f: 783.99, t: 0.00, d: 0.13 },
        { f: 1046.50, t: 0.07, d: 0.16 },
        { f: 1318.51, t: 0.14, d: 0.26 }
      ];
    } else if (kind === 'react' || kind === 'hug') {
      notes = [
        { f: 659.25, t: 0.00, d: 0.19 },
        { f: 880.00, t: 0.09, d: 0.34 }
      ];
    } else {
      notes = [
        { f: 587.33, t: 0.00, d: 0.24 },
        { f: 739.99, t: 0.10, d: 0.26 },
        { f: 880.00, t: 0.20, d: 0.30 },
        { f: 1174.66, t: 0.31, d: 0.46 }
      ];
    }

    notes.forEach(n => {
      const start = now + n.t;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      if (theme === 'crystal') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(n.f * 1.25, start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.11, start + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + n.d + 0.18);

        const osc2 = ctx.createOscillator();
        const gain2 = ctx.createGain();
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(n.f * 2.5, start);
        gain2.gain.setValueAtTime(0.0001, start);
        gain2.gain.exponentialRampToValueAtTime(0.035, start + 0.01);
        gain2.gain.exponentialRampToValueAtTime(0.0001, start + n.d * 0.8);
        osc2.connect(gain2);
        gain2.connect(ctx.destination);
        osc2.start(start);
        osc2.stop(start + n.d + 0.05);
      } else if (theme === 'cute') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(n.f * 0.96, start);
        osc.frequency.exponentialRampToValueAtTime(n.f * 1.03, start + 0.045);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.15, start + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + n.d * 0.78);
      } else {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(n.f, start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.13, start + 0.014);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + n.d + 0.12);

        const chime = ctx.createOscillator();
        const cGain = ctx.createGain();
        chime.type = 'triangle';
        chime.frequency.setValueAtTime(n.f * 2, start);
        cGain.gain.setValueAtTime(0.0001, start);
        cGain.gain.exponentialRampToValueAtTime(0.03, start + 0.008);
        cGain.gain.exponentialRampToValueAtTime(0.0001, start + 0.11);
        chime.connect(cGain);
        cGain.connect(ctx.destination);
        chime.start(start);
        chime.stop(start + 0.14);
      }

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + n.d + 0.22);
    });
  } catch (_) {}
}


// ============================================================================
// 11. MESIN KARTU GAMBAR WA LUCU & ESTETIK (SIMULASI & UNDANGAN KENCAN v21)
// ============================================================================

const shareCardState = {
  mode: 'pastel',
  rendererFn: null,
  filename: 'OurFuture_Card.png',
  shareTitle: 'Our Future ♥',
  shareCaption: '',
  readyFile: null,
  readyBlobUrl: ''
};

function getShareCardPalette() {
  if (shareCardState.mode === 'pastel') {
    return {
      isDark: false,
      bg1: '#FFE4EE',
      bg2: '#FFF6FA',
      bg3: '#FFF7EA',
      dot: 'rgba(219, 39, 119, 0.10)',
      paper: '#FFFFFF',
      paperSoft: '#FFF3F8',
      paperSoft2: '#FFF8ED',
      border: '#F9C6DC',
      text: '#541B35',
      muted: '#9D647E',
      accent: '#DB2777',
      accent2: '#F472B6',
      grad1: '#BE185D',
      grad2: '#EC4899',
      tape: 'rgba(244, 114, 182, 0.48)'
    };
  }

  const themeId = document.documentElement.getAttribute('data-theme') || 'sakura';
  const lightSeasonMap = {
    real_snow:      { bg1: '#DCEBFA', bg2: '#EEF5FB', bg3: '#F7FBFF', dot: 'rgba(2,132,199,0.10)', paper: '#FFFFFF', paperSoft: '#E7F2FC', paperSoft2: '#F1F8FE', border: '#BAE6FD', text: '#0F2942', muted: '#5B7A99', accent: '#0284C7', accent2: '#38BDF8', grad1: '#0369A1', grad2: '#38BDF8', tape: 'rgba(125,211,252,0.52)' },
    real_autumn:    { bg1: '#F2DEC6', bg2: '#FBF4EB', bg3: '#FFF9F2', dot: 'rgba(194,65,12,0.10)', paper: '#FFFDF9', paperSoft: '#F8EADF', paperSoft2: '#FDF2E4', border: '#E7C29E', text: '#431407', muted: '#8C5E45', accent: '#C2410C', accent2: '#D97706', grad1: '#9A3412', grad2: '#D97706', tape: 'rgba(194,65,12,0.44)' },
    real_cloudy:    { bg1: '#D6ECFD', bg2: '#ECF6FE', bg3: '#F8FCFF', dot: 'rgba(2,132,199,0.09)', paper: '#FFFFFF', paperSoft: '#E6F3FE', paperSoft2: '#F0F8FF', border: '#BAE6FD', text: '#0C3559', muted: '#5A84A8', accent: '#0284C7', accent2: '#60A5FA', grad1: '#0284C7', grad2: '#60A5FA', tape: 'rgba(96,165,250,0.46)' },
    spring_fairy:   { bg1: '#FFE3F0', bg2: '#FFF6FA', bg3: '#ECFCF2', dot: 'rgba(236,72,153,0.10)', paper: '#FFFFFF', paperSoft: '#FFF1F7', paperSoft2: '#EFFDF4', border: '#FBCFE8', text: '#521B38', muted: '#9A637E', accent: '#EC4899', accent2: '#34D399', grad1: '#BE185D', grad2: '#EC4899', tape: 'rgba(244,114,182,0.48)' },
    summer_mermaid: { bg1: '#D2F4FA', bg2: '#F1FCFD', bg3: '#FFEAE6', dot: 'rgba(2,132,199,0.10)', paper: '#FFFFFF', paperSoft: '#E4F7FB', paperSoft2: '#FFF1EE', border: '#BAE6FD', text: '#134054', muted: '#4D7E92', accent: '#0284C7', accent2: '#FB7185', grad1: '#0369A1', grad2: '#0EA5E9', tape: 'rgba(251,113,133,0.46)' },
    autumn_maple:       { bg1: '#FCE4C0', bg2: '#FFF9F0', bg3: '#EFF8E0', dot: 'rgba(217,119,6,0.10)', paper: '#FFFFFF', paperSoft: '#FDF0DC', paperSoft2: '#F3FAE6', border: '#F5CE9E', text: '#522814', muted: '#986547', accent: '#D97706', accent2: '#65A30D', grad1: '#9A3412', grad2: '#D97706', tape: 'rgba(217,119,6,0.46)' },
    sunset_beach:       { bg1: '#FFD4B3', bg2: '#FFF4EA', bg3: '#FFEAE2', dot: 'rgba(234,88,12,0.10)', paper: '#FFFFFF', paperSoft: '#FDE7D4', paperSoft2: '#FFEAE0', border: '#FDBA8C', text: '#451510', muted: '#9C5A46', accent: '#EA580C', accent2: '#FB7185', grad1: '#C2410C', grad2: '#FB7185', tape: 'rgba(251,146,60,0.46)' },
    sunflower_summer:   { bg1: '#FDE68A', bg2: '#FFFBEB', bg3: '#ECFCCB', dot: 'rgba(217,119,6,0.10)', paper: '#FFFFFF', paperSoft: '#FEF3C7', paperSoft2: '#F7FEE7', border: '#FCD34D', text: '#422006', muted: '#8C6828', accent: '#D97706', accent2: '#65A30D', grad1: '#B45309', grad2: '#EAB308', tape: 'rgba(234,179,8,0.44)' },
    after_rain_rainbow: { bg1: '#E0F2FE', bg2: '#FFF7FB', bg3: '#F0FDF4', dot: 'rgba(14,165,233,0.09)', paper: '#FFFFFF', paperSoft: '#E8F5FE', paperSoft2: '#FDF2F8', border: '#BAE6FD', text: '#0F2B47', muted: '#587D9E', accent: '#0EA5E9', accent2: '#F472B6', grad1: '#0284C7', grad2: '#F472B6', tape: 'rgba(168,85,247,0.40)' },
    anime_konoha:       { bg1: '#FED7AA', bg2: '#FFF8EE', bg3: '#DCFCE7', dot: 'rgba(234,88,12,0.10)', paper: '#FFFFFF', paperSoft: '#FDECD5', paperSoft2: '#ECFDF5', border: '#FDBA74', text: '#431407', muted: '#8F5C38', accent: '#EA580C', accent2: '#22C55E', grad1: '#C2410C', grad2: '#F97316', tape: 'rgba(249,115,22,0.45)' },
    anime_forger:       { bg1: '#DCE8DA', bg2: '#F9F7F0', bg3: '#FCE7EB', dot: 'rgba(47,111,85,0.09)', paper: '#FFFFFF', paperSoft: '#EEF2E6', paperSoft2: '#FFF5F6', border: '#C5D6C1', text: '#172B22', muted: '#657D70', accent: '#2F6F55', accent2: '#E11D48', grad1: '#1E4D3A', grad2: '#D97706', tape: 'rgba(217,119,6,0.42)' },
    anime_grandline:    { bg1: '#BAE6FD', bg2: '#F0F9FF', bg3: '#FEF3C7', dot: 'rgba(2,132,199,0.10)', paper: '#FFFFFF', paperSoft: '#E0F2FE', paperSoft2: '#FFFBEB', border: '#93C5FD', text: '#0C2A47', muted: '#4D779B', accent: '#0284C7', accent2: '#F59E0B', grad1: '#0369A1', grad2: '#F59E0B', tape: 'rgba(245,158,11,0.46)' },
    anime_ghibli:       { bg1: '#CCF2D4', bg2: '#F4FBF4', bg3: '#FEF9C3', dot: 'rgba(22,163,74,0.09)', paper: '#FFFFFF', paperSoft: '#E5F6E8', paperSoft2: '#FEFCE8', border: '#A7E3B8', text: '#14331E', muted: '#527B5E', accent: '#16A34A', accent2: '#F59E0B', grad1: '#15803D', grad2: '#22C55E', tape: 'rgba(74,222,128,0.46)' }
  };
  if (lightSeasonMap[themeId]) {
    return { isDark: false, ...lightSeasonMap[themeId] };
  }

  const darkMap = {
    real_rain:      { bg1: '#0F1822', bg2: '#1A2938', bg3: '#131E29', paper: '#192735', paperSoft: '#213345', paperSoft2: '#25394D', border: '#36506B', text: '#F1F7FC', muted: '#8CA5BC', accent: '#38BDF8', accent2: '#94A3B8', grad1: '#0369A1', grad2: '#0284C7', tape: 'rgba(56,189,248,0.46)' },
    real_storm:     { bg1: '#0A0E18', bg2: '#192238', bg3: '#0E131F', paper: '#151C2E', paperSoft: '#1E2740', paperSoft2: '#242E4C', border: '#3B4A75', text: '#F4F7FF', muted: '#8A99BE', accent: '#818CF8', accent2: '#38BDF8', grad1: '#312E81', grad2: '#4F46E5', tape: 'rgba(129,140,248,0.48)' },
    summer_firefly: { bg1: '#121936', bg2: '#1F2952', bg3: '#10162B', paper: '#18203C', paperSoft: '#222D54', paperSoft2: '#2A3461', border: '#3B4C84', text: '#FFFBEB', muted: '#A9B6DC', accent: '#FBBF24', accent2: '#F472B6', grad1: '#312E81', grad2: '#B45309', tape: 'rgba(251,191,36,0.50)' },
    winter_aurora:  { bg1: '#0D1E38', bg2: '#172E54', bg3: '#0B172A', paper: '#13233D', paperSoft: '#1B3154', paperSoft2: '#23325C', border: '#2E5182', text: '#F5FAFF', muted: '#9BBEDB', accent: '#38BDF8', accent2: '#C084FC', grad1: '#0369A1', grad2: '#7E22CE', tape: 'rgba(125,211,252,0.48)' },
    velvet:   { bg1: '#1B1126', bg2: '#2B1838', bg3: '#160F1D', paper: '#24192E', paperSoft: '#312140', paperSoft2: '#392446', border: '#543869', text: '#FFF1F7', muted: '#C8B0D4', accent: '#EC6D9A', accent2: '#F3B89A', grad1: '#6D214F', grad2: '#C84B7E', tape: 'rgba(243,184,154,0.48)' },
    kuromi:   { bg1: '#1B1024', bg2: '#341944', bg3: '#150E1C', paper: '#281833', paperSoft: '#372047', paperSoft2: '#412452', border: '#663B7D', text: '#FFF6FB', muted: '#D9AED0', accent: '#FF7EB6', accent2: '#FFC2DC', grad1: '#7B1A4D', grad2: '#E63E8D', tape: 'rgba(255,126,182,0.48)' },
    berry:    { bg1: '#220E18', bg2: '#3E182B', bg3: '#1B0D14', paper: '#301522', paperSoft: '#411C2E', paperSoft2: '#4B2035', border: '#753354', text: '#FFF5F9', muted: '#DFA9BE', accent: '#FF6B9D', accent2: '#FFD1E3', grad1: '#7C163E', grad2: '#E33573', tape: 'rgba(255,182,213,0.48)' },
    midnight: { bg1: '#0D1426', bg2: '#1C2A52', bg3: '#0E1528', paper: '#17213A', paperSoft: '#213054', paperSoft2: '#263761', border: '#3A528A', text: '#F4F8FF', muted: '#A5BBE3', accent: '#818CF8', accent2: '#7DD3FC', grad1: '#2B3B8A', grad2: '#5A67E8', tape: 'rgba(125,211,252,0.46)' },
    crimson:  { bg1: '#1E0D14', bg2: '#3A1826', bg3: '#1A0D13', paper: '#2D161F', paperSoft: '#3D1E2A', paperSoft2: '#472331', border: '#6E364B', text: '#FFF5F7', muted: '#D6ABB8', accent: '#FB7185', accent2: '#F5CBA7', grad1: '#7A1632', grad2: '#CC2956', tape: 'rgba(245,203,167,0.46)' },
    emerald:  { bg1: '#0C1815', bg2: '#18352D', bg3: '#0D1916', paper: '#152923', paperSoft: '#1E3A31', paperSoft2: '#234339', border: '#356657', text: '#F2FCF8', muted: '#A2CBBF', accent: '#34D399', accent2: '#FDE68A', grad1: '#125944', grad2: '#259673', tape: 'rgba(253,230,138,0.46)' },
    obsidian:       { bg1: '#14111A', bg2: '#292334', bg3: '#131118', paper: '#1F1C26', paperSoft: '#2C2736', paperSoft2: '#332C3E', border: '#544963', text: '#FFFBF4', muted: '#C4BACB', accent: '#F0C36D', accent2: '#F9A8D4', grad1: '#594124', grad2: '#B5853C', tape: 'rgba(240,195,109,0.50)' },
    misty_pine:     { bg1: '#0B1715', bg2: '#142E29', bg3: '#0C1917', paper: '#132622', paperSoft: '#1A332E', paperSoft2: '#203D37', border: '#2D594F', text: '#F2FDF9', muted: '#8ABEB0', accent: '#34D399', accent2: '#A7F3D0', grad1: '#065F46', grad2: '#10B981', tape: 'rgba(110,231,183,0.46)' },
    anime_akatsuki: { bg1: '#10080C', bg2: '#290E16', bg3: '#120B10', paper: '#1C1016', paperSoft: '#29161F', paperSoft2: '#331924', border: '#54222D', text: '#FFF5F6', muted: '#C799A2', accent: '#EF4444', accent2: '#FCA5A5', grad1: '#7F1D1D', grad2: '#DC2626', tape: 'rgba(239,68,68,0.50)' },
    anime_wisteria: { bg1: '#130B24', bg2: '#29174F', bg3: '#130D24', paper: '#1F1636', paperSoft: '#2A1E47', paperSoft2: '#35225C', border: '#4D3382', text: '#FAF5FF', muted: '#C4A9E6', accent: '#C084FC', accent2: '#F0ABFC', grad1: '#581C87', grad2: '#A855F7', tape: 'rgba(192,132,252,0.48)' },
    anime_hinokami: { bg1: '#0A1422', bg2: '#132842', bg3: '#0C1726', paper: '#132236', paperSoft: '#1B2F4A', paperSoft2: '#2A2538', border: '#2C4B70', text: '#F5FAFF', muted: '#98B6D4', accent: '#38BDF8', accent2: '#FB923C', grad1: '#0369A1', grad2: '#F97316', tape: 'rgba(251,146,60,0.48)' },
    anime_comet:    { bg1: '#11102B', bg2: '#2A1F57', bg3: '#13112B', paper: '#1E1B40', paperSoft: '#292557', paperSoft2: '#3A2557', border: '#463D85', text: '#FFF8FC', muted: '#B6AED9', accent: '#F472B6', accent2: '#38BDF8', grad1: '#1D4ED8', grad2: '#EC4899', tape: 'rgba(244,114,182,0.48)' },
    anime_jjk:      { bg1: '#060A18', bg2: '#141B42', bg3: '#080B1A', paper: '#10162E', paperSoft: '#182144', paperSoft2: '#24194A', border: '#2B3D78', text: '#F7FBFF', muted: '#93AED8', accent: '#38BDF8', accent2: '#C084FC', grad1: '#0284C7', grad2: '#9333EA', tape: 'rgba(56,189,248,0.50)' },
    anime_frieren:  { bg1: '#091229', bg2: '#182E5E', bg3: '#0B142A', paper: '#121F3E', paperSoft: '#1A2C54', paperSoft2: '#213769', border: '#2E4B85', text: '#F7FAFF', muted: '#9AB5DE', accent: '#60A5FA', accent2: '#E0F2FE', grad1: '#1E3A8A', grad2: '#3B82F6', tape: 'rgba(147,197,253,0.48)' }
  };

  if (darkMap[themeId]) {
    return { isDark: true, dot: 'rgba(255, 255, 255, 0.07)', ...darkMap[themeId] };
  }
  return {
    isDark: false,
    bg1: '#FFE4EE', bg2: '#FFF6FA', bg3: '#FFF7EA', dot: 'rgba(219, 39, 119, 0.10)',
    paper: '#FFFFFF', paperSoft: '#FFF3F8', paperSoft2: '#FFF8ED', border: '#F9C6DC',
    text: '#541B35', muted: '#9D647E', accent: '#DB2777', accent2: '#F472B6',
    grad1: '#BE185D', grad2: '#EC4899', tape: 'rgba(244, 114, 182, 0.48)'
  };
}

async function loadCanvasSafeImage(url) {
  if (!url) return null;
  try {
    if (String(url).startsWith('data:')) {
      return await new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve({ img, objUrl: '' });
        img.onerror = () => resolve(null);
        img.src = url;
      });
    }
    const res = await fetch(url);
    if (!res.ok) return null;
    const blob = await res.blob();
    const objUrl = URL.createObjectURL(blob);
    return await new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve({ img, objUrl });
      img.onerror = () => { URL.revokeObjectURL(objUrl); resolve(null); };
      img.src = objUrl;
    });
  } catch (_) {
    return null;
  }
}

function drawBoutiqueRoundedRect(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function drawBoutiqueCardBase(ctx, W, H, pal) {
  const bgGrad = ctx.createLinearGradient(0, 0, W, H);
  bgGrad.addColorStop(0, pal.bg1);
  bgGrad.addColorStop(0.52, pal.bg2);
  bgGrad.addColorStop(1, pal.bg3);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = pal.dot;
  for (let gx = 28; gx < W; gx += 32) {
    for (let gy = 28; gy < H; gy += 32) {
      ctx.beginPath();
      ctx.arc(gx, gy, 2.1, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const orb1 = ctx.createRadialGradient(160, 130, 10, 160, 130, 360);
  orb1.addColorStop(0, pal.accent + '28');
  orb1.addColorStop(1, 'transparent');
  ctx.fillStyle = orb1;
  ctx.fillRect(0, 0, W, H);

  const orb2 = ctx.createRadialGradient(W - 140, H - 140, 10, W - 140, H - 140, 360);
  orb2.addColorStop(0, pal.accent2 + '26');
  orb2.addColorStop(1, 'transparent');
  ctx.fillStyle = orb2;
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.font = '700 30px sans-serif';
  ctx.fillStyle = pal.accent + '55';
  ctx.fillText('✦', 42, 62);
  ctx.fillText('♥', W - 64, 66);
  ctx.fillText('✿', 46, H - 38);
  ctx.fillText('✦', W - 62, H - 38);
  ctx.restore();

  const cardX = 60, cardY = 76, cardW = W - 120, cardH = H - 152;
  ctx.save();
  ctx.shadowColor = pal.isDark ? 'rgba(0,0,0,0.48)' : 'rgba(157, 23, 77, 0.16)';
  ctx.shadowBlur = 44;
  ctx.shadowOffsetY = 18;
  ctx.fillStyle = pal.paper;
  drawBoutiqueRoundedRect(ctx, cardX, cardY, cardW, cardH, 48);
  ctx.fill();
  ctx.restore();

  ctx.strokeStyle = pal.border;
  ctx.lineWidth = 2.5;
  drawBoutiqueRoundedRect(ctx, cardX, cardY, cardW, cardH, 48);
  ctx.stroke();

  ctx.save();
  ctx.setLineDash([9, 9]);
  ctx.strokeStyle = pal.border;
  ctx.lineWidth = 1.6;
  drawBoutiqueRoundedRect(ctx, cardX + 18, cardY + 18, cardW - 36, cardH - 36, 36);
  ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.translate(W / 2, cardY - 2);
  ctx.rotate((-2.2 * Math.PI) / 180);
  ctx.fillStyle = pal.tape;
  drawBoutiqueRoundedRect(ctx, -118, -21, 236, 42, 8);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
  for (let tx = -98; tx <= 98; tx += 24) {
    for (let ty = -9; ty <= 9; ty += 18) {
      ctx.beginPath();
      ctx.arc(tx + (ty > 0 ? 8 : 0), ty, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();

  return { cardX, cardY, cardW, cardH };
}

function drawCanvasAvatarCircle(ctx, imgObj, cx, cy, radius, pal) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, radius + 4, 0, Math.PI * 2);
  ctx.fillStyle = pal.accent + '30';
  ctx.fill();

  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.fillStyle = pal.paper;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = pal.accent;
  ctx.stroke();
  ctx.clip();

  if (imgObj?.img) {
    const im = imgObj.img;
    const scale = Math.max((radius * 2) / im.naturalWidth, (radius * 2) / im.naturalHeight);
    const dw = im.naturalWidth * scale;
    const dh = im.naturalHeight * scale;
    ctx.drawImage(im, cx - dw / 2, cy - radius + 2, dw, dh);
  } else {
    ctx.fillStyle = pal.accent;
    ctx.font = `700 ${Math.round(radius * 0.9)}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('♥', cx, cy);
  }
  ctx.restore();
}

function wrapCanvasText(ctx, text, maxWidth, maxLines = 2) {
  const words = String(text || '').trim().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const lines = [];
  let current = words[0];

  for (let i = 1; i < words.length; i++) {
    const test = current + ' ' + words[i];
    if (ctx.measureText(test).width <= maxWidth) {
      current = test;
    } else {
      lines.push(current);
      current = words[i];
      if (lines.length >= maxLines - 1) break;
    }
  }
  const consumedWords = lines.join(' ').split(/\s+/).filter(Boolean).length;
  const remaining = words.slice(consumedWords).join(' ');
  if (remaining) {
    let last = remaining;
    while (ctx.measureText(last).width > maxWidth && last.length > 3) {
      last = last.slice(0, -2);
    }
    if (last !== remaining) last = last.trim() + '…';
    lines.push(last);
  }
  return lines.slice(0, maxLines);
}

async function openShareCardPreviewModal({ title, filename, shareCaption, rendererFn }) {
  shareCardState.rendererFn = rendererFn;
  shareCardState.filename = filename || `OurFuture_${Date.now()}.png`;
  shareCardState.shareTitle = title || 'Our Future ♥';
  shareCardState.shareCaption = shareCaption || '';
  shareCardState.readyFile = null;

  const titleEl = document.getElementById('shareCardModalTitle');
  if (titleEl) titleEl.innerText = title || '✨ Kartu Gambar WhatsApp';

  ['pastel', 'theme'].forEach(m => {
    document.getElementById('btnShareCardMode_' + m)?.classList.toggle('active', shareCardState.mode === m);
  });

  const modal = document.getElementById('shareCardPreviewModal');
  if (!modal) return;
  modal.classList.remove('hidden');
  modal.classList.add('flex');

  await refreshShareCardCanvas();
}

function closeShareCardPreviewModal() {
  const modal = document.getElementById('shareCardPreviewModal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  if (shareCardState.readyBlobUrl) {
    URL.revokeObjectURL(shareCardState.readyBlobUrl);
    shareCardState.readyBlobUrl = '';
  }
  shareCardState.readyFile = null;
}

async function setShareCardColorMode(mode) {
  shareCardState.mode = mode === 'theme' ? 'theme' : 'pastel';
  ['pastel', 'theme'].forEach(m => {
    document.getElementById('btnShareCardMode_' + m)?.classList.toggle('active', shareCardState.mode === m);
  });
  await refreshShareCardCanvas();
}

async function refreshShareCardCanvas() {
  const canvas = document.getElementById('shareCardCanvas');
  const loading = document.getElementById('shareCardLoading');
  const sendBtn = document.getElementById('btnSendShareCardWA');
  if (!canvas || typeof shareCardState.rendererFn !== 'function') return;

  if (loading) loading.classList.remove('hidden');
  if (sendBtn) sendBtn.disabled = true;

  try {
    canvas.width = 1080;
    canvas.height = 1350;
    await shareCardState.rendererFn(canvas, getShareCardPalette());

    const blob = await new Promise((resolve) => canvas.toBlob(b => resolve(b), 'image/png', 1.0));
    if (blob) {
      if (shareCardState.readyBlobUrl) URL.revokeObjectURL(shareCardState.readyBlobUrl);
      shareCardState.readyBlobUrl = URL.createObjectURL(blob);
      try {
        shareCardState.readyFile = new File([blob], shareCardState.filename, { type: 'image/png' });
      } catch (_) {
        shareCardState.readyFile = null;
      }
    }
  } catch (err) {
    console.error('Gagal merakit kartu gambar WA:', err);
    showToast('Gagal merakit pratinjau kartu gambar');
  } finally {
    if (loading) loading.classList.add('hidden');
    if (sendBtn) sendBtn.disabled = false;
  }
}

async function sendReadyCardToWA() {
  const file = shareCardState.readyFile;
  if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({
        files: [file],
        title: shareCardState.shareTitle,
        text: shareCardState.shareCaption
      });
      if (typeof playAppSound === 'function') playAppSound('success');
      triggerHeartBurst(['📸', '💖', '✨']);
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }
  downloadReadyCardPNG(true);
}

function downloadReadyCardPNG(fromFallback = false) {
  if (!shareCardState.readyBlobUrl) {
    return showToast('Tunggu sebentar, gambar sedang disiapkan...');
  }
  const a = document.createElement('a');
  a.href = shareCardState.readyBlobUrl;
  a.download = shareCardState.filename;
  a.click();
  if (typeof playAppSound === 'function') playAppSound('success');
  triggerHeartBurst(['📥', '💖', '✨']);
  showToast(
    fromFallback
      ? '📸 Gambar HD diunduh! Tinggal lampirkan ke chat WhatsApp pasangan 💖'
      : '📥 Kartu gambar HD tersimpan ke galeri/perangkatmu!',
    3600
  );
}
