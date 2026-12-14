// ============================================================================
// MODUL ALBUM KENANGAN v12 — COUPLE PHOTOBOOK (5 MODE GALERI + PINTEREST MASONRY),
// AI SMART LAYOUT (100% LOKAL) & AI COLLAGE STUDIO PRO (8 TEMPLATE + FILTER + CHIBI + FONT)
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
  { id: 'magazine', label: 'Majalah', icon: '✨' },
  { id: 'masonry', label: 'Masonry', icon: '🧱' },
  { id: 'polaroid', label: 'Polaroid', icon: '📌' },
  { id: 'film', label: 'Film', icon: '🎞️' },
  { id: 'timeline', label: 'Timeline', icon: '🗓️' }
];

const STUDIO_FORMATS = {
  story: { label: 'IG Story 9:16', w: 1080, h: 1920 },
  feed: { label: 'IG Feed 4:5', w: 1080, h: 1350 },
  square: { label: 'Square 1:1', w: 1080, h: 1080 }
};

const STUDIO_TEMPLATES = [
  { id: 'editorial', label: '✨ Majalah' },
  { id: 'polaroid', label: '📌 Polaroid' },
  { id: 'film', label: '🎞️ Film' },
  { id: 'palette', label: '🎨 Palet' },
  { id: 'photobox', label: '📷 Photobox' },
  { id: 'newspaper', label: '📰 Koran' },
  { id: 'music', label: '🎵 Music' },
  { id: 'receipt', label: '🧾 Struk' }
];

const STUDIO_BG_PRESETS = [
  { id: 'ai', label: '✨ AI Auto' },
  { id: 'blush', label: '🌸 Blush', dark: false, bg1: '#FFF3F7', bg2: '#FCE4EC', text: '#5A1E3A', muted: '#9D5D79', accent: '#DB2777', card: '#FFFFFF' },
  { id: 'velvet', label: '🌙 Velvet', dark: true, bg1: '#1A1124', bg2: '#2B1836', text: '#FFF2F8', muted: '#C8AECF', accent: '#EC6D9A', card: '#24192E' },
  { id: 'midnight', label: '🌌 Midnight', dark: true, bg1: '#0E1528', bg2: '#1C294E', text: '#F4F8FF', muted: '#9DB2D9', accent: '#818CF8', card: '#17213A' },
  { id: 'crimson', label: '🥀 Crimson', dark: true, bg1: '#1A0D13', bg2: '#371825', text: '#FFF5F7', muted: '#CFA4B1', accent: '#FB7185', card: '#2D161F' },
  { id: 'emerald', label: '🌲 Emerald', dark: true, bg1: '#0D1916', bg2: '#19322B', text: '#F2FCF8', muted: '#98C2B5', accent: '#34D399', card: '#152923' },
  { id: 'obsidian', label: '🖤 Obsidian', dark: true, bg1: '#131118', bg2: '#262130', text: '#FFFBF4', muted: '#B8AEBF', accent: '#F0C36D', card: '#1F1C26' },
  { id: 'kuromi', label: '🎀 Kuromi', dark: true, bg1: '#150E1C', bg2: '#351A44', text: '#FFF6FB', muted: '#D5A8C4', accent: '#FF7EB6', card: '#281833' },
  { id: 'berry', label: '🍓 Berry', dark: true, bg1: '#1B0D14', bg2: '#3E182B', text: '#FFF5F9', muted: '#D8A2B8', accent: '#FF6B9D', card: '#301522' }
];

function isStudioDarkPreset() {
  return Boolean(STUDIO_BG_PRESETS.find(p => p.id === studioState.bgPreset)?.dark);
}

const STUDIO_FILTER_TONES = [
  { id: 'original', label: '✨ Original', css: 'none', glaze: '' },
  { id: 'warm', label: '☀️ Warm Kodak', css: 'contrast(1.06) saturate(1.18) sepia(0.18) brightness(1.03)', glaze: 'rgba(255, 196, 132, 0.12)' },
  { id: 'pastel', label: '🌸 Soft Pastel', css: 'brightness(1.07) contrast(0.92) saturate(1.14)', glaze: 'rgba(255, 224, 240, 0.14)' },
  { id: 'vintage', label: '🎞️ Vintage', css: 'contrast(1.12) sepia(0.32) saturate(0.84) brightness(0.96)', glaze: 'rgba(128, 86, 52, 0.15)' },
  { id: 'bw', label: '🖤 Dreamy B&W', css: 'grayscale(1) contrast(1.15) brightness(1.03)', glaze: '' }
];

const STUDIO_FONT_STYLES = [
  { id: 'serif', label: 'Serif Elegan', family: '"Playfair Display", Georgia, serif', scale: 1.0 },
  { id: 'handwriting', label: 'Tulisan Tangan', family: '"Caveat", cursive', scale: 1.24 },
  { id: 'modern', label: 'Modern Clean', family: '"Plus Jakarta Sans", sans-serif', scale: 0.92 },
  { id: 'mono', label: 'Retro Mono', family: 'ui-monospace, Menlo, Consolas, monospace', scale: 0.84 }
];

const AI_CAPTION_BANKS = {
  '🥰 Bahagia': [
    'Bahagia Sesederhana Ini ♥',
    'Kepingan Senyum Kita',
    'Selalu Suka Hari Bersamamu',
    'Ruang Paling Nyaman: Kita'
  ],
  '💘 Romantis': [
    'Jatuh Cinta Lagi & Lagi',
    'Bab Favorit Dalam Hidupku',
    'Kamu, Aku & Selamanya ♥',
    'Di Mana Pun, Asal Bersamamu'
  ],
  '😂 Seru & Lucu': [
    'Definisi Seru Berdua ✨',
    'Tawa Paling Favorit Hari Ini',
    'Partner Random Terbaik!',
    'Momen Receh Tapi Berharga'
  ],
  '🌅 Healing': [
    'Pelan-Pelan Menikmati Waktu',
    'Tenang di Sebelahmu 🌅',
    'Jeda Manis Dari Dunia',
    'Langit Indah & Kamu ✨'
  ],
  '🎉 Hari Spesial': [
    'Merayakan Kita Hari Ini 🎉',
    'Satu Langkah Lebih Dekat ♥',
    'Hari yang Selalu Dikenang',
    'Alhamdulillah Untuk Momen Ini'
  ]
};

const QUICK_MEMORY_IDEAS = [
  { judul: 'Kencan Favorit Kita', mood: '💘 Romantis', icon: '💘' },
  { judul: 'Foto Lucu Berdua', mood: '😂 Seru & Lucu', icon: '😂' },
  { judul: 'Jalan-Jalan Healing', mood: '🌅 Healing', icon: '🌅' }
];

let tempMemoryFile = null;
let currentLightboxId = null;

// Cache analisis visual lokal permanen (100% di browser): id -> { ratio, orientation, palette: ['#...'], avgRgb, accentHex, isDark, blobUrl }
const MEM_META_STORAGE_KEY = 'ourFutureMemMetaCache';
const memoryMetaCache = (() => {
  try {
    const raw = JSON.parse(localStorage.getItem(MEM_META_STORAGE_KEY) || '{}');
    return raw && typeof raw === 'object' ? raw : {};
  } catch (_) {
    return {};
  }
})();
const studioChibiImgCache = {};
let cachedGrainTileCanvas = null;
let isAnalyzingMeta = false;
let aiCaptionCycleIdx = 0;
let lastMemoriesGallerySig = '';

