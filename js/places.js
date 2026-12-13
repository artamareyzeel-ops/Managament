// ============================================================================
// MODUL JALAN-JALAN & DATE PASSPORT v4 (GOOGLE MAPS EMBED, ROULETTE, POSTCARD)
// ============================================================================

const PLACE_CATEGORIES = [
  { id: 'all', label: 'Semua', icon: '✨', coverClass: 'place-cover-other' },
  { id: 'Kafe & Kuliner', label: 'Kafe', icon: '☕', coverClass: 'place-cover-cafe' },
  { id: 'Wisata Alam', label: 'Alam', icon: '🌿', coverClass: 'place-cover-nature' },
  { id: 'Staycation', label: 'Staycation', icon: '🏨', coverClass: 'place-cover-stay' },
  { id: 'Hiburan & Event', label: 'Hiburan', icon: '🎡', coverClass: 'place-cover-fun' },
  { id: 'Belanja & Kota', label: 'Kota', icon: '🛍️', coverClass: 'place-cover-city' },
  { id: 'Lainnya', label: 'Lainnya', icon: '💫', coverClass: 'place-cover-other' }
];

const PLACE_CATEGORY_ICONS = {
  'Kafe & Kuliner': '☕',
  'Wisata Alam': '🌿',
  'Staycation': '🏨',
  'Hiburan & Event': '🎡',
  'Belanja & Kota': '🛍️',
  'Lainnya': '💫'
};

const QUICK_DATE_IDEAS = [
  { nama: 'Ngopi Sore & Foto Lucu', kategori: 'Kafe & Kuliner', icon: '☕' },
  { nama: 'Sunset di Pantai / Danau', kategori: 'Wisata Alam', icon: '🌅' },
  { nama: 'Kuliner Malam Berdua', kategori: 'Kafe & Kuliner', icon: '🍜' },
  { nama: 'Staycation Santai', kategori: 'Staycation', icon: '🏨' },
  { nama: 'Nonton & Jalan-Jalan Mall', kategori: 'Hiburan & Event', icon: '🎬' }
];

let tempPlaceFile = null;
let tempPlaceExistingPath = '';
let tempPlaceRating = 0;
let selectedMapPlaceId = null;
let isPlacesMapExpanded = true;
let currentRoulettePlaceId = null;
let rouletteTimer = null;

// ================= GOOGLE MAPS URL HELPERS (FREE, NO API KEY) =================

function extractCoordsFromMapsUrl(url) {
  const s = String(url || '').trim();
  if (!s) return null;
  // Format: .../@-6.9175,107.6191,15z atau ?q=-6.9175,107.6191 atau !3d-6.9175!4d107.6191
  const atMatch = s.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
  if (atMatch) return `${atMatch[1]},${atMatch[2]}`;
  const bangMatch = s.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/);
  if (bangMatch) return `${bangMatch[1]},${bangMatch[2]}`;
  const qMatch = s.match(/[?&](?:q|ll)=(-?\d+\.\d+),(-?\d+\.\d+)/);
  if (qMatch) return `${qMatch[1]},${qMatch[2]}`;
  return null;
}

function getPlaceMapQuery(place) {
  if (!place) return 'Indonesia';
  const coords = extractCoordsFromMapsUrl(place.maps_url);
  if (coords) return coords;
  const text = `${place.nama || ''} ${place.lokasi || ''}`.trim();
  return text || 'Indonesia';
}

function buildGoogleMapsEmbedUrl(place, zoom = 14) {
  const query = getPlaceMapQuery(place);
  const z = query === 'Indonesia' ? 5 : zoom;
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=&z=${z}&ie=UTF8&iwloc=&output=embed`;
}

function buildGoogleMapsSearchUrl(place) {
  if (place?.maps_url && place.maps_url.startsWith('http')) return place.maps_url;
  const query = getPlaceMapQuery(place);
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

function buildGoogleMapsDirectionsUrl(place) {
  const query = getPlaceMapQuery(place);
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`;
}

function getCategoryMeta(catName) {
  return PLACE_CATEGORIES.find(c => c.id === catName) || PLACE_CATEGORIES[PLACE_CATEGORIES.length - 1];
}

