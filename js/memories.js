// ============================================================================
// MODUL ALBUM KENANGAN v6 — COUPLE PHOTOBOOK, AI SMART LAYOUT (100% LOKAL)
// & SOCIAL MEDIA COLLAGE STUDIO (IG STORY 9:16, FEED 4:5, SQUARE 1:1)
// ============================================================================

const MEMORY_MOODS = [
  { id: 'all', label: 'Semua', icon: '✨' },
  { id: '🥰 Bahagia', label: 'Bahagia', icon: '🥰' },
  { id: '💘 Romantis', label: 'Romantis', icon: '💘' },
  { id: '😂 Seru & Lucu', label: 'Seru', icon: '😂' },
  { id: '🌅 Healing', label: 'Healing', icon: '🌅' },
  { id: '🎉 Hari Spesial', label: 'Spesial', icon: '🎉' }
];

const ALBUM_LAYOUT_MODES = [
  { id: 'magazine', label: 'AI Magazine', icon: '✨' },
  { id: 'polaroid', label: 'Polaroid', icon: '📌' },
  { id: 'film', label: '35mm Film', icon: '🎞️' },
  { id: 'timeline', label: 'Timeline', icon: '🗓️' }
];

const STUDIO_FORMATS = {
  story: { label: 'IG Story 9:16', w: 1080, h: 1920 },
  feed: { label: 'IG Feed 4:5', w: 1080, h: 1350 },
  square: { label: 'Square 1:1', w: 1080, h: 1080 }
};

const STUDIO_BG_PRESETS = [
  { id: 'ai', label: '✨ AI Auto' },
  { id: 'blush', label: '🌸 Blush', bg1: '#FFF3F7', bg2: '#FCE4EC', text: '#5A1E3A', muted: '#9D5D79', accent: '#DB2777', card: '#FFFFFF' },
  { id: 'cream', label: '🤍 Cream', bg1: '#FCF8F2', bg2: '#F5EBDF', text: '#3F2E27', muted: '#8B7368', accent: '#B56576', card: '#FFFFFF' },
  { id: 'velvet', label: '🌙 Velvet', bg1: '#1A1124', bg2: '#2B1836', text: '#FFF2F8', muted: '#C8AECF', accent: '#EC6D9A', card: '#FFF9FB' },
  { id: 'matcha', label: '🍵 Matcha', bg1: '#F4F8F0', bg2: '#E4EFE0', text: '#243A2C', muted: '#647F6D', accent: '#5C8357', card: '#FFFFFC' }
];

const QUICK_MEMORY_IDEAS = [
  { judul: 'Kencan Favorit Kita', mood: '💘 Romantis', icon: '💘' },
  { judul: 'Foto Lucu Berdua', mood: '😂 Seru & Lucu', icon: '😂' },
  { judul: 'Jalan-Jalan Healing', mood: '🌅 Healing', icon: '🌅' }
];

let tempMemoryFile = null;
let currentLightboxId = null;

// Cache analisis visual lokal (100% di browser): id -> { ratio, orientation, palette: ['#...'], avgColor, isDark, blobUrl }
const memoryMetaCache = {};
let isAnalyzingMeta = false;

// State Social Media Studio
const studioState = {
  selectedIds: [],
  format: 'story',       // 'story' | 'feed' | 'square'
  template: 'editorial', // 'editorial' | 'polaroid' | 'film' | 'palette'
  bgPreset: 'ai',
  title: '',
  subtitle: '',
  showStamp: true,
  isRendering: false
};

// ================= LOCAL AI VISUAL ANALYZER (100% DI BROWSER, BEBAS CORS) =================

function rgbToHex(r, g, b) {
  const toH = (n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');
  return `#${toH(r)}${toH(g)}${toH(b)}`;
}

function mixRgb(c1, c2, weight = 0.5) {
  return [
    Math.round(c1[0] * (1 - weight) + c2[0] * weight),
    Math.round(c1[1] * (1 - weight) + c2[1] * weight),
    Math.round(c1[2] * (1 - weight) + c2[2] * weight)
  ];
}

function hexToRgb(hex) {
  const clean = String(hex || '#DB2777').replace('#', '');
  const n = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function colorLuminance(rgb) {
  return (0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2]) / 255;
}

async function loadSafeImageForCanvas(memory) {
  const url = getCachedMediaUrl(memory.foto_url);
  if (!url) throw new Error('URL foto belum tersedia');

  // Gunakan fetch -> Blob -> ObjectURL agar Canvas 100% aman (tidak tainted) di semua browser
  let blobUrl = memoryMetaCache[memory.id]?.blobUrl;
  if (!blobUrl) {
    const res = await fetch(url);
    if (!res.ok) throw new Error('Gagal memuat gambar');
    const blob = await res.blob();
    blobUrl = URL.createObjectURL(blob);
    memoryMetaCache[memory.id] = { ...(memoryMetaCache[memory.id] || {}), blobUrl };
  }

  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Gagal memproses gambar'));
    img.src = blobUrl;
  });
}

function extractVisualSignature(img) {
  const ratio = img.naturalWidth && img.naturalHeight ? img.naturalWidth / img.naturalHeight : 1;
  let orientation = 'square';
  if (ratio >= 1.2) orientation = 'landscape';
  else if (ratio <= 0.85) orientation = 'portrait';

  // Downsample ke 32x32 untuk ekstraksi warna super cepat di browser
  const size = 32;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(img, 0, 0, size, size);
  const data = ctx.getImageData(0, 0, size, size).data;

  // Kuantisasi sederhana (color histogram buckets) untuk menemukan 5 warna harmonis dominan
  const buckets = {};
  let rSum = 0, gSum = 0, bSum = 0, count = 0;

  for (let i = 0; i < data.length; i += 4) {
    const a = data[i + 3];
    if (a < 180) continue;
    const r = data[i], g = data[i + 1], b = data[i + 2];
    rSum += r; gSum += g; bSum += b; count++;

    const qr = Math.floor(r / 36) * 36 + 18;
    const qg = Math.floor(g / 36) * 36 + 18;
    const qb = Math.floor(b / 36) * 36 + 18;
    const key = `${qr},${qg},${qb}`;
    if (!buckets[key]) buckets[key] = { r: 0, g: 0, b: 0, n: 0 };
    buckets[key].r += r;
    buckets[key].g += g;
    buckets[key].b += b;
    buckets[key].n++;
  }

  const avgRgb = count ? [Math.round(rSum / count), Math.round(gSum / count), Math.round(bSum / count)] : [219, 39, 119];

  const sortedBuckets = Object.values(buckets)
    .sort((a, b) => b.n - a.n)
    .map(b => [Math.round(b.r / b.n), Math.round(b.g / b.n), Math.round(b.b / b.n)]);

  // Pilih 5 warna yang cukup berjarak satu sama lain agar paletnya estetik
  const paletteRgb = [];
  for (const col of sortedBuckets) {
    const farEnough = paletteRgb.every(p => {
      const dist = Math.hypot(p[0] - col[0], p[1] - col[1], p[2] - col[2]);
      return dist > 48;
    });
    if (farEnough) paletteRgb.push(col);
    if (paletteRgb.length >= 5) break;
  }
  while (paletteRgb.length < 5) {
    const fallback = mixRgb(avgRgb, [255, 245, 248], 0.2 * (paletteRgb.length + 1));
    paletteRgb.push(fallback);
  }

  // Cari 1 warna paling vibrant sebagai aksen
  const accentRgb = [...paletteRgb].sort((a, b) => {
    const satA = Math.max(...a) - Math.min(...a);
    const satB = Math.max(...b) - Math.min(...b);
    return satB - satA;
  })[0] || avgRgb;

  return {
    ratio,
    orientation,
    avgRgb,
    accentHex: rgbToHex(...accentRgb),
    palette: paletteRgb.map(c => rgbToHex(...c)),
    isDark: colorLuminance(avgRgb) < 0.45
  };
}