function persistMemoryMetaCache() {
  try {
    const entries = Object.entries(memoryMetaCache).slice(-120);
    const compact = {};
    entries.forEach(([id, v]) => {
      if (v && v.palette) {
        compact[id] = {
          ratio: v.ratio,
          orientation: v.orientation,
          avgRgb: v.avgRgb,
          accentHex: v.accentHex,
          palette: v.palette,
          isDark: v.isDark
        };
      }
    });
    localStorage.setItem(MEM_META_STORAGE_KEY, JSON.stringify(compact));
  } catch (_) {}
}

// State Social Media Studio (v12 Pro)
const studioState = {
  selectedIds: [],
  format: 'story',       // 'story' | 'feed' | 'square'
  template: 'editorial', // 'editorial' | 'polaroid' | 'film' | 'palette' | 'photobox' | 'newspaper' | 'music' | 'receipt'
  bgPreset: 'ai',
  filterTone: 'original',
  filmGrain: false,
  fontStyle: 'serif',
  cropAnchor: 'top',     // 'top' | 'center' | 'bottom'
  cornerStyle: 'round',  // 'round' | 'sharp'
  chibiDigit: 'none',    // 'none' | '0'..'9'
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

async function loadSafeChibiForCanvas(digit) {
  if (!digit || digit === 'none') return null;
  const rawUrl = typeof getChibiUrlForDigit === 'function' ? getChibiUrlForDigit(digit) : `./assets/chibi/chibi-${digit}.png`;
  const cacheKey = `${digit}|${rawUrl}`;
  if (studioChibiImgCache[cacheKey]) return studioChibiImgCache[cacheKey];

  try {
    const res = await fetch(rawUrl);
    if (!res.ok) return null;
    const blob = await res.blob();
    const objUrl = URL.createObjectURL(blob);
    const img = await new Promise((resolve, reject) => {
      const i = new Image();
      i.onload = () => resolve(i);
      i.onerror = reject;
      i.src = objUrl;
    });
    studioChibiImgCache[cacheKey] = img;
    return img;
  } catch (_) {
    return null;
  }
}

function extractVisualSignature(img) {
  const ratio = img.naturalWidth && img.naturalHeight ? img.naturalWidth / img.naturalHeight : 1;
  let orientation = 'square';
  if (ratio >= 1.2) orientation = 'landscape';
  else if (ratio <= 0.85) orientation = 'portrait';

  const size = 32;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(img, 0, 0, size, size);
  const data = ctx.getImageData(0, 0, size, size).data;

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

  const paletteRgb = [];
  for (const col of sortedBuckets) {
    const farEnough = paletteRgb.every(p => Math.hypot(p[0] - col[0], p[1] - col[1], p[2] - col[2]) > 48);
    if (farEnough) paletteRgb.push(col);
    if (paletteRgb.length >= 5) break;
  }
  while (paletteRgb.length < 5) {
    paletteRgb.push(mixRgb(avgRgb, [255, 245, 248], 0.2 * (paletteRgb.length + 1)));
  }

  const accentRgb = [...paletteRgb].sort((a, b) => (Math.max(...b) - Math.min(...b)) - (Math.max(...a) - Math.min(...a)))[0] || avgRgb;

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
    if (analyzedCount > 0) {
      persistMemoryMetaCache();
      if (window.state.currentTab === 'memories') {
        renderMemoriesGalleryOnly(true);
      }
    }
  } finally {
    isAnalyzingMeta = false;
  }
}

// ================= FILTER & LAYOUT SWITCHER =================

const LOCAL_ALBUM_LAYOUT_KEY = 'ourFutureLocalAlbumLayout';

function getCurrentAlbumLayout() {
  const local = localStorage.getItem(LOCAL_ALBUM_LAYOUT_KEY);
  if (local && ALBUM_LAYOUT_MODES.some(m => m.id === local)) return local;
  const saved = window.state.settings.AlbumLayout || 'magazine';
  return ALBUM_LAYOUT_MODES.some(m => m.id === saved) ? saved : 'magazine';
}

function setAlbumLayout(modeId) {
  if (!ALBUM_LAYOUT_MODES.some(m => m.id === modeId)) return;
  if (getCurrentAlbumLayout() === modeId) return;
  localStorage.setItem(LOCAL_ALBUM_LAYOUT_KEY, modeId);
  window.state.settings.AlbumLayout = modeId;

  const layoutWrap = document.getElementById('albumLayoutSwitcher');
  if (layoutWrap) {
    layoutWrap.querySelectorAll('button[data-layout-id]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.layoutId === modeId);
    });
  }
  renderMemoriesGalleryOnly(true);
}

function setMemoryMoodFilter(mood) {
  if (window.state.memoryMoodFilter === mood) return;
  window.state.memoryMoodFilter = mood;
  const moodWrap = document.getElementById('memoryMoodChips');
  if (moodWrap) {
    moodWrap.querySelectorAll('button[data-mood-id]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.moodId === mood);
    });
  }
  renderMemoriesGalleryOnly(true);
}

function quickAddMemoryIdea(judul, mood) {
  openMemoryModal();
  document.getElementById('memJudul').value = judul;
  document.getElementById('memMood').value = mood;
}

// ================= RENDER ALBUM & HOME PREVIEW =================

function renderHomeMemoriesStrip() {
  const stripEl = document.getElementById('homeMemoriesStrip');
  if (!stripEl) return;
  const memories = window.state.memories || [];

  if (!memories.length) {
    stripEl.innerHTML = `
      <div onclick="openMemoryModal()" class="garland-polaroid cursor-pointer" style="width: 210px;">
        <span class="garland-clip">💗</span>
        <div class="flex items-center gap-2.5 px-1 py-1.5">
          <span class="text-2xl shrink-0">📸</span>
          <div class="min-w-0">
            <p class="font-handwriting text-lg font-bold leading-tight truncate">Gantung Foto Pertama</p>
            <p class="text-[10px] opacity-70 truncate">Ketuk untuk abadikan momen!</p>
          </div>
        </div>
      </div>`;
    return;
  }

  const clips = ['💗', '🎀', '✨', '🌸', '💕', '🧸', '🍓', '💖'];
  const cards = memories.slice(0, 8).map((m, idx) => {
    const imgUrl = getCachedMediaUrl(m.foto_url);
    const clipEmoji = clips[idx % clips.length];
    return `
      <div onclick="openLightbox('${escapeHtml(m.id)}')" class="garland-polaroid cursor-pointer">
        <span class="garland-clip">${clipEmoji}</span>
        <div class="aspect-square w-full rounded-lg overflow-hidden bg-pink-50/70 relative">
          ${imgUrl ? `<img src="${imgUrl}" loading="lazy" class="w-full h-full object-cover" alt="${escapeHtml(m.judul)}">` : '<div class="w-full h-full flex items-center justify-center text-2xl">📸</div>'}
          <span class="absolute bottom-1 right-1 text-[9px] bg-white/90 px-1.5 py-0.5 rounded-full shadow-sm">${escapeHtml((m.mood || '💖').split(' ')[0])}</span>
        </div>
        <p class="font-handwriting text-base font-bold leading-tight truncate pt-1.5">${escapeHtml(m.judul)}</p>
        <p class="text-[9px] opacity-65 truncate">${formatPrettyDate(m.tanggal)}</p>
      </div>`;
  }).join('');

  const endMoreCard = `
    <button type="button" onclick="switchTab('memories')" class="garland-more-card">
      <span class="garland-clip">📸</span>
      <span class="text-2xl">🎞️</span>
      <span class="font-handwriting text-lg font-bold text-strong leading-tight">Lihat Semua</span>
      <span class="text-[9px] font-bold text-accent">${memories.length} foto →</span>
    </button>`;

  stripEl.innerHTML = cards + endMoreCard;
}