function formatCompactRp(num) {
  const n = Number(num || 0);
  if (n >= 1000000) {
    const jt = (n / 1000000).toFixed(n % 1000000 === 0 ? 0 : 1).replace('.', ',');
    return `Rp ${jt}jt`;
  }
  if (n >= 1000) {
    return `Rp ${Math.round(n / 1000)}rb`;
  }
  return `Rp ${n}`;
}

// ================= FILTER & INTERACTIVE MAP CONTROLS =================

function setPlaceStatusFilter(status) {
  window.state.placeStatusFilter = status;
  ['all', 'wishlist', 'visited'].forEach(s => {
    document.getElementById(`filterPlace_${s}`)?.classList.toggle('active', s === status);
  });
  renderPlaces();
}

function setPlaceCategoryFilter(cat) {
  window.state.placeCategoryFilter = cat;
  renderPlaces();
}

function togglePlacesMap() {
  isPlacesMapExpanded = !isPlacesMapExpanded;
  const body = document.getElementById('placesMapBody');
  const btn = document.getElementById('btnTogglePlacesMap');
  if (body) body.classList.toggle('hidden', !isPlacesMapExpanded);
  if (btn) btn.innerText = isPlacesMapExpanded ? 'Tutup Peta ▲' : 'Buka Peta ▼';
}

