// ============================================================================
// MODUL JALAN-JALAN & DATE PASSPORT v5
// MULTI-PIN INTERACTIVE MAP (LEAFLET + CARTO), AUTO-GEOCODE, PIN PICKER & GOOGLE MAPS ROUTE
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

const PLACE_SORT_MODES = [
  { id: 'date_smart', label: '📅 Tanggal Terdekat' },
  { id: 'date_desc', label: '🗓️ Tanggal Terbaru' },
  { id: 'created', label: '✨ Baru Dibuat' }
];

const DRESSCODE_PALETTES = [
  { id: 'none', label: 'Bebas', icon: '✨', colors: [] },
  { id: 'earth', label: 'Earth Tone', icon: '🍂', colors: ['#C69C72', '#7F5539', '#F5EBE0'] },
  { id: 'dustypink', label: 'Dusty Pink', icon: '🌸', colors: ['#F497B6', '#FBCFE8', '#FFF8F0'] },
  { id: 'sage', label: 'Sage & Cream', icon: '🌿', colors: ['#84A98C', '#CAD2C5', '#FAF6F0'] },
  { id: 'monochrome', label: 'Monokrom', icon: '🖤', colors: ['#27272A', '#A1A1AA', '#F4F4F5'] },
  { id: 'denim', label: 'Sky & Denim', icon: '👖', colors: ['#60A5FA', '#1E3A8A', '#EFF6FF'] },
  { id: 'mocha', label: 'Mocha & Oat', icon: '☕', colors: ['#9C6644', '#DDB892', '#FDF8F5'] },
  { id: 'lilac', label: 'Lilac Pastel', icon: '🪻', colors: ['#C084FC', '#E9D5FF', '#FFF5FB'] }
];

const DATE_BRING_ITEMS = [
  '📸 Kamera',
  '🔋 Powerbank',
  '☂️ Payung',
  '🕶️ Kacamata',
  '💄 Touch-up',
  '🧥 Jaket',
  '🎟️ Tiket',
  '💵 Cash'
];

let placeSortMode = localStorage.getItem('ourFuturePlaceSort') || 'date_smart';
if (!PLACE_SORT_MODES.some(m => m.id === placeSortMode)) placeSortMode = 'date_smart';

let tempPlaceFile = null;
let tempPlaceExistingPath = '';
let tempPlaceRating = 0;
let tempPlaceLat = null;
let tempPlaceLng = null;

let tempOutfitPalette = 'none';
let tempOutfitBringItems = [];
let tempOutfitPhotoFile = null;
let tempOutfitExistingPhotoPath = '';
let tempOutfitPhotoRemoved = false;


// ================= STAYCATION & MULTI-HARI ENGINE (v28 — STANDAR HOTEL PER MALAM) =================

function parsePlaceStays() {
  try {
    const obj = JSON.parse(window.state.settings.PlaceStays || '{}');
    return obj && typeof obj === 'object' ? obj : {};
  } catch (_) {
    return {};
  }
}