function renderMemories() {
  const memories = window.state.memories || [];
  const s = window.state.settings || {};
  const p1 = s.Partner1 || 'Aku';
  const p2 = s.Partner2 || 'Kamu';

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

  // Render 5-Mode Layout Switcher Pills & Mood Filter Chips
  const currentLayout = getCurrentAlbumLayout();
  const layoutWrap = document.getElementById('albumLayoutSwitcher');
  if (layoutWrap) {
    layoutWrap.innerHTML = ALBUM_LAYOUT_MODES.map(mode => `
      <button type="button" data-layout-id="${mode.id}" onclick="setAlbumLayout('${mode.id}')"
        class="pill-tab ${currentLayout === mode.id ? 'active' : ''} py-2 px-0.5 rounded-xl text-[9px] font-bold flex flex-col items-center gap-0.5">
        <span class="text-sm">${mode.icon}</span>
        <span>${mode.label}</span>
      </button>
    `).join('');
  }

  const moodWrap = document.getElementById('memoryMoodChips');
  if (moodWrap) {
    const curMood = window.state.memoryMoodFilter || 'all';
    moodWrap.innerHTML = MEMORY_MOODS.map(md => `
      <button type="button" data-mood-id="${escapeHtml(md.id)}" onclick="setMemoryMoodFilter('${escapeHtml(md.id)}')"
        class="cat-chip ${curMood === md.id ? 'active' : ''} text-[11px] font-bold px-3.5 py-1.5 rounded-full active:scale-95">
        ${md.icon} ${md.label}
      </button>
    `).join('');
  }

  renderHomeMemoriesStrip();
  renderMemoriesGalleryOnly();
  analyzeMemoriesInBackground();
}

function renderMemoriesGalleryOnly(force = false) {
  const memories = window.state.memories || [];
  const filtered = window.state.memoryMoodFilter === 'all'
    ? memories
    : memories.filter(m => m.mood === window.state.memoryMoodFilter);

  const container = document.getElementById('memoriesGalleryContainer');
  if (!container) return;

  const layout = getCurrentAlbumLayout();
  const sig = `${layout}|${window.state.memoryMoodFilter || 'all'}|` + filtered.map(m => {
    const meta = memoryMetaCache[m.id];
    const url = getCachedMediaUrl(m.foto_url);
    return `${m.id}:${m.judul}:${m.tanggal}:${m.mood}:${url ? url.slice(-14) : ''}:${meta?.orientation || ''}`;
  }).join(',');

  if (!force && sig === lastMemoriesGallerySig && container.innerHTML.trim() !== '') {
    return;
  }
  lastMemoriesGallerySig = sig;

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

  if (layout === 'magazine') container.innerHTML = buildMagazineLayoutHTML(filtered);
  else if (layout === 'masonry') container.innerHTML = buildMasonryLayoutHTML(filtered);
  else if (layout === 'polaroid') container.innerHTML = buildPolaroidLayoutHTML(filtered);
  else if (layout === 'film') container.innerHTML = buildFilmStripLayoutHTML(filtered);
  else container.innerHTML = buildTimelineLayoutHTML(filtered);
}

// --- MODE 1: AI SMART EDITORIAL MAGAZINE ---
function buildMagazineLayoutHTML(list) {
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

            <div class="absolute top-2.5 left-2.5 right-2.5 flex justify-between items-center gap-1">
              <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-black/40 text-white backdrop-blur-md">
                ${escapeHtml((m.mood || '💖').split(' ')[0])} ${span === 'full' ? escapeHtml((m.mood || '').split(' ').slice(1).join(' ')) : ''}
              </span>
              ${paletteDots ? `<div class="flex -space-x-1 bg-black/25 backdrop-blur-sm px-1.5 py-1 rounded-full">${paletteDots}</div>` : ''}
            </div>

            <div class="absolute bottom-2.5 left-3 right-3 text-white space-y-0.5">
              <p class="font-serif-romantic ${span === 'full' ? 'text-lg' : 'text-sm'} font-bold leading-snug drop-shadow truncate">${escapeHtml(m.judul)}</p>
              <p class="text-[10px] text-white/85 truncate">${formatPrettyDate(m.tanggal)}${m.lokasi ? ' • 📍 ' + escapeHtml(m.lokasi) : ''}</p>
            </div>
          </div>`;
      }).join('')}
    </div>`;
}

// --- MODE 2: PINTEREST MASONRY (TINGGI ASLI FOTO TANPA TERPOTONG) ---
function buildMasonryLayoutHTML(list) {
  return `
    <div class="masonry-grid">
      ${list.map(m => {
        const imgUrl = getCachedMediaUrl(m.foto_url);
        const meta = memoryMetaCache[m.id];
        const paletteDots = (meta?.palette || []).slice(0, 3)
          .map(hex => `<span class="w-2 h-2 rounded-full border border-white/80" style="background:${hex}"></span>`)
          .join('');
        return `
          <div onclick="openLightbox('${escapeHtml(m.id)}')" class="masonry-item cursor-pointer">
            <div class="relative bg-pink-50/50">
              ${imgUrl ? `<img src="${imgUrl}" loading="lazy" class="w-full h-auto block" alt="${escapeHtml(m.judul)}">` : '<div class="h-36 flex items-center justify-center text-3xl">📸</div>'}
              <span class="absolute top-2 left-2 text-[10px] bg-black/40 text-white backdrop-blur-sm px-2 py-0.5 rounded-full">${escapeHtml((m.mood || '💖').split(' ')[0])}</span>
              ${paletteDots ? `<div class="absolute bottom-2 right-2 flex -space-x-0.5 bg-black/30 backdrop-blur-sm px-1.5 py-0.5 rounded-full">${paletteDots}</div>` : ''}
            </div>
            <div class="p-2.5 space-y-0.5">
              <p class="font-serif-romantic text-xs font-bold text-strong leading-snug">${escapeHtml(m.judul)}</p>
              <p class="text-[9px] text-muted truncate">${formatPrettyDate(m.tanggal)}${m.lokasi ? ' • ' + escapeHtml(m.lokasi) : ''}</p>
            </div>
          </div>`;
      }).join('')}
    </div>`;
}

// --- MODE 3: POLAROID SCRAPBOOK ---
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

// --- MODE 4: 35MM ANALOG FILM STRIP ---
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

// --- MODE 5: TIMELINE CERITA KRONOLOGIS ---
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

// ================= SOCIAL MEDIA COLLAGE STUDIO v12 (100% LOKAL CANVAS HD) =================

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
  const grainEl = document.getElementById('studioFilmGrain');
  if (grainEl) grainEl.checked = studioState.filmGrain;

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

  showToast('✨ AI sedang menata komposisi, tone & caption terbaik...');
  await analyzeMemoriesInBackground();

  const targetCount = Math.min(memories.length, memories.length >= 4 ? 4 : memories.length);
  const scored = memories.map(m => ({
    m,
    meta: memoryMetaCache[m.id] || { ratio: 1, orientation: 'square', avgRgb: [200, 160, 175] }
  }));

  const anchor = scored.find(x => x.meta.orientation === 'landscape') || scored[0];
  const rest = scored.filter(x => x.m.id !== anchor.m.id);

  rest.sort((a, b) => {
    const distA = Math.hypot(a.meta.avgRgb[0] - anchor.meta.avgRgb[0], a.meta.avgRgb[1] - anchor.meta.avgRgb[1], a.meta.avgRgb[2] - anchor.meta.avgRgb[2]);
    const distB = Math.hypot(b.meta.avgRgb[0] - anchor.meta.avgRgb[0], b.meta.avgRgb[1] - anchor.meta.avgRgb[1], b.meta.avgRgb[2] - anchor.meta.avgRgb[2]);
    return distA - distB;
  });

  const picked = [anchor, ...rest.slice(0, targetCount - 1)];
  studioState.selectedIds = picked.map(x => x.m.id);

  const tplIds = STUDIO_TEMPLATES.map(t => t.id);
  studioState.template = tplIds[(tplIds.indexOf(studioState.template) + 1) % tplIds.length];
  studioState.bgPreset = 'ai';
  studioState.filterTone = studioState.template === 'newspaper' ? 'bw' : (studioState.template === 'film' ? 'warm' : 'pastel');
  studioState.filmGrain = studioState.template === 'film' || studioState.template === 'newspaper';

  const grainEl = document.getElementById('studioFilmGrain');
  if (grainEl) grainEl.checked = studioState.filmGrain;

  suggestAICaption(true);
  renderStudioControls();
  await renderStudioCanvas();
  triggerHeartBurst(['✨', '🎨', '📸', '💖']);
}