async function analyzeMemoriesInBackground() {
  if (isAnalyzingMeta) return;
  const memories = window.state.memories || [];
  const pending = memories.filter(m => !memoryMetaCache[m.id]?.palette && getCachedMediaUrl(m.foto_url));
  if (!pending.length) return;

  isAnalyzingMeta = true;
  let analyzedCount = 0;

  try {
    for (const m of pending.slice(0, 18)) {
      try {
        const img = await loadSafeImageForCanvas(m);
        const sig = extractVisualSignature(img);
        memoryMetaCache[m.id] = { ...(memoryMetaCache[m.id] || {}), ...sig };
        analyzedCount++;
      } catch (_) {}
    }
    if (analyzedCount > 0 && window.state.currentTab === 'memories') {
      renderMemoriesGalleryOnly();
    }
  } finally {
    isAnalyzingMeta = false;
  }
}

// ================= FILTER & LAYOUT SWITCHER =================

function getCurrentAlbumLayout() {
  const saved = window.state.settings.AlbumLayout || 'magazine';
  return ALBUM_LAYOUT_MODES.some(m => m.id === saved) ? saved : 'magazine';
}

async function setAlbumLayout(modeId) {
  window.state.settings.AlbumLayout = modeId;
  renderMemories();
  try {
    if (typeof upsertSettingsKeys === 'function') {
      await upsertSettingsKeys({ AlbumLayout: modeId });
    }
  } catch (_) {}
}

function setMemoryMoodFilter(mood) {
  window.state.memoryMoodFilter = mood;
  renderMemories();
}

function quickAddMemoryIdea(judul, mood) {
  openMemoryModal();
  document.getElementById('memJudul').value = judul;
  document.getElementById('memMood').value = mood;
}

// ================= RENDER ALBUM & HOME PREVIEW =================

