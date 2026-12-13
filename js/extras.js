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
  const actor = getCurrentActorName();
  const isP2 = actor === (s.Partner2 || 'Kamu');
  const mood = isP2 ? (s.Mood2 || '💖 Semangat') : (s.Mood1 || '🥰 Bahagia');
  const partnerName = isP2 ? (s.Partner1 || 'Aku') : (s.Partner2 || 'Kamu');
  return { actor, partnerName, mood };
}

function renderLivingChibiBuddy(animateHop = false) {
  const imgEl = document.getElementById('homeChibiBuddyImg');
  const speechEl = document.getElementById('homeChibiSpeech');
  const moodTagEl = document.getElementById('homeChibiMoodTag');
  if (!imgEl || !speechEl) return;

  const { mood } = getActiveMoodAndActor();
  const digit = MOOD_TO_CHIBI_DIGIT[mood] || '1';
  const url = typeof getChibiUrlForDigit === 'function' ? getChibiUrlForDigit(digit) : `./assets/chibi/chibi-${digit}.png`;
  if (imgEl.getAttribute('src') !== url) imgEl.src = url;

  const lines = CHIBI_DIALOGUES[mood] || CHIBI_DIALOGUES['🥰 Bahagia'];
  const text = lines[chibiTalkIndex % lines.length];
  speechEl.innerText = text;
  if (moodTagEl) moodTagEl.innerText = mood;

  if (animateHop) {
    imgEl.classList.remove('chibi-buddy-hop');
    void imgEl.offsetWidth;
    imgEl.classList.add('chibi-buddy-hop');
  }
}