function suggestAICaption(silent = false) {
  const memories = window.state.memories || [];
  const first = memories.find(m => m.id === studioState.selectedIds[0]) || memories[0];
  const s = window.state.settings || {};
  const mood = first?.mood || '🥰 Bahagia';
  const bank = AI_CAPTION_BANKS[mood] || AI_CAPTION_BANKS['🥰 Bahagia'];

  let title = bank[aiCaptionCycleIdx % bank.length];
  let subtitle = first?.lokasi
    ? `${first.lokasi} • ${formatPrettyDate(first.tanggal)}`
    : `${s.Partner1 || 'Aku'} & ${s.Partner2 || 'Kamu'} • ${formatPrettyDate(first?.tanggal || new Date().toISOString().slice(0, 10))}`;

  if (studioState.template === 'music' && (s.SongTitle || '').trim()) {
    title = s.SongTitle.trim();
    subtitle = s.SongArtist ? s.SongArtist.trim() : `${s.Partner1 || 'Aku'} & ${s.Partner2 || 'Kamu'}`;
  }

  aiCaptionCycleIdx++;
  studioState.title = title;
  studioState.subtitle = subtitle;

  const tIn = document.getElementById('studioTitleInput');
  const sIn = document.getElementById('studioSubtitleInput');
  if (tIn) tIn.value = title;
  if (sIn) sIn.value = subtitle;

  if (!silent) {
    renderStudioCanvas();
    showToast('✨ Saran caption AI diterapkan!');
  }
}

function setStudioFormat(fmt) {
  studioState.format = fmt;
  renderStudioControls();
  renderStudioCanvas();
}

function setStudioTemplate(tpl) {
  studioState.template = tpl;
  if (tpl === 'music') {
    const s = window.state.settings || {};
    if ((s.SongTitle || '').trim()) {
      studioState.title = s.SongTitle.trim();
      studioState.subtitle = (s.SongArtist || '').trim() || `${s.Partner1 || 'Aku'} ♥ ${s.Partner2 || 'Kamu'}`;
      const tIn = document.getElementById('studioTitleInput');
      const sIn = document.getElementById('studioSubtitleInput');
      if (tIn) tIn.value = studioState.title;
      if (sIn) sIn.value = studioState.subtitle;
    }
  }
  renderStudioControls();
  renderStudioCanvas();
}

function setStudioBgPreset(presetId) {
  studioState.bgPreset = presetId;
  renderStudioControls();
  renderStudioCanvas();
}

function setStudioFilterTone(toneId) {
  studioState.filterTone = toneId;
  renderStudioControls();
  renderStudioCanvas();
}

function setStudioFontStyle(fontId) {
  studioState.fontStyle = fontId;
  renderStudioControls();
  renderStudioCanvas();
}

function setStudioCropAnchor(anchor) {
  studioState.cropAnchor = anchor;
  renderStudioControls();
  renderStudioCanvas();
}

function setStudioCornerStyle(style) {
  studioState.cornerStyle = style;
  renderStudioControls();
  renderStudioCanvas();
}

function setStudioChibiDigit(digit) {
  studioState.chibiDigit = digit;
  renderStudioControls();
  renderStudioCanvas();
}

function onStudioTextInput() {
  studioState.title = document.getElementById('studioTitleInput').value;
  studioState.subtitle = document.getElementById('studioSubtitleInput').value;
  studioState.showStamp = document.getElementById('studioShowStamp').checked;
  const grainEl = document.getElementById('studioFilmGrain');
  if (grainEl) studioState.filmGrain = grainEl.checked;
  clearTimeout(window._studioRedrawTimer);
  window._studioRedrawTimer = setTimeout(() => renderStudioCanvas(), 140);
}

function renderStudioControls() {
  const memories = window.state.memories || [];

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

  ['story', 'feed', 'square'].forEach(f => {
    document.getElementById(`studioFmt_${f}`)?.classList.toggle('active', studioState.format === f);
  });

  // 8 Template Grid Buttons
  const tplWrap = document.getElementById('studioTemplateGrid');
  if (tplWrap) {
    tplWrap.innerHTML = STUDIO_TEMPLATES.map(t => `
      <button type="button" onclick="setStudioTemplate('${t.id}')"
        class="pill-tab ${studioState.template === t.id ? 'active' : ''} py-1.5 px-1 rounded-xl text-[10px] font-bold truncate">
        ${t.label}
      </button>
    `).join('');
  }

  // Filter Tone Chips
  const filterEl = document.getElementById('studioFilterChips');
  if (filterEl) {
    filterEl.innerHTML = STUDIO_FILTER_TONES.map(f => `
      <button type="button" onclick="setStudioFilterTone('${f.id}')"
        class="cat-chip ${studioState.filterTone === f.id ? 'active' : ''} text-[10px] font-bold px-3 py-1.5 rounded-full active:scale-95">
        ${f.label}
      </button>
    `).join('');
  }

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

  // Font Style Chips
  const fontEl = document.getElementById('studioFontChips');
  if (fontEl) {
    fontEl.innerHTML = STUDIO_FONT_STYLES.map(f => `
      <button type="button" onclick="setStudioFontStyle('${f.id}')"
        class="cat-chip ${studioState.fontStyle === f.id ? 'active' : ''} text-[10px] font-bold px-2.5 py-1 rounded-full active:scale-95">
        ${f.label}
      </button>
    `).join('');
  }

  // Smart Crop Anchor & Corner Buttons
  ['top', 'center', 'bottom'].forEach(a => {
    document.getElementById(`studioCrop_${a}`)?.classList.toggle('active', studioState.cropAnchor === a);
  });
  ['round', 'sharp'].forEach(c => {
    document.getElementById(`studioCorner_${c}`)?.classList.toggle('active', studioState.cornerStyle === c);
  });

  // Chibi Sticker Picker Strip
  const chibiWrap = document.getElementById('studioChibiPicker');
  if (chibiWrap) {
    const digits = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];
    const noneBtn = `
      <button type="button" onclick="setStudioChibiDigit('none')"
        class="studio-chibi-btn ${studioState.chibiDigit === 'none' ? 'selected' : ''} text-[10px] font-bold text-muted" title="Tanpa Chibi">
        🚫
      </button>`;
    const digitBtns = digits.map(d => {
      const url = typeof getChibiUrlForDigit === 'function' ? getChibiUrlForDigit(d) : `./assets/chibi/chibi-${d}.png`;
      return `
        <button type="button" onclick="setStudioChibiDigit('${d}')"
          class="studio-chibi-btn ${studioState.chibiDigit === d ? 'selected' : ''}" title="Tempel Chibi ${d}">
          <img src="${url}" alt="Chibi ${d}">
        </button>`;
    }).join('');
    chibiWrap.innerHTML = noneBtn + digitBtns;
  }
}