function renderMemories() {
  const memories = window.state.memories || [];
  const s = window.state.settings || {};
  const p1 = s.Partner1 || 'Aku';
  const p2 = s.Partner2 || 'Kamu';

  // Statistik Photobook Banner
  const uniqueLocations = new Set(memories.map(m => (m.lokasi || '').trim().toLowerCase()).filter(Boolean)).size;
  const moodCounts = {};
  memories.forEach(m => { if (m.mood) moodCounts[m.mood] = (moodCounts[m.mood] || 0) + 1; });
  const topMood = Object.entries(moodCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || '🥰 Bahagia';

  const setText = (id, val) => { const el = document.getElementById(id); if (el) el.innerText = val; };
  setText('photobookCoupleLabel', `${p1} ♥ ${p2}`);
  setText('memoryTotalCount', memories.length);
  setText('memoryLocationCount', uniqueLocations);
  setText('memoryTopMood', topMood.split(' ')[0] || '🥰');

  // Preview 2 Polaroid Terbaru di Beranda
  const homeMemEl = document.getElementById('homeLatestMemory');
  if (homeMemEl) {
    const latestTwo = memories.slice(0, 2);
    if (latestTwo.length) {
      homeMemEl.innerHTML = `
        <div class="grid ${latestTwo.length === 1 ? 'grid-cols-1' : 'grid-cols-2'} gap-3 pt-1">
          ${latestTwo.map(m => {
            const imgUrl = getCachedMediaUrl(m.foto_url);
            return `
              <div onclick="openLightbox('${escapeHtml(m.id)}')" class="polaroid-card cursor-pointer flex flex-col">
                <div class="${latestTwo.length === 1 ? 'h-44' : 'aspect-square'} w-full rounded-lg overflow-hidden bg-pink-50/70 relative">
                  ${imgUrl ? `<img src="${imgUrl}" class="w-full h-full object-cover" alt="${escapeHtml(m.judul)}">` : '<div class="w-full h-full flex items-center justify-center text-3xl">📸</div>'}
                  <span class="absolute bottom-1.5 right-1.5 text-[10px] bg-white/90 px-1.5 py-0.5 rounded-full shadow-sm">${escapeHtml((m.mood || '💖').split(' ')[0])}</span>
                </div>
                <div class="pt-2 px-0.5">
                  <p class="font-handwriting text-lg font-bold leading-tight truncate">${escapeHtml(m.judul)}</p>
                  <p class="text-[10px] opacity-65 mt-0.5 truncate">${formatPrettyDate(m.tanggal)}</p>
                </div>
              </div>`;
          }).join('')}
        </div>`;
    } else {
      homeMemEl.innerHTML = `
        <div onclick="openMemoryModal()" class="polaroid-card cursor-pointer text-center py-6 px-4 space-y-1.5">
          <div class="text-3xl">📸🎞️</div>
          <p class="font-handwriting text-xl font-bold">Abadikan Momen Pertama Kita!</p>
          <p class="text-[11px] opacity-70">Ketuk bingkai ini untuk menyimpan foto kenangan berdua secara privat.</p>
        </div>`;
    }
  }

  // Render Layout Switcher Pills & Mood Filter Chips
  const currentLayout = getCurrentAlbumLayout();
  const layoutWrap = document.getElementById('albumLayoutSwitcher');
  if (layoutWrap) {
    layoutWrap.innerHTML = ALBUM_LAYOUT_MODES.map(mode => `
      <button type="button" onclick="setAlbumLayout('${mode.id}')"
        class="pill-tab ${currentLayout === mode.id ? 'active' : ''} py-2 px-1 rounded-xl text-[10px] font-bold flex flex-col items-center gap-0.5">
        <span class="text-sm">${mode.icon}</span>
        <span>${mode.label}</span>
      </button>
    `).join('');
  }

  const moodWrap = document.getElementById('memoryMoodChips');
  if (moodWrap) {
    const curMood = window.state.memoryMoodFilter || 'all';
    moodWrap.innerHTML = MEMORY_MOODS.map(md => `
      <button type="button" onclick="setMemoryMoodFilter('${escapeHtml(md.id)}')"
        class="cat-chip ${curMood === md.id ? 'active' : ''} text-[11px] font-bold px-3.5 py-1.5 rounded-full active:scale-95">
        ${md.icon} ${md.label}
      </button>
    `).join('');
  }

  renderMemoriesGalleryOnly();
  analyzeMemoriesInBackground();
}

function renderMemoriesGalleryOnly() {
  const memories = window.state.memories || [];
  const filtered = window.state.memoryMoodFilter === 'all'
    ? memories
    : memories.filter(m => m.mood === window.state.memoryMoodFilter);

  const container = document.getElementById('memoriesGalleryContainer');
  if (!container) return;

  if (!filtered.length) {
    container.innerHTML = `
      <div class="theme-card p-6 rounded-[2rem] text-center space-y-4 shadow-sm">
        <div class="w-16 h-16 rounded-3xl theme-soft mx-auto flex items-center justify-center text-3xl animate-float">📸✨</div>
        <div class="space-y-1">
          <p class="font-serif-romantic text-base font-bold text-strong">Album Kenangan Masih Kosong</p>
          <p class="text-[11px] text-muted leading-relaxed">Unggah foto berdua lalu biarkan <b>AI Smart Layout</b> menatanya menjadi majalah estetik & kolase siap medsos!</p>
        </div>
        <div class="flex flex-wrap justify-center gap-1.5 pt-1">
          ${QUICK_MEMORY_IDEAS.map(idea => `
            <button type="button" onclick="quickAddMemoryIdea('${escapeHtml(idea.judul)}', '${escapeHtml(idea.mood)}')"
              class="btn-soft text-[11px] font-semibold px-3 py-1.5 rounded-full active:scale-95 transition">
              ${idea.icon} ${escapeHtml(idea.judul)}
            </button>
          `).join('')}
        </div>
      </div>`;
    return;
  }

  const layout = getCurrentAlbumLayout();
  if (layout === 'magazine') container.innerHTML = buildMagazineLayoutHTML(filtered);
  else if (layout === 'polaroid') container.innerHTML = buildPolaroidLayoutHTML(filtered);
  else if (layout === 'film') container.innerHTML = buildFilmStripLayoutHTML(filtered);
  else container.innerHTML = buildTimelineLayoutHTML(filtered);
}

// --- MODE 1: AI SMART EDITORIAL MAGAZINE ---
function buildMagazineLayoutHTML(list) {
  // AI Local Layout Planner: tentukan span tiap foto berdasarkan rasio aspek asli (landscape/hero -> col-span-2)
  const items = [];
  let pendingHalf = false;

  list.forEach((m, idx) => {
    const meta = memoryMetaCache[m.id];
    const isLandscape = meta?.orientation === 'landscape';
    const isHero = idx === 0 && (list.length === 1 || list.length % 2 === 1 || isLandscape);
    const wantsFull = isHero || (isLandscape && !pendingHalf);

    if (wantsFull) {
      items.push({ m, span: 'full', heightCls: idx === 0 ? 'h-60' : 'h-48', meta });
    } else {
      items.push({ m, span: 'half', heightCls: meta?.orientation === 'portrait' ? 'h-56' : 'h-44', meta });
      pendingHalf = !pendingHalf;
    }
  });

  // Jika item terakhir tertinggal sendirian di kolom half, perluas penuh agar tidak bolong!
  if (pendingHalf && items.length > 0) {
    const last = items[items.length - 1];
    last.span = 'full';
    last.heightCls = 'h-52';
  }

  return `
    <div class="grid grid-cols-2 gap-3">
      ${items.map(({ m, span, heightCls, meta }) => {
        const imgUrl = getCachedMediaUrl(m.foto_url);
        const paletteDots = (meta?.palette || []).slice(0, 3)
          .map(hex => `<span class="w-2.5 h-2.5 rounded-full border border-white/75 shadow-sm" style="background:${hex}"></span>`)
          .join('');
        const safeId = escapeHtml(m.id);

        return `
          <div onclick="openLightbox('${safeId}')" class="mag-card cursor-pointer ${span === 'full' ? 'col-span-2' : 'col-span-1'} ${heightCls}">
            ${imgUrl ? `<img src="${imgUrl}" loading="lazy" alt="${escapeHtml(m.judul)}">` : '<div class="w-full h-full flex items-center justify-center text-3xl">📸</div>'}
            <div class="mag-overlay"></div>

            <!-- Top Row: Mood & AI Extracted Palette -->
            <div class="absolute top-2.5 left-2.5 right-2.5 flex justify-between items-center gap-1">
              <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-black/40 text-white backdrop-blur-md">
                ${escapeHtml((m.mood || '💖').split(' ')[0])} ${span === 'full' ? escapeHtml((m.mood || '').split(' ').slice(1).join(' ')) : ''}
              </span>
              ${paletteDots ? `<div class="flex -space-x-1 bg-black/25 backdrop-blur-sm px-1.5 py-1 rounded-full">${paletteDots}</div>` : ''}
            </div>

            <!-- Editorial Caption Bottom -->
            <div class="absolute bottom-2.5 left-3 right-3 text-white space-y-0.5">
              <p class="font-serif-romantic ${span === 'full' ? 'text-lg' : 'text-sm'} font-bold leading-snug drop-shadow truncate">${escapeHtml(m.judul)}</p>
              <p class="text-[10px] text-white/85 truncate">${formatPrettyDate(m.tanggal)}${m.lokasi ? ' • 📍 ' + escapeHtml(m.lokasi) : ''}</p>
            </div>
          </div>`;
      }).join('')}
    </div>`;
}

// --- MODE 2: POLAROID SCRAPBOOK ---
function buildPolaroidLayoutHTML(list) {
  return `
    <div class="grid grid-cols-2 gap-3.5 pt-1">
      ${list.map(m => {
        const imgUrl = getCachedMediaUrl(m.foto_url);
        return `
          <div onclick="openLightbox('${escapeHtml(m.id)}')" class="polaroid-card cursor-pointer flex flex-col">
            <div class="aspect-square w-full rounded-lg overflow-hidden bg-pink-50/60 relative">
              ${imgUrl ? `<img src="${imgUrl}" loading="lazy" class="w-full h-full object-cover" alt="${escapeHtml(m.judul)}">` : '<div class="w-full h-full flex items-center justify-center text-2xl">📸</div>'}
              <span class="absolute bottom-1.5 right-1.5 text-[10px] bg-white/85 backdrop-blur-sm px-1.5 py-0.5 rounded-full shadow-sm">${escapeHtml((m.mood || '💖').split(' ')[0])}</span>
            </div>
            <div class="pt-2 px-0.5">
              <p class="font-handwriting text-lg font-bold leading-tight truncate">${escapeHtml(m.judul)}</p>
              <p class="text-[10px] opacity-65 mt-0.5 truncate">${formatPrettyDate(m.tanggal)}${m.lokasi ? ' • ' + escapeHtml(m.lokasi) : ''}</p>
            </div>
          </div>`;
      }).join('')}
    </div>`;
}

// --- MODE 3: 35MM ANALOG FILM STRIP ---
function buildFilmStripLayoutHTML(list) {
  return `
    <div class="film-strip-shell space-y-4">
      <div class="flex justify-between items-center text-[9px] font-mono tracking-[0.25em] text-amber-300/80 px-1">
        <span>KODAK COUPLE 400</span>
        <span>${list.length} EXP</span>
      </div>
      ${list.map((m, idx) => {
        const imgUrl = getCachedMediaUrl(m.foto_url);
        const frameNo = String(idx + 1).padStart(2, '0') + 'A';
        const dClean = cleanDate(m.tanggal).replace(/-/g, ' ');
        const retroStamp = dClean ? `'${dClean.slice(2)}` : '';
        return `
          <div onclick="openLightbox('${escapeHtml(m.id)}')" class="film-frame-card cursor-pointer active:scale-[0.98] transition">
            <div class="relative h-52 w-full bg-black/50 overflow-hidden">
              ${imgUrl ? `<img src="${imgUrl}" loading="lazy" class="w-full h-full object-cover" style="filter: contrast(1.04) saturate(1.06);" alt="${escapeHtml(m.judul)}">` : '<div class="w-full h-full flex items-center justify-center text-3xl">🎞️</div>'}
              <span class="absolute top-2 left-2.5 text-[9px] font-mono text-amber-200/85 bg-black/45 px-1.5 py-0.5 rounded">${frameNo}</span>
              ${retroStamp ? `<span class="film-date-stamp absolute bottom-2 right-2.5 text-xs font-bold">${retroStamp}</span>` : ''}
            </div>
            <div class="px-3 py-2.5 flex justify-between items-center gap-2 text-white">
              <div class="min-w-0">
                <p class="font-serif-romantic text-sm font-bold truncate">${escapeHtml(m.judul)}</p>
                ${m.lokasi ? `<p class="text-[10px] text-white/60 truncate">📍 ${escapeHtml(m.lokasi)}</p>` : ''}
              </div>
              <span class="text-xs shrink-0">${escapeHtml((m.mood || '💖').split(' ')[0])}</span>
            </div>
          </div>`;
      }).join('')}
    </div>`;
}

// --- MODE 4: TIMELINE CERITA KRONOLOGIS ---
function buildTimelineLayoutHTML(list) {
  const monthNames = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  const groups = {};

  list.forEach(m => {
    const clean = cleanDate(m.tanggal);
    const parts = clean.split('-');
    const key = parts.length === 3 ? `${monthNames[Number(parts[1]) - 1] || parts[1]} ${parts[0]}` : 'Momen Kita';
    if (!groups[key]) groups[key] = [];
    groups[key].push(m);
  });

  return Object.entries(groups).map(([monthLabel, items]) => `
    <div class="space-y-2.5 mb-4">
      <div class="inline-flex items-center gap-1.5 theme-badge px-3 py-1 rounded-full text-[11px] font-bold">
        <span>🗓️</span><span>${escapeHtml(monthLabel)}</span>
      </div>
      <div class="timeline-rail space-y-3">
        ${items.map(m => {
          const imgUrl = getCachedMediaUrl(m.foto_url);
          return `
            <div onclick="openLightbox('${escapeHtml(m.id)}')" class="relative theme-card p-3 rounded-3xl flex gap-3 items-center cursor-pointer active:scale-[0.98] transition shadow-sm">
              <span class="timeline-dot"></span>
              <div class="w-20 h-20 rounded-2xl overflow-hidden theme-soft shrink-0">
                ${imgUrl ? `<img src="${imgUrl}" loading="lazy" class="w-full h-full object-cover" alt="${escapeHtml(m.judul)}">` : '<div class="w-full h-full flex items-center justify-center text-2xl">📸</div>'}
              </div>
              <div class="flex-1 min-w-0 space-y-0.5">
                <div class="flex items-center justify-between gap-1">
                  <span class="text-[10px] font-semibold text-accent">${formatPrettyDate(m.tanggal)}</span>
                  <span class="text-xs">${escapeHtml((m.mood || '💖').split(' ')[0])}</span>
                </div>
                <h4 class="font-serif-romantic text-sm font-bold text-strong truncate">${escapeHtml(m.judul)}</h4>
                ${m.lokasi ? `<p class="text-[10px] text-muted truncate">📍 ${escapeHtml(m.lokasi)}</p>` : ''}
                ${m.cerita ? `<p class="text-[11px] text-muted line-clamp-2 leading-snug pt-0.5">"${escapeHtml(m.cerita)}"</p>` : ''}
              </div>
            </div>`;
        }).join('')}
      </div>
    </div>
  `).join('');
}

// ================= SOCIAL MEDIA COLLAGE STUDIO (100% LOKAL CANVAS HD) =================

function openCollageStudio(presetMemoryId = null) {
  const memories = window.state.memories || [];
  if (!memories.length) {
    showToast('Unggah minimal 1 foto kenangan dulu ya 📸');
    openMemoryModal();
    return;
  }

  closeLightbox();

  if (presetMemoryId) {
    studioState.selectedIds = [presetMemoryId];
  } else if (!studioState.selectedIds.length) {
    studioState.selectedIds = memories.slice(0, Math.min(3, memories.length)).map(m => m.id);
  } else {
    // Filter out deleted IDs
    studioState.selectedIds = studioState.selectedIds.filter(id => memories.some(m => m.id === id));
    if (!studioState.selectedIds.length) {
      studioState.selectedIds = memories.slice(0, Math.min(3, memories.length)).map(m => m.id);
    }
  }

  const s = window.state.settings || {};
  const firstMem = memories.find(m => m.id === studioState.selectedIds[0]);
  studioState.title = studioState.selectedIds.length === 1 && firstMem
    ? firstMem.judul
    : `${s.Partner1 || 'Aku'} & ${s.Partner2 || 'Kamu'}`;
  studioState.subtitle = firstMem?.lokasi
    ? `${firstMem.lokasi} • ${formatPrettyDate(firstMem.tanggal)}`
    : formatPrettyDate(firstMem?.tanggal || new Date().toISOString().slice(0, 10));

  document.getElementById('studioTitleInput').value = studioState.title;
  document.getElementById('studioSubtitleInput').value = studioState.subtitle;
  document.getElementById('studioShowStamp').checked = studioState.showStamp;

  renderStudioControls();
  const modal = document.getElementById('collageStudioModal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  renderStudioCanvas();
}

function closeCollageStudio() {
  const modal = document.getElementById('collageStudioModal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function toggleStudioPhoto(id) {
  const idx = studioState.selectedIds.indexOf(id);
  if (idx >= 0) {
    if (studioState.selectedIds.length === 1) {
      return showToast('Minimal pilih 1 foto ya 📸');
    }
    studioState.selectedIds.splice(idx, 1);
  } else {
    if (studioState.selectedIds.length >= 4) {
      return showToast('Maksimal 4 foto per kolase agar tetap estetik ✨');
    }
    studioState.selectedIds.push(id);
  }
  renderStudioControls();
  renderStudioCanvas();
}

async function aiAutoCurateStudio() {
  const memories = window.state.memories || [];
  if (!memories.length) return;

  showToast('✨ AI sedang menata komposisi & warna terbaik...');
  await analyzeMemoriesInBackground();

  // AI Scoring Lokal: pilih hingga 4 foto dengan variasi rasio yang harmonis atau warna senada
  const targetCount = Math.min(memories.length, memories.length >= 3 ? 3 : memories.length);
  const scored = memories.map(m => ({
    m,
    meta: memoryMetaCache[m.id] || { ratio: 1, orientation: 'square', avgRgb: [200, 160, 175] }
  }));

  // Mulai dari foto terbaru (atau landscape terbaik untuk hero), lalu pilih yang warnanya paling harmonis
  const anchor = scored.find(x => x.meta.orientation === 'landscape') || scored[0];
  const rest = scored.filter(x => x.m.id !== anchor.m.id);

  rest.sort((a, b) => {
    const distA = Math.hypot(
      a.meta.avgRgb[0] - anchor.meta.avgRgb[0],
      a.meta.avgRgb[1] - anchor.meta.avgRgb[1],
      a.meta.avgRgb[2] - anchor.meta.avgRgb[2]
    );
    const distB = Math.hypot(
      b.meta.avgRgb[0] - anchor.meta.avgRgb[0],
      b.meta.avgRgb[1] - anchor.meta.avgRgb[1],
      b.meta.avgRgb[2] - anchor.meta.avgRgb[2]
    );
    return distA - distB;
  });

  const picked = [anchor, ...rest.slice(0, targetCount - 1)];
  studioState.selectedIds = picked.map(x => x.m.id);

  // Pilih template tren terbaik sesuai jumlah & orientasi foto
  const templates = ['editorial', 'polaroid', 'palette', 'film'];
  const nextTpl = templates[(templates.indexOf(studioState.template) + 1) % templates.length];
  studioState.template = nextTpl;
  studioState.bgPreset = 'ai';

  renderStudioControls();
  await renderStudioCanvas();
  triggerHeartBurst(['✨', '🎨', '📸', '💖']);
}

function setStudioFormat(fmt) {
  studioState.format = fmt;
  renderStudioControls();
  renderStudioCanvas();
}

function setStudioTemplate(tpl) {
  studioState.template = tpl;
  renderStudioControls();
  renderStudioCanvas();
}

function setStudioBgPreset(presetId) {
  studioState.bgPreset = presetId;
  renderStudioControls();
  renderStudioCanvas();
}

function onStudioTextInput() {
  studioState.title = document.getElementById('studioTitleInput').value;
  studioState.subtitle = document.getElementById('studioSubtitleInput').value;
  studioState.showStamp = document.getElementById('studioShowStamp').checked;
  clearTimeout(window._studioRedrawTimer);
  window._studioRedrawTimer = setTimeout(() => renderStudioCanvas(), 140);
}

function renderStudioControls() {
  const memories = window.state.memories || [];

  // Photo Selector Strip
  const pickerEl = document.getElementById('studioPhotoPicker');
  if (pickerEl) {
    pickerEl.innerHTML = memories.map(m => {
      const imgUrl = getCachedMediaUrl(m.foto_url);
      const orderIdx = studioState.selectedIds.indexOf(m.id);
      const isSelected = orderIdx >= 0;
      return `
        <button type="button" onclick="toggleStudioPhoto('${escapeHtml(m.id)}')"
          class="studio-thumb ${isSelected ? 'selected' : ''} w-16 h-16 shrink-0 theme-soft">
          ${imgUrl ? `<img src="${imgUrl}" class="w-full h-full object-cover" alt="Pick">` : '<span class="text-xl">📸</span>'}
          ${isSelected ? `<span class="studio-order-badge">${orderIdx + 1}</span>` : ''}
        </button>`;
    }).join('');
  }

  // Format Buttons
  ['story', 'feed', 'square'].forEach(f => {
    document.getElementById(`studioFmt_${f}`)?.classList.toggle('active', studioState.format === f);
  });

  // Template Buttons
  ['editorial', 'polaroid', 'film', 'palette'].forEach(t => {
    document.getElementById(`studioTpl_${t}`)?.classList.toggle('active', studioState.template === t);
  });

  // Background Preset Chips
  const bgEl = document.getElementById('studioBgChips');
  if (bgEl) {
    bgEl.innerHTML = STUDIO_BG_PRESETS.map(p => `
      <button type="button" onclick="setStudioBgPreset('${p.id}')"
        class="cat-chip ${studioState.bgPreset === p.id ? 'active' : ''} text-[10px] font-bold px-3 py-1.5 rounded-full active:scale-95">
        ${p.label}
      </button>
    `).join('');
  }
}

// ================= CANVAS DRAWING ENGINE (HD EXPORT READY) =================

function roundRectPath(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function drawImageCover(ctx, img, x, y, w, h, radius = 0) {
  ctx.save();
  if (radius > 0) {
    roundRectPath(ctx, x, y, w, h, radius);
    ctx.clip();
  } else {
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
  }

  const imgRatio = img.naturalWidth / img.naturalHeight;
  const boxRatio = w / h;
  let drawW, drawH, drawX, drawY;

  if (imgRatio > boxRatio) {
    drawH = h;
    drawW = h * imgRatio;
    drawX = x - (drawW - w) / 2;
    drawY = y;
  } else {
    drawW = w;
    drawH = w / imgRatio;
    drawX = x;
    drawY = y - (drawH - h) / 2;
  }

  ctx.drawImage(img, drawX, drawY, drawW, drawH);
  ctx.restore();
}

function resolveStudioColors(signatures) {
  if (studioState.bgPreset !== 'ai') {
    const found = STUDIO_BG_PRESETS.find(p => p.id === studioState.bgPreset);
    if (found) return found;
  }
  // AI Auto-Match: hitung rata-rata palet lembut dari foto-foto terpilih
  const primaryRgb = signatures[0]?.avgRgb || [219, 39, 119];
  const accentHex = signatures[0]?.accentHex || '#DB2777';
  const accentRgb = hexToRgb(accentHex);

  const bg1 = rgbToHex(...mixRgb(primaryRgb, [255, 251, 253], 0.88));
  const bg2 = rgbToHex(...mixRgb(accentRgb, [255, 244, 248], 0.82));
  const textRgb = mixRgb(accentRgb, [42, 18, 32], 0.72);
  const mutedRgb = mixRgb(accentRgb, [120, 88, 102], 0.65);

  return {
    bg1,
    bg2,
    text: rgbToHex(...textRgb),
    muted: rgbToHex(...mutedRgb),
    accent: accentHex,
    card: '#FFFFFF'
  };
}

async function drawStudioToCanvas(canvas) {
  const fmt = STUDIO_FORMATS[studioState.format] || STUDIO_FORMATS.story;
  canvas.width = fmt.w;
  canvas.height = fmt.h;
  const ctx = canvas.getContext('2d');
  const W = fmt.w;
  const H = fmt.h;

  const memories = window.state.memories || [];
  const selectedMems = studioState.selectedIds
    .map(id => memories.find(m => m.id === id))
    .filter(Boolean);

  if (!selectedMems.length) return;

  // Muat gambar aman untuk Canvas + ekstrak visual AI
  const loaded = [];
  for (const m of selectedMems) {
    const img = await loadSafeImageForCanvas(m);
    let sig = memoryMetaCache[m.id];
    if (!sig?.palette) {
      sig = { ...(sig || {}), ...extractVisualSignature(img) };
      memoryMetaCache[m.id] = sig;
    }
    loaded.push({ m, img, sig });
  }

  const colors = resolveStudioColors(loaded.map(x => x.sig));
  const s = window.state.settings || {};
  const coupleTag = `${s.Partner1 || 'Aku'} ♥ ${s.Partner2 || 'Kamu'}`;
  const titleText = (studioState.title || coupleTag).trim();
  const subText = (studioState.subtitle || '').trim();

  // 1. Background
  if (studioState.template === 'film') {
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, '#141218');
    g.addColorStop(1, '#201B26');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  } else {
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, colors.bg1);
    g.addColorStop(1, colors.bg2);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    // Aura bokeh lembut
    const rad1 = ctx.createRadialGradient(W * 0.15, H * 0.1, 20, W * 0.15, H * 0.1, W * 0.65);
    rad1.addColorStop(0, colors.accent + '26');
    rad1.addColorStop(1, 'transparent');
    ctx.fillStyle = rad1;
    ctx.fillRect(0, 0, W, H);

    const rad2 = ctx.createRadialGradient(W * 0.88, H * 0.88, 20, W * 0.88, H * 0.88, W * 0.6);
    rad2.addColorStop(0, colors.accent + '1E');
    rad2.addColorStop(1, 'transparent');
    ctx.fillStyle = rad2;
    ctx.fillRect(0, 0, W, H);
  }

  // 2. Render Template Spesifik
  if (studioState.template === 'editorial') {
    drawEditorialTemplate(ctx, W, H, loaded, colors, titleText, subText, coupleTag);
  } else if (studioState.template === 'polaroid') {
    drawPolaroidDumpTemplate(ctx, W, H, loaded, colors, titleText, subText, coupleTag);
  } else if (studioState.template === 'film') {
    drawFilmRollTemplate(ctx, W, H, loaded, titleText, subText, coupleTag);
  } else {
    drawColorPaletteTemplate(ctx, W, H, loaded, colors, titleText, subText, coupleTag);
  }
}

// --- TEMPLATE A: AI EDITORIAL MAGAZINE ---
function drawEditorialTemplate(ctx, W, H, loaded, colors, titleText, subText, coupleTag) {
  const pad = Math.round(W * 0.075);
  const topY = Math.round(H * 0.065);

  // Header Majalah
  ctx.fillStyle = colors.muted;
  ctx.font = '700 24px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  if (studioState.showStamp) {
    ctx.fillText(`✦  ${coupleTag.toUpperCase()}  •  OUR STORY  ✦`, W / 2, topY + 22);
  }

  ctx.fillStyle = colors.text;
  ctx.font = '700 66px "Playfair Display", Georgia, serif';
  ctx.fillText(titleText.slice(0, 26), W / 2, topY + 102);

  if (subText) {
    ctx.fillStyle = colors.muted;
    ctx.font = '500 28px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(subText.slice(0, 42), W / 2, topY + 150);
  }

  // Area Foto Bento
  const boxTop = topY + 195;
  const boxBottom = H - Math.round(H * 0.09);
  const boxW = W - pad * 2;
  const boxH = boxBottom - boxTop;
  const gap = 24;
  const n = loaded.length;

  const drawBentoSlot = (item, x, y, w, h) => {
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.16)';
    ctx.shadowBlur = 32;
    ctx.shadowOffsetY = 14;
    ctx.fillStyle = colors.card;
    roundRectPath(ctx, x, y, w, h, 34);
    ctx.fill();
    ctx.restore();
    drawImageCover(ctx, item.img, x, y, w, h, 34);
  };

  if (n === 1) {
    drawBentoSlot(loaded[0], pad, boxTop, boxW, boxH);
  } else if (n === 2) {
    const topH = Math.round(boxH * 0.56);
    drawBentoSlot(loaded[0], pad, boxTop, boxW, topH);
    drawBentoSlot(loaded[1], pad, boxTop + topH + gap, boxW, boxH - topH - gap);
  } else if (n === 3) {
    // AI Smart Split: jika foto pertama landscape -> besar di atas, 2 di bawah; jika portrait -> besar di kiri, 2 di kanan
    if (loaded[0].sig.orientation === 'portrait' && H <= 1400) {
      const leftW = Math.round(boxW * 0.55);
      const rightW = boxW - leftW - gap;
      const halfH = Math.round((boxH - gap) / 2);
      drawBentoSlot(loaded[0], pad, boxTop, leftW, boxH);
      drawBentoSlot(loaded[1], pad + leftW + gap, boxTop, rightW, halfH);
      drawBentoSlot(loaded[2], pad + leftW + gap, boxTop + halfH + gap, rightW, boxH - halfH - gap);
    } else {
      const topH = Math.round(boxH * 0.56);
      const halfW = Math.round((boxW - gap) / 2);
      const botH = boxH - topH - gap;
      drawBentoSlot(loaded[0], pad, boxTop, boxW, topH);
      drawBentoSlot(loaded[1], pad, boxTop + topH + gap, halfW, botH);
      drawBentoSlot(loaded[2], pad + halfW + gap, boxTop + topH + gap, boxW - halfW - gap, botH);
    }
  } else {
    const halfW = Math.round((boxW - gap) / 2);
    const topH = Math.round(boxH * 0.54);
    const botH = boxH - topH - gap;
    drawBentoSlot(loaded[0], pad, boxTop, halfW, topH);
    drawBentoSlot(loaded[1], pad + halfW + gap, boxTop, boxW - halfW - gap, botH);
    drawBentoSlot(loaded[2], pad, boxTop + topH + gap, halfW, botH);
    drawBentoSlot(loaded[3], pad + halfW + gap, boxTop + botH + gap, boxW - halfW - gap, topH);
  }

  // Footer
  if (studioState.showStamp) {
    ctx.fillStyle = colors.muted;
    ctx.font = '600 24px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`${window.state.settings.AppTitle || 'Our Future'} ♥`, W / 2, H - Math.round(H * 0.036));
  }
}

// --- TEMPLATE B: PHOTO DUMP POLAROID SCRAPBOOK ---
function drawPolaroidDumpTemplate(ctx, W, H, loaded, colors, titleText, subText, coupleTag) {
  // Dot grid paper texture
  ctx.fillStyle = colors.accent + '1C';
  for (let gx = 36; gx < W; gx += 40) {
    for (let gy = 36; gy < H; gy += 40) {
      ctx.beginPath();
      ctx.arc(gx, gy, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Judul Handwriting di atas
  ctx.textAlign = 'center';
  ctx.fillStyle = colors.text;
  ctx.font = '700 84px "Caveat", cursive';
  ctx.fillText(titleText.slice(0, 26), W / 2, Math.round(H * 0.095));

  if (subText) {
    ctx.fillStyle = colors.muted;
    ctx.font = '600 26px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(subText.slice(0, 42), W / 2, Math.round(H * 0.132));
  }

  const drawPolaroidFrame = (item, cx, cy, frameW, frameH, angleDeg) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate((angleDeg * Math.PI) / 180);

    // Shadow & white paper
    ctx.shadowColor = 'rgba(0,0,0,0.22)';
    ctx.shadowBlur = 34;
    ctx.shadowOffsetY = 16;
    ctx.fillStyle = '#FFFFFF';
    roundRectPath(ctx, -frameW / 2, -frameH / 2, frameW, frameH, 20);
    ctx.fill();
    ctx.shadowColor = 'transparent';

    // Photo inside
    const mPad = 24;
    const bottomSpace = Math.round(frameH * 0.19);
    drawImageCover(ctx, item.img, -frameW / 2 + mPad, -frameH / 2 + mPad, frameW - mPad * 2, frameH - mPad - bottomSpace, 10);

    // Washi tape on top
    ctx.fillStyle = colors.accent + '55';
    ctx.fillRect(-74, -frameH / 2 - 16, 148, 34);

    // Handwritten caption inside polaroid
    ctx.fillStyle = '#4A1D32';
    ctx.textAlign = 'center';
    ctx.font = '700 36px "Caveat", cursive';
    ctx.fillText((item.m.judul || '').slice(0, 22), 0, frameH / 2 - Math.round(bottomSpace * 0.42));

    ctx.restore();
  };

  const n = loaded.length;
  const centerTop = Math.round(H * 0.18);
  const availH = Math.round(H * 0.72);

  if (n === 1) {
    const fw = Math.round(W * 0.78);
    const fh = Math.round(Math.min(availH * 0.92, fw * 1.22));
    drawPolaroidFrame(loaded[0], W / 2, centerTop + availH / 2, fw, fh, -2.5);
  } else if (n === 2) {
    const fw = Math.round(W * 0.64);
    const fh = Math.round(Math.min(availH * 0.56, fw * 1.15));
    drawPolaroidFrame(loaded[0], W * 0.43, centerTop + availH * 0.28, fw, fh, -4.5);
    drawPolaroidFrame(loaded[1], W * 0.57, centerTop + availH * 0.72, fw, fh, 4);
  } else if (n === 3) {
    const fw = Math.round(W * 0.5);
    const fh = Math.round(Math.min(availH * 0.48, fw * 1.18));
    drawPolaroidFrame(loaded[0], W * 0.34, centerTop + availH * 0.26, fw, fh, -5);
    drawPolaroidFrame(loaded[1], W * 0.67, centerTop + availH * 0.45, fw, fh, 4.5);
    drawPolaroidFrame(loaded[2], W * 0.37, centerTop + availH * 0.75, fw, fh, -3);
  } else {
    const fw = Math.round(W * 0.45);
    const fh = Math.round(Math.min(availH * 0.46, fw * 1.18));
    drawPolaroidFrame(loaded[0], W * 0.3, centerTop + availH * 0.26, fw, fh, -4);
    drawPolaroidFrame(loaded[1], W * 0.71, centerTop + availH * 0.29, fw, fh, 3.8);
    drawPolaroidFrame(loaded[2], W * 0.31, centerTop + availH * 0.73, fw, fh, 3.2);
    drawPolaroidFrame(loaded[3], W * 0.7, centerTop + availH * 0.75, fw, fh, -3.5);
  }

  if (studioState.showStamp) {
    ctx.textAlign = 'center';
    ctx.fillStyle = colors.muted;
    ctx.font = '700 26px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`📸 ${coupleTag}  •  ${window.state.settings.AppTitle || 'Our Future'}`, W / 2, H - Math.round(H * 0.04));
  }
}

// --- TEMPLATE C: 35MM ANALOG FILM ROLL ---
function drawFilmRollTemplate(ctx, W, H, loaded, titleText, subText, coupleTag) {
  // Sprocket holes kiri dan kanan
  const holeW = 26, holeH = 38, step = 64;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
  for (let y = 40; y < H - 40; y += step) {
    roundRectPath(ctx, 24, y, holeW, holeH, 6);
    ctx.fill();
    roundRectPath(ctx, W - 24 - holeW, y, holeW, holeH, 6);
    ctx.fill();
  }

  const innerX = 86;
  const innerW = W - innerX * 2;
  const topY = Math.round(H * 0.06);

  // Header Kodak Style
  ctx.fillStyle = '#F5B971';
  ctx.font = '700 22px monospace';
  ctx.textAlign = 'left';
  ctx.fillText('KODAK PORTRA 400', innerX, topY);
  ctx.textAlign = 'right';
  ctx.fillText(`${loaded.length} FRAMES`, innerX + innerW, topY);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#FFF5F8';
  ctx.font = '700 56px "Playfair Display", Georgia, serif';
  ctx.fillText(titleText.slice(0, 24), W / 2, topY + 76);

  if (subText) {
    ctx.fillStyle = 'rgba(255,255,255,0.65)';
    ctx.font = '500 24px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(subText.slice(0, 42), W / 2, topY + 118);
  }

  const areaTop = topY + 155;
  const areaH = H - areaTop - Math.round(H * 0.075);
  const gap = 24;
  const n = loaded.length;
  const frameH = Math.round((areaH - gap * (n - 1)) / n);

  loaded.forEach((item, idx) => {
    const y = areaTop + idx * (frameH + gap);
    drawImageCover(ctx, item.img, innerX, y, innerW, frameH, 14);

    // Subtle film frame border
    ctx.strokeStyle = 'rgba(255,255,255,0.18)';
    ctx.lineWidth = 2;
    roundRectPath(ctx, innerX, y, innerW, frameH, 14);
    ctx.stroke();

    // Frame number & retro date stamp
    ctx.fillStyle = 'rgba(0,0,0,0.45)';
    roundRectPath(ctx, innerX + 16, y + 16, 72, 34, 8);
    ctx.fill();
    ctx.fillStyle = '#F5B971';
    ctx.font = '700 20px monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`${String(idx + 1).padStart(2, '0')}A`, innerX + 30, y + 40);

    const dClean = cleanDate(item.m.tanggal).replace(/-/g, ' ');
    if (dClean && studioState.showStamp) {
      ctx.fillStyle = '#FF8A3D';
      ctx.font = '700 28px monospace';
      ctx.textAlign = 'right';
      ctx.fillText(`'${dClean.slice(2)}`, innerX + innerW - 22, y + frameH - 22);
    }
  });

  if (studioState.showStamp) {
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(245, 185, 113, 0.8)';
    ctx.font = '700 22px monospace';
    ctx.fillText(`♥ ${coupleTag.toUpperCase()} ♥`, W / 2, H - Math.round(H * 0.03));
  }
}

