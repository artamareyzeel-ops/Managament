// ============================================================================
// MODUL ALBUM KENANGAN POLAROID (MEMORIES & LIGHTBOX)
// ============================================================================

let tempMemoryFile = null;
let currentLightboxId = null;

function setMemoryMoodFilter(mood) {
  window.state.memoryMoodFilter = mood;
  renderMemories();
}

function renderMemories() {
  const memories = window.state.memories;

  const countEl = document.getElementById('memoryTotalCount');
  if (countEl) countEl.innerText = `${memories.length} Momen`;

  // Preview 1 Kenangan Terbaru di Beranda
  const homeMemEl = document.getElementById('homeLatestMemory');
  if (homeMemEl) {
    const latest = memories[0];
    if (latest) {
      const imgUrl = getCachedMediaUrl(latest.foto_url);
      homeMemEl.innerHTML = `
        <div onclick="openLightbox('${escapeHtml(latest.id)}')" class="polaroid-card cursor-pointer max-w-full">
          <div class="w-full h-44 rounded-lg overflow-hidden bg-pink-50">
            ${imgUrl ? `<img src="${imgUrl}" class="w-full h-full object-cover" alt="${escapeHtml(latest.judul)}">` : '<div class="w-full h-full flex items-center justify-center text-3xl">📸</div>'}
          </div>
          <div class="pt-2.5 px-1 flex justify-between items-end gap-2">
            <div class="min-w-0">
              <p class="font-handwriting text-xl leading-tight font-bold truncate">${escapeHtml(latest.judul)}</p>
              <p class="text-[10px] opacity-65 mt-0.5">${formatPrettyDate(latest.tanggal)}${latest.lokasi ? ' • ' + escapeHtml(latest.lokasi) : ''}</p>
            </div>
            <span class="text-xs shrink-0">${escapeHtml(latest.mood || '💖')}</span>
          </div>
        </div>`;
    } else {
      homeMemEl.innerHTML = `
        <div onclick="openMemoryModal()" class="theme-card p-5 rounded-2xl text-center text-xs text-muted cursor-pointer">
          📸 Album kenangan masih kosong. Ketuk untuk abadikan foto berdua pertama kita!
        </div>`;
    }
  }

  // Filter Mood di Tab Kenangan
  const filtered = window.state.memoryMoodFilter === 'all'
    ? memories
    : memories.filter(m => m.mood === window.state.memoryMoodFilter);

  const gridEl = document.getElementById('memoriesGrid');
  if (!gridEl) return;

  if (!filtered.length) {
    gridEl.innerHTML = `
      <div class="col-span-2 theme-card p-8 rounded-3xl text-center space-y-2">
        <div class="text-3xl">📸</div>
        <p class="text-xs font-semibold text-strong">Belum ada foto di momen ini</p>
        <p class="text-[11px] text-muted">Abadikan senyum, kencan, dan perjalanan kecil kita di bingkai Polaroid.</p>
      </div>`;
    return;
  }

  gridEl.innerHTML = filtered.map(m => {
    const imgUrl = getCachedMediaUrl(m.foto_url);
    return `
      <div onclick="openLightbox('${escapeHtml(m.id)}')" class="polaroid-card cursor-pointer flex flex-col">
        <div class="aspect-square w-full rounded-lg overflow-hidden bg-pink-50/60 relative">
          ${imgUrl ? `<img src="${imgUrl}" loading="lazy" class="w-full h-full object-cover" alt="${escapeHtml(m.judul)}">` : '<div class="w-full h-full flex items-center justify-center text-2xl">📸</div>'}
          <span class="absolute bottom-1.5 right-1.5 text-[10px] bg-white/85 backdrop-blur-sm px-1.5 py-0.5 rounded-full shadow-sm">${escapeHtml((m.mood || '💖').split(' ')[0])}</span>
        </div>
        <div class="pt-2 px-0.5">
          <p class="font-handwriting text-lg font-bold leading-tight truncate">${escapeHtml(m.judul)}</p>
          <p class="text-[10px] opacity-65 mt-0.5 truncate">${formatPrettyDate(m.tanggal)}</p>
        </div>
      </div>`;
  }).join('');
}

// ================= MODAL UPLOAD KENANGAN =================

function openMemoryModal() {
  closeQuickAddSheet();
  tempMemoryFile = null;
  document.getElementById('memoryForm').reset();
  document.getElementById('memTanggal').value = new Date().toISOString().slice(0, 10);
  document.getElementById('memoryPhotoPreview').innerHTML = `
    <div class="text-center space-y-1">
      <div class="text-3xl">📸</div>
      <p class="text-xs font-semibold text-strong">Ketuk untuk pilih foto kenangan</p>
      <p class="text-[10px] text-muted">Otomatis dikompres jernih & aman di ruang privat</p>
    </div>`;

  const m = document.getElementById('memoryModal');
  m.classList.remove('hidden');
  m.classList.add('flex');
}