// ================= CANVAS DRAWING ENGINE v12 (8 TEMPLATES + FILTER + GRAIN + CHIBI) =================

function getStudioTitleFont(basePx, weight = '700') {
  const f = STUDIO_FONT_STYLES.find(x => x.id === studioState.fontStyle) || STUDIO_FONT_STYLES[0];
  return `${weight} ${Math.round(basePx * f.scale)}px ${f.family}`;
}

function getEffectiveRadius(defaultR) {
  if (defaultR <= 0) return 0;
  return studioState.cornerStyle === 'sharp' ? Math.min(6, defaultR) : defaultR;
}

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

function drawImageCover(ctx, img, x, y, w, h, radius = 0, forceFilterId = null) {
  const rad = getEffectiveRadius(radius);
  const filterObj = STUDIO_FILTER_TONES.find(f => f.id === (forceFilterId || studioState.filterTone)) || STUDIO_FILTER_TONES[0];

  ctx.save();
  if (rad > 0) {
    roundRectPath(ctx, x, y, w, h, rad);
    ctx.clip();
  } else {
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
  }

  const imgRatio = img.naturalWidth / img.naturalHeight;
  const boxRatio = w / h;
  let drawW, drawH, drawX, drawY;

  const anchorFactor = studioState.cropAnchor === 'top' ? 0.18 : (studioState.cropAnchor === 'bottom' ? 0.82 : 0.5);

  if (imgRatio > boxRatio) {
    drawH = h;
    drawW = h * imgRatio;
    drawX = x - (drawW - w) * 0.5;
    drawY = y;
  } else {
    drawW = w;
    drawH = w / imgRatio;
    drawX = x;
    drawY = y - (drawH - h) * anchorFactor;
  }

  if (filterObj.css && filterObj.css !== 'none' && 'filter' in ctx) {
    ctx.filter = filterObj.css;
  }
  ctx.drawImage(img, drawX, drawY, drawW, drawH);
  if ('filter' in ctx) ctx.filter = 'none';

  // Subtle tonal glaze for guaranteed warmth/pastel/vintage depth across all browsers
  if (filterObj.glaze) {
    ctx.fillStyle = filterObj.glaze;
    ctx.fillRect(x, y, w, h);
  }
  ctx.restore();
}

function applyFilmGrainOverlay(ctx, W, H) {
  if (!cachedGrainTileCanvas) {
    const t = document.createElement('canvas');
    t.width = 128;
    t.height = 128;
    const tctx = t.getContext('2d');
    const imgData = tctx.createImageData(128, 128);
    const d = imgData.data;
    for (let i = 0; i < d.length; i += 4) {
      const v = Math.random() > 0.5 ? 255 : 0;
      d[i] = v;
      d[i + 1] = v;
      d[i + 2] = v;
      d[i + 3] = Math.floor(Math.random() * 24);
    }
    tctx.putImageData(imgData, 0, 0);
    cachedGrainTileCanvas = t;
  }
  ctx.save();
  const pat = ctx.createPattern(cachedGrainTileCanvas, 'repeat');
  if (pat) {
    ctx.fillStyle = pat;
    ctx.fillRect(0, 0, W, H);
  }
  ctx.restore();
}

function resolveStudioColors(signatures) {
  if (studioState.bgPreset !== 'ai') {
    const found = STUDIO_BG_PRESETS.find(p => p.id === studioState.bgPreset);
    if (found) return found;
  }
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

  const loaded = [];
  for (const m of selectedMems) {
    const img = await loadSafeImageForCanvas(m);
    let sig = memoryMetaCache[m.id];
    if (!sig?.palette) {
      sig = { ...(sig || {}), ...extractVisualSignature(img) };
      memoryMetaCache[m.id] = sig;
      persistMemoryMetaCache();
    }
    loaded.push({ m, img, sig });
  }

  const chibiImg = studioState.chibiDigit !== 'none'
    ? await loadSafeChibiForCanvas(studioState.chibiDigit)
    : null;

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
  } else if (studioState.template === 'newspaper') {
    ctx.fillStyle = isStudioDarkPreset() ? '#1E1B18' : '#F4EFE4';
    ctx.fillRect(0, 0, W, H);
  } else {
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, colors.bg1);
    g.addColorStop(1, colors.bg2);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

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

  // 2. Render Template Spesifik (8 Templates)
  const tpl = studioState.template;
  if (tpl === 'editorial') drawEditorialTemplate(ctx, W, H, loaded, colors, titleText, subText, coupleTag);
  else if (tpl === 'polaroid') drawPolaroidDumpTemplate(ctx, W, H, loaded, colors, titleText, subText, coupleTag);
  else if (tpl === 'film') drawFilmRollTemplate(ctx, W, H, loaded, titleText, subText, coupleTag);
  else if (tpl === 'palette') drawColorPaletteTemplate(ctx, W, H, loaded, colors, titleText, subText, coupleTag);
  else if (tpl === 'photobox') drawPhotoboxTemplate(ctx, W, H, loaded, colors, titleText, subText, coupleTag);
  else if (tpl === 'newspaper') drawNewspaperTemplate(ctx, W, H, loaded, colors, titleText, subText, coupleTag);
  else if (tpl === 'music') drawMusicPlayerTemplate(ctx, W, H, loaded, colors, titleText, subText, coupleTag);
  else drawReceiptTemplate(ctx, W, H, loaded, colors, titleText, subText, coupleTag);

  // 3. Optional Couple Chibi Sticker Overlay
  if (chibiImg) {
    const chSize = Math.round(W * 0.21);
    const cx = W - chSize - Math.round(W * 0.045);
    const cy = H - chSize - Math.round(H * 0.032);
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.28)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 8;
    ctx.drawImage(chibiImg, cx, cy, chSize, chSize);
    ctx.restore();
  }

  // 4. Optional Film Grain Overlay
  if (studioState.filmGrain) {
    applyFilmGrainOverlay(ctx, W, H);
  }
}

// --- TEMPLATE 1: AI EDITORIAL MAGAZINE ---
function drawEditorialTemplate(ctx, W, H, loaded, colors, titleText, subText, coupleTag) {
  const pad = Math.round(W * 0.075);
  const topY = Math.round(H * 0.065);

  ctx.fillStyle = colors.muted;
  ctx.font = '700 24px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  if (studioState.showStamp) {
    ctx.fillText(`✦  ${coupleTag.toUpperCase()}  •  OUR STORY  ✦`, W / 2, topY + 22);
  }

  ctx.fillStyle = colors.text;
  ctx.font = getStudioTitleFont(64);
  ctx.fillText(titleText.slice(0, 26), W / 2, topY + 102);

  if (subText) {
    ctx.fillStyle = colors.muted;
    ctx.font = '500 28px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(subText.slice(0, 42), W / 2, topY + 150);
  }

  const boxTop = topY + 195;
  const boxBottom = H - Math.round(H * 0.09);
  const boxW = W - pad * 2;
  const boxH = boxBottom - boxTop;
  const gap = 24;
  const n = loaded.length;

  const drawBentoSlot = (item, x, y, w, h) => {
    const rad = getEffectiveRadius(34);
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.16)';
    ctx.shadowBlur = 32;
    ctx.shadowOffsetY = 14;
    ctx.fillStyle = colors.card;
    roundRectPath(ctx, x, y, w, h, rad);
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

  if (studioState.showStamp) {
    ctx.fillStyle = colors.muted;
    ctx.font = '600 24px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`${window.state.settings.AppTitle || 'Our Future'} ♥`, W / 2, H - Math.round(H * 0.036));
  }
}