// --- TEMPLATE D: AESTHETIC AI COLOR PALETTE CARD ---
function drawColorPaletteTemplate(ctx, W, H, loaded, colors, titleText, subText, coupleTag) {
  const pad = Math.round(W * 0.08);
  const cardTop = Math.round(H * 0.065);
  const cardH = H - cardTop * 2;
  const cardW = W - pad * 2;

  // Kartu utama putih/solid ala Pinterest Aesthetic
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.14)';
  ctx.shadowBlur = 42;
  ctx.shadowOffsetY = 18;
  ctx.fillStyle = studioState.bgPreset === 'velvet' ? '#24192E' : '#FFFFFF';
  roundRectPath(ctx, pad, cardTop, cardW, cardH, 42);
  ctx.fill();
  ctx.restore();

  const innerPad = 36;
  const contentX = pad + innerPad;
  const contentW = cardW - innerPad * 2;
  const photoTop = cardTop + innerPad;
  const photoAreaH = Math.round(cardH * 0.67);
  const gap = 18;
  const n = loaded.length;

  if (n === 1) {
    drawImageCover(ctx, loaded[0].img, contentX, photoTop, contentW, photoAreaH, 26);
  } else if (n === 2) {
    const h1 = Math.round((photoAreaH - gap) / 2);
    drawImageCover(ctx, loaded[0].img, contentX, photoTop, contentW, h1, 24);
    drawImageCover(ctx, loaded[1].img, contentX, photoTop + h1 + gap, contentW, photoAreaH - h1 - gap, 24);
  } else if (n === 3) {
    const topH = Math.round(photoAreaH * 0.56);
    const halfW = Math.round((contentW - gap) / 2);
    const botH = photoAreaH - topH - gap;
    drawImageCover(ctx, loaded[0].img, contentX, photoTop, contentW, topH, 24);
    drawImageCover(ctx, loaded[1].img, contentX, photoTop + topH + gap, halfW, botH, 24);
    drawImageCover(ctx, loaded[2].img, contentX + halfW + gap, photoTop + topH + gap, contentW - halfW - gap, botH, 24);
  } else {
    const halfW = Math.round((contentW - gap) / 2);
    const halfH = Math.round((photoAreaH - gap) / 2);
    drawImageCover(ctx, loaded[0].img, contentX, photoTop, halfW, halfH, 22);
    drawImageCover(ctx, loaded[1].img, contentX + halfW + gap, photoTop, contentW - halfW - gap, halfH, 22);
    drawImageCover(ctx, loaded[2].img, contentX, photoTop + halfH + gap, halfW, photoAreaH - halfH - gap, 22);
    drawImageCover(ctx, loaded[3].img, contentX + halfW + gap, photoTop + halfH + gap, contentW - halfW - gap, photoAreaH - halfH - gap, 22);
  }

  // AI Extracted 5-Color Swatch Bar
  const palette = loaded[0].sig.palette || ['#DB2777', '#F472B6', '#FBCFE8', '#9D174D', '#FDE68A'];
  const swatchY = photoTop + photoAreaH + 38;
  const swatchGap = 16;
  const swatchW = Math.round((contentW - swatchGap * 4) / 5);
  const swatchH = 68;

  palette.slice(0, 5).forEach((hex, idx) => {
    const sx = contentX + idx * (swatchW + swatchGap);
    ctx.fillStyle = hex;
    roundRectPath(ctx, sx, swatchY, swatchW, swatchH, 18);
    ctx.fill();
  });

  // Typography Footer inside Card
  const textBaseY = swatchY + swatchH + 64;
  ctx.textAlign = 'left';
  ctx.fillStyle = studioState.bgPreset === 'velvet' ? '#FFF1F7' : colors.text;
  ctx.font = '700 48px "Playfair Display", Georgia, serif';
  ctx.fillText(titleText.slice(0, 26), contentX, textBaseY);

  if (subText) {
    ctx.fillStyle = colors.muted;
    ctx.font = '500 25px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(subText.slice(0, 42), contentX, textBaseY + 42);
  }

  if (studioState.showStamp) {
    ctx.textAlign = 'right';
    ctx.fillStyle = colors.accent;
    ctx.font = '700 24px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`♥ ${coupleTag}`, contentX + contentW, cardTop + cardH - 36);
  }
}