function focusPlaceOnMap(placeId, shouldScroll = false) {
  selectedMapPlaceId = placeId;
  if (!isPlacesMapExpanded) togglePlacesMap();
  updatePlacesMapCard();
  if (shouldScroll) {
    const mapEl = document.getElementById('placesMapSection');
    if (mapEl) mapEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function updatePlacesMapCard() {
  const places = window.state.places || [];
  const iframe = document.getElementById('placesGoogleMapFrame');
  const titleEl = document.getElementById('mapActiveTitle');
  const locEl = document.getElementById('mapActiveLoc');
  const dirLink = document.getElementById('mapDirectionsBtn');
  const chipsEl = document.getElementById('mapPlaceChips');
  if (!iframe) return;

  let activePlace = places.find(p => p.id === selectedMapPlaceId) || places[0] || null;
  if (activePlace) selectedMapPlaceId = activePlace.id;

  const targetSrc = buildGoogleMapsEmbedUrl(activePlace, 14);
  if (iframe.dataset.loadedSrc !== targetSrc) {
    iframe.src = targetSrc;
    iframe.dataset.loadedSrc = targetSrc;
  }

  if (activePlace) {
    const icon = PLACE_CATEGORY_ICONS[activePlace.kategori] || '📍';
    if (titleEl) titleEl.innerText = `${icon} ${activePlace.nama}`;
    if (locEl) locEl.innerText = activePlace.lokasi || activePlace.kategori || 'Destinasi Kita';
    if (dirLink) {
      dirLink.href = buildGoogleMapsDirectionsUrl(activePlace);
      dirLink.classList.remove('hidden');
    }
  } else {
    if (titleEl) titleEl.innerText = '🗺️ Peta Petualangan Kita';
    if (locEl) locEl.innerText = 'Tambahkan tempat pertama agar pin muncul di peta!';
    if (dirLink) dirLink.classList.add('hidden');
  }

  if (chipsEl) {
    if (!places.length) {
      chipsEl.innerHTML = '';
      chipsEl.classList.add('hidden');
    } else {
      chipsEl.classList.remove('hidden');
      chipsEl.innerHTML = places.map(p => {
        const active = p.id === selectedMapPlaceId;
        const icon = PLACE_CATEGORY_ICONS[p.kategori] || '📍';
        return `
          <button type="button" onclick="focusPlaceOnMap('${escapeHtml(p.id)}', false)"
            class="map-pin-chip ${active ? 'active' : ''} text-[11px] font-semibold px-3 py-1.5 rounded-full active:scale-95">
            ${icon} ${escapeHtml(p.nama)}
          </button>`;
      }).join('');
    }
  }
}

function renderPlaceCategoryChips() {
  const wrap = document.getElementById('placeCategoryChips');
  if (!wrap) return;
  const current = window.state.placeCategoryFilter || 'all';
  wrap.innerHTML = PLACE_CATEGORIES.map(c => `
    <button type="button" onclick="setPlaceCategoryFilter('${escapeHtml(c.id)}')"
      class="cat-chip ${current === c.id ? 'active' : ''} text-[11px] font-bold px-3.5 py-2 rounded-full active:scale-95">
      ${c.icon} ${c.label}
    </button>
  `).join('');
}

function renderStars(rating) {
  const r = Number(rating || 0);
  if (!r) return '';
  return '★'.repeat(r) + '☆'.repeat(5 - r);
}

// ================= MAIN RENDER PLACES =================

function renderPlaces() {
  const places = window.state.places || [];
  const s = window.state.settings || {};
  const p1 = s.Partner1 || 'Aku';
  const p2 = s.Partner2 || 'Kamu';

  const wishlistList = places.filter(p => p.status === 'wishlist');
  const visitedList = places.filter(p => p.status === 'visited');
  const wishlistBudget = wishlistList.reduce((sum, p) => sum + Number(p.estimasi_biaya || 0), 0);

  const setText = (id, val) => { const el = document.getElementById(id); if (el) el.innerText = val; };
  setText('passportCoupleLabel', `${p1} ✈️ ${p2}`);
  setText('placeCountWishlist', wishlistList.length);
  setText('placeCountVisited', visitedList.length);
  setText('placeBudgetWishlist', formatCompactRp(wishlistBudget));

  renderPlaceCategoryChips();
  updatePlacesMapCard();

  // Preview Tiket di Beranda
  const homePlaceEl = document.getElementById('homeNextPlace');
  if (homePlaceEl) {
    const nextWishlist = wishlistList[0] || places[0];
    if (nextWishlist) {
      const imgUrl = getCachedMediaUrl(nextWishlist.foto_url);
      const catIcon = PLACE_CATEGORY_ICONS[nextWishlist.kategori] || '📍';
      homePlaceEl.innerHTML = `
        <div onclick="switchTab('places')" class="travel-ticket px-4 py-3.5 rounded-3xl flex items-center gap-3.5 cursor-pointer active:scale-[0.98] transition shadow-sm">
          <div class="w-14 h-14 rounded-2xl overflow-hidden theme-soft flex items-center justify-center text-2xl shrink-0">
            ${imgUrl ? `<img src="${imgUrl}" class="w-full h-full object-cover" alt="Place">` : catIcon}
          </div>
          <div class="flex-1 min-w-0 border-l border-dashed border-theme pl-3">
            <span class="inline-block text-[10px] font-bold px-2 py-0.5 rounded-full ${nextWishlist.status === 'visited' ? 'bg-emerald-500/15 text-emerald-500' : 'theme-badge'} mb-1">
              ${nextWishlist.status === 'visited' ? '✓ Sudah Dikunjungi' : '🎫 Next Date Wishlist'}
            </span>
            <h4 class="text-sm font-bold text-strong truncate">${escapeHtml(nextWishlist.nama)}</h4>
            <p class="text-[11px] text-muted truncate">📍 ${escapeHtml(nextWishlist.lokasi || nextWishlist.kategori)}${nextWishlist.estimasi_biaya ? ' • ' + formatRp(nextWishlist.estimasi_biaya) : ''}</p>
          </div>
          <span class="text-accent text-base font-bold shrink-0">→</span>
        </div>`;
    } else {
      homePlaceEl.innerHTML = `
        <div onclick="openPlaceModal()" class="travel-ticket px-5 py-4 rounded-3xl flex items-center gap-3.5 cursor-pointer active:scale-[0.98] transition shadow-sm">
          <div class="w-12 h-12 rounded-2xl theme-soft flex items-center justify-center text-2xl shrink-0">✈️</div>
          <div class="flex-1 min-w-0 border-l border-dashed border-theme pl-3">
            <p class="text-xs font-bold text-strong">Mau jalan-jalan ke mana next date?</p>
            <p class="text-[11px] text-muted mt-0.5">Ketuk untuk catat kafe lucu atau destinasi impian kita!</p>
          </div>
          <span class="text-accent text-lg font-bold">+</span>
        </div>`;
    }
  }

  // Filter daftar destinasi
  const filtered = places.filter(p => {
    if (window.state.placeStatusFilter !== 'all' && p.status !== window.state.placeStatusFilter) return false;
    if (window.state.placeCategoryFilter !== 'all' && p.kategori !== window.state.placeCategoryFilter) return false;
    return true;
  });

  const listEl = document.getElementById('placesList');
  if (!listEl) return;

  if (!filtered.length) {
    listEl.innerHTML = `
      <div class="theme-card p-6 rounded-[2rem] text-center space-y-4 shadow-sm">
        <div class="w-16 h-16 rounded-3xl theme-soft mx-auto flex items-center justify-center text-3xl animate-float">🧳✨</div>
        <div class="space-y-1">
          <p class="font-serif-romantic text-base font-bold text-strong">Paspor Jalan-Jalan Masih Kosong</p>
          <p class="text-[11px] text-muted leading-relaxed">Yuk isi wishlist kencan pertama kita! Pilih ide cepat di bawah atau klik <b>+ Tambah</b>.</p>
        </div>
        <div class="flex flex-wrap justify-center gap-1.5 pt-1">
          ${QUICK_DATE_IDEAS.map(idea => `
            <button type="button" onclick="quickAddPlaceIdea('${escapeHtml(idea.nama)}', '${escapeHtml(idea.kategori)}')"
              class="btn-soft text-[11px] font-semibold px-3 py-1.5 rounded-full active:scale-95 transition">
              ${idea.icon} ${escapeHtml(idea.nama)}
            </button>
          `).join('')}
        </div>
      </div>`;
    return;
  }

  listEl.innerHTML = filtered.map(p => {
    const imgUrl = getCachedMediaUrl(p.foto_url);
    const catMeta = getCategoryMeta(p.kategori);
    const isVisited = p.status === 'visited';
    const safeId = escapeHtml(p.id);
    const dirHref = buildGoogleMapsDirectionsUrl(p);
    const mapsHref = buildGoogleMapsSearchUrl(p);

    return `
      <div class="boarding-card rounded-[1.85rem]">
        <!-- Cover / Illustrated Pastel Banner -->
        ${imgUrl ? `
          <div class="relative h-40 w-full overflow-hidden">
            <img src="${imgUrl}" loading="lazy" class="w-full h-full object-cover" alt="${escapeHtml(p.nama)}">
            <div class="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent"></div>
            <span class="absolute top-3 left-3 text-[10px] font-bold px-2.5 py-1 rounded-full bg-white/90 text-gray-800 backdrop-blur-md shadow-sm">
              ${catMeta.icon} ${escapeHtml(p.kategori || 'Destinasi')}
            </span>
            ${isVisited
              ? `<span class="visited-stamp absolute top-3 right-3 text-[9px] font-extrabold px-2.5 py-1 rounded-lg">✓ VISITED</span>`
              : `<span class="absolute top-3 right-3 text-[10px] font-bold px-2.5 py-1 rounded-full bg-pink-500/90 text-white backdrop-blur-md">✨ Wishlist</span>`
            }
            <div class="absolute bottom-3 left-4 right-4 text-white">
              <h4 class="font-serif-romantic text-lg font-bold leading-tight drop-shadow truncate">${escapeHtml(p.nama)}</h4>
              ${p.lokasi ? `<p class="text-[11px] text-white/90 truncate mt-0.5">📍 ${escapeHtml(p.lokasi)}</p>` : ''}
            </div>
          </div>
        ` : `
          <div class="${catMeta.coverClass} relative px-4 pt-4 pb-3.5 overflow-hidden">
            <span class="absolute -right-2 -bottom-3 text-6xl opacity-20 select-none pointer-events-none">${catMeta.icon}</span>
            <div class="flex justify-between items-start gap-2 relative z-10">
              <span class="text-[10px] font-bold px-2.5 py-1 rounded-full bg-white/80 text-strong backdrop-blur-sm">
                ${catMeta.icon} ${escapeHtml(p.kategori || 'Destinasi')}
              </span>
              ${isVisited
                ? `<span class="visited-stamp text-[9px] font-extrabold px-2.5 py-1 rounded-lg">✓ VISITED</span>`
                : `<span class="text-[10px] font-bold theme-badge px-2.5 py-1 rounded-full">✨ Mau Pergi</span>`
              }
            </div>
            <div class="mt-3 relative z-10 pr-10">
              <h4 class="font-serif-romantic text-lg font-bold text-strong leading-tight truncate">${escapeHtml(p.nama)}</h4>
              ${p.lokasi ? `<p class="text-[11px] text-muted truncate mt-0.5">📍 ${escapeHtml(p.lokasi)}</p>` : ''}
            </div>
          </div>
        `}

        <!-- Body Tiket -->
        <div class="p-4 space-y-3">
          <div class="flex flex-wrap items-center gap-1.5">
            ${p.estimasi_biaya ? `<span class="text-[10px] font-bold theme-soft text-strong px-2.5 py-1 rounded-full">💰 ${formatRp(p.estimasi_biaya)}</span>` : ''}
            ${p.tanggal_kunjungan ? `<span class="text-[10px] font-semibold theme-soft text-muted px-2.5 py-1 rounded-full">📅 ${formatPrettyDate(p.tanggal_kunjungan)}</span>` : ''}
            ${isVisited && p.rating ? `<span class="text-[11px] font-bold bg-amber-400/15 text-amber-500 px-2.5 py-0.5 rounded-full">${renderStars(p.rating)}</span>` : ''}
            ${p.oleh ? `<span class="text-[10px] text-muted px-2 py-0.5">oleh ${escapeHtml(p.oleh)}</span>` : ''}
          </div>

          ${p.catatan ? `
            <div class="theme-soft px-3 py-2 rounded-2xl">
              <p class="font-handwriting text-lg text-strong leading-snug">"${escapeHtml(p.catatan)}"</p>
            </div>
          ` : ''}

          <!-- Perforated Boarding Pass Footer -->
          <div class="boarding-divider pt-3 flex items-center justify-between gap-2">
            <div class="flex flex-wrap gap-1.5">
              <button type="button" onclick="focusPlaceOnMap('${safeId}', true)" class="text-[11px] btn-soft px-2.5 py-1.5 rounded-xl font-bold active:scale-95 transition">📍 Peta</button>
              <a href="${escapeHtml(dirHref)}" target="_blank" rel="noopener" class="text-[11px] btn-soft px-2.5 py-1.5 rounded-xl font-bold active:scale-95 transition">🧭 Rute</a>
              ${p.maps_url ? `<a href="${escapeHtml(mapsHref)}" target="_blank" rel="noopener" class="text-[11px] theme-soft text-muted px-2 py-1.5 rounded-xl font-semibold">🔗</a>` : ''}
              ${!isVisited ? `<button type="button" onclick="quickMarkVisited('${safeId}')" class="text-[11px] bg-emerald-500/15 text-emerald-600 px-2.5 py-1.5 rounded-xl font-bold active:scale-95 transition">✓ Pergi</button>` : ''}
            </div>
            <div class="flex gap-1.5 shrink-0">
              <button type="button" onclick="openPlaceModal('${safeId}')" class="text-[11px] btn-soft px-2.5 py-1.5 rounded-xl" title="Edit">✏️</button>
              <button type="button" onclick="deletePlace('${safeId}')" class="text-[11px] bg-rose-500/10 text-rose-500 px-2.5 py-1.5 rounded-xl" title="Hapus">🗑️</button>
            </div>
          </div>
        </div>
      </div>`;
  }).join('');
}

// ================= QUICK IDEA & DATE ROULETTE (ACAK KENCAN) =================

function quickAddPlaceIdea(nama, kategori) {
  openPlaceModal();
  document.getElementById('placeNama').value = nama;
  document.getElementById('placeKategori').value = kategori;
  setTimeout(() => document.getElementById('placeLokasi')?.focus(), 120);
}

function openDateRoulette() {
  const wishlist = (window.state.places || []).filter(p => p.status === 'wishlist');
  if (!wishlist.length) {
    showToast('Tambah minimal 1 tempat di Wishlist dulu ya 🗺️');
    openPlaceModal();
    return;
  }
  const m = document.getElementById('dateRouletteModal');
  m.classList.remove('hidden');
  m.classList.add('flex');
  spinDateRoulette();
}

function closeDateRoulette() {
  clearInterval(rouletteTimer);
  const m = document.getElementById('dateRouletteModal');
  m.classList.add('hidden');
  m.classList.remove('flex');
}

function spinDateRoulette() {
  const wishlist = (window.state.places || []).filter(p => p.status === 'wishlist');
  if (!wishlist.length) return;

  const iconEl = document.getElementById('rouletteIcon');
  const nameEl = document.getElementById('rouletteName');
  const locEl = document.getElementById('rouletteLoc');
  const actionsEl = document.getElementById('rouletteActions');
  if (actionsEl) actionsEl.classList.add('opacity-40', 'pointer-events-none');

  clearInterval(rouletteTimer);
  let ticks = 0;
  const maxTicks = wishlist.length === 1 ? 4 : 14;

  rouletteTimer = setInterval(() => {
    const pick = wishlist[Math.floor(Math.random() * wishlist.length)];
    currentRoulettePlaceId = pick.id;
    if (iconEl) iconEl.innerText = PLACE_CATEGORY_ICONS[pick.kategori] || '📍';
    if (nameEl) nameEl.innerText = pick.nama;
    if (locEl) locEl.innerText = pick.lokasi ? `📍 ${pick.lokasi}` : pick.kategori;
    ticks++;

    if (ticks >= maxTicks) {
      clearInterval(rouletteTimer);
      if (actionsEl) actionsEl.classList.remove('opacity-40', 'pointer-events-none');
      const dirBtn = document.getElementById('rouletteDirBtn');
      if (dirBtn) dirBtn.href = buildGoogleMapsDirectionsUrl(pick);
      triggerHeartBurst(['🎲', '✨', '💖', '🗺️']);
    }
  }, 85);
}

function viewRouletteOnMap() {
  if (!currentRoulettePlaceId) return;
  closeDateRoulette();
  focusPlaceOnMap(currentRoulettePlaceId, true);
}

// ================= MODAL TAMBAH / EDIT DESTINASI + LIVE MAP PREVIEW =================

function openPlaceModal(editId = '', forceVisited = false) {
  closeQuickAddSheet();
  tempPlaceFile = null;
  tempPlaceExistingPath = '';
  tempPlaceRating = 0;

  document.getElementById('placeForm').reset();
  document.getElementById('editPlaceId').value = editId;

  const modalMapWrap = document.getElementById('placeModalMapWrap');
  if (modalMapWrap) modalMapWrap.classList.add('hidden');

  const previewBox = document.getElementById('placePhotoPreview');
  previewBox.innerHTML = '<span class="text-xs text-muted">📷 Tambah foto tempat (opsional)</span>';

  if (editId) {
    const p = window.state.places.find(x => x.id === editId);
    if (!p) return;
    document.getElementById('placeModalTitle').innerText = forceVisited ? 'Yeay! Stempel Paspor Baru 🎉' : 'Edit Destinasi 🗺️';
    document.getElementById('placeNama').value = p.nama || '';
    document.getElementById('placeLokasi').value = p.lokasi || '';
    document.getElementById('placeMapsUrl').value = p.maps_url || '';
    document.getElementById('placeKategori').value = p.kategori || 'Kafe & Kuliner';
    document.getElementById('placeStatus').value = forceVisited ? 'visited' : (p.status || 'wishlist');
    document.getElementById('placeTanggal').value = forceVisited && !p.tanggal_kunjungan
      ? new Date().toISOString().slice(0, 10)
      : cleanDate(p.tanggal_kunjungan);
    document.getElementById('placeBiaya').value = p.estimasi_biaya ? Number(p.estimasi_biaya).toLocaleString('id-ID') : '';
    document.getElementById('placeCatatan').value = p.catatan || '';
    tempPlaceRating = forceVisited && !p.rating ? 5 : Number(p.rating || 0);
    tempPlaceExistingPath = p.foto_url || '';

    const imgUrl = getCachedMediaUrl(p.foto_url);
    if (imgUrl) {
      previewBox.innerHTML = `<img src="${imgUrl}" class="w-full h-full object-cover rounded-xl">`;
    }
  } else {
    document.getElementById('placeModalTitle').innerText = 'Tambah Destinasi Jalan-Jalan 🗺️';
    document.getElementById('placeStatus').value = 'wishlist';
  }

  togglePlaceRatingVisibility();
  renderPlaceRatingButtons();

  const m = document.getElementById('placeModal');
  m.classList.remove('hidden');
  m.classList.add('flex');
}

function previewPlaceOnModalMap() {
  const nama = document.getElementById('placeNama').value.trim();
  const lokasi = document.getElementById('placeLokasi').value.trim();
  const maps_url = document.getElementById('placeMapsUrl').value.trim();
  if (!nama && !lokasi && !maps_url) {
    return showToast('Isi nama tempat, kota, atau link Google Maps dulu ya 📍');
  }
  const wrap = document.getElementById('placeModalMapWrap');
  const frame = document.getElementById('placeModalMapFrame');
  if (wrap && frame) {
    frame.src = buildGoogleMapsEmbedUrl({ nama, lokasi, maps_url }, 15);
    wrap.classList.remove('hidden');
  }
}

function quickMarkVisited(id) { openPlaceModal(id, true); }

function closePlaceModal() {
  const m = document.getElementById('placeModal');
  m.classList.add('hidden');
  m.classList.remove('flex');
}

function togglePlaceRatingVisibility() {
  const status = document.getElementById('placeStatus').value;
  document.getElementById('placeRatingGroup').classList.toggle('hidden', status !== 'visited');
}

function setPlaceRating(r) {
  tempPlaceRating = r;
  renderPlaceRatingButtons();
}

function renderPlaceRatingButtons() {
  const el = document.getElementById('placeStarButtons');
  if (!el) return;
  el.innerHTML = [1, 2, 3, 4, 5].map(i => `
    <button type="button" onclick="setPlaceRating(${i})" class="text-2xl transition active:scale-90 ${i <= tempPlaceRating ? 'text-amber-400' : 'text-muted/40'}">★</button>
  `).join('');
}

function handlePlacePhotoChange(e) {
  const file = e.target.files[0];
  if (!file) return;
  tempPlaceFile = file;
  const url = URL.createObjectURL(file);
  document.getElementById('placePhotoPreview').innerHTML = `<img src="${url}" class="w-full h-full object-cover rounded-xl">`;
}

async function savePlace(e) {
  e.preventDefault();
  const editId = document.getElementById('editPlaceId').value;
  const nama = document.getElementById('placeNama').value.trim();
  if (!nama) return showToast('Masukkan nama tempat dulu ya!');

  const btn = document.getElementById('btnSavePlace');
  btn.disabled = true;
  btn.innerText = 'Menyimpan...';

  try {
    let fotoPath = tempPlaceExistingPath;
    if (tempPlaceFile) {
      fotoPath = await uploadMedia(tempPlaceFile, 'places', { maxDim: 1080, quality: 0.8 });
      if (tempPlaceExistingPath) await deleteMedia(tempPlaceExistingPath);
    }

    const status = document.getElementById('placeStatus').value;
    const payload = {
      nama,
      lokasi: document.getElementById('placeLokasi').value.trim(),
      maps_url: document.getElementById('placeMapsUrl').value.trim(),
      kategori: document.getElementById('placeKategori').value,
      status,
      tanggal_kunjungan: document.getElementById('placeTanggal').value || null,
      estimasi_biaya: parseCurrency(document.getElementById('placeBiaya').value),
      rating: status === 'visited' ? tempPlaceRating : 0,
      catatan: document.getElementById('placeCatatan').value.trim(),
      foto_url: fotoPath,
      oleh: getCurrentActorName()
    };

    let res;
    if (editId) {
      res = await window.sb.from('places').update(payload).eq('id', editId).select('id').single();
    } else {
      res = await window.sb.from('places').insert(payload).select('id').single();
    }
    if (res.error) throw res.error;

    if (res.data?.id) selectedMapPlaceId = res.data.id;

    closePlaceModal();
    await loadAllData(true);
    showToast(status === 'visited' ? 'Stempel paspor jalan-jalan tersimpan! 🎉' : 'Masuk wishlist jalan-jalan! 🗺️');
    if (status === 'visited') triggerHeartBurst(['🛂', '✈️', '💖', '✨']);
  } catch (err) {
    console.error(err);
    showToast('Gagal menyimpan tempat: ' + err.message);
  } finally {
    btn.disabled = false;
    btn.innerText = 'Simpan Destinasi';
  }
}

async function deletePlace(id) {
  const place = window.state.places.find(p => p.id === id);
  if (!confirm(`Hapus "${place?.nama || 'tempat ini'}" dari daftar jalan-jalan?`)) return;
  try {
    const { error } = await window.sb.from('places').delete().eq('id', id);
    if (error) throw error;
    if (place?.foto_url) await deleteMedia(place.foto_url);
    if (selectedMapPlaceId === id) selectedMapPlaceId = null;
    showToast('Destinasi dihapus');
    await loadAllData(true);
  } catch (err) {
    showToast('Gagal menghapus: ' + err.message);
  }
}