// --- TEMPLATE 2: PHOTO DUMP POLAROID SCRAPBOOK ---
function drawPolaroidDumpTemplate(ctx, W, H, loaded, colors, titleText, subText, coupleTag) {
  ctx.fillStyle = colors.accent + '1C';
  for (let gx = 36; gx < W; gx += 40) {
    for (let gy = 36; gy < H; gy += 40) {
      ctx.beginPath();
      ctx.arc(gx, gy, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.textAlign = 'center';
  ctx.fillStyle = colors.text;
  ctx.font = getStudioTitleFont(70);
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

    ctx.shadowColor = 'rgba(0,0,0,0.22)';
    ctx.shadowBlur = 34;
    ctx.shadowOffsetY = 16;
    ctx.fillStyle = '#FFFFFF';
    roundRectPath(ctx, -frameW / 2, -frameH / 2, frameW, frameH, getEffectiveRadius(20));
    ctx.fill();
    ctx.shadowColor = 'transparent';

    const mPad = 24;
    const bottomSpace = Math.round(frameH * 0.19);
    drawImageCover(ctx, item.img, -frameW / 2 + mPad, -frameH / 2 + mPad, frameW - mPad * 2, frameH - mPad - bottomSpace, 10);

    ctx.fillStyle = colors.accent + '55';
    ctx.fillRect(-74, -frameH / 2 - 16, 148, 34);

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

// --- TEMPLATE 3: 35MM ANALOG FILM ROLL ---
function drawFilmRollTemplate(ctx, W, H, loaded, titleText, subText, coupleTag) {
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

  ctx.fillStyle = '#F5B971';
  ctx.font = '700 22px monospace';
  ctx.textAlign = 'left';
  ctx.fillText('KODAK PORTRA 400', innerX, topY);
  ctx.textAlign = 'right';
  ctx.fillText(`${loaded.length} FRAMES`, innerX + innerW, topY);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#FFF5F8';
  ctx.font = getStudioTitleFont(54);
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

    ctx.strokeStyle = 'rgba(255,255,255,0.18)';
    ctx.lineWidth = 2;
    roundRectPath(ctx, innerX, y, innerW, frameH, getEffectiveRadius(14));
    ctx.stroke();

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

// --- TEMPLATE 4: AESTHETIC AI COLOR PALETTE CARD ---
function drawColorPaletteTemplate(ctx, W, H, loaded, colors, titleText, subText, coupleTag) {
  const pad = Math.round(W * 0.08);
  const cardTop = Math.round(H * 0.065);
  const cardH = H - cardTop * 2;
  const cardW = W - pad * 2;

  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.14)';
  ctx.shadowBlur = 42;
  ctx.shadowOffsetY = 18;
  ctx.fillStyle = isStudioDarkPreset() ? (colors.card || '#24192E') : '#FFFFFF';
  roundRectPath(ctx, pad, cardTop, cardW, cardH, getEffectiveRadius(42));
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

  const palette = loaded[0].sig.palette || ['#DB2777', '#F472B6', '#FBCFE8', '#9D174D', '#FDE68A'];
  const swatchY = photoTop + photoAreaH + 38;
  const swatchGap = 16;
  const swatchW = Math.round((contentW - swatchGap * 4) / 5);
  const swatchH = 68;

  palette.slice(0, 5).forEach((hex, idx) => {
    const sx = contentX + idx * (swatchW + swatchGap);
    ctx.fillStyle = hex;
    roundRectPath(ctx, sx, swatchY, swatchW, swatchH, getEffectiveRadius(18));
    ctx.fill();
  });

  const textBaseY = swatchY + swatchH + 64;
  ctx.textAlign = 'left';
  ctx.fillStyle = isStudioDarkPreset() ? colors.text : colors.text;
  ctx.font = getStudioTitleFont(46);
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

// --- TEMPLATE 5: PHOTOBOX 4-STRIP (LIFE4CUTS KOREAN PHOTOBOOTH) ---
function drawPhotoboxTemplate(ctx, W, H, loaded, colors, titleText, subText, coupleTag) {
  const isDarkBg = isStudioDarkPreset();
  const stripW = H > 1400 ? Math.round(W * 0.66) : Math.round(W * 0.78);
  const stripX = Math.round((W - stripW) / 2);
  const stripY = Math.round(H * 0.048);
  const stripH = H - stripY * 2;

  // Decorative background polka dots outside strip
  ctx.fillStyle = colors.accent + '22';
  for (let x = 28; x < W; x += 56) {
    for (let y = 28; y < H; y += 56) {
      ctx.beginPath();
      ctx.arc(x, y, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Photobox strip paper body
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.22)';
  ctx.shadowBlur = 40;
  ctx.shadowOffsetY = 16;
  ctx.fillStyle = isDarkBg ? '#18141F' : '#FFFFFF';
  roundRectPath(ctx, stripX, stripY, stripW, stripH, getEffectiveRadius(24));
  ctx.fill();
  ctx.restore();

  // Subtle colored border frame on strip
  ctx.strokeStyle = colors.accent + '55';
  ctx.lineWidth = 5;
  roundRectPath(ctx, stripX + 12, stripY + 12, stripW - 24, stripH - 24, getEffectiveRadius(16));
  ctx.stroke();

  const innerPad = 34;
  const footerH = Math.round(stripH * 0.145);
  const framesTop = stripY + innerPad;
  const framesAvailH = stripH - innerPad - footerH;
  const framesW = stripW - innerPad * 2;
  const gap = 18;

  // Siapkan 4 slot foto (kalau user pilih <4 foto, isi otomatis melingkar agar selalu 4-cut!)
  const slots = [0, 1, 2, 3].map(i => loaded[i % loaded.length]);

  if (H >= 1300) {
    // Classic 4-cut vertical strip (1x4)
    const fh = Math.round((framesAvailH - gap * 3) / 4);
    slots.forEach((item, idx) => {
      const fy = framesTop + idx * (fh + gap);
      drawImageCover(ctx, item.img, stripX + innerPad, fy, framesW, fh, 12);
    });
  } else {
    // 2x2 Life4Cuts Grid for Square 1:1
    const fw = Math.round((framesW - gap) / 2);
    const fh = Math.round((framesAvailH - gap) / 2);
    slots.forEach((item, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      drawImageCover(ctx, item.img, stripX + innerPad + col * (fw + gap), framesTop + row * (fh + gap), fw, fh, 12);
    });
  }

  // Photobox Footer Stamp
  const footMidY = stripY + stripH - Math.round(footerH * 0.56);
  ctx.textAlign = 'center';
  ctx.fillStyle = isDarkBg ? '#FFF1F7' : colors.text;
  ctx.font = getStudioTitleFont(44);
  ctx.fillText(titleText.slice(0, 22), W / 2, footMidY);

  ctx.fillStyle = colors.accent;
  ctx.font = '700 22px monospace';
  const stampLine = studioState.showStamp
    ? `LIFE4CUTS  ♥  ${(subText || coupleTag).slice(0, 28)}`
    : (subText || '').slice(0, 32);
  ctx.fillText(stampLine, W / 2, footMidY + 42);
}

// --- TEMPLATE 6: VINTAGE NEWSPAPER ("THE COUPLE TIMES") ---
function drawNewspaperTemplate(ctx, W, H, loaded, colors, titleText, subText, coupleTag) {
  const isDark = isStudioDarkPreset();
  const ink = isDark ? '#F3ECE2' : '#231F1C';
  const softInk = isDark ? '#B9AEA0' : '#6A6156';
  const pad = Math.round(W * 0.068);
  const contentW = W - pad * 2;
  let y = Math.round(H * 0.065);

  // Top double border
  ctx.strokeStyle = ink;
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(pad, y); ctx.lineTo(W - pad, y); ctx.stroke();
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(pad, y + 8); ctx.lineTo(W - pad, y + 8); ctx.stroke();

  // Masthead
  y += 66;
  ctx.fillStyle = ink;
  ctx.textAlign = 'center';
  ctx.font = '700 62px "Playfair Display", Georgia, serif';
  ctx.fillText('THE COUPLE TIMES', W / 2, y);

  // Edition meta bar
  y += 26;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(pad, y); ctx.lineTo(W - pad, y); ctx.stroke();
  ctx.font = '700 20px monospace';
  ctx.fillStyle = softInk;
  ctx.textAlign = 'left';
  ctx.fillText('SPECIAL LOVE EDITION', pad, y + 30);
  ctx.textAlign = 'right';
  ctx.fillText((subText || formatPrettyDate(loaded[0].m.tanggal)).toUpperCase().slice(0, 26), W - pad, y + 30);
  y += 42;
  ctx.beginPath(); ctx.moveTo(pad, y); ctx.lineTo(W - pad, y); ctx.stroke();

  // Big Headline
  y += 74;
  ctx.textAlign = 'center';
  ctx.fillStyle = ink;
  ctx.font = getStudioTitleFont(58);
  ctx.fillText(titleText.slice(0, 24), W / 2, y);

  // Sub-deck
  y += 38;
  ctx.fillStyle = softInk;
  ctx.font = 'italic 26px "Playfair Display", Georgia, serif';
  ctx.fillText(`"Catatan eksklusif tentang ${coupleTag} yang selalu manis dikenang"`, W / 2, y);

  // Photo editorial layout
  const photoTop = y + 30;
  const footerReserve = Math.round(H * 0.14);
  const photoAreaH = H - photoTop - footerReserve;
  const gap = 20;
  const n = loaded.length;

  if (n === 1) {
    drawImageCover(ctx, loaded[0].img, pad, photoTop, contentW, photoAreaH, 6);
  } else if (n === 2) {
    const h1 = Math.round(photoAreaH * 0.58);
    drawImageCover(ctx, loaded[0].img, pad, photoTop, contentW, h1, 6);
    drawImageCover(ctx, loaded[1].img, pad, photoTop + h1 + gap, contentW, photoAreaH - h1 - gap, 6);
  } else {
    const h1 = Math.round(photoAreaH * 0.56);
    const halfW = Math.round((contentW - gap) / 2);
    const botH = photoAreaH - h1 - gap;
    drawImageCover(ctx, loaded[0].img, pad, photoTop, contentW, h1, 6);
    drawImageCover(ctx, loaded[1].img, pad, photoTop + h1 + gap, halfW, botH, 6);
    drawImageCover(ctx, loaded[2].img, pad + halfW + gap, photoTop + h1 + gap, contentW - halfW - gap, botH, 6);
  }

  // Newspaper column lines & footer quote
  const footY = H - footerReserve + 28;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(pad, footY); ctx.lineTo(W - pad, footY); ctx.stroke();

  ctx.fillStyle = ink;
  ctx.textAlign = 'left';
  ctx.font = '700 22px "Playfair Display", Georgia, serif';
  const storyLine = loaded[0].m.cerita
    ? `"${loaded[0].m.cerita.slice(0, 56)}"`
    : `Diabadikan bersama ${coupleTag} — edisi kenangan terbaik.`;
  ctx.fillText(storyLine, pad, footY + 42);

  if (studioState.showStamp) {
    ctx.fillStyle = softInk;
    ctx.font = '600 20px monospace';
    ctx.fillText(`PUBLISHED BY ${(window.state.settings.AppTitle || 'OUR FUTURE').toUpperCase()}  •  NO. 01`, pad, footY + 80);
  }
}

// --- TEMPLATE 7: NOW PLAYING MUSIC PLAYER CARD ---
function drawMusicPlayerTemplate(ctx, W, H, loaded, colors, titleText, subText, coupleTag) {
  const pad = Math.round(W * 0.085);
  const cardW = W - pad * 2;
  const cardH = Math.min(H - Math.round(H * 0.14), Math.round(cardW * 1.48));
  const cardY = Math.round((H - cardH) / 2);
  const isVelvet = isStudioDarkPreset();

  // Frosted Glass Music Card
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.2)';
  ctx.shadowBlur = 46;
  ctx.shadowOffsetY = 20;
  ctx.fillStyle = isVelvet ? (colors.card || '#24192E') : 'rgba(255, 255, 255, 0.94)';
  roundRectPath(ctx, pad, cardY, cardW, cardH, getEffectiveRadius(44));
  ctx.fill();
  ctx.restore();

  const innerPad = 42;
  const innerX = pad + innerPad;
  const innerW = cardW - innerPad * 2;

  // Top bar: NOW PLAYING
  ctx.textAlign = 'center';
  ctx.fillStyle = colors.muted;
  ctx.font = '700 21px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`♪  NOW PLAYING  •  ${coupleTag.toUpperCase()}`, W / 2, cardY + 54);

  // Album Cover Art (Square or 2x2 Mosaic)
  const artY = cardY + 82;
  const artSize = Math.min(innerW, Math.round(cardH * 0.56));
  const artX = Math.round((W - artSize) / 2);

  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.22)';
  ctx.shadowBlur = 32;
  ctx.shadowOffsetY = 14;
  ctx.fillStyle = '#FFFFFF';
  roundRectPath(ctx, artX, artY, artSize, artSize, getEffectiveRadius(28));
  ctx.fill();
  ctx.restore();

  if (loaded.length === 1) {
    drawImageCover(ctx, loaded[0].img, artX, artY, artSize, artSize, 28);
  } else {
    const gap = 10;
    const half = Math.round((artSize - gap) / 2);
    const items4 = [0, 1, 2, 3].map(i => loaded[i % loaded.length]);
    ctx.save();
    roundRectPath(ctx, artX, artY, artSize, artSize, getEffectiveRadius(28));
    ctx.clip();
    drawImageCover(ctx, items4[0].img, artX, artY, half, half, 0);
    drawImageCover(ctx, items4[1].img, artX + half + gap, artY, artSize - half - gap, half, 0);
    drawImageCover(ctx, items4[2].img, artX, artY + half + gap, half, artSize - half - gap, 0);
    drawImageCover(ctx, items4[3].img, artX + half + gap, artY + half + gap, artSize - half - gap, artSize - half - gap, 0);
    ctx.restore();
  }

  // Song Title, Artist & Heart Icon
  const metaY = artY + artSize + 62;
  ctx.textAlign = 'left';
  ctx.fillStyle = isVelvet ? '#FFF1F7' : colors.text;
  ctx.font = getStudioTitleFont(44);
  ctx.fillText(titleText.slice(0, 24), innerX, metaY);

  ctx.fillStyle = colors.muted;
  ctx.font = '600 25px "Plus Jakarta Sans", sans-serif';
  ctx.fillText((subText || coupleTag).slice(0, 36), innerX, metaY + 38);

  ctx.textAlign = 'right';
  ctx.fillStyle = colors.accent;
  ctx.font = '700 44px sans-serif';
  ctx.fillText('♥', innerX + innerW, metaY + 14);

  // Scrubber Progress Bar
  const barY = metaY + 76;
  ctx.fillStyle = colors.accent + '30';
  roundRectPath(ctx, innerX, barY, innerW, 10, 5);
  ctx.fill();

  const progW = Math.round(innerW * 0.62);
  ctx.fillStyle = colors.accent;
  roundRectPath(ctx, innerX, barY, progW, 10, 5);
  ctx.fill();

  ctx.beginPath();
  ctx.arc(innerX + progW, barY + 5, 11, 0, Math.PI * 2);
  ctx.fill();

  ctx.font = '600 20px monospace';
  ctx.fillStyle = colors.muted;
  ctx.textAlign = 'left';
  ctx.fillText('2:14', innerX, barY + 38);
  ctx.textAlign = 'right';
  ctx.fillText('3:38', innerX + innerW, barY + 38);

  // Playback Controls Row
  const ctrlY = barY + 96;
  ctx.textAlign = 'center';
  ctx.fillStyle = isVelvet ? '#FFF1F7' : colors.text;
  ctx.font = '700 38px sans-serif';
  ctx.fillText('⏮', W / 2 - 145, ctrlY + 12);
  ctx.fillText('⏭', W / 2 + 145, ctrlY + 12);

  // Center Play Circle
  ctx.fillStyle = colors.accent;
  ctx.beginPath();
  ctx.arc(W / 2, ctrlY, 44, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.moveTo(W / 2 - 12, ctrlY - 17);
  ctx.lineTo(W / 2 + 19, ctrlY);
  ctx.lineTo(W / 2 - 12, ctrlY + 17);
  ctx.closePath();
  ctx.fill();
}

// --- TEMPLATE 8: CUTE MEMORY RECEIPT ("STRUK KENANGAN") ---
function drawReceiptTemplate(ctx, W, H, loaded, colors, titleText, subText, coupleTag) {
  const recW = Math.round(W * 0.78);
  const recX = Math.round((W - recW) / 2);
  const recY = Math.round(H * 0.055);
  const recH = H - recY * 2;
  const tooth = 18;

  // Draw thermal receipt paper with zig-zag top & bottom edges
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.18)';
  ctx.shadowBlur = 38;
  ctx.shadowOffsetY = 16;
  ctx.fillStyle = '#FFFDF9';
  ctx.beginPath();
  ctx.moveTo(recX, recY + tooth);
  for (let x = recX; x < recX + recW; x += tooth * 2) {
    ctx.lineTo(x + tooth, recY);
    ctx.lineTo(Math.min(x + tooth * 2, recX + recW), recY + tooth);
  }
  ctx.lineTo(recX + recW, recY + recH - tooth);
  for (let x = recX + recW; x > recX; x -= tooth * 2) {
    ctx.lineTo(x - tooth, recY + recH);
    ctx.lineTo(Math.max(x - tooth * 2, recX), recY + recH - tooth);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  const innerPad = 48;
  const leftX = recX + innerPad;
  const rightX = recX + recW - innerPad;
  const innerW = recW - innerPad * 2;
  const ink = '#2A1D24';
  const muted = '#7A6872';

  let y = recY + 72;
  ctx.textAlign = 'center';
  ctx.fillStyle = ink;
  ctx.font = '700 22px monospace';
  ctx.fillText('***  MEMORY RECEIPT  ***', W / 2, y);

  y += 54;
  ctx.font = getStudioTitleFont(48);
  ctx.fillText(titleText.slice(0, 22), W / 2, y);

  y += 32;
  ctx.fillStyle = muted;
  ctx.font = '600 20px monospace';
  ctx.fillText(`${coupleTag.toUpperCase()}  •  ${formatPrettyDate(loaded[0].m.tanggal)}`, W / 2, y);

  // Dashed divider
  const drawDash = (dy) => {
    ctx.save();
    ctx.setLineDash([8, 8]);
    ctx.strokeStyle = '#C7B8C0';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(leftX, dy); ctx.lineTo(rightX, dy); ctx.stroke();
    ctx.restore();
  };

  y += 24;
  drawDash(y);

  // Mini Photo Area inside receipt
  const photoTop = y + 26;
  const photoH = Math.round(recH * 0.41);
  if (loaded.length === 1) {
    drawImageCover(ctx, loaded[0].img, leftX, photoTop, innerW, photoH, 16);
  } else {
    const gap = 14;
    const halfW = Math.round((innerW - gap) / 2);
    drawImageCover(ctx, loaded[0].img, leftX, photoTop, halfW, photoH, 14);
    drawImageCover(ctx, loaded[1].img, leftX + halfW + gap, photoTop, innerW - halfW - gap, photoH, 14);
  }

  // Itemized receipt lines
  y = photoTop + photoH + 34;
  drawDash(y);
  y += 38;

  const rows = [
    ['01  MOMEN', (loaded[0].m.judul || 'Kenangan Manis').slice(0, 18)],
    ['02  LOKASI', (loaded[0].m.lokasi || subText || 'Ruang Kita').slice(0, 18)],
    ['03  VIBES', (loaded[0].m.mood || '🥰 Bahagia').slice(0, 18)],
    ['04  QTY FOTO', `${loaded.length} PCS`]
  ];

  ctx.font = '600 22px monospace';
  rows.forEach(([k, v]) => {
    ctx.fillStyle = muted;
    ctx.textAlign = 'left';
    ctx.fillText(k, leftX, y);
    ctx.fillStyle = ink;
    ctx.textAlign = 'right';
    ctx.fillText(v.toUpperCase(), rightX, y);
    y += 38;
  });

  drawDash(y - 10);
  y += 34;

  // TOTAL line
  ctx.font = '700 28px monospace';
  ctx.fillStyle = ink;
  ctx.textAlign = 'left';
  ctx.fillText('TOTAL', leftX, y);
  ctx.fillStyle = colors.accent;
  ctx.textAlign = 'right';
  ctx.fillText('100% BAHAGIA ♥', rightX, y);

  // Cute Barcode at bottom
  const bcY = recY + recH - 118;
  const bcW = Math.round(innerW * 0.72);
  const bcStartX = Math.round((W - bcW) / 2);
  ctx.fillStyle = ink;
  let bx = bcStartX;
  let seed = 17;
  while (bx < bcStartX + bcW) {
    seed = (seed * 16807) % 2147483647;
    const barW = 3 + (seed % 7);
    const spaceW = 3 + ((seed >> 3) % 6);
    if (bx + barW <= bcStartX + bcW) {
      ctx.fillRect(bx, bcY, barW, 56);
    }
    bx += barW + spaceW;
  }

  ctx.textAlign = 'center';
  ctx.fillStyle = muted;
  ctx.font = '600 18px monospace';
  ctx.fillText('THANK YOU FOR MAKING MEMORIES TOGETHER ♥', W / 2, bcY + 84);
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

    if (typeof markLocalTableWrite === 'function') markLocalTableWrite('memories');
    const { error: insErr } = await window.sb.from('memories').insert(payload);
    if (insErr) {
      await deleteMedia(path);
      throw insErr;
    }

    if (typeof recordCoupleActivity === 'function') await recordCoupleActivity('memory', `membuat kolase kenangan "${payload.judul}"`, 'Kolase baru siap dilihat di Album Kenangan kita!');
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

    if (typeof markLocalTableWrite === 'function') markLocalTableWrite('memories');
    const { error } = await window.sb.from('memories').insert(payload);
    if (error) {
      await deleteMedia(fotoPath);
      throw error;
    }

    if (typeof recordCoupleActivity === 'function') await recordCoupleActivity('memory', `mengabadikan foto "${judul}"`, payload.cerita || (payload.lokasi ? 'Lokasi: ' + payload.lokasi : 'Buka Album Kenangan untuk melihat fotonya!'));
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
    if (typeof markLocalTableWrite === 'function') markLocalTableWrite('memories');
    const { error } = await window.sb.from('memories').delete().eq('id', currentLightboxId);
    if (error) throw error;
    if (mem?.foto_url) await deleteMedia(mem.foto_url);
    delete memoryMetaCache[currentLightboxId];
    persistMemoryMetaCache();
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