async function renderStudioCanvas() {
  const canvas = document.getElementById('studioPreviewCanvas');
  const loadingEl = document.getElementById('studioCanvasLoading');
  if (!canvas) return;

  if (loadingEl) loadingEl.classList.remove('hidden');
  try {
    await drawStudioToCanvas(canvas);
  } catch (err) {
    console.error(err);
    showToast('Gagal merender pratinjau kolase');
  } finally {
    if (loadingEl) loadingEl.classList.add('hidden');
  }
}

async function downloadStudioPNG() {
  const canvas = document.getElementById('studioPreviewCanvas');
  if (!canvas) return;
  try {
    await drawStudioToCanvas(canvas);
    canvas.toBlob((blob) => {
      if (!blob) return showToast('Gagal mengekspor gambar');
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `OurFuture_${studioState.template}_${studioState.format}_${Date.now()}.png`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      showToast('Kolase HD diunduh! Siap dipajang di medsos ✨');
      triggerHeartBurst(['📥', '✨', '💖', '📸']);
    }, 'image/png', 1.0);
  } catch (err) {
    showToast('Gagal mengunduh: ' + err.message);
  }
}

async function saveStudioToAlbum() {
  const canvas = document.getElementById('studioPreviewCanvas');
  const btn = document.getElementById('btnSaveStudioAlbum');
  if (!canvas || !window.sb) return;

  btn.disabled = true;
  btn.innerText = 'Menyimpan...';

  try {
    await drawStudioToCanvas(canvas);
    const blob = await new Promise((resolve, reject) => {
      canvas.toBlob(b => (b ? resolve(b) : reject(new Error('Gagal membuat gambar'))), 'image/jpeg', 0.9);
    });

    const rand = Math.random().toString(36).slice(2, 8);
    const path = `memories/collage-${Date.now()}-${rand}.jpg`;
    const { error: upErr } = await window.sb.storage
      .from(STORAGE_BUCKET)
      .upload(path, blob, { contentType: 'image/jpeg', upsert: false });
    if (upErr) throw upErr;

    await resolveMediaUrl(path);

    const payload = {
      judul: (studioState.title || 'Kolase Kenangan Kita').trim(),
      tanggal: new Date().toISOString().slice(0, 10),
      lokasi: (studioState.subtitle || '').trim(),
      mood: '💘 Romantis',
      cerita: 'Kolase estetik dibuat di AI Studio Our Future ✨',
      foto_url: path,
      oleh: getCurrentActorName()
    };

    const { error: insErr } = await window.sb.from('memories').insert(payload);
    if (insErr) {
      await deleteMedia(path);
      throw insErr;
    }

    closeCollageStudio();
    await loadAllData(true);
    triggerHeartBurst(['💖', '📸', '✨']);
    showToast('Kolase tersimpan ke Album berdua! 💖');
  } catch (err) {
    console.error(err);
    showToast('Gagal menyimpan kolase: ' + err.message);
  } finally {
    btn.disabled = false;
    btn.innerText = '💖 Simpan ke Album';
  }
}

// ================= MODAL UPLOAD KENANGAN & LIGHTBOX =================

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

function openStudioFromLightbox() {
  if (!currentLightboxId) return;
  openCollageStudio(currentLightboxId);
}

async function deleteCurrentMemory() {
  if (!currentLightboxId) return;
  const mem = window.state.memories.find(m => m.id === currentLightboxId);
  if (!confirm(`Hapus kenangan "${mem?.judul || 'foto ini'}" secara permanen?`)) return;

  try {
    const { error } = await window.sb.from('memories').delete().eq('id', currentLightboxId);
    if (error) throw error;
    if (mem?.foto_url) await deleteMedia(mem.foto_url);
    delete memoryMetaCache[currentLightboxId];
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
  const lines = [
    `📸 *Kenangan Kita: ${mem.judul}*`,
    `📅 ${formatPrettyDate(mem.tanggal)}`
  ];
  if (mem.lokasi) lines.push(`📍 ${mem.lokasi}`);
  if (mem.cerita) { lines.push(''); lines.push(`"${mem.cerita}"`); }
  lines.push('');
  lines.push(`— ${window.state.settings.AppTitle || 'Our Future'} 💖`);
  window.open(`https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`, '_blank');
}
