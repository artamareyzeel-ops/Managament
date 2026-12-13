// ============================================================================
// MODUL JALAN-JALAN & DATE BUCKET LIST (WISHLIST & VISITED)
// ============================================================================

const PLACE_CATEGORY_ICONS = {
  'Kafe & Kuliner': '☕',
  'Wisata Alam': '🌿',
  'Staycation': '🏨',
  'Hiburan & Event': '🎡',
  'Belanja & Kota': '🛍️',
  'Lainnya': '✨'
};

let tempPlaceFile = null;
let tempPlaceExistingPath = '';
let tempPlaceRating = 0;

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

function renderStars(rating) {
  const r = Number(rating || 0);
  if (!r) return '';
  return '★'.repeat(r) + '☆'.repeat(5 - r);
}

function renderPlaces() {
  const places = window.state.places || [];
  const wishlistCount = places.filter(p => p.status === 'wishlist').length;
  const visitedCount = places.filter(p => p.status === 'visited').length;

  const statW = document.getElementById('placeCountWishlist');
  const statV = document.getElementById('placeCountVisited');
  if (statW) statW.innerText = wishlistCount;
  if (statV) statV.innerText = visitedCount;

  // Preview ala Tiket Jalan-Jalan di Beranda
  const homePlaceEl = document.getElementById('homeNextPlace');
  if (homePlaceEl) {
    const nextWishlist = places.find(p => p.status === 'wishlist') || places[0];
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

  const filtered = places.filter(p => {
    if (window.state.placeStatusFilter !== 'all' && p.status !== window.state.placeStatusFilter) return false;
    if (window.state.placeCategoryFilter !== 'all' && p.kategori !== window.state.placeCategoryFilter) return false;
    return true;
  });

  const listEl = document.getElementById('placesList');
  if (!listEl) return;

  if (!filtered.length) {
    listEl.innerHTML = `
      <div class="theme-card p-8 rounded-3xl text-center space-y-2">
        <div class="text-3xl">🗺️</div>
        <p class="text-xs font-semibold text-strong">Belum ada destinasi di sini</p>
        <p class="text-[11px] text-muted">Catat kafe lucu, pantai, atau tempat liburan yang mau kita kunjungi berdua!</p>
      </div>`;
    return;
  }

  listEl.innerHTML = filtered.map(p => {
    const imgUrl = getCachedMediaUrl(p.foto_url);
    const catIcon = PLACE_CATEGORY_ICONS[p.kategori] || '📍';
    const isVisited = p.status === 'visited';
    const safeId = escapeHtml(p.id);
    const mapsHref = p.maps_url && p.maps_url.startsWith('http')
      ? p.maps_url
      : (p.lokasi || p.nama ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent((p.nama + ' ' + (p.lokasi || '')).trim())}` : '');

    return `
      <div class="theme-card rounded-3xl overflow-hidden shadow-sm">
        ${imgUrl ? `
          <div class="relative h-36 w-full overflow-hidden">
            <img src="${imgUrl}" class="w-full h-full object-cover" alt="${escapeHtml(p.nama)}">
            <div class="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent"></div>
            <span class="absolute top-3 left-3 text-[10px] font-bold px-2.5 py-1 rounded-full backdrop-blur-md ${isVisited ? 'bg-emerald-500/90 text-white' : 'bg-white/90 text-pink-700'}">
              ${isVisited ? '✓ Sudah Pergi' : '✨ Wishlist'}
            </span>
            ${isVisited && p.rating ? `<span class="absolute top-3 right-3 text-xs bg-black/50 text-amber-300 px-2.5 py-0.5 rounded-full backdrop-blur-sm">${renderStars(p.rating)}</span>` : ''}
            <div class="absolute bottom-2.5 left-3 right-3 text-white">
              <h4 class="font-bold text-sm truncate drop-shadow">${escapeHtml(p.nama)}</h4>
            </div>
          </div>
        ` : ''}

        <div class="p-4 space-y-2.5">
          ${!imgUrl ? `
            <div class="flex justify-between items-start gap-2">
              <div class="flex items-center gap-2.5 min-w-0">
                <span class="w-10 h-10 rounded-xl theme-soft flex items-center justify-center text-lg shrink-0">${catIcon}</span>
                <div class="min-w-0">
                  <h4 class="text-sm font-bold text-strong truncate">${escapeHtml(p.nama)}</h4>
                  <p class="text-[11px] text-muted truncate">${escapeHtml(p.kategori)}</p>
                </div>
              </div>
              <span class="text-[10px] font-bold px-2.5 py-1 rounded-full shrink-0 ${isVisited ? 'bg-emerald-500/15 text-emerald-500' : 'theme-badge'}">
                ${isVisited ? '✓ Sudah Pergi' : '✨ Wishlist'}
              </span>
            </div>
          ` : ''}

          <div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted">
            ${p.lokasi ? `<span>📍 ${escapeHtml(p.lokasi)}</span>` : ''}
            ${p.estimasi_biaya ? `<span>💰 ${formatRp(p.estimasi_biaya)}</span>` : ''}
            ${p.tanggal_kunjungan ? `<span>📅 ${formatPrettyDate(p.tanggal_kunjungan)}</span>` : ''}
            ${!imgUrl && isVisited && p.rating ? `<span class="text-amber-400 font-bold">${renderStars(p.rating)}</span>` : ''}
          </div>

          ${p.catatan ? `<p class="text-xs text-strong/85 theme-soft p-2.5 rounded-xl leading-relaxed">"${escapeHtml(p.catatan)}"</p>` : ''}

          <div class="pt-2 border-t border-theme flex items-center justify-between gap-2">
            <div class="flex gap-1.5">
              ${mapsHref ? `<a href="${escapeHtml(mapsHref)}" target="_blank" rel="noopener" class="text-[11px] btn-soft px-2.5 py-1.5 rounded-xl font-semibold">🗺️ Maps</a>` : ''}
              ${!isVisited ? `<button onclick="quickMarkVisited('${safeId}')" class="text-[11px] bg-emerald-500/15 text-emerald-600 px-2.5 py-1.5 rounded-xl font-bold active:scale-95 transition">✓ Tandai Pergi</button>` : ''}
            </div>
            <div class="flex gap-1.5">
              <button onclick="openPlaceModal('${safeId}')" class="text-[11px] btn-soft px-2.5 py-1.5 rounded-xl" title="Edit">✏️</button>
              <button onclick="deletePlace('${safeId}')" class="text-[11px] bg-rose-500/10 text-rose-500 px-2.5 py-1.5 rounded-xl" title="Hapus">🗑️</button>
            </div>
          </div>
        </div>
      </div>`;
  }).join('');
}

function openPlaceModal(editId = '', forceVisited = false) {
  closeQuickAddSheet();
  tempPlaceFile = null;
  tempPlaceExistingPath = '';
  tempPlaceRating = 0;

  document.getElementById('placeForm').reset();
  document.getElementById('editPlaceId').value = editId;

  const previewBox = document.getElementById('placePhotoPreview');
  previewBox.innerHTML = '<span class="text-xs text-muted">📷 Tambah foto tempat (opsional)</span>';

  if (editId) {
    const p = window.state.places.find(x => x.id === editId);
    if (!p) return;
    document.getElementById('placeModalTitle').innerText = forceVisited ? 'Yeay! Sudah Pergi ke Sini 🎉' : 'Edit Destinasi 🗺️';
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
    document.getElementById('placeModalTitle').innerText = 'Tambah Rencana Jalan-Jalan 🗺️';
    document.getElementById('placeStatus').value = 'wishlist';
  }

  togglePlaceRatingVisibility();
  renderPlaceRatingButtons();

  const m = document.getElementById('placeModal');
  m.classList.remove('hidden');
  m.classList.add('flex');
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
      res = await window.sb.from('places').update(payload).eq('id', editId);
    } else {
      res = await window.sb.from('places').insert(payload);
    }
    if (res.error) throw res.error;

    closePlaceModal();
    await loadAllData(true);
    showToast(status === 'visited' ? 'Kenangan jalan-jalan tersimpan! 🎉' : 'Masuk wishlist jalan-jalan! 🗺️');
    if (status === 'visited') triggerHeartBurst();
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
    showToast('Destinasi dihapus');
    await loadAllData(true);
  } catch (err) {
    showToast('Gagal menghapus: ' + err.message);
  }
}