function closeMemoryModal() {
  const m = document.getElementById('memoryModal');
  m.classList.add('hidden');
  m.classList.remove('flex');
}

function handleMemoryPhotoChange(e) {
  const file = e.target.files[0];
  if (!file) return;
  tempMemoryFile = file;
  const url = URL.createObjectURL(file);
  document.getElementById('memoryPhotoPreview').innerHTML = `<img src="${url}" class="w-full h-full object-cover rounded-2xl">`;
}

async function saveMemory(e) {
  e.preventDefault();
  if (!tempMemoryFile) return showToast('Pilih foto kenangan dulu ya 📸');
  const judul = document.getElementById('memJudul').value.trim();
  if (!judul) return showToast('Tulis judul singkat untuk foto ini!');

  const btn = document.getElementById('btnSaveMemory');
  btn.disabled = true;
  btn.innerText = 'Mengunggah Foto...';

  try {
    const fotoPath = await uploadMedia(tempMemoryFile, 'memories', { maxDim: 1280, quality: 0.84 });

    const payload = {
      judul,
      tanggal: document.getElementById('memTanggal').value || new Date().toISOString().slice(0, 10),
      lokasi: document.getElementById('memLokasi').value.trim(),
      mood: document.getElementById('memMood').value,
      cerita: document.getElementById('memCerita').value.trim(),
      foto_url: fotoPath,
      oleh: getCurrentActorName()
    };

    const { error } = await window.sb.from('memories').insert(payload);
    if (error) {
      await deleteMedia(fotoPath);
      throw error;
    }

    closeMemoryModal();
    await loadAllData(true);
    triggerHeartBurst();
    showToast('Kenangan berhasil diabadikan 📸💖');
  } catch (err) {
    console.error(err);
    showToast('Gagal mengunggah kenangan: ' + err.message);
  } finally {
    btn.disabled = false;
    btn.innerText = 'Abadikan Kenangan';
  }
}

// ================= LIGHTBOX POLAROID =================

function openLightbox(id) {
  const mem = window.state.memories.find(m => m.id === id);
  if (!mem) return;
  currentLightboxId = id;

  const imgUrl = getCachedMediaUrl(mem.foto_url);
  document.getElementById('lightboxImg').src = imgUrl;
  document.getElementById('lightboxTitle').innerText = mem.judul;
  document.getElementById('lightboxMeta').innerText = `${formatPrettyDate(mem.tanggal)}${mem.lokasi ? ' • 📍 ' + mem.lokasi : ''} • ${mem.mood || '💖'}`;
  const storyEl = document.getElementById('lightboxStory');
  if (mem.cerita) {
    storyEl.innerText = mem.cerita;
    storyEl.classList.remove('hidden');
  } else {
    storyEl.classList.add('hidden');
  }
  document.getElementById('lightboxAuthor').innerText = mem.oleh ? `Diabadikan oleh ${mem.oleh}` : '';

  const m = document.getElementById('memoryLightbox');
  m.classList.remove('hidden');
  m.classList.add('flex');
}

function closeLightbox() {
  const m = document.getElementById('memoryLightbox');
  m.classList.add('hidden');
  m.classList.remove('flex');
  currentLightboxId = null;
}

async function deleteCurrentMemory() {
  if (!currentLightboxId) return;
  const mem = window.state.memories.find(m => m.id === currentLightboxId);
  if (!confirm(`Hapus kenangan "${mem?.judul || 'foto ini'}" secara permanen?`)) return;

  try {
    const { error } = await window.sb.from('memories').delete().eq('id', currentLightboxId);
    if (error) throw error;
    if (mem?.foto_url) await deleteMedia(mem.foto_url);
    closeLightbox();
    showToast('Kenangan dihapus');
    await loadAllData(true);
  } catch (err) {
    showToast('Gagal menghapus: ' + err.message);
  }
}

function shareCurrentMemoryWA() {
  if (!currentLightboxId) return;
  const mem = window.state.memories.find(m => m.id === currentLightboxId);
  if (!mem) return;
  let msg = `📸 *Kenangan Kita: ${mem.judul}*\n📅 ${formatPrettyDate(mem.tanggal)}`;
  if (mem.lokasi) msg += `\n📍 ${mem.lokasi}`;
  if (mem.cerita) msg += `\n\n"${mem.cerita}"`;
  msg += `\n\n— ${window.state.settings.AppTitle || 'Our Future'} 💖`;
  window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank');
}