function tapHomeChibiBuddy() {
  chibiTalkIndex++;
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

    const capsules = parseTimeCapsules();
    capsules.push({
      id: 'cap-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      title,
      openDate,
      message,
      photoPath,
      author: getCurrentActorName(),
      createdAt: new Date().toISOString().slice(0, 10),
      opened: false
    });

    await upsertSettingsKeys({ TimeCapsules: JSON.stringify(capsules) });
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

  // 4. Places
  (window.state.places || []).forEach(p => {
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
    itemsHtml.push(`
      <div onclick="closeCalendarModal(); switchTab('places'); focusPlaceOnMap('${escapeHtml(p.id)}', true);" class="theme-soft p-2.5 rounded-2xl flex items-center justify-between gap-2 cursor-pointer active:scale-[0.98] transition">
        <div class="flex items-center gap-2.5 min-w-0">
          <span class="text-lg">🗺️</span>
          <div class="min-w-0">
            <p class="text-xs font-bold text-strong truncate">${escapeHtml(p.nama)}</p>
            <p class="text-[10px] text-muted">${p.status === 'visited' ? '✓ Sudah Dikunjungi' : '✨ Rencana Jalan-Jalan'}${p.lokasi ? ' • ' + escapeHtml(p.lokasi) : ''}</p>
          </div>
        </div>
        <span class="text-[10px] font-bold text-accent shrink-0">Peta →</span>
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
    const events = parseCalendarEvents();
    events.push({
      id: 'ev-' + Date.now() + '-' + Math.random().toString(36).slice(2, 5),
      date: calSelectedDate,
      title,
      icon: iconEl?.value || '💖',
      author: getCurrentActorName()
    });
    await upsertSettingsKeys({ CalendarEvents: JSON.stringify(events) });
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

let wlStatusFilter = 'all'; // 'all' | 'pending' | 'done'
let wlCatFilter = 'all';
let wlPickedRandomId = null;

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

async function setWishlistPaper(paperId) {
  window.state.settings.WishlistPaper = paperId;
  renderWishlistPage();
  try {
    await upsertSettingsKeys({ WishlistPaper: paperId });
  } catch (_) {}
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
    const paperStyle = WISHLIST_PAPER_STYLES.some(p => p.id === s.WishlistPaper) ? s.WishlistPaper : 'cream';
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
    const list = parseCoupleWishlist();
    const payload = {
      title,
      cat: document.getElementById('wlCatInput').value || 'do',
      priority: document.getElementById('wlPrioInput').value || 'medium',
      price: parseCurrency(document.getElementById('wlPriceInput').value),
      link: document.getElementById('wlLinkInput').value.trim(),
      note: document.getElementById('wlNoteInput').value.trim()
    };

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

    await upsertSettingsKeys({ CoupleWishlist: JSON.stringify(list) });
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
  const list = parseCoupleWishlist();
  const item = list.find(x => x.id === id);
  if (!item) return;

  item.done = !item.done;
  item.doneDate = item.done ? new Date().toISOString().slice(0, 10) : '';

  try {
    await upsertSettingsKeys({ CoupleWishlist: JSON.stringify(list) });
    if (typeof recordCoupleActivity === 'function') await recordCoupleActivity('wishlist', `${item.done ? 'mencentang terwujud' : 'membuka centang'} wishlist "${item.title}"`);
    renderWishlistModal();
    renderWishlistHomeSummary();
    if (item.done) {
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
    const next = list.filter(x => x.id !== id);
    await upsertSettingsKeys({ CoupleWishlist: JSON.stringify(next) });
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

function getCurrentActorSlot() {
  const s = window.state.settings || {};
  const myEmail = (window.state.session?.user?.email || '').toLowerCase().trim();
  const login1 = (s.Partner1Email || '').toLowerCase().trim();
  const login2 = (s.Partner2Email || '').toLowerCase().trim();

  if (myEmail && login2 && myEmail === login2) return '2';
  if (myEmail && login1 && myEmail === login1) return '1';
  const actor = getCurrentActorName();
  if (actor && s.Partner2 && actor === s.Partner2) return '2';
  return '1';
}

function getPartnerTargetEmail() {
  const s = window.state.settings || {};
  const slot = getCurrentActorSlot();
  const notif1 = (s.EmailNotif1 || '').trim();
  const notif2 = (s.EmailNotif2 || '').trim();

  // Utamakan Email Penerima Notifikasi (Gmail Asli) agar aman walau email login pakai email fake!
  if (slot === '1') return notif2 || notif1 || '';
  return notif1 || notif2 || '';
}

function getBaseSiteUrl() {
  try {
    return window.location.origin + window.location.pathname.replace(/\/[^/]*$/, '/');
  } catch (_) {
    return '';
  }
}

function sendPartnerEmailNotif(type, text, detailText = '', overrideToEmail = '') {
  try {
    const s = window.state.settings || {};
    const isTest = Boolean(overrideToEmail);
    if (!isTest && s.EmailNotifEnabled !== 'true') return false;

    const webhookUrl = String(s.EmailWebhookUrl || '').trim();
    const secret = String(s.EmailSecretToken || '').trim();
    if (!webhookUrl.startsWith('https://') || !secret) return false;

    if (!isTest) {
      const triggers = parseEmailTriggers();
      const mapKey = (type === 'song' || type === 'calendar') ? 'note' : type;
      if (triggers[mapKey] === false) return false;
    }

    const toEmail = (overrideToEmail || getPartnerTargetEmail()).trim();
    const actorSlot = getCurrentActorSlot();
    const actor = getCurrentActorName();
    const appTitle = s.AppTitle || 'Our Future';
    const coupleNames = `${s.Partner1 || 'Aku'} & ${s.Partner2 || 'Kamu'}`;

    const metaByType = {
      hug: { icon: '🤗', badge: 'Sapaan & Peluk Hangat', action: 'Kirim Peluk / Sapaan', chibi: '0' },
      finance: { icon: '💖', badge: 'Update Tabungan Impian', action: 'Catatan Keuangan', chibi: '5' },
      memory: { icon: '📸', badge: 'Kenangan Baru Diabadikan', action: 'Album Kenangan', chibi: '8' },
      wishlist: { icon: '✨', badge: 'Buku Catatan Wishlist', action: 'Wishlist Berdua', chibi: '4' },
      capsule: { icon: '💌', badge: 'Kapsul Waktu Bersegel', action: 'Kapsul Waktu', chibi: '6' },
      place: { icon: '🗺️', badge: 'Destinasi Jalan-Jalan', action: 'Jalan-Jalan Kita', chibi: '9' },
      note: { icon: '📝', badge: 'Catatan & Musik Kita', action: 'Love Note / Lagu', chibi: '1' },
      mood: { icon: '🥰', badge: 'Update Mood Hari Ini', action: 'Mood Pasangan', chibi: '2' },
      test: { icon: '✉️', badge: 'Tes Koneksi Email Berhasil', action: 'Tes Notifikasi Email', chibi: '0' }
    };
    const meta = metaByType[type] || metaByType.note;
    const baseUrl = getBaseSiteUrl();
    const chibiUrl = baseUrl ? `${baseUrl}assets/chibi/chibi-${meta.chibi}.png` : '';

    const payload = {
      secret,
      to: toEmail,
      actorSlot,
      isTest,
      appTitle,
      coupleNames,
      actor,
      badge: meta.badge,
      headline: isTest ? 'Notifikasi Email Sudah Aktif!' : `Ada Kabar Manis Dari ${actor}!`,
      subject: `[${appTitle}] ${meta.icon} ${actor} ${String(text || '').slice(0, 70)}`,
      message: `${actor} ${text}`,
      detail: detailText || 'Yuk mampir sebentar ke ruang kita untuk melihat detailnya.',
      actionLabel: meta.action,
      siteUrl: baseUrl,
      chibiUrl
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

async function testPartnerEmailNotif() {
  const url = document.getElementById('setEmailWebhookUrl')?.value.trim() || window.state.settings.EmailWebhookUrl || '';
  const secret = document.getElementById('setEmailSecretToken')?.value.trim() || window.state.settings.EmailSecretToken || '';
  const notif1 = document.getElementById('setEmailNotif1')?.value.trim() || window.state.settings.EmailNotif1 || '';
  const notif2 = document.getElementById('setEmailNotif2')?.value.trim() || window.state.settings.EmailNotif2 || '';

  if (!url.startsWith('https://')) {
    return showToast('Tempel Web App URL Google Apps Script dulu ya 📧');
  }
  if (!secret) {
    return showToast('Isi Secret Token yang sama dengan di skrip Google ya 🔐');
  }

  const slot = getCurrentActorSlot();
  const targetEmail = (slot === '2' ? (notif2 || notif1) : (notif1 || notif2)).trim();

  if (!targetEmail) {
    return showToast('Isi dulu Gmail Asli Penerima 1 & 2 di kotak Notifikasi Email 📧');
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
    const nowIso = new Date().toISOString();
    const current = parseActivityLog();
    const entry = {
      id: 'act-' + Date.now() + '-' + Math.random().toString(36).slice(2, 5),
      actor,
      type: type || 'info',
      text: String(text || '').slice(0, 120),
      at: nowIso
    };
    const next = [entry, ...current].slice(0, 25);

    const seenMap = JSON.parse(localStorage.getItem(ACTIVITY_LAST_SEEN_KEY) || '{}');
    seenMap[actor] = nowIso;
    localStorage.setItem(ACTIVITY_LAST_SEEN_KEY, JSON.stringify(seenMap));

    await upsertSettingsKeys({ CoupleActivityLog: JSON.stringify(next) });
    renderActivityBell();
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

  const unreadCount = log.filter(item => {
    if (!item || item.actor === me) return false;
    const ts = new Date(item.at || 0).getTime();
    return ts > lastOpened;
  }).length;

  if (badgeEl) {
    if (unreadCount > 0) {
      badgeEl.innerText = unreadCount > 9 ? '9+' : String(unreadCount);
      badgeEl.classList.remove('hidden');
    } else {
      badgeEl.classList.add('hidden');
    }
  }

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
        return `
          <div class="theme-soft p-3 rounded-2xl flex items-start gap-2.5">
            <span class="w-8 h-8 rounded-xl theme-badge flex items-center justify-center text-sm shrink-0">${ic}</span>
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