function addDaysToIsoDate(dateStr, addDays = 1) {
  const clean = cleanDate(dateStr);
  if (!clean) return '';
  const d = new Date(clean + 'T00:00:00');
  if (isNaN(d.getTime())) return '';
  d.setDate(d.getDate() + Number(addDays || 0));
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function calcStayNights(checkInStr, checkOutStr) {
  const ci = cleanDate(checkInStr);
  const co = cleanDate(checkOutStr);
  if (!ci || !co) return 1;
  const d1 = new Date(ci + 'T00:00:00');
  const d2 = new Date(co + 'T00:00:00');
  if (isNaN(d1.getTime()) || isNaN(d2.getTime())) return 1;
  const diff = Math.round((d2 - d1) / (1000 * 60 * 60 * 24));
  return Math.max(1, diff);
}

function formatStayDateRangeShort(checkInStr, checkOutStr) {
  const ci = cleanDate(checkInStr);
  const co = cleanDate(checkOutStr);
  if (!ci) return '';
  if (!co || co === ci) return formatPrettyDate(ci);
  const p1 = ci.split('-');
  const p2 = co.split('-');
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  if (p1.length === 3 && p2.length === 3) {
    const m1 = months[Number(p1[1]) - 1] || p1[1];
    const m2 = months[Number(p2[1]) - 1] || p2[1];
    if (p1[0] === p2[0] && p1[1] === p2[1]) {
      return `${Number(p1[2])} – ${Number(p2[2])} ${m1} ${p1[0]}`;
    }
    if (p1[0] === p2[0]) {
      return `${Number(p1[2])} ${m1} – ${Number(p2[2])} ${m2} ${p1[0]}`;
    }
  }
  return `${formatPrettyDate(ci)} – ${formatPrettyDate(co)}`;
}

function getPlaceStayData(placeId) {
  if (!placeId) return null;
  const all = parsePlaceStays();
  const entry = all[placeId];
  if (!entry || typeof entry !== 'object' || !entry.enabled) return null;
  const checkIn = cleanDate(entry.checkIn);
  const checkOut = cleanDate(entry.checkOut) || (checkIn ? addDaysToIsoDate(checkIn, 1) : '');
  const nights = calcStayNights(checkIn, checkOut);
  const pricePerNight = Math.max(0, Number(entry.pricePerNight) || 0);
  const extraCost = Math.max(0, Number(entry.extraCost) || 0);
  const computedTotal = pricePerNight * nights + extraCost;
  const totalCost = computedTotal > 0 ? computedTotal : Math.max(0, Number(entry.totalCost) || 0);
  return {
    enabled: true,
    checkIn,
    checkOut,
    nights,
    pricePerNight,
    extraCost,
    totalCost,
    checkInTime: String(entry.checkInTime || '14:00').trim() || '14:00',
    checkOutTime: String(entry.checkOutTime || '12:00').trim() || '12:00',
    roomType: String(entry.roomType || '').trim(),
    bookingUrl: String(entry.bookingUrl || '').trim()
  };
}

function getStayWeeklySavingHint(checkInStr, totalCost) {
  const cost = Math.max(0, Number(totalCost) || 0);
  if (!checkInStr || cost <= 0) return '';
  const dLeft = typeof daysUntil === 'function' ? daysUntil(checkInStr) : null;
  if (dLeft === null || dLeft <= 2) return '';
  const weeks = Math.max(1, Math.ceil(dLeft / 7));
  const perWeekBoth = Math.ceil(cost / weeks);
  const perWeekEach = Math.ceil(perWeekBoth / 2);
  if (weeks === 1) {
    return `💡 Check-in ${dLeft} hari lagi • Siapkan ${formatRp(cost)} (~${formatRp(Math.ceil(cost / 2))}/org)`;
  }
  return `💡 Sisihkan ~${formatRp(perWeekBoth)}/mgg berdua (~${formatRp(perWeekEach)}/org) untuk ${weeks} mgg sebelum Check-in`;
}

function syncPlaceStayFormVisibility() {
  const toggle = document.getElementById('placeStayToggle');
  const stayWrap = document.getElementById('placeStayFieldsWrap');
  const singleRow = document.getElementById('placeSingleDateCostRow');
  const isStay = Boolean(toggle?.checked);

  if (stayWrap) stayWrap.classList.toggle('hidden', !isStay);
  if (singleRow) singleRow.classList.toggle('hidden', isStay);

  if (isStay) {
    const ciEl = document.getElementById('placeCheckIn');
    const coEl = document.getElementById('placeCheckOut');
    const singleDate = cleanDate(document.getElementById('placeTanggal')?.value);
    if (ciEl && !ciEl.value && singleDate) {
      ciEl.value = singleDate;
    }
    if (ciEl && ciEl.value && coEl && (!coEl.value || coEl.value <= ciEl.value)) {
      coEl.value = addDaysToIsoDate(ciEl.value, 1);
    }
    recalcPlaceStay(false);
  }
}

function onPlaceCategoryChange() {
  const cat = document.getElementById('placeKategori')?.value || '';
  const toggle = document.getElementById('placeStayToggle');
  const hint = document.getElementById('placeStayToggleHint');
  if (cat === 'Staycation') {
    if (toggle) toggle.checked = true;
    if (hint) hint.innerText = 'Otomatis aktif untuk kategori Staycation (hitung per malam)';
  } else {
    if (hint) hint.innerText = 'Aktifkan untuk catat Check-in, Check-out & harga per malam';
  }
  syncPlaceStayFormVisibility();
}

function onPlaceStayToggleChange() {
  syncPlaceStayFormVisibility();
}

function recalcPlaceStay(fromCheckInChange = false) {
  const ciEl = document.getElementById('placeCheckIn');
  const coEl = document.getElementById('placeCheckOut');
  const nightEl = document.getElementById('placePricePerNight');
  const extraEl = document.getElementById('placeExtraCost');
  const badgeEl = document.getElementById('placeStayNightsBadge');
  const sumEl = document.getElementById('placeStayCalcSummary');

  const ci = cleanDate(ciEl?.value);
  let co = cleanDate(coEl?.value);

  if (ci && (!co || co <= ci)) {
    co = addDaysToIsoDate(ci, 1);
    if (coEl && (fromCheckInChange || coEl.value)) {
      coEl.value = co;
    }
  }
  if (ci && coEl) {
    coEl.min = addDaysToIsoDate(ci, 1);
  }

  const nights = (ci && co) ? calcStayNights(ci, co) : 1;
  const pricePerNight = parseCurrency(nightEl?.value);
  const extraCost = parseCurrency(extraEl?.value);
  const roomSubtotal = pricePerNight * nights;
  const total = roomSubtotal + extraCost;
  const splitEach = Math.ceil(total / 2);

  if (badgeEl) badgeEl.innerText = `🌙 ${nights} Malam`;

  // Keep hidden single date & cost inputs synced for savePlace()
  const singleDateEl = document.getElementById('placeTanggal');
  const singleCostEl = document.getElementById('placeBiaya');
  if (singleDateEl && ci) singleDateEl.value = ci;
  if (singleCostEl && total > 0) singleCostEl.value = total.toLocaleString('id-ID');

  if (!sumEl) return;
  const statusVal = document.getElementById('placeStatus')?.value || 'wishlist';
  const rangeTxt = (ci && co) ? formatStayDateRangeShort(ci, co) : 'Pilih tanggal Check-in & Check-out';
  const saveHint = statusVal === 'wishlist' ? getStayWeeklySavingHint(ci, total) : '';

  if (total <= 0) {
    sumEl.innerHTML = `
      <div class="flex items-center justify-between gap-2">
        <span class="text-muted font-semibold">📅 ${escapeHtml(rangeTxt)}</span>
        <span class="text-[10px] font-extrabold text-accent">${nights} Malam</span>
      </div>
      <p class="text-[9.5px] text-muted">Masukkan harga per malam untuk melihat total &amp; patungan 50:50 ✨</p>`;
    return;
  }

  const breakdownParts = [];
  if (pricePerNight > 0) breakdownParts.push(`${formatRp(pricePerNight)} × ${nights} mlm`);
  if (extraCost > 0) breakdownParts.push(`Ekstra ${formatRp(extraCost)}`);

  sumEl.innerHTML = `
    <div class="flex items-center justify-between gap-2">
      <span class="text-strong font-bold">💰 Total (${nights} Malam)</span>
      <span class="text-sm font-extrabold text-accent">${formatRp(total)}</span>
    </div>
    <div class="flex flex-wrap items-center justify-between gap-1 text-[9.5px] text-muted">
      <span>${escapeHtml(breakdownParts.join(' + '))}</span>
      <span class="font-bold text-strong">🤝 ~${formatRp(splitEach)} / org</span>
    </div>
    ${saveHint ? `<p class="text-[9.5px] font-semibold text-accent pt-0.5">${escapeHtml(saveHint)}</p>` : ''}`;
}

function parsePlaceOutfits() {
  try {
    const obj = JSON.parse(window.state.settings.PlaceOutfits || '{}');
    return obj && typeof obj === 'object' ? obj : {};
  } catch (_) {
    return {};
  }
}

function getPlaceOutfitData(placeId) {
  if (!placeId) return null;
  const all = parsePlaceOutfits();
  const entry = all[placeId];
  if (!entry || typeof entry !== 'object') return null;
  return {
    palette: entry.palette || 'none',
    outfit1: String(entry.outfit1 || '').trim(),
    outfit2: String(entry.outfit2 || '').trim(),
    items: Array.isArray(entry.items) ? entry.items : [],
    photoPath: String(entry.photoPath || '').trim()
  };
}

function getDresscodePaletteMeta(paletteId) {
  return DRESSCODE_PALETTES.find(p => p.id === paletteId) || DRESSCODE_PALETTES[0];
}

function hasPlaceOutfitContent(outfit) {
  if (!outfit) return false;
  return Boolean(
    (outfit.palette && outfit.palette !== 'none') ||
    outfit.outfit1 ||
    outfit.outfit2 ||
    outfit.photoPath ||
    (Array.isArray(outfit.items) && outfit.items.length > 0)
  );
}

function sortPlacesByMode(list, mode = placeSortMode) {
  const arr = [...(list || [])];
  if (mode === 'created') {
    return arr.sort((a, b) => String(b.created_at || '').localeCompare(String(a.created_at || '')));
  }
  if (mode === 'date_desc') {
    return arr.sort((a, b) => {
      const da = cleanDate(a.tanggal_kunjungan);
      const db = cleanDate(b.tanggal_kunjungan);
      if (da && db && da !== db) return db.localeCompare(da);
      if (da && !db) return -1;
      if (!da && db) return 1;
      return String(b.created_at || '').localeCompare(String(a.created_at || ''));
    });
  }
  return arr.sort((a, b) => {
    const aVis = a.status === 'visited';
    const bVis = b.status === 'visited';
    if (aVis !== bVis) return aVis ? 1 : -1;

    const da = cleanDate(a.tanggal_kunjungan);
    const db = cleanDate(b.tanggal_kunjungan);
    if (!aVis) {
      if (da && db && da !== db) return da.localeCompare(db);
      if (da && !db) return -1;
      if (!da && db) return 1;
    } else {
      if (da && db && da !== db) return db.localeCompare(da);
      if (da && !db) return -1;
      if (!da && db) return 1;
    }
    return String(b.created_at || '').localeCompare(String(a.created_at || ''));
  });
}

function cyclePlaceSortMode() {
  const idx = PLACE_SORT_MODES.findIndex(m => m.id === placeSortMode);
  const next = PLACE_SORT_MODES[(idx + 1) % PLACE_SORT_MODES.length];
  placeSortMode = next.id;
  localStorage.setItem('ourFuturePlaceSort', placeSortMode);
  renderPlaces();
  showToast(`Urutan destinasi: ${next.label}`);
}

let selectedMapPlaceId = null; // null = tampilkan SEMUA destinasi sekaligus
let isPlacesMapExpanded = true;
let currentRoulettePlaceId = null;
let rouletteTimer = null;

// Leaflet Instances
let placesMap = null;
let placesTileLayer = null;
let placesMarkersLayer = null;
let placesRouteLayer = null;
let placeMarkersById = {};
let isItineraryMode = false;
let itineraryScope = 'wishlist'; // 'wishlist' | 'all'
let mapStyleMode = 'street'; // 'street' (OSM) | 'satellite' (Esri)

// Picker Map inside Modal
let pickerMap = null;
let pickerTileLayer = null;
let pickerMarker = null;

// Geocoding Cache (agar tidak memanggil Nominatim berulang kali)
const geoCache = JSON.parse(localStorage.getItem('ourFutureGeoCache') || '{}');
let isGeocodingQueueRunning = false;

// ================= KOORDINAT, GEOCODING & GOOGLE MAPS LINKS =================

function extractLatLngFromMapsUrl(url) {
  const s = String(url || '').trim();
  if (!s) return null;
  const patterns = [
    /@(-?\d+\.\d+),(-?\d+\.\d+)/,
    /!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/,
    /[?&](?:q|ll)=(-?\d+\.\d+),(-?\d+\.\d+)/
  ];
  for (const rx of patterns) {
    const m = s.match(rx);
    if (m) {
      const lat = parseFloat(m[1]);
      const lng = parseFloat(m[2]);
      if (isFinite(lat) && isFinite(lng) && Math.abs(lat) <= 90 && Math.abs(lng) <= 180) {
        return { lat, lng };
      }
    }
  }
  return null;
}

function getStoredCoords(place) {
  if (!place) return null;
  const lat = Number(place.lat);
  const lng = Number(place.lng);
  if (place.lat !== null && place.lat !== undefined && place.lat !== '' &&
      place.lng !== null && place.lng !== undefined && place.lng !== '' &&
      isFinite(lat) && isFinite(lng) && (lat !== 0 || lng !== 0)) {
    return { lat, lng };
  }
  const parsed = extractLatLngFromMapsUrl(place.maps_url);
  if (parsed) return parsed;

  const cacheKey = buildGeoQuery(place).toLowerCase();
  if (cacheKey && geoCache[cacheKey]) {
    return geoCache[cacheKey];
  }
  return null;
}

function buildGeoQuery(place) {
  if (!place) return '';
  return `${place.nama || ''} ${place.lokasi || ''}`.trim();
}

async function geocodePlaceQuery(query) {
  const clean = String(query || '').trim();
  if (!clean) return null;
  const key = clean.toLowerCase();
  if (geoCache[key]) return geoCache[key];

  try {
    const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(clean)}`;
    const res = await fetch(url, { headers: { 'Accept-Language': 'id,en' } });
    if (!res.ok) return null;
    const arr = await res.json();
    if (Array.isArray(arr) && arr.length > 0) {
      const coords = { lat: parseFloat(arr[0].lat), lng: parseFloat(arr[0].lon) };
      if (isFinite(coords.lat) && isFinite(coords.lng)) {
        geoCache[key] = coords;
        localStorage.setItem('ourFutureGeoCache', JSON.stringify(geoCache));
        return coords;
      }
    }
  } catch (_) {}
  return null;
}

async function geocodeMissingPlacesInBackground() {
  if (isGeocodingQueueRunning) return;
  const places = window.state.places || [];
  const missing = places.filter(p => !getStoredCoords(p) && buildGeoQuery(p));
  if (!missing.length) return;

  isGeocodingQueueRunning = true;
  let updatedAny = false;

  try {
    for (const p of missing) {
      // Coba cari dengan "nama + lokasi", jika tidak ketemu coba "lokasi" saja
      let coords = await geocodePlaceQuery(buildGeoQuery(p));
      if (!coords && p.lokasi) {
        coords = await geocodePlaceQuery(p.lokasi);
      }
      if (coords) {
        p.lat = coords.lat;
        p.lng = coords.lng;
        updatedAny = true;
        // Simpan diam-diam ke Supabase jika kolom lat/lng sudah tersedia
        if (window.sb && window.state.session) {
          try {
            await window.sb.from('places').update({ lat: coords.lat, lng: coords.lng }).eq('id', p.id);
          } catch (_) {}
        }
        renderLeafletMarkers(false);
      }
      await new Promise(r => setTimeout(r, 650)); // Hormati rate limit Nominatim
    }
    if (updatedAny && selectedMapPlaceId === null) {
      fitAllPlacesOnMap();
    }
  } finally {
    isGeocodingQueueRunning = false;
  }
}

function buildGoogleMapsDirectionsUrl(place) {
  const coords = getStoredCoords(place);
  const dest = coords ? `${coords.lat},${coords.lng}` : (buildGeoQuery(place) || 'Indonesia');
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(dest)}`;
}

function buildGoogleMapsSearchUrl(place) {
  if (place?.maps_url && place.maps_url.startsWith('http')) return place.maps_url;
  const coords = getStoredCoords(place);
  const q = coords ? `${coords.lat},${coords.lng}` : (buildGeoQuery(place) || 'Indonesia');
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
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
  if (n >= 1000) return `Rp ${Math.round(n / 1000)}rb`;
  return `Rp ${n}`;
}

function renderStars(rating) {
  const r = Number(rating || 0);
  if (!r) return '';
  return '★'.repeat(r) + '☆'.repeat(5 - r);
}

// ================= LEAFLET MULTI-PIN MAP ENGINE =================

function getTileLayerConfig(mode = mapStyleMode) {
  if (mode === 'satellite') {
    return {
      url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      attribution: '&copy; Esri',
      maxZoom: 18
    };
  }
  if (mode === 'esri') {
    return {
      url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
      attribution: '&copy; Esri',
      maxZoom: 18
    };
  }
  return {
    url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; OpenStreetMap',
    maxZoom: 19
  };
}

function createReliableTileLayer(mode = mapStyleMode) {
  const cfg = getTileLayerConfig(mode);
  const layer = L.tileLayer(cfg.url, {
    maxZoom: cfg.maxZoom,
    attribution: cfg.attribution,
    crossOrigin: true
  });
  let errCount = 0;
  layer.on('tileerror', () => {
    errCount++;
    if (errCount === 3 && mode === 'street') {
      // Otomatis pindah ke Esri Street Map jika tile OSM sedang lambat/diblokir jaringan
      const fallback = getTileLayerConfig('esri');
      layer.setUrl(fallback.url);
    }
  });
  return layer;
}

function togglePlacesMapStyle() {
  const order = ['street', 'esri', 'satellite'];
  const labels = { street: '🛰️ Satelit', esri: '🛰️ Satelit', satellite: '🗺️ Peta' };
  const toastLabels = { street: '🗺️ Peta OpenStreetMap', esri: '🌐 Peta Esri Clean', satellite: '🛰️ Mode Satelit' };
  const idx = order.indexOf(mapStyleMode);
  mapStyleMode = order[(idx + 1) % order.length];

  const btn = document.getElementById('btnToggleMapStyle');
  if (btn) btn.innerText = labels[mapStyleMode] || '🛰️ Satelit';

  document.querySelectorAll('.leaflet-map-box').forEach(el => {
    el.classList.toggle('map-satellite', mapStyleMode === 'satellite');
  });

  if (placesMap && placesTileLayer) {
    placesMap.removeLayer(placesTileLayer);
    placesTileLayer = createReliableTileLayer(mapStyleMode).addTo(placesMap);
  }
  if (pickerMap && pickerTileLayer) {
    pickerMap.removeLayer(pickerTileLayer);
    pickerTileLayer = createReliableTileLayer(mapStyleMode).addTo(pickerMap);
  }
  showToast(toastLabels[mapStyleMode] || 'Gaya peta diperbarui');
}

function createPinIcon(iconEmoji, { visited = false, active = false, picker = false, orderNum = null } = {}) {
  const cls = ['couple-pin'];
  if (visited) cls.push('visited');
  if (active) cls.push('active');
  if (picker) cls.push('picker');
  const orderBadge = orderNum ? `<span class="couple-pin-order">${orderNum}</span>` : '';

  return L.divIcon({
    className: 'couple-pin-wrapper',
    html: `<div class="${cls.join(' ')}">${orderBadge}${escapeHtml(iconEmoji || '📍')}</div>`,
    iconSize: [36, 44],
    iconAnchor: [18, 42],
    popupAnchor: [0, -40]
  });
}

function ensurePlacesMapInitialized() {
  if (typeof L === 'undefined') return false;
  const container = document.getElementById('placesLeafletMap');
  if (!container) return false;

  if (!placesMap) {
    placesMap = L.map(container, {
      zoomControl: true,
      scrollWheelZoom: false
    }).setView([-2.5, 118.0], 5);

    placesTileLayer = createReliableTileLayer(mapStyleMode).addTo(placesMap);

    placesRouteLayer = L.layerGroup().addTo(placesMap);
    placesMarkersLayer = L.layerGroup().addTo(placesMap);
  }
  return true;
}

function updatePlacesMapTiles() {
  // Mode gelap/terang kini ditangani otomatis via CSS filter pada .leaflet-tile-pane
}

function refreshPlacesMapView() {
  if (!isPlacesMapExpanded) return;
  if (!ensurePlacesMapInitialized()) return;
  placesMap.invalidateSize();
  renderLeafletMarkers(true);
}


// ================= GARIS RUTE ITINERARY LIBURAN (v10) =================

function parsePlaceItineraryOrder() {
  try {
    const arr = JSON.parse(window.state.settings.PlaceItinerary || '[]');
    return Array.isArray(arr) ? arr : [];
  } catch (_) {
    return [];
  }
}

function haversineKm(c1, c2) {
  const R = 6371;
  const toRad = d => (d * Math.PI) / 180;
  const dLat = toRad(c2.lat - c1.lat);
  const dLng = toRad(c2.lng - c1.lng);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(c1.lat)) * Math.cos(toRad(c2.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function getOrderedItineraryPlaces() {
  const places = window.state.places || [];
  let candidates = places.filter(p => Boolean(getStoredCoords(p)));
  if (itineraryScope === 'wishlist') {
    const wl = candidates.filter(p => p.status === 'wishlist');
    if (wl.length) candidates = wl;
  }

  const savedOrder = parsePlaceItineraryOrder(); // array of { id, excluded }
  const orderIdxMap = {};
  const excludedSet = new Set();
  savedOrder.forEach((entry, idx) => {
    const id = typeof entry === 'string' ? entry : entry.id;
    orderIdxMap[id] = idx;
    if (typeof entry === 'object' && entry.excluded) excludedSet.add(id);
  });

  const sorted = [...candidates].sort((a, b) => {
    const ia = orderIdxMap[a.id] !== undefined ? orderIdxMap[a.id] : 9999;
    const ib = orderIdxMap[b.id] !== undefined ? orderIdxMap[b.id] : 9999;
    if (ia !== ib) return ia - ib;
    return String(a.tanggal_kunjungan || '9999').localeCompare(String(b.tanggal_kunjungan || '9999'));
  });

  return sorted.map(p => ({
    place: p,
    coords: getStoredCoords(p),
    included: !excludedSet.has(p.id)
  }));
}

function buildMultiStopGoogleMapsUrl(activeStops) {
  if (activeStops.length < 2) {
    return activeStops[0] ? buildGoogleMapsDirectionsUrl(activeStops[0].place) : '#';
  }
  const fmt = s => `${s.coords.lat},${s.coords.lng}`;
  const origin = fmt(activeStops[0]);
  const destination = fmt(activeStops[activeStops.length - 1]);
  const waypoints = activeStops.slice(1, -1).map(fmt).join('|');
  let url = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(destination)}`;
  if (waypoints) url += `&waypoints=${encodeURIComponent(waypoints)}`;
  return url;
}

function toggleItineraryMode() {
  isItineraryMode = !isItineraryMode;
  const btn = document.getElementById('btnToggleItinerary');
  if (btn) {
    btn.classList.toggle('btn-primary', isItineraryMode);
    btn.classList.toggle('theme-soft', !isItineraryMode);
    btn.classList.toggle('text-strong', !isItineraryMode);
  }
  const panel = document.getElementById('placesItineraryPanel');
  if (panel) panel.classList.toggle('hidden', !isItineraryMode);

  if (isItineraryMode && !isPlacesMapExpanded) togglePlacesMap();
  renderLeafletMarkers(true);
  if (isItineraryMode) showToast('🧭 Mode Rute Itinerary aktif!');
}

function setItineraryScope(scope) {
  itineraryScope = scope;
  renderLeafletMarkers(true);
}

async function moveItineraryStop(placeId, dir) {
  const list = getOrderedItineraryPlaces();
  const idx = list.findIndex(x => x.place.id === placeId);
  const targetIdx = idx + dir;
  if (idx < 0 || targetIdx < 0 || targetIdx >= list.length) return;

  const swapped = [...list];
  [swapped[idx], swapped[targetIdx]] = [swapped[targetIdx], swapped[idx]];
  const payload = swapped.map(x => ({ id: x.place.id, excluded: !x.included }));

  try {
    await upsertSettingsKeys({ PlaceItinerary: JSON.stringify(payload) });
    renderLeafletMarkers(false);
  } catch (err) {
    showToast('Gagal menyimpan urutan rute: ' + err.message);
  }
}

async function toggleItineraryStopInclude(placeId) {
  const list = getOrderedItineraryPlaces();
  const payload = list.map(x => ({
    id: x.place.id,
    excluded: x.place.id === placeId ? x.included : !x.included
  }));
  try {
    await upsertSettingsKeys({ PlaceItinerary: JSON.stringify(payload) });
    renderLeafletMarkers(false);
  } catch (err) {
    showToast('Gagal memperbarui rute: ' + err.message);
  }
}

function renderItineraryOverlayAndPanel() {
  if (placesRouteLayer) placesRouteLayer.clearLayers();
  const panel = document.getElementById('placesItineraryPanel');
  if (!isItineraryMode) {
    if (panel) panel.classList.add('hidden');
    return;
  }

  const allStops = getOrderedItineraryPlaces();
  const activeStops = allStops.filter(x => x.included);

  // Draw dashed route polyline on Leaflet map
  if (placesRouteLayer && activeStops.length >= 2) {
    const accentColor = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#DB2777';
    const latlngs = activeStops.map(x => [x.coords.lat, x.coords.lng]);
    L.polyline(latlngs, {
      color: '#FFFFFF',
      weight: 6,
      opacity: 0.72,
      dashArray: '8, 10',
      lineCap: 'round'
    }).addTo(placesRouteLayer);
    L.polyline(latlngs, {
      color: accentColor,
      weight: 3.5,
      opacity: 0.95,
      dashArray: '8, 10',
      lineCap: 'round'
    }).addTo(placesRouteLayer);
  }

  // Compute total straight-line distance & total budget
  let totalKm = 0;
  for (let i = 1; i < activeStops.length; i++) {
    totalKm += haversineKm(activeStops[i - 1].coords, activeStops[i].coords);
  }
  const totalBudget = activeStops.reduce((sum, x) => sum + Number(x.place.estimasi_biaya || 0), 0);

  if (!panel) return;
  panel.classList.remove('hidden');

  const multiUrl = buildMultiStopGoogleMapsUrl(activeStops);
  panel.innerHTML = `
    <div class="theme-soft rounded-2xl p-3 space-y-2.5">
      <div class="flex items-center justify-between gap-2">
        <div>
          <p class="text-[11px] font-bold text-strong">🧭 Rencana Rute Liburan</p>
          <p class="text-[10px] text-muted">${activeStops.length} titik • ~${totalKm.toFixed(1)} km • Est. <b class="text-accent">${formatRp(totalBudget)}</b></p>
        </div>
        <div class="flex gap-1 shrink-0">
          <button type="button" onclick="setItineraryScope('wishlist')" class="text-[10px] font-bold px-2 py-1 rounded-lg ${itineraryScope === 'wishlist' ? 'btn-primary' : 'theme-card text-muted'}">Wishlist</button>
          <button type="button" onclick="setItineraryScope('all')" class="text-[10px] font-bold px-2 py-1 rounded-lg ${itineraryScope === 'all' ? 'btn-primary' : 'theme-card text-muted'}">Semua</button>
        </div>
      </div>

      ${allStops.length ? `
        <div class="space-y-1.5 max-h-40 overflow-y-auto pr-0.5">
          ${allStops.map((s, idx) => {
            const activeNum = s.included ? activeStops.findIndex(a => a.place.id === s.place.id) + 1 : null;
            const icon = PLACE_CATEGORY_ICONS[s.place.kategori] || '📍';
            const sid = escapeHtml(s.place.id);
            return `
              <div class="theme-card-solid px-2.5 py-1.5 rounded-xl flex items-center justify-between gap-2 ${s.included ? '' : 'opacity-50'}">
                <div class="flex items-center gap-2 min-w-0">
                  <input type="checkbox" ${s.included ? 'checked' : ''} onchange="toggleItineraryStopInclude('${sid}')" class="w-3.5 h-3.5 accent-pink-600 shrink-0 cursor-pointer">
                  <span class="text-[10px] font-extrabold text-accent shrink-0">${activeNum ? `Hari/Stop ${activeNum}` : '—'}</span>
                  <span onclick="focusPlaceOnMap('${sid}', false)" class="text-[11px] font-bold text-strong truncate cursor-pointer">${icon} ${escapeHtml(s.place.nama)}</span>
                </div>
                <div class="flex items-center gap-1 shrink-0">
                  ${s.place.estimasi_biaya ? `<span class="text-[9px] font-semibold text-muted">${formatCompactRp(s.place.estimasi_biaya)}</span>` : ''}
                  <button type="button" onclick="moveItineraryStop('${sid}', -1)" ${idx === 0 ? 'disabled' : ''} class="text-[10px] btn-soft px-1.5 py-0.5 rounded disabled:opacity-30">↑</button>
                  <button type="button" onclick="moveItineraryStop('${sid}', 1)" ${idx === allStops.length - 1 ? 'disabled' : ''} class="text-[10px] btn-soft px-1.5 py-0.5 rounded disabled:opacity-30">↓</button>
                </div>
              </div>`;
          }).join('')}
        </div>
      ` : '<p class="text-[10px] text-muted text-center py-1">Tambahkan minimal 2 tempat dengan pin peta untuk membuat rute.</p>'}

      ${activeStops.length >= 2 ? `
        <a href="${escapeHtml(multiUrl)}" target="_blank" rel="noopener"
          class="btn-primary w-full py-2 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1.5">
          <span>🗺️</span><span>Buka Rute Multi-Tujuan di Google Maps</span>
        </a>
      ` : ''}
    </div>`;
}

function renderLeafletMarkers(shouldAutoFit = true) {
  if (!ensurePlacesMapInitialized()) return;

  placesMarkersLayer.clearLayers();
  placeMarkersById = {};

  const places = window.state.places || [];
  const boundsPoints = [];
  let mappedCount = 0;

  places.forEach(p => {
    const coords = getStoredCoords(p);
    if (!coords) return;
    mappedCount++;
    boundsPoints.push([coords.lat, coords.lng]);

    const iconEmoji = PLACE_CATEGORY_ICONS[p.kategori] || '📍';
    const isVisited = p.status === 'visited';
    const isActive = p.id === selectedMapPlaceId;
    const dirHref = buildGoogleMapsDirectionsUrl(p);

    const routeOrderNum = isItineraryMode
      ? (() => {
          const activeStops = getOrderedItineraryPlaces().filter(x => x.included);
          const idx = activeStops.findIndex(x => x.place.id === p.id);
          return idx >= 0 ? idx + 1 : null;
        })()
      : null;

    const marker = L.marker([coords.lat, coords.lng], {
      icon: createPinIcon(iconEmoji, { visited: isVisited, active: isActive, orderNum: routeOrderNum })
    });

    const popupHtml = `
      <div class="space-y-1.5">
        <div class="flex items-center justify-between gap-2">
          <span class="text-[9px] font-bold px-2 py-0.5 rounded-full ${isVisited ? 'bg-emerald-500/15 text-emerald-600' : 'theme-badge'}">
            ${isVisited ? '✓ Sudah Pergi' : '✨ Wishlist'}
          </span>
          ${p.estimasi_biaya ? `<span class="text-[10px] font-bold text-accent">${formatCompactRp(p.estimasi_biaya)}</span>` : ''}
        </div>
        <p class="font-bold text-xs text-strong leading-snug">${iconEmoji} ${escapeHtml(p.nama)}</p>
        ${p.lokasi ? `<p class="text-[10px] text-muted">📍 ${escapeHtml(p.lokasi)}</p>` : ''}
        <a href="${escapeHtml(dirHref)}" target="_blank" rel="noopener"
          class="inline-flex items-center justify-center gap-1 w-full py-1.5 px-2.5 rounded-xl text-[10px] font-bold text-white mt-1"
          style="background: var(--hero-grad); text-decoration:none;">
          🧭 Rute Google Maps
        </a>
      </div>`;

    marker.bindPopup(popupHtml, { closeButton: true, autoPanPaddingTopLeft: [16, 16], autoPanPaddingBottomRight: [16, 75] });
    marker.on('click', () => {
      selectedMapPlaceId = p.id;
      renderItineraryOverlayAndPanel();
  updateMapOverlayAndChips(mappedCount);
      highlightActiveMarker();
    });

    marker.addTo(placesMarkersLayer);
    placeMarkersById[p.id] = { marker, coords, place: p };
  });

  updateMapOverlayAndChips(mappedCount);

  if (shouldAutoFit) {
    if (selectedMapPlaceId && placeMarkersById[selectedMapPlaceId]) {
      const target = placeMarkersById[selectedMapPlaceId];
      placesMap.setView([target.coords.lat, target.coords.lng], 14, { animate: false });
    } else if (boundsPoints.length === 1) {
      placesMap.setView(boundsPoints[0], 13, { animate: false });
    } else if (boundsPoints.length > 1) {
      placesMap.fitBounds(L.latLngBounds(boundsPoints), {
        paddingTopLeft: [34, 34],
        paddingBottomRight: [34, 78],
        maxZoom: 14
      });
    } else {
      placesMap.setView([-2.5, 118.0], 4, { animate: false });
    }
  }
}

function highlightActiveMarker() {
  Object.entries(placeMarkersById).forEach(([id, entry]) => {
    const p = entry.place;
    const iconEmoji = PLACE_CATEGORY_ICONS[p.kategori] || '📍';
    const routeOrderNum = isItineraryMode
      ? (() => {
          const activeStops = getOrderedItineraryPlaces().filter(x => x.included);
          const idx = activeStops.findIndex(x => x.place.id === p.id);
          return idx >= 0 ? idx + 1 : null;
        })()
      : null;
    entry.marker.setIcon(createPinIcon(iconEmoji, {
      visited: p.status === 'visited',
      active: id === selectedMapPlaceId,
      orderNum: routeOrderNum
    }));
  });
}

function fitAllPlacesOnMap() {
  selectedMapPlaceId = null;
  if (!isPlacesMapExpanded) togglePlacesMap();
  if (!ensurePlacesMapInitialized()) return;

  placesMap.closePopup();
  highlightActiveMarker();

  const entries = Object.values(placeMarkersById);
  const points = entries.map(e => [e.coords.lat, e.coords.lng]);
  updateMapOverlayAndChips(points.length);

  if (points.length === 1) {
    placesMap.flyTo(points[0], 13, { duration: 0.7 });
  } else if (points.length > 1) {
    placesMap.flyToBounds(L.latLngBounds(points), {
      paddingTopLeft: [34, 34],
      paddingBottomRight: [34, 78],
      maxZoom: 14,
      duration: 0.8
    });
  } else {
    placesMap.flyTo([-2.5, 118.0], 4, { duration: 0.6 });
  }
}

function focusPlaceOnMap(placeId, shouldScroll = false) {
  selectedMapPlaceId = placeId;
  if (!isPlacesMapExpanded) togglePlacesMap();
  if (shouldScroll) {
    document.getElementById('placesMapSection')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  if (!ensurePlacesMapInitialized()) return;
  placesMap.invalidateSize();

  const entry = placeMarkersById[placeId];
  highlightActiveMarker();
  updateMapOverlayAndChips(Object.keys(placeMarkersById).length);

  if (entry) {
    placesMap.flyTo([entry.coords.lat, entry.coords.lng], 14, { duration: 0.75 });
    setTimeout(() => entry.marker.openPopup(), 450);
  } else {
    const p = (window.state.places || []).find(x => x.id === placeId);
    if (p) {
      showToast('Mencari titik lokasi di peta... 🔍');
      geocodePlaceQuery(buildGeoQuery(p) || p.lokasi).then(async (coords) => {
        if (!coords) {
          showToast('Titik belum ketemu — ketuk ✏️ Edit untuk tandai manual di peta!');
          return;
        }
        p.lat = coords.lat;
        p.lng = coords.lng;
        if (window.sb && window.state.session) {
          try { await window.sb.from('places').update({ lat: coords.lat, lng: coords.lng }).eq('id', p.id); } catch (_) {}
        }
        renderLeafletMarkers(false);
        focusPlaceOnMap(placeId, false);
      });
    }
  }
}

function updateMapOverlayAndChips(mappedCount) {
  const places = window.state.places || [];
  const titleEl = document.getElementById('mapActiveTitle');
  const locEl = document.getElementById('mapActiveLoc');
  const dirLink = document.getElementById('mapDirectionsBtn');
  const fitAllBtn = document.getElementById('mapFitAllBtn');
  const chipsEl = document.getElementById('mapPlaceChips');

  const activePlace = selectedMapPlaceId ? places.find(p => p.id === selectedMapPlaceId) : null;

  if (activePlace) {
    const icon = PLACE_CATEGORY_ICONS[activePlace.kategori] || '📍';
    if (titleEl) titleEl.innerText = `${icon} ${activePlace.nama}`;
    if (locEl) locEl.innerText = activePlace.lokasi || activePlace.kategori || 'Destinasi Kita';
    if (dirLink) {
      dirLink.href = buildGoogleMapsDirectionsUrl(activePlace);
      dirLink.classList.remove('hidden');
    }
    if (fitAllBtn) fitAllBtn.classList.remove('hidden');
  } else {
    if (titleEl) {
      titleEl.innerText = places.length
        ? `🗺️ Semua Destinasi Kita (${mappedCount}/${places.length} pin)`
        : '🗺️ Peta Petualangan Kita';
    }
    if (locEl) {
      locEl.innerText = places.length
        ? 'Ketuk pin di peta untuk detail & rute Google Maps'
        : 'Tambahkan tempat pertama agar pin muncul di peta!';
    }
    if (dirLink) dirLink.classList.add('hidden');
    if (fitAllBtn) fitAllBtn.classList.add('hidden');
  }

  if (chipsEl) {
    if (!places.length) {
      chipsEl.innerHTML = '';
      chipsEl.classList.add('hidden');
    } else {
      chipsEl.classList.remove('hidden');
      const allChip = `
        <button type="button" onclick="fitAllPlacesOnMap()"
          class="map-pin-chip ${selectedMapPlaceId === null ? 'active' : ''} text-[11px] font-bold px-3 py-1.5 rounded-full active:scale-95">
          🌐 Semua (${places.length})
        </button>`;
      const itemChips = places.map(p => {
        const active = p.id === selectedMapPlaceId;
        const icon = PLACE_CATEGORY_ICONS[p.kategori] || '📍';
        return `
          <button type="button" onclick="focusPlaceOnMap('${escapeHtml(p.id)}', false)"
            class="map-pin-chip ${active ? 'active' : ''} text-[11px] font-semibold px-3 py-1.5 rounded-full active:scale-95">
            ${icon} ${escapeHtml(p.nama)}
          </button>`;
      }).join('');
      chipsEl.innerHTML = allChip + itemChips;
    }
  }
}

function togglePlacesMap() {
  isPlacesMapExpanded = !isPlacesMapExpanded;
  const body = document.getElementById('placesMapBody');
  const btn = document.getElementById('btnTogglePlacesMap');
  if (body) body.classList.toggle('hidden', !isPlacesMapExpanded);
  if (btn) btn.innerText = isPlacesMapExpanded ? 'Tutup Peta ▲' : 'Buka Peta ▼';
  if (isPlacesMapExpanded) {
    setTimeout(() => refreshPlacesMapView(), 120);
  }
}

// ================= FILTER & RENDER PLACES =================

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

  const sortBtn = document.getElementById('btnPlaceSortMode');
  if (sortBtn) {
    const activeSort = PLACE_SORT_MODES.find(m => m.id === placeSortMode) || PLACE_SORT_MODES[0];
    sortBtn.innerText = activeSort.label;
  }

  if (window.state.currentTab === 'places' && isPlacesMapExpanded) {
    setTimeout(() => {
      refreshPlacesMapView();
      geocodeMissingPlacesInBackground();
    }, 60);
  } else {
    updateMapOverlayAndChips(places.filter(p => !!getStoredCoords(p)).length);
    geocodeMissingPlacesInBackground();
  }

  const homePlaceEl = document.getElementById('homeNextPlace');
  if (homePlaceEl) {
    const sortedWishlist = sortPlacesByMode(wishlistList, 'date_smart');
    const nextWishlist = sortedWishlist[0] || sortPlacesByMode(places, 'date_smart')[0];
    if (nextWishlist) {
      const imgUrl = getCachedMediaUrl(nextWishlist.foto_url);
      const catIcon = PLACE_CATEGORY_ICONS[nextWishlist.kategori] || '📍';
      const nextOutfit = getPlaceOutfitData(nextWishlist.id);
      const nextPal = nextOutfit ? getDresscodePaletteMeta(nextOutfit.palette) : null;
      const nextStay = getPlaceStayData(nextWishlist.id);
      const dateBit = nextStay && nextStay.checkIn
        ? ` • 🏨 ${formatStayDateRangeShort(nextStay.checkIn, nextStay.checkOut)} (${nextStay.nights} Mlm)`
        : (nextWishlist.tanggal_kunjungan ? ` • 📅 ${formatPrettyDate(nextWishlist.tanggal_kunjungan)}` : '');
      const outfitBit = (nextPal && nextPal.id !== 'none') ? ` • 👗 ${nextPal.label}` : '';
      homePlaceEl.innerHTML = `
        <div onclick="switchTab('places')" class="travel-ticket px-4 py-3.5 rounded-3xl flex items-center gap-3.5 cursor-pointer active:scale-[0.98] transition shadow-sm">
          <div class="w-14 h-14 rounded-2xl overflow-hidden theme-soft flex items-center justify-center text-2xl shrink-0">
            ${imgUrl ? `<img src="${imgUrl}" class="w-full h-full object-cover" alt="Place">` : catIcon}
          </div>
          <div class="flex-1 min-w-0 border-l border-dashed border-theme pl-3">
            <span class="inline-block text-[10px] font-bold px-2 py-0.5 rounded-full ${nextWishlist.status === 'visited' ? 'bg-emerald-500/15 text-emerald-500' : 'theme-badge'} mb-1">
              ${nextWishlist.status === 'visited' ? '✓ Sudah Dikunjungi' : '🎫 Next Date Terdekat'}
            </span>
            <h4 class="text-sm font-bold text-strong truncate">${escapeHtml(nextWishlist.nama)}</h4>
            <p class="text-[11px] text-muted truncate">📍 ${escapeHtml(nextWishlist.lokasi || nextWishlist.kategori)}${dateBit}${outfitBit}</p>
          </div>
          <span class="text-accent text-base font-bold shrink-0">→</span>
        </div>`;
    } else {
      homePlaceEl.innerHTML = `
        <div onclick="openPlaceModal()" class="travel-ticket px-5 py-4 rounded-3xl flex items-center gap-3.5 cursor-pointer active:scale-[0.98] transition shadow-sm">
          <div class="w-12 h-12 rounded-2xl theme-soft flex items-center justify-center text-2xl shrink-0">✈️</div>
          <div class="flex-1 min-w-0 border-l border-dashed border-theme pl-3">
            <p class="text-xs font-bold text-strong">Mau jalan-jalan ke mana next date?</p>
            <p class="text-[11px] text-muted mt-0.5">Ketuk untuk catat kafe lucu, jadwal & outfit couple kita!</p>
          </div>
          <span class="text-accent text-lg font-bold">+</span>
        </div>`;
    }
  }

  const filtered = sortPlacesByMode(
    places.filter(p => {
      if (window.state.placeStatusFilter !== 'all' && p.status !== window.state.placeStatusFilter) return false;
      if (window.state.placeCategoryFilter !== 'all' && p.kategori !== window.state.placeCategoryFilter) return false;
      return true;
    }),
    placeSortMode
  );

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
    const hasPin = !!getStoredCoords(p);

    return `
      <div class="boarding-card rounded-[1.85rem]">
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

        <div class="p-4 space-y-3">
          ${(() => {
            const stay = getPlaceStayData(p.id);
            const effectiveTotal = stay && stay.totalCost > 0 ? stay.totalCost : Number(p.estimasi_biaya || 0);
            const badgesHtml = `
              <div class="flex flex-wrap items-center gap-1.5">
                ${effectiveTotal ? `<span class="text-[10px] font-bold theme-soft text-strong px-2.5 py-1 rounded-full">💰 ${formatRp(effectiveTotal)}</span>` : ''}
                ${stay && stay.checkIn
                  ? `<span class="text-[10px] font-bold theme-badge px-2.5 py-1 rounded-full">🏨 ${escapeHtml(formatStayDateRangeShort(stay.checkIn, stay.checkOut))} • ${stay.nights} Malam</span>`
                  : (p.tanggal_kunjungan ? `<span class="text-[10px] font-semibold theme-soft text-muted px-2.5 py-1 rounded-full">📅 ${formatPrettyDate(p.tanggal_kunjungan)}</span>` : '')
                }
                ${isVisited && p.rating ? `<span class="text-[11px] font-bold bg-amber-400/15 text-amber-500 px-2.5 py-0.5 rounded-full">${renderStars(p.rating)}</span>` : ''}
                ${hasPin ? `<span class="text-[10px] font-semibold bg-emerald-500/10 text-emerald-600 px-2 py-0.5 rounded-full">📌 Di Peta</span>` : ''}
                ${p.oleh ? `<span class="text-[10px] text-muted px-1.5 py-0.5">oleh ${escapeHtml(p.oleh)}</span>` : ''}
              </div>`;

            if (!stay) return badgesHtml;

            const splitEach = effectiveTotal > 0 ? Math.ceil(effectiveTotal / 2) : 0;
            const weeklyHint = !isVisited ? getStayWeeklySavingHint(stay.checkIn, effectiveTotal) : '';
            const hasBooking = stay.bookingUrl && /^https?:\/\//i.test(stay.bookingUrl);
            const priceLine = stay.pricePerNight > 0
              ? `${formatRp(stay.pricePerNight)}/mlm × ${stay.nights}${stay.extraCost > 0 ? ' + Ekstra ' + formatRp(stay.extraCost) : ''}`
              : (stay.extraCost > 0 ? `Ekstra ${formatRp(stay.extraCost)}` : '');

            return badgesHtml + `
              <div class="stay-ticket-box space-y-2">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-[10.5px] font-extrabold text-strong">🏨 Detail Menginap (${stay.nights} Malam)</span>
                  <span class="text-[9.5px] font-bold theme-card text-muted px-2 py-0.5 rounded-full">🕒 ${escapeHtml(stay.checkInTime)} – ${escapeHtml(stay.checkOutTime)}</span>
                </div>

                ${stay.checkIn ? `
                  <div class="stay-rail-row">
                    <div class="text-left min-w-0">
                      <p class="text-[8.5px] uppercase tracking-wider text-muted font-bold">Check-in</p>
                      <p class="text-[11px] font-extrabold text-strong truncate">${escapeHtml(formatPrettyDate(stay.checkIn))}</p>
                    </div>
                    <div class="stay-rail-mid">
                      <span class="stay-rail-line"></span>
                      <span class="text-[9px] font-extrabold theme-badge px-2 py-0.5 rounded-full shrink-0">🌙 ${stay.nights} Mlm</span>
                      <span class="stay-rail-line"></span>
                    </div>
                    <div class="text-right min-w-0">
                      <p class="text-[8.5px] uppercase tracking-wider text-muted font-bold">Check-out</p>
                      <p class="text-[11px] font-extrabold text-strong truncate">${escapeHtml(formatPrettyDate(stay.checkOut))}</p>
                    </div>
                  </div>
                ` : ''}

                ${stay.roomType ? `<p class="text-[10.5px] font-semibold text-strong">🛏️ ${escapeHtml(stay.roomType)}</p>` : ''}

                ${(priceLine || splitEach > 0) ? `
                  <div class="flex flex-wrap items-center justify-between gap-1 text-[10px] pt-0.5">
                    ${priceLine ? `<span class="text-muted font-semibold">🧾 ${escapeHtml(priceLine)}</span>` : '<span></span>'}
                    ${splitEach > 0 ? `<span class="font-extrabold text-accent">🤝 ~${formatRp(splitEach)}/org</span>` : ''}
                  </div>
                ` : ''}

                ${weeklyHint ? `<p class="text-[9.5px] font-bold text-accent theme-card px-2.5 py-1.5 rounded-xl">${escapeHtml(weeklyHint)}</p>` : ''}

                ${hasBooking ? `
                  <div class="pt-0.5">
                    <a href="${escapeHtml(stay.bookingUrl)}" target="_blank" rel="noopener"
                      class="inline-flex items-center gap-1 text-[10px] font-bold btn-soft px-2.5 py-1 rounded-xl active:scale-95 transition">
                      🔗 Buka Link Booking
                    </a>
                  </div>
                ` : ''}
              </div>`;
          })()}

          ${(() => {
            const outfit = getPlaceOutfitData(p.id);
            if (!hasPlaceOutfitContent(outfit)) return '';
            const palMeta = getDresscodePaletteMeta(outfit.palette);
            const av1 = getPartnerAvatarUrl('1');
            const av2 = getPartnerAvatarUrl('2');
            const outfitImgUrl = getCachedMediaUrl(outfit.photoPath);
            const dotsHtml = palMeta.colors.length
              ? `<span class="dresscode-dots">${palMeta.colors.map(c => `<span class="dresscode-dot" style="background:${c};"></span>`).join('')}</span>`
              : '';

            return `
              <div class="outfit-boutique-box space-y-2">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-[10.5px] font-extrabold text-strong flex items-center gap-1">👗 Outfit &amp; Persiapan Kita</span>
                  ${palMeta.id !== 'none' ? `
                    <span class="inline-flex items-center gap-1.5 text-[9.5px] font-bold theme-badge px-2.5 py-0.5 rounded-full">
                      ${dotsHtml}
                      <span>${palMeta.icon} ${escapeHtml(palMeta.label)}</span>
                    </span>
                  ` : ''}
                </div>

                ${(outfit.outfit1 || outfit.outfit2 || outfitImgUrl) ? `
                  <div class="flex items-center gap-2">
                    <div class="flex-1 min-w-0 space-y-1.5">
                      ${outfit.outfit1 ? `
                        <div class="outfit-partner-pill">
                          <div class="partner-chibi-avatar w-6 h-6 shrink-0"><img src="${escapeHtml(av1)}" alt="${escapeHtml(p1)}"></div>
                          <p class="text-[10.5px] text-strong truncate"><b class="text-accent">${escapeHtml(p1)}:</b> ${escapeHtml(outfit.outfit1)}</p>
                        </div>
                      ` : ''}
                      ${outfit.outfit2 ? `
                        <div class="outfit-partner-pill">
                          <div class="partner-chibi-avatar w-6 h-6 shrink-0"><img src="${escapeHtml(av2)}" alt="${escapeHtml(p2)}"></div>
                          <p class="text-[10.5px] text-strong truncate"><b class="text-accent">${escapeHtml(p2)}:</b> ${escapeHtml(outfit.outfit2)}</p>
                        </div>
                      ` : ''}
                    </div>
                    ${outfitImgUrl ? `
                      <button type="button" onclick="openOutfitPhotoZoom('${safeId}')" class="w-14 h-14 rounded-2xl overflow-hidden border-2 border-theme shadow-sm shrink-0 relative group" title="Lihat Inspirasi Outfit">
                        <img src="${outfitImgUrl}" class="w-full h-full object-cover" alt="Inspo Outfit">
                        <span class="absolute bottom-0.5 right-0.5 text-[8px] bg-black/55 text-white px-1 rounded">👗</span>
                      </button>
                    ` : ''}
                  </div>
                ` : ''}

                ${outfit.items.length ? `
                  <div class="flex flex-wrap items-center gap-1 pt-0.5">
                    <span class="text-[9.5px] font-bold text-muted mr-0.5">🎒 Bawa:</span>
                    ${outfit.items.map(it => `<span class="text-[9.5px] font-semibold theme-card text-strong px-2 py-0.5 rounded-full">${escapeHtml(it)}</span>`).join('')}
                  </div>
                ` : ''}
              </div>`;
          })()}

          ${p.catatan ? `
            <div class="theme-soft px-3 py-2 rounded-2xl">
              <p class="font-handwriting text-lg text-strong leading-snug">"${escapeHtml(p.catatan)}"</p>
            </div>
          ` : ''}

          <div class="boarding-divider pt-3 flex items-center justify-between gap-2">
            <div class="flex flex-wrap gap-1.5">
              <button type="button" onclick="focusPlaceOnMap('${safeId}', true)" class="text-[11px] btn-soft px-2.5 py-1.5 rounded-xl font-bold active:scale-95 transition">📍 Peta</button>
              <a href="${escapeHtml(dirHref)}" target="_blank" rel="noopener" class="text-[11px] btn-soft px-2.5 py-1.5 rounded-xl font-bold active:scale-95 transition">🧭 Rute</a>
              <button type="button" onclick="openPlaceDateCardPreview('${safeId}')" class="text-[11px] btn-soft px-2.5 py-1.5 rounded-xl font-bold active:scale-95 transition" title="Kirim Kartu Undangan & Outfit ke WA">💌 Kartu WA</button>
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

// ================= QUICK IDEA & DATE ROULETTE =================

function quickAddPlaceIdea(nama, kategori) {
  openPlaceModal();
  document.getElementById('placeNama').value = nama;
  document.getElementById('placeKategori').value = kategori;
  onPlaceCategoryChange();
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

// ================= MODAL TAMBAH/EDIT + INTERACTIVE PIN PICKER =================

function updatePickerCoordBadge() {
  const badge = document.getElementById('placeCoordBadge');
  if (!badge) return;
  if (tempPlaceLat !== null && tempPlaceLng !== null) {
    badge.innerText = `📌 Pin: ${tempPlaceLat.toFixed(5)}, ${tempPlaceLng.toFixed(5)}`;
    badge.classList.remove('hidden');
  } else {
    badge.classList.add('hidden');
  }
}

function ensurePickerMapInitialized() {
  if (typeof L === 'undefined') return false;
  const container = document.getElementById('placePickerMap');
  if (!container) return false;

  if (!pickerMap) {
    pickerMap = L.map(container, { zoomControl: true }).setView([-2.5, 118.0], 5);
    pickerTileLayer = createReliableTileLayer(mapStyleMode).addTo(pickerMap);

    pickerMap.on('click', (ev) => {
      setPickerPin(ev.latlng.lat, ev.latlng.lng, false);
    });
  }
  return true;
}

function setPickerPin(lat, lng, flyToPin = true) {
  tempPlaceLat = Number(lat);
  tempPlaceLng = Number(lng);
  updatePickerCoordBadge();
  if (!ensurePickerMapInitialized()) return;

  if (!pickerMarker) {
    pickerMarker = L.marker([tempPlaceLat, tempPlaceLng], {
      draggable: true,
      icon: createPinIcon('📍', { picker: true })
    }).addTo(pickerMap);
    pickerMarker.on('dragend', () => {
      const pos = pickerMarker.getLatLng();
      tempPlaceLat = pos.lat;
      tempPlaceLng = pos.lng;
      updatePickerCoordBadge();
    });
  } else {
    pickerMarker.setLatLng([tempPlaceLat, tempPlaceLng]);
  }

  if (flyToPin) {
    pickerMap.setView([tempPlaceLat, tempPlaceLng], 14, { animate: true });
  }
}

async function openPlacePickerMap(autoSearch = true) {
  const wrap = document.getElementById('placePickerMapWrap');
  if (!wrap) return;
  wrap.classList.remove('hidden');

  if (!ensurePickerMapInitialized()) return;
  setTimeout(() => pickerMap.invalidateSize(), 100);

  // Prioritas 1: Link Google Maps yang baru ditempel user
  const rawUrl = document.getElementById('placeMapsUrl')?.value.trim();
  const fromUrl = extractLatLngFromMapsUrl(rawUrl);
  if (fromUrl) {
    setPickerPin(fromUrl.lat, fromUrl.lng, true);
    showToast('Koordinat terdeteksi dari link Google Maps 📌');
    return;
  }

  // Prioritas 2: Cari dari nama & lokasi jika diminta
  if (autoSearch) {
    const nama = document.getElementById('placeNama')?.value.trim();
    const lokasi = document.getElementById('placeLokasi')?.value.trim();
    const q = `${nama || ''} ${lokasi || ''}`.trim();
    if (q) {
      showToast('Mencari lokasi di peta... 🔍');
      let found = await geocodePlaceQuery(q);
      if (!found && lokasi) found = await geocodePlaceQuery(lokasi);
      if (found) {
        setPickerPin(found.lat, found.lng, true);
        showToast('Ketemu! Geser atau ketuk peta untuk sesuaikan pin 📌');
        return;
      } else {
        showToast('Tidak ketemu otomatis — ketuk langsung titiknya di peta ya!');
      }
    }
  }

  if (tempPlaceLat !== null && tempPlaceLng !== null) {
    setPickerPin(tempPlaceLat, tempPlaceLng, true);
  }
}

function openPlaceModal(editId = '', forceVisited = false) {
  closeQuickAddSheet();
  tempPlaceFile = null;
  tempPlaceExistingPath = '';
  tempPlaceRating = 0;
  tempPlaceLat = null;
  tempPlaceLng = null;

  tempOutfitPalette = 'none';
  tempOutfitBringItems = [];
  tempOutfitPhotoFile = null;
  tempOutfitExistingPhotoPath = '';
  tempOutfitPhotoRemoved = false;

  document.getElementById('placeForm').reset();
  document.getElementById('editPlaceId').value = editId;

  const pickerWrap = document.getElementById('placePickerMapWrap');
  if (pickerWrap) pickerWrap.classList.add('hidden');
  if (pickerMarker && pickerMap) {
    pickerMap.removeLayer(pickerMarker);
    pickerMarker = null;
  }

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

    const coords = getStoredCoords(p);
    if (coords) {
      tempPlaceLat = coords.lat;
      tempPlaceLng = coords.lng;
    }

    const imgUrl = getCachedMediaUrl(p.foto_url);
    if (imgUrl) {
      previewBox.innerHTML = `<img src="${imgUrl}" class="w-full h-full object-cover rounded-xl">`;
    }

    const existingOutfit = getPlaceOutfitData(p.id);
    if (existingOutfit) {
      tempOutfitPalette = existingOutfit.palette || 'none';
      tempOutfitBringItems = [...(existingOutfit.items || [])];
      tempOutfitExistingPhotoPath = existingOutfit.photoPath || '';
      const o1El = document.getElementById('placeOutfit1');
      const o2El = document.getElementById('placeOutfit2');
      if (o1El) o1El.value = existingOutfit.outfit1 || '';
      if (o2El) o2El.value = existingOutfit.outfit2 || '';
    }
    const acc = document.getElementById('placeOutfitAccordion');
    if (acc) acc.open = hasPlaceOutfitContent(existingOutfit);

    const existingStay = getPlaceStayData(p.id);
    const stayToggleEl = document.getElementById('placeStayToggle');
    if (existingStay) {
      if (stayToggleEl) stayToggleEl.checked = true;
      const ciEl = document.getElementById('placeCheckIn');
      const coEl = document.getElementById('placeCheckOut');
      const ppnEl = document.getElementById('placePricePerNight');
      const extEl = document.getElementById('placeExtraCost');
      const citEl = document.getElementById('placeCheckInTime');
      const cotEl = document.getElementById('placeCheckOutTime');
      const rmEl = document.getElementById('placeRoomType');
      const bkEl = document.getElementById('placeBookingUrl');
      if (ciEl) ciEl.value = existingStay.checkIn || cleanDate(p.tanggal_kunjungan) || '';
      if (coEl) coEl.value = existingStay.checkOut || '';
      if (ppnEl) ppnEl.value = existingStay.pricePerNight ? existingStay.pricePerNight.toLocaleString('id-ID') : '';
      if (extEl) extEl.value = existingStay.extraCost ? existingStay.extraCost.toLocaleString('id-ID') : '';
      if (citEl) citEl.value = existingStay.checkInTime || '14:00';
      if (cotEl) cotEl.value = existingStay.checkOutTime || '12:00';
      if (rmEl) rmEl.value = existingStay.roomType || '';
      if (bkEl) bkEl.value = existingStay.bookingUrl || '';
    } else if (p.kategori === 'Staycation') {
      if (stayToggleEl) stayToggleEl.checked = true;
      const ciEl = document.getElementById('placeCheckIn');
      if (ciEl && p.tanggal_kunjungan) ciEl.value = cleanDate(p.tanggal_kunjungan);
    } else {
      if (stayToggleEl) stayToggleEl.checked = false;
    }
  } else {
    document.getElementById('placeModalTitle').innerText = 'Tambah Destinasi Jalan-Jalan 🗺️';
    document.getElementById('placeStatus').value = 'wishlist';
    const acc = document.getElementById('placeOutfitAccordion');
    if (acc) acc.open = false;
    const stayToggleEl = document.getElementById('placeStayToggle');
    if (stayToggleEl) stayToggleEl.checked = false;
    const citEl = document.getElementById('placeCheckInTime');
    const cotEl = document.getElementById('placeCheckOutTime');
    if (citEl) citEl.value = '14:00';
    if (cotEl) cotEl.value = '12:00';
  }

  updatePickerCoordBadge();
  togglePlaceRatingVisibility();
  renderPlaceRatingButtons();
  renderPlaceModalOutfitControls();
  syncPlaceStayFormVisibility();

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
  if (document.getElementById('placeStayToggle')?.checked) recalcPlaceStay(false);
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

    const lokasi = document.getElementById('placeLokasi').value.trim();
    const maps_url = document.getElementById('placeMapsUrl').value.trim();

    // Tentukan koordinat: pin manual -> link Google Maps -> auto geocode
    let lat = tempPlaceLat;
    let lng = tempPlaceLng;
    if (lat === null || lng === null) {
      const fromUrl = extractLatLngFromMapsUrl(maps_url);
      if (fromUrl) {
        lat = fromUrl.lat;
        lng = fromUrl.lng;
      } else {
        const auto = await geocodePlaceQuery(`${nama} ${lokasi}`.trim()) || (lokasi ? await geocodePlaceQuery(lokasi) : null);
        if (auto) {
          lat = auto.lat;
          lng = auto.lng;
        }
      }
    }

    const status = document.getElementById('placeStatus').value;
    const isStayEnabled = Boolean(document.getElementById('placeStayToggle')?.checked);
    let stayEntryToSave = null;
    let effectiveDate = document.getElementById('placeTanggal').value || null;
    let effectiveBiaya = parseCurrency(document.getElementById('placeBiaya').value);

    if (isStayEnabled) {
      const ci = cleanDate(document.getElementById('placeCheckIn')?.value) || cleanDate(effectiveDate);
      let co = cleanDate(document.getElementById('placeCheckOut')?.value);
      if (ci && (!co || co <= ci)) co = addDaysToIsoDate(ci, 1);
      const nights = (ci && co) ? calcStayNights(ci, co) : 1;
      const pricePerNight = parseCurrency(document.getElementById('placePricePerNight')?.value);
      const extraCost = parseCurrency(document.getElementById('placeExtraCost')?.value);
      const calcTotal = pricePerNight * nights + extraCost;
      const finalTotal = calcTotal > 0 ? calcTotal : effectiveBiaya;

      effectiveDate = ci || null;
      effectiveBiaya = finalTotal;
      stayEntryToSave = {
        enabled: true,
        checkIn: ci,
        checkOut: co,
        nights,
        pricePerNight,
        extraCost,
        totalCost: finalTotal,
        checkInTime: (document.getElementById('placeCheckInTime')?.value || '14:00').trim(),
        checkOutTime: (document.getElementById('placeCheckOutTime')?.value || '12:00').trim(),
        roomType: (document.getElementById('placeRoomType')?.value || '').trim(),
        bookingUrl: (document.getElementById('placeBookingUrl')?.value || '').trim()
      };
    }

    const basePayload = {
      nama,
      lokasi,
      maps_url,
      kategori: document.getElementById('placeKategori').value,
      status,
      tanggal_kunjungan: effectiveDate,
      estimasi_biaya: effectiveBiaya,
      rating: status === 'visited' ? tempPlaceRating : 0,
      catatan: document.getElementById('placeCatatan').value.trim(),
      foto_url: fotoPath,
      oleh: getCurrentActorName()
    };

    const fullPayload = { ...basePayload, lat, lng };

    // Simpan (fallback tanpa lat/lng jika user belum menjalankan ALTER TABLE)
    const runSave = async (dataObj) => {
      if (typeof markLocalTableWrite === 'function') markLocalTableWrite('places');
      if (editId) return window.sb.from('places').update(dataObj).eq('id', editId).select('id').single();
      return window.sb.from('places').insert(dataObj).select('id').single();
    };

    let res = await runSave(fullPayload);
    if (res.error && /column .*?(lat|lng)/i.test(res.error.message || '')) {
      res = await runSave(basePayload);
    }
    if (res.error) throw res.error;

    const savedPlaceId = editId || res.data?.id || '';
    if (savedPlaceId) {
      let outfitPhotoPath = tempOutfitExistingPhotoPath;
      if (tempOutfitPhotoRemoved) {
        if (outfitPhotoPath) await deleteMedia(outfitPhotoPath);
        outfitPhotoPath = '';
      } else if (tempOutfitPhotoFile) {
        const oldOutfitPath = outfitPhotoPath;
        outfitPhotoPath = await uploadMedia(tempOutfitPhotoFile, 'outfits', { maxDim: 820, quality: 0.78 });
        if (oldOutfitPath) await deleteMedia(oldOutfitPath);
      }

      const outfitEntry = {
        palette: tempOutfitPalette || 'none',
        outfit1: (document.getElementById('placeOutfit1')?.value || '').trim(),
        outfit2: (document.getElementById('placeOutfit2')?.value || '').trim(),
        items: [...tempOutfitBringItems],
        photoPath: outfitPhotoPath
      };

      const prevHas = Boolean(getPlaceOutfitData(savedPlaceId));
      const nowHas = hasPlaceOutfitContent(outfitEntry);
      if (nowHas || prevHas) {
        await safeMutateJsonSetting('PlaceOutfits', (latest) => {
          const map = (latest && typeof latest === 'object' && !Array.isArray(latest)) ? { ...latest } : {};
          if (nowHas) map[savedPlaceId] = outfitEntry;
          else delete map[savedPlaceId];
          return map;
        }, {});
      }

      const prevHadStay = Boolean(getPlaceStayData(savedPlaceId));
      if (stayEntryToSave || prevHadStay) {
        await safeMutateJsonSetting('PlaceStays', (latest) => {
          const map = (latest && typeof latest === 'object' && !Array.isArray(latest)) ? { ...latest } : {};
          if (stayEntryToSave) map[savedPlaceId] = stayEntryToSave;
          else delete map[savedPlaceId];
          return map;
        }, {});
      }
    }

    selectedMapPlaceId = null;

    if (typeof recordCoupleActivity === 'function' && !editId) {
      await recordCoupleActivity('place', `menambah destinasi "${basePayload.nama}"`, basePayload.lokasi ? `Lokasi: ${basePayload.lokasi}` : 'Cek pin & rencana outfitnya di tab Jalan-Jalan!');
    }
    closePlaceModal();
    await loadAllData(true);
    showToast(status === 'visited' ? 'Stempel paspor jalan-jalan tersimpan! 🎉' : 'Masuk peta & jadwal jalan-jalan! 🗺️');
    if (status === 'visited') {
      if (typeof playAppSound === 'function') playAppSound('success');
      triggerHeartBurst(['🛂', '✈️', '💖', '✨']);
    }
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
    if (typeof markLocalTableWrite === 'function') markLocalTableWrite('places');
    const { error } = await window.sb.from('places').delete().eq('id', id);
    if (error) throw error;
    if (place?.foto_url) await deleteMedia(place.foto_url);
    const oldOutfit = getPlaceOutfitData(id);
    if (oldOutfit?.photoPath) await deleteMedia(oldOutfit.photoPath);
    if (oldOutfit) {
      await safeMutateJsonSetting('PlaceOutfits', (latest) => {
        const map = (latest && typeof latest === 'object' && !Array.isArray(latest)) ? { ...latest } : {};
        delete map[id];
        return map;
      }, {});
    }
    const oldStay = getPlaceStayData(id);
    if (oldStay) {
      await safeMutateJsonSetting('PlaceStays', (latest) => {
        const map = (latest && typeof latest === 'object' && !Array.isArray(latest)) ? { ...latest } : {};
        delete map[id];
        return map;
      }, {});
    }
    if (selectedMapPlaceId === id) selectedMapPlaceId = null;
    showToast('Destinasi dihapus');
    await loadAllData(true);
  } catch (err) {
    showToast('Gagal menghapus: ' + err.message);
  }
}


// ================= OUTFIT COUPLE, BARANG BAWAAN & KARTU UNDANGAN KENCAN WA (v21) =================

function renderPlaceModalOutfitControls() {
  const s = window.state.settings || {};
  const p1 = s.Partner1 || 'Aku';
  const p2 = s.Partner2 || 'Kamu';

  const av1El = document.getElementById('placeOutfitAvatar1');
  const av2El = document.getElementById('placeOutfitAvatar2');
  if (av1El) av1El.src = getPartnerAvatarUrl('1');
  if (av2El) av2El.src = getPartnerAvatarUrl('2');

  const in1 = document.getElementById('placeOutfit1');
  const in2 = document.getElementById('placeOutfit2');
  if (in1) in1.placeholder = `Outfit ${p1} (misal: Kemeja linen krem)`;
  if (in2) in2.placeholder = `Outfit ${p2} (misal: Gamis dusty pink)`;

  const palWrap = document.getElementById('placeDresscodeChips');
  if (palWrap) {
    palWrap.innerHTML = DRESSCODE_PALETTES.map(pm => {
      const isAct = tempOutfitPalette === pm.id;
      const dots = pm.colors.length
        ? `<span class="dresscode-dots">${pm.colors.map(c => `<span class="dresscode-dot" style="background:${c};width:11px;height:11px;"></span>`).join('')}</span>`
        : '';
      return `
        <button type="button" onclick="selectPlaceDresscode('${pm.id}')"
          class="palette-choice-chip ${isAct ? 'active' : ''}">
          ${dots}
          <span>${pm.icon} ${escapeHtml(pm.label)}</span>
        </button>`;
    }).join('');
  }

  const bringWrap = document.getElementById('placeBringItemChips');
  if (bringWrap) {
    bringWrap.innerHTML = DATE_BRING_ITEMS.map(item => {
      const isAct = tempOutfitBringItems.includes(item);
      return `
        <button type="button" onclick="togglePlaceBringItem('${escapeHtml(item)}')"
          class="bring-item-chip ${isAct ? 'active' : ''}">
          ${escapeHtml(item)}
        </button>`;
    }).join('');
  }

  const prevEl = document.getElementById('placeOutfitPhotoPreview');
  const rmBtn = document.getElementById('btnRemovePlaceOutfitPhoto');
  if (prevEl) {
    let src = '';
    if (tempOutfitPhotoFile) {
      src = URL.createObjectURL(tempOutfitPhotoFile);
    } else if (!tempOutfitPhotoRemoved && tempOutfitExistingPhotoPath) {
      src = getCachedMediaUrl(tempOutfitExistingPhotoPath);
    }
    if (src) {
      prevEl.innerHTML = `<img src="${src}" class="w-full h-full object-cover rounded-xl" alt="Inspo Outfit">`;
      rmBtn?.classList.remove('hidden');
    } else {
      prevEl.innerHTML = `<span class="text-[10.5px] text-muted">👗 + Foto inspirasi outfit (opsional)</span>`;
      rmBtn?.classList.add('hidden');
    }
  }
}

function selectPlaceDresscode(paletteId) {
  tempOutfitPalette = paletteId;
  renderPlaceModalOutfitControls();
}

function togglePlaceBringItem(itemLabel) {
  const idx = tempOutfitBringItems.indexOf(itemLabel);
  if (idx >= 0) tempOutfitBringItems.splice(idx, 1);
  else tempOutfitBringItems.push(itemLabel);
  renderPlaceModalOutfitControls();
}

function handlePlaceOutfitPhotoChange(e) {
  const file = e.target.files?.[0];
  e.target.value = '';
  if (!file) return;
  tempOutfitPhotoFile = file;
  tempOutfitPhotoRemoved = false;
  renderPlaceModalOutfitControls();
}

function removePlaceOutfitPhoto() {
  tempOutfitPhotoFile = null;
  tempOutfitPhotoRemoved = true;
  renderPlaceModalOutfitControls();
}

function openOutfitPhotoZoom(placeId) {
  const place = (window.state.places || []).find(p => p.id === placeId);
  const outfit = getPlaceOutfitData(placeId);
  const url = getCachedMediaUrl(outfit?.photoPath);
  if (!url) return;

  const imgEl = document.getElementById('outfitZoomImg');
  const titleEl = document.getElementById('outfitZoomTitle');
  const subEl = document.getElementById('outfitZoomSub');
  if (imgEl) imgEl.src = url;
  if (titleEl) titleEl.innerText = `👗 Outfit: ${place?.nama || 'Kencan Kita'}`;
  const palMeta = outfit ? getDresscodePaletteMeta(outfit.palette) : null;
  if (subEl) {
    const s = window.state.settings || {};
    const parts = [];
    if (palMeta && palMeta.id !== 'none') parts.push(`${palMeta.icon} ${palMeta.label}`);
    if (outfit?.outfit1) parts.push(`${s.Partner1 || 'Aku'}: ${outfit.outfit1}`);
    if (outfit?.outfit2) parts.push(`${s.Partner2 || 'Kamu'}: ${outfit.outfit2}`);
    subEl.innerText = parts.join(' • ') || 'Inspirasi outfit kencan kita ✨';
  }
  const m = document.getElementById('outfitZoomModal');
  if (m) {
    m.classList.remove('hidden');
    m.classList.add('flex');
  }
}

function closeOutfitPhotoZoom() {
  const m = document.getElementById('outfitZoomModal');
  if (!m) return;
  m.classList.add('hidden');
  m.classList.remove('flex');
}

async function openPlaceDateCardPreview(placeId) {
  const place = (window.state.places || []).find(p => p.id === placeId);
  if (!place) return;
  const s = window.state.settings || {};
  const p1 = s.Partner1 || 'Aku';
  const p2 = s.Partner2 || 'Kamu';
  const stay = getPlaceStayData(place.id);
  const dateTxt = stay && stay.checkIn
    ? ` (${formatStayDateRangeShort(stay.checkIn, stay.checkOut)} • ${stay.nights} Malam)`
    : (place.tanggal_kunjungan ? ` (${formatPrettyDate(place.tanggal_kunjungan)})` : '');
  const caption = stay
    ? `🏨 Undangan Staycation Kita: ${place.nama}${dateTxt} — ${p1} & ${p2} 💖`
    : `🎫 Undangan Kencan Kita: ${place.nama}${dateTxt} — ${p1} & ${p2} 💖`;

  await openShareCardPreviewModal({
    title: '💌 Kartu Undangan & Outfit WA',
    filename: `OurFuture_Kencan_${Date.now()}.png`,
    shareCaption: caption,
    rendererFn: (canvas, pal) => drawPlaceDateShareCard(canvas, pal, place)
  });
}

async function drawPlaceDateShareCard(canvas, pal, place) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;
  const s = window.state.settings || {};
  const p1 = s.Partner1 || 'Aku';
  const p2 = s.Partner2 || 'Kamu';
  const appTitle = s.AppTitle || 'Our Future';

  const stay = getPlaceStayData(place.id);
  const outfit = getPlaceOutfitData(place.id) || { palette: 'none', outfit1: '', outfit2: '', items: [], photoPath: '' };
  const palMeta = getDresscodePaletteMeta(outfit.palette);
  const catIcon = stay ? '🏨' : (PLACE_CATEGORY_ICONS[place.kategori] || '📍');
  const isVisited = place.status === 'visited';

  const placeImgSrc = getCachedMediaUrl(place.foto_url);
  const outfitImgSrc = getCachedMediaUrl(outfit.photoPath);
  const coverSrc = placeImgSrc || outfitImgSrc || '';

  const chibiTopSrc = typeof getCoupleShareCardChibiUrl === 'function'
    ? getCoupleShareCardChibiUrl('hug')
    : (typeof getChibiUrlForDigit === 'function' ? getChibiUrlForDigit('7') : './assets/chibi/chibi-7.png');
  const [chibiTop, av1, av2, coverObj, insetOutfitObj] = await Promise.all([
    loadCanvasSafeImage(chibiTopSrc),
    loadCanvasSafeImage(getPartnerAvatarUrl('1')),
    loadCanvasSafeImage(getPartnerAvatarUrl('2')),
    coverSrc ? loadCanvasSafeImage(coverSrc) : Promise.resolve(null),
    (placeImgSrc && outfitImgSrc) ? loadCanvasSafeImage(outfitImgSrc) : Promise.resolve(null)
  ]);

  try {
    drawBoutiqueCardBase(ctx, W, H, pal);

    if (chibiTop?.img) {
      ctx.save();
      ctx.shadowColor = 'rgba(0,0,0,0.20)';
      ctx.shadowBlur = 18;
      ctx.shadowOffsetY = 8;
      const isWideDuo = (chibiTop.img.naturalWidth || 1) > (chibiTop.img.naturalHeight || 1) * 1.15;
      if (isWideDuo) {
        ctx.drawImage(chibiTop.img, W - 274, 38, 192, 144);
      } else {
        ctx.drawImage(chibiTop.img, W - 246, 36, 154, 154);
      }
      ctx.restore();
    }

    ctx.fillStyle = pal.paperSoft;
    drawBoutiqueRoundedRect(ctx, W / 2 - 235, 118, 470, 40, 20);
    ctx.fill();
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = pal.accent;
    ctx.font = '800 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(stay ? (isVisited ? '🏨  JURNAL STAYCATION KITA  ✨' : '🏨  TIKET STAYCATION & OUTFIT KITA  ✨') : (isVisited ? '🛂  JURNAL JALAN-JALAN KITA  ✨' : '🎫  UNDANGAN KENCAN & OUTFIT KITA  ✨'), W / 2, 145);

    ctx.fillStyle = pal.text;
    ctx.font = '700 48px "Playfair Display", Georgia, serif';
    ctx.fillText(`${catIcon} ${String(place.nama || 'Destinasi Kita').slice(0, 24)}`, W / 2, 214);

    ctx.fillStyle = pal.muted;
    ctx.font = '600 23px "Plus Jakarta Sans", sans-serif';
    const subLoc = `📍 ${place.lokasi || place.kategori || 'Ruang Kita'}${place.lokasi && place.kategori ? '  •  ' + place.kategori : ''}`;
    ctx.fillText(subLoc.slice(0, 44), W / 2, 250);

    const cX = 114, cY = 274, cW = W - 228, cH = 304;
    ctx.save();
    drawBoutiqueRoundedRect(ctx, cX, cY, cW, cH, 32);
    ctx.clip();

    if (coverObj?.img) {
      const im = coverObj.img;
      const sc = Math.max(cW / im.naturalWidth, cH / im.naturalHeight);
      const dw = im.naturalWidth * sc;
      const dh = im.naturalHeight * sc;
      ctx.drawImage(im, cX + (cW - dw) / 2, cY + (cH - dh) * 0.35, dw, dh);

      const darkGrad = ctx.createLinearGradient(0, cY + cH * 0.45, 0, cY + cH);
      darkGrad.addColorStop(0, 'rgba(0,0,0,0)');
      darkGrad.addColorStop(1, 'rgba(0,0,0,0.72)');
      ctx.fillStyle = darkGrad;
      ctx.fillRect(cX, cY, cW, cH);
    } else {
      const illGrad = ctx.createLinearGradient(cX, cY, cX + cW, cY + cH);
      illGrad.addColorStop(0, pal.grad1);
      illGrad.addColorStop(1, pal.grad2);
      ctx.fillStyle = illGrad;
      ctx.fillRect(cX, cY, cW, cH);

      ctx.fillStyle = 'rgba(255,255,255,0.16)';
      ctx.font = '700 150px sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(catIcon, cX + cW - 24, cY + 185);

      ctx.textAlign = 'center';
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 42px "Caveat", cursive';
      ctx.fillText(stay ? `Waktunya healing & staycation ${stay.nights} malam berdua! ✨` : 'Ayo bikin momen manis baru berdua! ✨', W / 2, cY + 132);
      if (stay && (stay.roomType || stay.pricePerNight > 0)) {
        ctx.fillStyle = 'rgba(255,255,255,0.92)';
        ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
        const subStayLine = [
          stay.roomType ? `🛏️ ${stay.roomType}` : '',
          stay.pricePerNight > 0 ? `${formatCompactRp(stay.pricePerNight)}/mlm × ${stay.nights}` : '',
          `🕒 ${stay.checkInTime}–${stay.checkOutTime}`
        ].filter(Boolean).join('  •  ');
        ctx.fillText(subStayLine.slice(0, 54), W / 2, cY + 180);
      }
    }

    if (stay && coverObj?.img) {
      const topStayTxt = [
        stay.roomType ? `🛏️ ${stay.roomType}` : `🏨 ${stay.nights} Malam`,
        stay.pricePerNight > 0 ? `${formatCompactRp(stay.pricePerNight)}/mlm` : '',
        `🕒 ${stay.checkInTime}–${stay.checkOutTime}`
      ].filter(Boolean).join(' • ').slice(0, 46);
      ctx.save();
      ctx.font = '700 18px "Plus Jakarta Sans", sans-serif';
      const tw = Math.min(cW - 180, ctx.measureText(topStayTxt).width + 36);
      ctx.fillStyle = 'rgba(20, 14, 28, 0.72)';
      drawBoutiqueRoundedRect(ctx, cX + 20, cY + 20, tw, 38, 19);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'left';
      ctx.fillText(topStayTxt, cX + 38, cY + 45);
      ctx.restore();
    }

    const effCost = stay && stay.totalCost > 0 ? stay.totalCost : Number(place.estimasi_biaya || 0);
    const dateLabel = stay && stay.checkIn
      ? `🏨 ${formatStayDateRangeShort(stay.checkIn, stay.checkOut)} (${stay.nights} Mlm)`
      : (place.tanggal_kunjungan ? `📅 ${formatPrettyDate(place.tanggal_kunjungan)}` : '📅 Jadwal Fleksibel');
    const budgetLabel = effCost
      ? (stay ? `💰 ${formatRp(effCost)} (~${formatCompactRp(Math.ceil(effCost / 2))}/org)` : `💰 Est. ${formatRp(effCost)}`)
      : (isVisited && place.rating ? `⭐ ${'★'.repeat(place.rating)}` : '💖 Couple Date');

    ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
    drawBoutiqueRoundedRect(ctx, cX + 22, cY + cH - 64, cW - 44, 46, 23);
    ctx.fill();

    ctx.font = '800 20px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = '#831843';
    ctx.textAlign = 'left';
    ctx.fillText(dateLabel, cX + 44, cY + cH - 34);
    ctx.textAlign = 'right';
    ctx.fillText(budgetLabel, cX + cW - 44, cY + cH - 34);
    ctx.restore();

    if (insetOutfitObj?.img) {
      ctx.save();
      ctx.translate(cX + cW - 92, cY + 86);
      ctx.rotate((6 * Math.PI) / 180);
      ctx.shadowColor = 'rgba(0,0,0,0.32)';
      ctx.shadowBlur = 16;
      ctx.fillStyle = '#FFFFFF';
      drawBoutiqueRoundedRect(ctx, -64, -68, 128, 140, 14);
      ctx.fill();
      ctx.shadowColor = 'transparent';
      ctx.save();
      drawBoutiqueRoundedRect(ctx, -56, -60, 112, 104, 10);
      ctx.clip();
      const im = insetOutfitObj.img;
      const sc = Math.max(112 / im.naturalWidth, 104 / im.naturalHeight);
      ctx.drawImage(im, -56 + (112 - im.naturalWidth * sc) / 2, -60 + (104 - im.naturalHeight * sc) / 2, im.naturalWidth * sc, im.naturalHeight * sc);
      ctx.restore();
      ctx.fillStyle = '#831843';
      ctx.font = '700 18px "Caveat", cursive';
      ctx.textAlign = 'center';
      ctx.fillText('👗 Inspo', 0, 64);
      ctx.restore();
    }

    const divY = 604;
    ctx.save();
    ctx.setLineDash([10, 10]);
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(100, divY);
    ctx.lineTo(W - 100, divY);
    ctx.stroke();
    ctx.restore();

    const dcY = 630;
    ctx.textAlign = 'left';
    ctx.fillStyle = pal.text;
    ctx.font = '800 24px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('👗 Outfit & Dresscode Kita', cX, dcY + 26);

    const dcText = palMeta.id !== 'none' ? `${palMeta.icon} ${palMeta.label}` : '✨ Bebas & Serasi';
    ctx.font = '800 20px "Plus Jakarta Sans", sans-serif';
    const dcTextW = ctx.measureText(dcText).width;
    const dotsW = palMeta.colors.length ? (palMeta.colors.length * 20 + 14) : 0;
    const pillW = dcTextW + dotsW + 44;
    const pillX = cX + cW - pillW;

    ctx.fillStyle = pal.paperSoft;
    drawBoutiqueRoundedRect(ctx, pillX, dcY - 4, pillW, 44, 22);
    ctx.fill();
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    let curDotX = pillX + 24;
    palMeta.colors.forEach(col => {
      ctx.beginPath();
      ctx.arc(curDotX, dcY + 18, 11, 0, Math.PI * 2);
      ctx.fillStyle = col;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#FFFFFF';
      ctx.stroke();
      curDotX += 18;
    });

    ctx.fillStyle = pal.accent;
    ctx.textAlign = 'right';
    ctx.fillText(dcText, cX + cW - 20, dcY + 25);

    const oY = 692, oH = 250, oGap = 24;
    const oW = Math.round((cW - oGap) / 2);

    const drawOutfitCard = (x, tint, avObj, name, outfitText, fallbackTxt) => {
      ctx.fillStyle = tint;
      drawBoutiqueRoundedRect(ctx, x, oY, oW, oH, 28);
      ctx.fill();
      ctx.strokeStyle = pal.border;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      drawCanvasAvatarCircle(ctx, avObj, x + oW / 2, oY + 58, 38, pal);

      ctx.textAlign = 'center';
      ctx.fillStyle = pal.accent;
      ctx.font = '800 23px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(name.slice(0, 14), x + oW / 2, oY + 132);

      ctx.fillStyle = pal.text;
      ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
      const lines = wrapCanvasText(ctx, outfitText || fallbackTxt, oW - 44, 2);
      lines.forEach((ln, idx) => {
        ctx.fillText(ln, x + oW / 2, oY + 172 + idx * 32);
      });
    };

    drawOutfitCard(cX, pal.paperSoft, av1, p1, outfit.outfit1, 'Outfit ganteng favoritmu ✨');
    drawOutfitCard(cX + oW + oGap, pal.paperSoft2, av2, p2, outfit.outfit2, 'Outfit manis favoritmu 🌸');

    const bY = 966, bH = 84;
    ctx.fillStyle = pal.paperSoft;
    drawBoutiqueRoundedRect(ctx, cX, bY, cW, bH, 24);
    ctx.fill();
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1.4;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = pal.muted;
    ctx.font = '800 17px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('🎒  PENGINGAT BARANG BAWAAN KENCAN', W / 2, bY + 30);

    ctx.fillStyle = pal.text;
    ctx.font = '700 21px "Plus Jakarta Sans", sans-serif';
    const bringLine = outfit.items.length
      ? outfit.items.join('   •   ')
      : '📸 Siapkan kamera, hati yang senang & senyum termanis! ✨';
    ctx.fillText(bringLine.slice(0, 56), W / 2, bY + 62);

    ctx.textAlign = 'center';
    ctx.fillStyle = pal.text;
    ctx.font = '700 40px "Caveat", cursive';
    const quoteLine = place.catatan
      ? `"${place.catatan.slice(0, 48)}"`
      : '"Ga sabar jalan & foto lucu bareng kamu! ♥"';
    ctx.fillText(quoteLine, W / 2, 1126);

    ctx.fillStyle = pal.accent;
    ctx.font = '800 21px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`${appTitle.toUpperCase()}   •   ${p1.toUpperCase()} ♥ ${p2.toUpperCase()}`, W / 2, 1192);
  } finally {
    [chibiTop, av1, av2, coverObj, insetOutfitObj].forEach(o => { if (o?.objUrl) URL.revokeObjectURL(o.objUrl); });
  }
}
