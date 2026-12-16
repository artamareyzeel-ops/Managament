// ============================================================================
// OUR FUTURE v25 — HYBRID CHIBI AVATAR ENGINE & DRESS-UP STUDIO (KONSEP A + B)
// - Konsep A: Rakit Rambut, Hijab, Niqab/Cadar, Kulit, Mata, 8 Baju Couple & 8 Aksesori (0 Byte Storage!)
// - Konsep B: Auto-Reaktif 8 Ekspresi/Properti Mood + Auto-Kostum Cuaca 18 Tema + Pose Couple Berdua
// - Performa 60fps: Pure Vector SVG Data-URI + In-Memory LRU Cache (0ms Repeat Render)
// ============================================================================

window.CHIBI_CATALOG = {
  skins: [
    { id: 'porcelain', name: 'Porselen',    base: '#FFF1E6', shad: '#F6CCB4', line: '#DC9E82' },
    { id: 'peach',     name: 'Cerah Peach', base: '#FFE5D1', shad: '#F2B999', line: '#D7906E' },
    { id: 'warm',      name: 'Krem Hangat', base: '#FAD5BA', shad: '#E4A680', line: '#C67E59' },
    { id: 'tan',       name: 'Sawo Manis',  base: '#E7B692', shad: '#C98D65', line: '#A86C46' }
  ],
  headStyles: [
    { id: 'hair_comma',     name: 'Fluffy Comma',   icon: '👦', hijab: false, defaultGender: 'male' },
    { id: 'hair_side',      name: 'Rapi Samping',   icon: '👦', hijab: false, defaultGender: 'male' },
    { id: 'hair_spiky',     name: 'Spike Santai',   icon: '👦', hijab: false, defaultGender: 'male' },
    { id: 'hair_curly',     name: 'Ikal Lembut',    icon: '🧑', hijab: false, defaultGender: 'male' },
    { id: 'hair_bob',       name: 'Bob Poni',       icon: '👩', hijab: false, defaultGender: 'female' },
    { id: 'hair_long',      name: 'Panjang Manis',  icon: '👩', hijab: false, defaultGender: 'female' },
    { id: 'hair_bun',       name: 'Twin-Bun Imut',  icon: '👩', hijab: false, defaultGender: 'female' },
    { id: 'hijab_pashmina', name: 'Hijab Pashmina', icon: '🧕', hijab: true,  defaultGender: 'female' },
    { id: 'hijab_syari',    name: 'Hijab Syar\'i',  icon: '🧕', hijab: true,  defaultGender: 'female' },
    { id: 'hijab_ribbon',   name: 'Hijab Pita',     icon: '🧕', hijab: true,  defaultGender: 'female' }
  ],
  hairColors: [
    '#241A16', '#3B261D', '#5C3A28', '#8B5A3C',
    '#1A1D28', '#6B4458', '#A66E4E', '#D4A373'
  ],
  hijabColors: [
    '#EFE0D4', '#F6C8D8', '#E6B8C8', '#F9F5F0',
    '#D7E4D8', '#CFE4F5', '#DDD2EE', '#26232B'
  ],
  niqabColors: [
    { hex: '#242129', name: 'Hitam Elegan' },
    { hex: '#EAD9CB', name: 'Krem Senada' },
    { hex: '#E5B3C3', name: 'Dusty Pink' },
    { hex: '#F7F5F8', name: 'Putih Bersih' }
  ],
  eyeStyles: [
    { id: 'sparkle',   name: '✨ Berbinar' },
    { id: 'round',     name: '🥺 Bulat Imut' },
    { id: 'gentle',    name: '😊 Lembut' },
    { id: 'happy_arc', name: '😆 Senyum Sabit' },
    { id: 'cool',      name: '😎 Kalem' }
  ],
  eyeColors: [
    '#3B2318', '#6E4427', '#1E2433', '#2563EB', '#059669', '#7C3AED'
  ],
  blushStyles: [
    { id: 'anime',  name: '💗 Rona Anime' },
    { id: 'soft',   name: '🌸 Pastel Halus' },
    { id: 'subtle', name: '🤍 Natural' }
  ],
  outfits: [
    { id: 'jacket_couple', name: 'Jaket Couple',   icon: '🧥' },
    { id: 'gamis_date',    name: 'Gamis / Dress',  icon: '👗' },
    { id: 'hoodie',        name: 'Hoodie Cute',    icon: '👕' },
    { id: 'shirt_vest',    name: 'Kemeja & Vest',  icon: '👔' },
    { id: 'winter_coat',   name: 'Coat Dingin',    icon: '🧣' },
    { id: 'halal_suit',    name: 'Jas Halal/Akad', icon: '🤵' },
    { id: 'halal_bride',   name: 'Gaun Pengantin', icon: '👰' },
    { id: 'pajama',        name: 'Piyama Couple',  icon: '🌙' }
  ],
  outfitColors: [
    '#9C6639', '#F3A8BC', '#EAD7C3', '#FFFFFF', '#262936',
    '#334E68', '#84A98C', '#7CC4FA', '#9F1239', '#B8A1D9'
  ],
  accessories: [
    { id: 'none',          name: 'Tanpa',        icon: '✕' },
    { id: 'pin_flower',    name: 'Pin Bunga',    icon: '🌸' },
    { id: 'glasses_round', name: 'Kacamata',     icon: '👓' },
    { id: 'bow_ribbon',    name: 'Pita Manis',   icon: '🎀' },
    { id: 'crown_gold',    name: 'Mahkota',      icon: '👑' },
    { id: 'peci',          name: 'Peci Akad',    icon: '🕌' },
    { id: 'headphone',     name: 'Headphone',    icon: '🎧' },
    { id: 'cat_ears',      name: 'Bando Kucing', icon: '🐱' }
  ]
};

const chibiDataUrlCache = new Map();

function clearChibiRenderCache() {
  chibiDataUrlCache.clear();
}

function adjustChibiHex(hexCol, delta) {
  let h = String(hexCol || '#888888').trim().replace(/^#/, '');
  if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
  if (!/^[0-9a-fA-F]{6}$/.test(h)) h = '888888';
  const r = Math.max(0, Math.min(255, parseInt(h.slice(0, 2), 16) + delta));
  const g = Math.max(0, Math.min(255, parseInt(h.slice(2, 4), 16) + delta));
  const b = Math.max(0, Math.min(255, parseInt(h.slice(4, 6), 16) + delta));
  return '#' + [r, g, b].map(v => v.toString(16).padStart(2, '0')).join('');
}

function getDefaultPartnerChibiConfig(slot, forceGender) {
  const s = window.state?.settings || {};
  const gender = forceGender || (String(slot) === '2' ? (s.Partner2Gender || 'female') : (s.Partner1Gender || 'male'));

  if (gender === 'female') {
    return {
      avatarMode: 'studio',
      skin: 'porcelain',
      headStyle: 'hijab_pashmina',
      hairColor: '#241A16',
      hijabColor: '#EFE0D4',
      niqab: true,
      niqabColor: '#242129',
      eyeStyle: 'sparkle',
      eyeColor: '#3B2318',
      blushStyle: 'anime',
      outfit: 'gamis_date',
      outfitColor: '#F3A8BC',
      accessory: 'pin_flower'
    };
  }
  return {
    avatarMode: 'studio',
    skin: 'peach',
    headStyle: 'hair_comma',
    hairColor: '#241A16',
    hijabColor: '#EFE0D4',
    niqab: false,
    niqabColor: '#242129',
    eyeStyle: 'sparkle',
    eyeColor: '#3B2318',
    blushStyle: 'anime',
    outfit: 'jacket_couple',
    outfitColor: '#9C6639',
    accessory: 'none'
  };
}

function sanitizeChibiConfig(rawObj, slot) {
  const base = getDefaultPartnerChibiConfig(slot);
  if (!rawObj || typeof rawObj !== 'object') return base;
  const cat = window.CHIBI_CATALOG;
  const validHex = (v, fb) => /^#[0-9a-fA-F]{6}$/.test(String(v || '').trim()) ? String(v).trim() : fb;

  return {
    avatarMode: ['studio', 'photo', 'classic'].includes(rawObj.avatarMode) ? rawObj.avatarMode : base.avatarMode,
    skin: cat.skins.some(x => x.id === rawObj.skin) ? rawObj.skin : base.skin,
    headStyle: cat.headStyles.some(x => x.id === rawObj.headStyle) ? rawObj.headStyle : base.headStyle,
    hairColor: validHex(rawObj.hairColor, base.hairColor),
    hijabColor: validHex(rawObj.hijabColor, base.hijabColor),
    niqab: typeof rawObj.niqab === 'boolean' ? rawObj.niqab : base.niqab,
    niqabColor: validHex(rawObj.niqabColor, base.niqabColor),
    eyeStyle: cat.eyeStyles.some(x => x.id === rawObj.eyeStyle) ? rawObj.eyeStyle : base.eyeStyle,
    eyeColor: validHex(rawObj.eyeColor, base.eyeColor),
    blushStyle: cat.blushStyles.some(x => x.id === rawObj.blushStyle) ? rawObj.blushStyle : base.blushStyle,
    outfit: cat.outfits.some(x => x.id === rawObj.outfit) ? rawObj.outfit : base.outfit,
    outfitColor: validHex(rawObj.outfitColor, base.outfitColor),
    accessory: cat.accessories.some(x => x.id === rawObj.accessory) ? rawObj.accessory : base.accessory
  };
}

function getPartnerChibiConfig(slot) {
  const s = window.state?.settings || {};
  const raw = String(slot) === '2' ? s.Partner2ChibiCfg : s.Partner1ChibiCfg;
  if (!raw) return getDefaultPartnerChibiConfig(slot);
  try {
    const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
    return sanitizeChibiConfig(parsed, slot);
  } catch (_) {
    return getDefaultPartnerChibiConfig(slot);
  }
}

function mapThemeToChibiWeather(themeId) {
  const map = {
    real_snow: 'snow',
    winter_aurora: 'snow',
    real_rain: 'rain',
    real_storm: 'storm',
    real_cloudy: 'cloudy',
    real_autumn: 'autumn',
    autumn_maple: 'autumn',
    spring_fairy: 'sakura',
    sakura: 'sakura',
    summer_mermaid: 'mermaid',
    summer_firefly: 'starlight',
    midnight: 'starlight',
    kuromi: 'kuromi',
    berry: 'berry',
    velvet: 'rose_moon',
    crimson: 'rose_moon',
    emerald: 'emerald',
    obsidian: 'gold_luxe'
  };
  return map[themeId] || 'none';
}

function getEffectiveChibiContext(slot, opts = {}) {
  const s = window.state?.settings || {};
  const autoMood = s.ChibiAutoMood !== 'false';
  const autoWeather = s.ChibiAutoWeather !== 'false';

  let mood = opts.mood !== undefined ? opts.mood : '';
  if (!mood && autoMood) {
    mood = String(slot) === '2' ? (s.Mood2 || '💖 Semangat') : (s.Mood1 || '🥰 Bahagia');
  }

  let weather = opts.weather !== undefined ? opts.weather : '';
  if (!weather) {
    if (autoWeather) {
      const tid = typeof getActiveThemeId === 'function' ? getActiveThemeId() : (s.Theme || 'sakura');
      weather = mapThemeToChibiWeather(tid);
    } else {
      weather = 'none';
    }
  }
  return { mood: mood || 'normal', weather: weather || 'none' };
}

// ============================================================================
// CORE KAWAII VECTOR CHIBI CHARACTER BUILDER (240x240 LOCAL COORDINATE SPACE)
// ============================================================================

function buildChibiCharacterParts(uid, cfgInput, mood = '🥰 Bahagia', weather = 'none', poseOpts = {}) {
  const cfg = sanitizeChibiConfig(cfgInput, '1');
  const skinObj = window.CHIBI_CATALOG.skins.find(x => x.id === cfg.skin) || window.CHIBI_CATALOG.skins[1];
  const skBase = skinObj.base;
  const skShad = skinObj.shad;
  const skLine = skinObj.line;

  const hairC = cfg.hairColor;
  const hairHi = adjustChibiHex(hairC, 50);
  const hairDk = adjustChibiHex(hairC, -24);

  const hijabC = cfg.hijabColor;
  const hijabHi = adjustChibiHex(hijabC, 22);
  const hijabDk = adjustChibiHex(hijabC, -34);

  const outC = cfg.outfitColor;
  const outHi = adjustChibiHex(outC, 30);
  const outDk = adjustChibiHex(outC, -38);

  const eyeC = cfg.eyeColor;
  const eyeHi = adjustChibiHex(eyeC, 58);
  const eyeDk = adjustChibiHex(eyeC, -25);

  const niqabOn = Boolean(cfg.niqab);
  const niqabC = cfg.niqabColor;
  const niqabHi = adjustChibiHex(niqabC, 34);
  const niqabDk = adjustChibiHex(niqabC, -18);

  const hs = cfg.headStyle;
  const isHijab = hs.startsWith('hijab_');
  const outfit = cfg.outfit;
  const acc = cfg.accessory;
  const tilt = Number(poseOpts.tilt) || 0;
  const forceAffection = Boolean(poseOpts.affection);

  const defs = `
    <radialGradient id="sk_${uid}" cx="46%" cy="38%" r="60%">
      <stop offset="0%" stop-color="${skBase}"/>
      <stop offset="76%" stop-color="${skBase}"/>
      <stop offset="100%" stop-color="${skShad}"/>
    </radialGradient>
    <linearGradient id="hr_${uid}" x1="0%" y1="0%" x2="16%" y2="100%">
      <stop offset="0%" stop-color="${hairHi}"/>
      <stop offset="46%" stop-color="${hairC}"/>
      <stop offset="100%" stop-color="${hairDk}"/>
    </linearGradient>
    <linearGradient id="hj_${uid}" x1="0%" y1="0%" x2="18%" y2="100%">
      <stop offset="0%" stop-color="${hijabHi}"/>
      <stop offset="56%" stop-color="${hijabC}"/>
      <stop offset="100%" stop-color="${hijabDk}"/>
    </linearGradient>
    <linearGradient id="ot_${uid}" x1="0%" y1="0%" x2="15%" y2="100%">
      <stop offset="0%" stop-color="${outHi}"/>
      <stop offset="56%" stop-color="${outC}"/>
      <stop offset="100%" stop-color="${outDk}"/>
    </linearGradient>
    <radialGradient id="bl_${uid}" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FF6B9D" stop-opacity="${cfg.blushStyle === 'subtle' ? '0.36' : '0.68'}"/>
      <stop offset="100%" stop-color="#FF6B9D" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ey_${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${eyeDk}"/>
      <stop offset="54%" stop-color="${eyeC}"/>
      <stop offset="100%" stop-color="${eyeHi}"/>
    </linearGradient>
  `;

  // 1. Back Hair / Hijab / Bridal Veil Layer
  let backLayer = '';
  if (outfit === 'halal_bride') {
    backLayer += `<path d="M56 76 C42 126 44 182 58 214 L182 214 C196 182 198 126 184 76 Z" fill="#FFFFFF" fill-opacity="0.58" stroke="#E2E8F0" stroke-width="1.6"/>`;
  }
  if (hs === 'hair_long') {
    backLayer += `<path d="M65 94 C55 134 57 182 72 206 C88 198 98 194 120 194 C142 194 152 198 168 206 C183 182 185 134 175 94 Z" fill="url(#hr_${uid})" stroke="${hairDk}" stroke-width="2.2"/>`;
  } else if (hs === 'hair_bob') {
    backLayer += `<path d="M64 94 C58 122 62 146 76 156 L164 156 C178 146 182 122 176 94 Z" fill="url(#hr_${uid})" stroke="${hairDk}" stroke-width="2.2"/>`;
  } else if (hs === 'hair_bun') {
    backLayer += `
      <circle cx="67" cy="62" r="20" fill="url(#hr_${uid})" stroke="${hairDk}" stroke-width="2.2"/>
      <circle cx="173" cy="62" r="20" fill="url(#hr_${uid})" stroke="${hairDk}" stroke-width="2.2"/>
      <circle cx="62" cy="56" r="5.5" fill="${hairHi}" opacity="0.48"/>
      <circle cx="168" cy="56" r="5.5" fill="${hairHi}" opacity="0.48"/>
    `;
  } else if (hs === 'hair_curly') {
    backLayer += `
      <circle cx="66" cy="90" r="16" fill="url(#hr_${uid})" stroke="${hairDk}" stroke-width="2"/>
      <circle cx="174" cy="90" r="16" fill="url(#hr_${uid})" stroke="${hairDk}" stroke-width="2"/>
      <circle cx="68" cy="114" r="14" fill="url(#hr_${uid})" stroke="${hairDk}" stroke-width="2"/>
      <circle cx="172" cy="114" r="14" fill="url(#hr_${uid})" stroke="${hairDk}" stroke-width="2"/>
    `;
  } else if (isHijab) {
    backLayer += `<path d="M63 96 C56 134 60 174 72 198 L168 198 C180 174 184 134 177 96 Z" fill="url(#hj_${uid})" stroke="${hijabDk}" stroke-width="2.1"/>`;
  }

  // 2. Petite Cute Chibi Torso & Outfit
  const neck = `<rect x="110" y="140" width="20" height="16" rx="8" fill="${skShad}"/>`;
  let bodySvg = '';

  if (outfit === 'jacket_couple') {
    bodySvg = `
      <path d="M86 153 C96 147 144 147 154 153 L160 218 L80 218 Z" fill="#FFF8F0" stroke="#D8C3AE" stroke-width="2"/>
      <path d="M86 152 C74 158 68 176 66 218 L104 218 L106 153 Z" fill="url(#ot_${uid})" stroke="${outDk}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M154 152 C166 158 172 176 174 218 L136 218 L134 153 Z" fill="url(#ot_${uid})" stroke="${outDk}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M98 148 L86 165 L105 172 L107 152 Z" fill="${outHi}" stroke="${outDk}" stroke-width="1.7" stroke-linejoin="round"/>
      <path d="M142 148 L154 165 L135 172 L133 152 Z" fill="${outHi}" stroke="${outDk}" stroke-width="1.7" stroke-linejoin="round"/>
      <path d="M146 181 C146 178 150 177 152 180 C154 177 158 178 158 181 C158 185 152 189 152 189 C152 189 146 185 146 181 Z" fill="#FF6B9D"/>
    `;
  } else if (outfit === 'gamis_date') {
    bodySvg = `
      <path d="M84 153 C95 147 145 147 156 153 C168 164 175 190 177 218 L63 218 C65 190 72 164 84 153 Z" fill="url(#ot_${uid})" stroke="${outDk}" stroke-width="2.2"/>
      <path d="M98 160 Q120 170 142 160" fill="none" stroke="${outHi}" stroke-width="2" stroke-linecap="round"/>
      <path d="M106 172 L100 216 M134 172 L140 216" stroke="${outDk}" stroke-opacity="0.32" stroke-width="1.7" stroke-linecap="round"/>
      <path d="M120 168 L111 162 L111 174 Z M120 168 L129 162 L129 174 Z" fill="#FFF5F8" stroke="${outDk}" stroke-width="1.3"/>
      <circle cx="120" cy="168" r="3.2" fill="#FFE4EE" stroke="${outDk}" stroke-width="1.2"/>
    `;
  } else if (outfit === 'hoodie') {
    bodySvg = `
      <path d="M78 150 C92 142 148 142 162 150 C166 156 158 163 148 162 L92 162 C82 163 74 156 78 150 Z" fill="${outHi}" stroke="${outDk}" stroke-width="2"/>
      <path d="M83 154 C95 148 145 148 157 154 C168 165 173 190 174 218 L66 218 C67 190 72 165 83 154 Z" fill="url(#ot_${uid})" stroke="${outDk}" stroke-width="2.2"/>
      <path d="M94 192 L146 192 L152 215 L88 215 Z" fill="${outDk}" fill-opacity="0.2" stroke="${outDk}" stroke-width="1.5" stroke-linejoin="round"/>
      <line x1="111" y1="158" x2="109" y2="180" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>
      <line x1="129" y1="158" x2="131" y2="180" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>
    `;
  } else if (outfit === 'shirt_vest') {
    bodySvg = `
      <path d="M82 153 C94 147 146 147 158 153 C168 163 173 188 174 218 L66 218 C67 188 72 163 82 153 Z" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
      <path d="M87 153 L106 153 L120 175 L134 153 L153 153 L162 218 L78 218 Z" fill="url(#ot_${uid})" stroke="${outDk}" stroke-width="2.1" stroke-linejoin="round"/>
      <polygon points="107,149 120,164 112,170" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.4"/>
      <polygon points="133,149 120,164 128,170" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.4"/>
    `;
  } else if (outfit === 'winter_coat') {
    bodySvg = `
      <path d="M82 154 C94 148 146 148 158 154 C170 165 176 190 177 218 L63 218 C64 190 70 165 82 154 Z" fill="url(#ot_${uid})" stroke="${outDk}" stroke-width="2.2"/>
      <path d="M82 152 C88 143 106 145 120 156 C134 145 152 143 158 152 C162 160 150 168 136 165 L120 172 L104 165 C90 168 78 160 82 152 Z" fill="#FFFDF9" stroke="#CBD5E1" stroke-width="1.8"/>
      <circle cx="112" cy="182" r="3" fill="${outDk}"/><circle cx="128" cy="182" r="3" fill="${outDk}"/>
      <circle cx="112" cy="198" r="3" fill="${outDk}"/><circle cx="128" cy="198" r="3" fill="${outDk}"/>
    `;
  } else if (outfit === 'halal_suit') {
    bodySvg = `
      <path d="M82 153 C94 147 146 147 158 153 C169 163 174 188 175 218 L65 218 C66 188 71 163 82 153 Z" fill="url(#ot_${uid})" stroke="${outDk}" stroke-width="2.2"/>
      <polygon points="105,150 120,192 135,150" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.4"/>
      <path d="M105 150 L93 173 L120 194 Z M135 150 L147 173 L120 194 Z" fill="${outHi}" stroke="${outDk}" stroke-width="1.7"/>
      <path d="M120 159 L111 154 L111 164 Z M120 159 L129 154 L129 164 Z" fill="#E11D48"/>
      <circle cx="120" cy="159" r="2.8" fill="#FDA4AF"/>
      <circle cx="146" cy="177" r="4.8" fill="#FDA4AF" stroke="#E11D48" stroke-width="1.2"/>
    `;
  } else if (outfit === 'halal_bride') {
    bodySvg = `
      <path d="M82 153 C94 147 146 147 158 153 C171 165 178 190 180 218 L60 218 C62 190 69 165 82 153 Z" fill="url(#ot_${uid})" stroke="#CBD5E1" stroke-width="2.2"/>
      <path d="M92 162 Q106 172 120 162 Q134 172 148 162" fill="none" stroke="#FDE68A" stroke-width="2" stroke-linecap="round"/>
      <circle cx="104" cy="158" r="2.6" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1"/>
      <circle cx="112" cy="161" r="2.8" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1"/>
      <circle cx="120" cy="162" r="3.4" fill="#FEF08A" stroke="#F59E0B" stroke-width="1"/>
      <circle cx="128" cy="161" r="2.8" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1"/>
      <circle cx="136" cy="158" r="2.6" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1"/>
    `;
  } else {
    bodySvg = `
      <path d="M83 153 C95 147 145 147 157 153 C168 164 173 190 174 218 L66 218 C67 190 72 164 83 153 Z" fill="url(#ot_${uid})" stroke="${outDk}" stroke-width="2.2"/>
      <line x1="120" y1="162" x2="120" y2="218" stroke="#FFFFFF" stroke-opacity="0.7" stroke-width="2"/>
      <path d="M104 150 L94 166 L120 164 Z M136 150 L146 166 L120 164 Z" fill="${outHi}" stroke="#FFFFFF" stroke-width="1.5"/>
      <circle cx="120" cy="176" r="2.5" fill="#FFFFFF"/><circle cx="120" cy="192" r="2.5" fill="#FFFFFF"/>
      <polygon points="142,179 143.5,183 148,183.5 144.5,186 145.5,190 142,187.5 138.5,190 139.5,186 136,183.5 140.5,183" fill="#FEF08A"/>
    `;
  }

  // Hijab chest drape
  let hijabDrape = '';
  if (isHijab) {
    if (hs === 'hijab_syari') {
      hijabDrape = `
        <path d="M73 138 C68 168 77 198 120 202 C163 198 172 168 167 138 C151 149 89 149 73 138 Z" fill="url(#hj_${uid})" stroke="${hijabDk}" stroke-width="2"/>
        <path d="M92 164 Q120 177 148 164" fill="none" stroke="${hijabDk}" stroke-opacity="0.36" stroke-width="1.7" stroke-linecap="round"/>
      `;
    } else if (hs === 'hijab_ribbon') {
      hijabDrape = `
        <path d="M78 138 C78 160 94 173 120 174 C146 173 162 160 162 138 C146 147 94 147 78 138 Z" fill="url(#hj_${uid})" stroke="${hijabDk}" stroke-width="2"/>
        <path d="M120 158 L106 150 L108 165 Z M120 158 L134 150 L132 165 Z" fill="#FFE4EE" stroke="${hijabDk}" stroke-width="1.4"/>
        <circle cx="120" cy="158" r="4" fill="#F9A8D4" stroke="${hijabDk}" stroke-width="1.2"/>
      `;
    } else {
      hijabDrape = `
        <path d="M78 138 C78 159 94 172 120 173 C146 172 162 159 162 138 C146 147 94 147 78 138 Z" fill="url(#hj_${uid})" stroke="${hijabDk}" stroke-width="2"/>
        <path d="M137 148 C143 166 147 183 141 196 L156 192 C160 177 158 156 152 143 Z" fill="${hijabC}" stroke="${hijabDk}" stroke-width="1.8"/>
      `;
    }
  }

  // 3. Kawaii Big Squishy Chibi Head & Ears
  const ears = isHijab ? '' : `
    <ellipse cx="66" cy="109" rx="8.5" ry="10.5" fill="url(#sk_${uid})" stroke="${skLine}" stroke-width="2"/>
    <ellipse cx="174" cy="109" rx="8.5" ry="10.5" fill="url(#sk_${uid})" stroke="${skLine}" stroke-width="2"/>
  `;
  const headBase = `
    ${ears}
    <path d="M70 94 C70 57 91 45 120 45 C149 45 170 57 170 94 C173 125 157 146 120 146 C83 146 67 125 70 94 Z"
          fill="url(#sk_${uid})" stroke="${skLine}" stroke-width="2.2"/>
  `;

  let hijabHood = '';
  if (isHijab) {
    hijabHood = `
      <path d="M76 80 Q120 68 164 80 Q146 56 120 56 Q94 56 76 80 Z" fill="${hijabDk}" opacity="0.52"/>
      <path d="M60 97 C58 51 86 35 120 35 C154 35 182 51 180 97 C179 129 162 150 120 151 C78 150 61 129 60 97 Z
               M75 97 C75 125 90 142 120 142 C150 142 165 125 165 97 C165 75 146 65 120 65 C94 65 75 75 75 97 Z"
            fill="url(#hj_${uid})" fill-rule="evenodd" stroke="${hijabDk}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M84 47 Q120 39 156 47" fill="none" stroke="#FFFFFF" stroke-opacity="0.48" stroke-width="2.6" stroke-linecap="round"/>
    `;
  }

  // 4. Rosy Blush Cheeks
  const blushY = niqabOn ? 114 : 119;
  const blushTicks = cfg.blushStyle === 'anime' ? `
    <line x1="83" y1="${blushY}" x2="86" y2="${blushY - 2}" stroke="#FF5C93" stroke-opacity="0.5" stroke-width="1.6" stroke-linecap="round"/>
    <line x1="88" y1="${blushY + 1}" x2="91" y2="${blushY - 1}" stroke="#FF5C93" stroke-opacity="0.5" stroke-width="1.6" stroke-linecap="round"/>
    <line x1="149" y1="${blushY + 1}" x2="152" y2="${blushY - 1}" stroke="#FF5C93" stroke-opacity="0.5" stroke-width="1.6" stroke-linecap="round"/>
    <line x1="154" y1="${blushY}" x2="157" y2="${blushY - 2}" stroke="#FF5C93" stroke-opacity="0.5" stroke-width="1.6" stroke-linecap="round"/>
  ` : '';
  const blushSvg = `
    <ellipse cx="88" cy="${blushY}" rx="${forceAffection ? 15 : 13}" ry="8" fill="url(#bl_${uid})"/>
    <ellipse cx="152" cy="${blushY}" rx="${forceAffection ? 15 : 13}" ry="8" fill="url(#bl_${uid})"/>
    ${blushTicks}
  `;

  // 5. Expressive Anime Eyes & Eyebrows
  const mStr = String(mood || '');
  const isSleepy = mStr.includes('Ngantuk');
  const isPlead = mStr.includes('Butuh Peluk') || mStr.includes('Kangen');
  const isHappyArc = forceAffection || cfg.eyeStyle === 'happy_arc' || mStr.includes('Santai');
  const isCool = !isPlead && !isSleepy && (cfg.eyeStyle === 'cool' || mStr.includes('Sibuk'));
  const isStarry = mStr.includes('Laper') || mStr.includes('Semangat') || mStr.includes('Bahagia');

  let eyesSvg = '';
  if (isSleepy) {
    eyesSvg = `
      <path d="M83 105 Q95 113 107 105" fill="none" stroke="#362018" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M133 105 Q145 113 157 105" fill="none" stroke="#362018" stroke-width="3.2" stroke-linecap="round"/>
      <line x1="85" y1="108" x2="82" y2="111" stroke="#362018" stroke-width="2" stroke-linecap="round"/>
      <line x1="155" y1="108" x2="158" y2="111" stroke="#362018" stroke-width="2" stroke-linecap="round"/>
      <path d="M86 91 Q96 87 106 91" fill="none" stroke="#4A3026" stroke-width="2" stroke-linecap="round"/>
      <path d="M134 91 Q144 87 154 91" fill="none" stroke="#4A3026" stroke-width="2" stroke-linecap="round"/>
    `;
  } else if (isHappyArc) {
    eyesSvg = `
      <path d="M83 106 Q95 92 107 106" fill="none" stroke="#362018" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M133 106 Q145 92 157 106" fill="none" stroke="#362018" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M85 90 Q96 84 106 89" fill="none" stroke="#4A3026" stroke-width="2" stroke-linecap="round"/>
      <path d="M134 89 Q144 84 155 90" fill="none" stroke="#4A3026" stroke-width="2" stroke-linecap="round"/>
    `;
  } else {
    const ry = isPlead ? 13.6 : (isCool ? 10.2 : (cfg.eyeStyle === 'round' ? 13.0 : 12.2));
    const browL = isPlead ? 'M85 91 Q95 85 106 84' : (isCool ? 'M84 91 L107 93' : 'M85 90 Q96 85 107 88');
    const browR = isPlead ? 'M134 84 Q145 85 155 91' : (isCool ? 'M156 91 L133 93' : 'M133 88 Q144 85 155 90');
    const sparkleDot = (cfg.eyeStyle === 'sparkle' || isStarry || isPlead)
      ? `<circle cx="101" cy="109" r="2.2" fill="#FFFFFF" opacity="0.92"/><circle cx="147" cy="109" r="2.2" fill="#FFFFFF" opacity="0.92"/>`
      : '';
    eyesSvg = `
      <ellipse cx="95.5" cy="104.5" rx="11.5" ry="${ry}" fill="#FFFFFF"/>
      <ellipse cx="96.5" cy="105.5" rx="9.2" ry="${(ry - 1.3).toFixed(1)}" fill="url(#ey_${uid})"/>
      <circle cx="96.5" cy="104.5" r="4.5" fill="#1C100B"/>
      <circle cx="92" cy="100" r="3.8" fill="#FFFFFF"/>
      <path d="M82.5 100.5 C86.5 90.5 104.5 90.5 108.5 100.5" fill="none" stroke="#281710" stroke-width="3.4" stroke-linecap="round"/>

      <ellipse cx="144.5" cy="104.5" rx="11.5" ry="${ry}" fill="#FFFFFF"/>
      <ellipse cx="143.5" cy="105.5" rx="9.2" ry="${(ry - 1.3).toFixed(1)}" fill="url(#ey_${uid})"/>
      <circle cx="143.5" cy="104.5" r="4.5" fill="#1C100B"/>
      <circle cx="139" cy="100" r="3.8" fill="#FFFFFF"/>
      <path d="M131.5 100.5 C135.5 90.5 153.5 90.5 157.5 100.5" fill="none" stroke="#281710" stroke-width="3.4" stroke-linecap="round"/>
      ${sparkleDot}
      <path d="${browL}" fill="none" stroke="#4A3026" stroke-width="2.1" stroke-linecap="round"/>
      <path d="${browR}" fill="none" stroke="#4A3026" stroke-width="2.1" stroke-linecap="round"/>
    `;
  }

  // 6. Mouth OR Niqab / Cadar Layer
  let mouthOrNiqab = '';
  if (niqabOn) {
    mouthOrNiqab = `
      <path d="M73 113 Q120 121 167 113 C166 136 150 153 120 155 C90 153 74 136 73 113 Z"
            fill="${niqabC}" stroke="${niqabDk}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M78 115 Q120 123 162 115" fill="none" stroke="${niqabHi}" stroke-opacity="0.55" stroke-width="1.7" stroke-linecap="round"/>
      <path d="M114 130 Q120 145 126 130" fill="none" stroke="${niqabHi}" stroke-opacity="0.24" stroke-width="1.5" stroke-linecap="round"/>
    `;
  } else {
    let mouthPath = `<path d="M112 124 Q120 131 128 124" fill="none" stroke="#7A2E2E" stroke-width="2.3" stroke-linecap="round"/>`;
    if (mStr.includes('Laper') || mStr.includes('Semangat') || forceAffection) {
      mouthPath = `<path d="M112 123 Q120 135 128 123 Z" fill="#F472B6" stroke="#7A2E2E" stroke-width="1.8" stroke-linejoin="round"/>`;
    } else if (isPlead) {
      mouthPath = `<path d="M114 128 Q120 124 126 128" fill="none" stroke="#7A2E2E" stroke-width="2.1" stroke-linecap="round"/>`;
    } else if (isSleepy) {
      mouthPath = `<circle cx="120" cy="126" r="3.3" fill="#F9A8D4" stroke="#7A2E2E" stroke-width="1.6"/>`;
    }
    mouthOrNiqab = `
      <path d="M119.5 115 Q121.5 117 119.5 118.5" fill="none" stroke="${skLine}" stroke-width="1.8" stroke-linecap="round"/>
      ${mouthPath}
    `;
  }

  // 7. Front Hair Styles
  let frontHair = '';
  if (!isHijab) {
    if (hs === 'hair_side') {
      frontHair = `
        <path d="M67 96 C62 52 88 33 122 33 C154 33 178 52 173 96
                 C168 74 152 62 132 60 C124 76 102 88 72 93 Z"
              fill="url(#hr_${uid})" stroke="${hairDk}" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M84 54 Q116 44 148 54" fill="none" stroke="${hairHi}" stroke-opacity="0.55" stroke-width="3" stroke-linecap="round"/>
      `;
    } else if (hs === 'hair_spiky') {
      frontHair = `
        <path d="M66 96 L58 72 L72 68 L68 46 L90 50 L104 28 L120 44 L138 27 L148 48 L170 44 L166 66 L180 72 L173 96
                 C164 76 150 66 138 74 C130 64 114 64 106 76 C94 66 78 76 66 96 Z"
              fill="url(#hr_${uid})" stroke="${hairDk}" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M90 54 Q120 46 150 54" fill="none" stroke="${hairHi}" stroke-opacity="0.5" stroke-width="3" stroke-linecap="round"/>
      `;
    } else if (hs === 'hair_curly') {
      frontHair = `
        <path d="M66 95 C60 52 88 33 120 33 C152 33 180 52 174 95
                 C164 88 156 74 146 76 C140 88 128 88 120 76 C112 88 100 88 94 76 C84 74 76 88 66 95 Z"
              fill="url(#hr_${uid})" stroke="${hairDk}" stroke-width="2.2" stroke-linejoin="round"/>
        <circle cx="88" cy="48" r="12" fill="url(#hr_${uid})"/><circle cx="120" cy="43" r="13" fill="url(#hr_${uid})"/><circle cx="152" cy="48" r="12" fill="url(#hr_${uid})"/>
        <path d="M84 52 Q120 42 156 52" fill="none" stroke="${hairHi}" stroke-opacity="0.5" stroke-width="3" stroke-linecap="round"/>
      `;
    } else if (hs === 'hair_long' || hs === 'hair_bob' || hs === 'hair_bun') {
      frontHair = `
        <path d="M66 98 C62 52 88 33 120 33 C152 33 178 52 174 98
                 L167 124 C163 104 162 84 156 72 C150 86 142 91 135 76
                 C130 90 110 90 105 76 C98 91 90 86 84 72 C78 84 77 104 73 124 Z"
              fill="url(#hr_${uid})" stroke="${hairDk}" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M84 53 Q104 46 118 51 M124 51 Q142 46 156 53" fill="none" stroke="${hairHi}" stroke-opacity="0.55" stroke-width="3" stroke-linecap="round"/>
      `;
    } else {
      frontHair = `
        <path d="M66 96 C60 53 88 33 120 33 C154 33 180 53 174 96
                 C170 78 158 66 146 64 C150 77 145 89 135 95 C139 81 133 68 122 64
                 C122 79 114 91 103 96 C107 81 104 68 95 64
                 C91 79 81 89 71 94 Z"
              fill="url(#hr_${uid})" stroke="${hairDk}" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M84 54 Q104 46 121 52 M128 52 Q144 48 156 56" fill="none" stroke="${hairHi}" stroke-opacity="0.56" stroke-width="3.2" stroke-linecap="round"/>
      `;
    }
  }

  // 8. Permanent Accessories (Konsep A)
  let accSvg = '';
  const needBusyGlasses = mStr.includes('Sibuk') && acc !== 'glasses_round';
  if (acc === 'glasses_round' || needBusyGlasses) {
    accSvg += `
      <g stroke="#5C4033" stroke-width="2.2" fill="rgba(255,255,255,0.16)">
        <circle cx="95.5" cy="104.5" r="15"/><circle cx="144.5" cy="104.5" r="15"/>
        <path d="M110.5 104.5 Q120 100 129.5 104.5" fill="none"/>
      </g>
    `;
  }
  if (acc === 'pin_flower') {
    accSvg += `
      <g transform="translate(158 68) scale(0.92)">
        <circle cx="0" cy="-7" r="6" fill="#FBCFE8" stroke="#EC4899" stroke-width="1"/>
        <circle cx="6.8" cy="-2" r="6" fill="#F9A8D4" stroke="#EC4899" stroke-width="1"/>
        <circle cx="4.2" cy="5.8" r="6" fill="#FBCFE8" stroke="#EC4899" stroke-width="1"/>
        <circle cx="-4.2" cy="5.8" r="6" fill="#F9A8D4" stroke="#EC4899" stroke-width="1"/>
        <circle cx="-6.8" cy="-2" r="6" fill="#FBCFE8" stroke="#EC4899" stroke-width="1"/>
        <circle cx="0" cy="0" r="3.5" fill="#FDE047"/>
      </g>
    `;
  } else if (acc === 'bow_ribbon') {
    accSvg += `
      <g transform="translate(120 35)">
        <path d="M0 0 L-20 -11 C-24 -3 -24 6 -19 11 Z M0 0 L20 -11 C24 -3 24 6 19 11 Z" fill="#FB7185" stroke="#BE123C" stroke-width="1.6"/>
        <circle cx="0" cy="0" r="5.5" fill="#FFE4E6" stroke="#BE123C" stroke-width="1.4"/>
      </g>
    `;
  } else if (acc === 'crown_gold') {
    accSvg += `
      <g transform="translate(120 31)">
        <polygon points="-22,8 -18,-10 -8,0 0,-15 8,0 18,-10 22,8" fill="#FDE047" stroke="#B45309" stroke-width="1.8" stroke-linejoin="round"/>
        <circle cx="0" cy="-3" r="2.8" fill="#FB7185"/><circle cx="-12" cy="1" r="2" fill="#38BDF8"/><circle cx="12" cy="1" r="2" fill="#38BDF8"/>
      </g>
    `;
  } else if (acc === 'peci') {
    accSvg += `
      <path d="M74 56 C76 32 164 32 166 56 Q120 50 74 56 Z" fill="#1E293B" stroke="#0F172A" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M84 48 Q120 43 156 48" fill="none" stroke="#F59E0B" stroke-opacity="0.65" stroke-width="1.6"/>
    `;
  } else if (acc === 'headphone') {
    accSvg += `
      <path d="M62 102 C60 44 180 44 178 102" fill="none" stroke="#475569" stroke-width="5" stroke-linecap="round"/>
      <rect x="53" y="92" width="14" height="28" rx="7" fill="#F472B6" stroke="#9D174D" stroke-width="1.8"/>
      <rect x="173" y="92" width="14" height="28" rx="7" fill="#F472B6" stroke="#9D174D" stroke-width="1.8"/>
    `;
  } else if (acc === 'cat_ears') {
    accSvg += `
      <polygon points="72,54 80,24 98,42" fill="#334155" stroke="#1E293B" stroke-width="2" stroke-linejoin="round"/>
      <polygon points="77,49 82,31 93,42" fill="#F9A8D4"/>
      <polygon points="168,54 160,24 142,42" fill="#334155" stroke="#1E293B" stroke-width="2" stroke-linejoin="round"/>
      <polygon points="163,49 158,31 147,42" fill="#F9A8D4"/>
    `;
  }

  // 9. Auto-Reactive Weather & Theme Gear (Konsep B — All 18 Themes!)
  let weatherBack = '';
  let weatherFront = '';
  if (weather === 'snow') {
    weatherFront = `
      <path d="M80 141 Q120 157 160 141 C163 149 158 158 150 160 Q120 170 90 160 C82 158 77 149 80 141 Z" fill="#F43F5E" stroke="#9F1239" stroke-width="2"/>
      <path d="M133 154 L142 190 L157 186 L146 150 Z" fill="#FB7185" stroke="#9F1239" stroke-width="1.8" stroke-linejoin="round"/>
      <line x1="98" y1="146" x2="98" y2="161" stroke="#FFE4E6" stroke-opacity="0.6" stroke-width="2.4"/>
      <line x1="120" y1="149" x2="120" y2="164" stroke="#FFE4E6" stroke-opacity="0.6" stroke-width="2.4"/>
      <circle cx="54" cy="56" r="3.2" fill="#BAE6FD"/><circle cx="186" cy="48" r="2.8" fill="#E0F2FE"/>
    `;
  } else if (weather === 'rain' || weather === 'storm') {
    const uFill = weather === 'storm' ? '#6366F1' : '#BAE6FD';
    const uStroke = weather === 'storm' ? '#312E81' : '#0284C7';
    const boltBadge = weather === 'storm'
      ? `<polygon points="188,62 180,75 187,75 182,88 194,73 187,73" fill="#FDE047" stroke="#CA8A04" stroke-width="1"/>`
      : '';
    weatherBack = `<line x1="165" y1="30" x2="154" y2="196" stroke="#64748B" stroke-width="3.4" stroke-linecap="round"/>`;
    weatherFront = `
      <path d="M46 44 C58 5 184 5 202 50 Q172 42 148 48 Q122 40 96 46 Q70 38 46 44 Z"
            fill="${uFill}" fill-opacity="0.74" stroke="${uStroke}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M74 24 Q124 11 174 26" fill="none" stroke="#FFFFFF" stroke-opacity="0.75" stroke-width="2.8" stroke-linecap="round"/>
      <circle cx="48" cy="68" r="2.6" fill="#7DD3FC"/><circle cx="192" cy="64" r="2.4" fill="#7DD3FC"/>
      ${boltBadge}
    `;
  } else if (weather === 'cloudy') {
    weatherFront = `
      <g transform="translate(178 44)">
        <circle cx="8" cy="-4" r="8" fill="#FDE047" opacity="0.9"/>
        <circle cx="-8" cy="4" r="8" fill="#FFFFFF"/><circle cx="2" cy="1" r="10" fill="#FFFFFF"/><circle cx="12" cy="5" r="7.5" fill="#FFFFFF"/>
        <rect x="-10" y="3" width="24" height="9" rx="4.5" fill="#FFFFFF"/>
      </g>
    `;
  } else if (weather === 'autumn') {
    weatherFront = `
      <path d="M82 142 Q120 156 158 142 C160 149 156 156 148 158 Q120 166 92 158 C84 156 80 149 82 142 Z" fill="#D97706" stroke="#78350F" stroke-width="1.8"/>
      <g transform="translate(148 42) rotate(18)">
        <circle cx="0" cy="-4.5" r="4.5" fill="#84CC16"/><circle cx="4.5" cy="0" r="4.5" fill="#65A30D"/>
        <circle cx="0" cy="4.5" r="4.5" fill="#84CC16"/><circle cx="-4.5" cy="0" r="4.5" fill="#65A30D"/>
      </g>
      <ellipse cx="62" cy="54" rx="6" ry="3.2" transform="rotate(-28 62 54)" fill="#EA580C"/>
    `;
  } else if (weather === 'sakura') {
    weatherFront = `
      <ellipse cx="92" cy="41" rx="6.5" ry="3.5" transform="rotate(-22 92 41)" fill="#F9A8D4"/>
      <ellipse cx="56" cy="76" rx="5.5" ry="3" transform="rotate(32 56 76)" fill="#FBCFE8"/>
      <ellipse cx="184" cy="64" rx="5.5" ry="3" transform="rotate(-35 184 64)" fill="#F472B6"/>
    `;
  } else if (weather === 'mermaid') {
    weatherFront = `
      <g transform="translate(120 45)">
        <rect x="-28" y="-8" width="24" height="14" rx="7" fill="#0284C7" fill-opacity="0.82" stroke="#FFFFFF" stroke-width="1.6"/>
        <rect x="4" y="-8" width="24" height="14" rx="7" fill="#0284C7" fill-opacity="0.82" stroke="#FFFFFF" stroke-width="1.6"/>
        <line x1="-4" y1="-2" x2="4" y2="-2" stroke="#FFFFFF" stroke-width="2"/>
      </g>
      <circle cx="182" cy="58" r="6" fill="#E0F2FE" fill-opacity="0.75" stroke="#38BDF8" stroke-width="1.2"/>
      <circle cx="56" cy="66" r="4.2" fill="#FFE4E6" fill-opacity="0.8" stroke="#FB7185" stroke-width="1"/>
    `;
  } else if (weather === 'starlight' || weather === 'gold_luxe') {
    weatherFront = `
      <circle cx="56" cy="54" r="6" fill="#FBBF24" opacity="0.26"/><circle cx="56" cy="54" r="2.6" fill="#FEF08A"/>
      <circle cx="184" cy="48" r="7" fill="#FBBF24" opacity="0.28"/><circle cx="184" cy="48" r="3" fill="#FEF08A"/>
      <polygon points="178,76 180,81 185,82 181,85 182,90 178,87 174,90 175,85 171,82 176,81" fill="#FDE047"/>
    `;
  } else if (weather === 'kuromi') {
    weatherFront = `
      <g transform="translate(82 42) rotate(-16) scale(0.75)">
        <path d="M0 0 L-16 -10 L-16 10 Z M0 0 L16 -10 L16 10 Z" fill="#FF7EB6" stroke="#6B1743" stroke-width="1.8"/>
        <circle cx="0" cy="0" r="4.5" fill="#FFC2DC"/>
      </g>
    `;
  } else if (weather === 'berry') {
    weatherFront = `
      <g transform="translate(84 43) rotate(-18) scale(0.72)">
        <path d="M-10 -3 C-10 -11 10 -11 10 -3 C10 6 4 14 0 16 C-4 14 -10 6 -10 -3 Z" fill="#FF6B9D" stroke="#9D174D" stroke-width="1.6"/>
        <path d="M-6 -10 L0 -5 L6 -10 Z" fill="#34D399"/>
      </g>
    `;
  } else if (weather === 'rose_moon') {
    weatherFront = `<path d="M174 38 A10 10 0 1 0 184 52 A7.5 7.5 0 1 1 174 38 Z" fill="#F3B89A"/>`;
  } else if (weather === 'emerald') {
    weatherFront = `<ellipse cx="86" cy="42" rx="8" ry="3.8" transform="rotate(-26 86 42)" fill="#34D399"/><circle cx="180" cy="54" r="2.8" fill="#FDE68A"/>`;
  }

  // 10. Cute Chibi Hands & Reactive Mood Props (Konsep B)
  let propSvg = '';
  if (mStr.includes('Santai')) {
    propSvg = `
      <g transform="translate(120 188)">
        <rect x="-12" y="-9" width="22" height="20" rx="5" fill="#FFFBEB" stroke="#92400E" stroke-width="1.9"/>
        <path d="M10 -4 C16 -4 16 6 10 6" fill="none" stroke="#92400E" stroke-width="1.9"/>
        <path d="M-4 -14 Q-1 -20 -4 -25 M4 -13 Q7 -19 4 -24" fill="none" stroke="#FFFFFF" stroke-opacity="0.85" stroke-width="2" stroke-linecap="round"/>
        <circle cx="-13" cy="2" r="7" fill="url(#sk_${uid})" stroke="${skLine}" stroke-width="1.7"/>
        <circle cx="13" cy="2" r="7" fill="url(#sk_${uid})" stroke="${skLine}" stroke-width="1.7"/>
      </g>
    `;
  } else if (mStr.includes('Kangen')) {
    propSvg = `
      <g transform="translate(120 188) rotate(-7)">
        <rect x="-16" y="-11" width="32" height="21" rx="4" fill="#FFF1F2" stroke="#E11D48" stroke-width="1.8"/>
        <polyline points="-15,-10 0,3 15,-10" fill="none" stroke="#FB7185" stroke-width="1.7"/>
        <circle cx="0" cy="1" r="3.8" fill="#F43F5E"/>
        <circle cx="-16" cy="3" r="6.8" fill="url(#sk_${uid})" stroke="${skLine}" stroke-width="1.7"/>
        <circle cx="16" cy="3" r="6.8" fill="url(#sk_${uid})" stroke="${skLine}" stroke-width="1.7"/>
      </g>
    `;
  } else if (mStr.includes('Laper')) {
    propSvg = `
      <g transform="translate(120 190)">
        <path d="M-18 -4 L18 -4 C16 10 10 15 0 15 C-10 15 -16 10 -18 -4 Z" fill="#EF4444" stroke="#991B1B" stroke-width="1.8"/>
        <ellipse cx="0" cy="-4" rx="16" ry="4.5" fill="#FEF3C7" stroke="#D97706" stroke-width="1.4"/>
        <circle cx="-17" cy="2" r="6.8" fill="url(#sk_${uid})" stroke="${skLine}" stroke-width="1.7"/>
        <circle cx="17" cy="2" r="6.8" fill="url(#sk_${uid})" stroke="${skLine}" stroke-width="1.7"/>
      </g>
    `;
  } else if (mStr.includes('Butuh Peluk')) {
    propSvg = `
      <circle cx="78" cy="176" r="8.5" fill="url(#sk_${uid})" stroke="${skLine}" stroke-width="1.9"/>
      <circle cx="162" cy="176" r="8.5" fill="url(#sk_${uid})" stroke="${skLine}" stroke-width="1.9"/>
    `;
  } else if (mStr.includes('Semangat')) {
    propSvg = `
      <circle cx="88" cy="175" r="8" fill="url(#sk_${uid})" stroke="${skLine}" stroke-width="1.9"/>
      <circle cx="152" cy="175" r="8" fill="url(#sk_${uid})" stroke="${skLine}" stroke-width="1.9"/>
      <polygon points="56,82 58.5,88 65,88.5 60,92.5 61.5,99 56,95.5 50.5,99 52,92.5 47,88.5 53.5,88" fill="#FDE047"/>
    `;
  } else if (mStr.includes('Ngantuk')) {
    propSvg = `
      <circle cx="152" cy="118" r="9.5" fill="#E0F2FE" fill-opacity="0.72" stroke="#38BDF8" stroke-width="1.4"/>
      <text x="172" y="64" font-family="sans-serif" font-weight="800" font-size="15" fill="#818CF8">z</text>
      <text x="184" y="48" font-family="sans-serif" font-weight="800" font-size="19" fill="#6366F1">Z</text>
    `;
  } else if (mStr.includes('Sibuk')) {
    propSvg = `
      <g transform="translate(120 190)">
        <rect x="-15" y="-11" width="30" height="22" rx="4" fill="#E2E8F0" stroke="#475569" stroke-width="1.8"/>
        <circle cx="0" cy="0" r="3.2" fill="#38BDF8"/>
      </g>
    `;
  } else if (mStr.includes('Bahagia') && !poseOpts.hideSoloHeart) {
    propSvg = `
      <path d="M174 72 C174 67 180 65 183 70 C186 65 192 67 192 72 C192 78 183 84 183 84 C183 84 174 78 174 72 Z" fill="#FF6B9D"/>
    `;
  }

  const group = `
    <g transform="rotate(${tilt} 120 148)">
      ${weatherBack}
      ${backLayer}
      ${neck}
      ${bodySvg}
      ${hijabDrape}
      ${headBase}
      ${hijabHood}
      ${blushSvg}
      ${eyesSvg}
      ${mouthOrNiqab}
      ${frontHair}
      ${accSvg}
      ${weatherFront}
      ${propSvg}
    </g>
  `;
  return { defs, group };
}

function svgToDataUri(svgString) {
  const compact = svgString.replace(/\s+/g, ' ').trim();
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(compact);
}

function renderPartnerChibiDataUrl(slot = '1', opts = {}) {
  const cfg = opts.customCfg ? sanitizeChibiConfig(opts.customCfg, slot) : getPartnerChibiConfig(slot);
  const ctx = getEffectiveChibiContext(slot, opts);
  const cacheKey = `single|${slot}|${JSON.stringify(cfg)}|${ctx.mood}|${ctx.weather}`;

  if (!opts.skipCache && chibiDataUrlCache.has(cacheKey)) {
    return chibiDataUrlCache.get(cacheKey);
  }

  const { defs, group } = buildChibiCharacterParts('s' + slot, cfg, ctx.mood, ctx.weather, {});
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240">
    <defs>
      ${defs}
      <radialGradient id="aura_s${slot}" cx="50%" cy="54%" r="48%">
        <stop offset="0%" stop-color="#F472B6" stop-opacity="0.18"/>
        <stop offset="100%" stop-color="#F472B6" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <circle cx="120" cy="126" r="106" fill="url(#aura_s${slot})"/>
    <ellipse cx="120" cy="218" rx="64" ry="8" fill="#0F172A" fill-opacity="0.10"/>
    ${group}
  </svg>`;

  const uri = svgToDataUri(svg);
  if (!opts.skipCache) {
    if (chibiDataUrlCache.size > 90) chibiDataUrlCache.clear();
    chibiDataUrlCache.set(cacheKey, uri);
  }
  return uri;
}

function renderCoupleDuoChibiDataUrl(poseType = 'normal', opts = {}) {
  const cfg1 = opts.cfg1 ? sanitizeChibiConfig(opts.cfg1, '1') : getPartnerChibiConfig('1');
  const cfg2 = opts.cfg2 ? sanitizeChibiConfig(opts.cfg2, '2') : getPartnerChibiConfig('2');
  const ctx1 = getEffectiveChibiContext('1', opts);
  const ctx2 = getEffectiveChibiContext('2', opts);

  const isIntimate = ['hug', 'kiss', 'miss', 'cheer'].includes(poseType);
  const cacheKey = `duo|${poseType}|${JSON.stringify(cfg1)}|${JSON.stringify(cfg2)}|${ctx1.mood}|${ctx2.mood}|${ctx1.weather}`;

  if (!opts.skipCache && chibiDataUrlCache.has(cacheKey)) {
    return chibiDataUrlCache.get(cacheKey);
  }

  const p1 = buildChibiCharacterParts('d1', cfg1, ctx1.mood, ctx1.weather, {
    tilt: isIntimate ? 7 : 3,
    affection: isIntimate,
    hideSoloHeart: true
  });
  const p2 = buildChibiCharacterParts('d2', cfg2, ctx2.mood, ctx2.weather, {
    tilt: isIntimate ? -7 : -3,
    affection: isIntimate,
    hideSoloHeart: true
  });

  const x1 = isIntimate ? 12 : -2;
  const x2 = isIntimate ? 114 : 128;

  let centerEmblem = `
    <g transform="translate(160 54)">
      <path d="M0 10 C0 1 -13 -1 -13 8 C-13 16 0 24 0 24 C0 24 13 16 13 8 C13 -1 0 1 0 10 Z" fill="#FF6B9D" stroke="#FFFFFF" stroke-width="1.8"/>
    </g>
  `;
  if (poseType === 'kiss') {
    centerEmblem = `
      <g transform="translate(160 46)">
        <path d="M0 12 C0 0 -17 -2 -17 10 C-17 21 0 31 0 31 C0 31 17 21 17 10 C17 -2 0 0 0 12 Z" fill="#F43F5E" stroke="#FFFFFF" stroke-width="2"/>
        <circle cx="-24" cy="18" r="3.5" fill="#F9A8D4"/><circle cx="24" cy="14" r="3.5" fill="#F9A8D4"/>
      </g>
    `;
  } else if (poseType === 'hug') {
    centerEmblem = `
      <g transform="translate(160 44)">
        <path d="M0 13 C0 0 -19 -3 -19 10 C-19 22 0 33 0 33 C0 33 19 22 19 10 C19 -3 0 0 0 13 Z" fill="#EC4899" stroke="#FFF1F2" stroke-width="2.2"/>
        <path d="M-24 22 C-24 18 -30 17 -30 21 C-30 25 -24 28 -24 28 C-24 28 -18 25 -18 21 C-18 17 -24 18 -24 22 Z" fill="#F9A8D4"/>
        <path d="M24 18 C24 14 18 13 18 17 C18 21 24 24 24 24 C24 24 30 21 30 17 C30 13 24 14 24 18 Z" fill="#F9A8D4"/>
      </g>
    `;
  } else if (poseType === 'cheer') {
    centerEmblem = `
      <g transform="translate(160 44)">
        <polygon points="0,-6 4.5,6 17,7 7.5,15 10.5,27 0,20 -10.5,27 -7.5,15 -17,7 -4.5,6" fill="#FDE047" stroke="#D97706" stroke-width="1.8" stroke-linejoin="round"/>
      </g>
    `;
  } else if (poseType === 'miss') {
    centerEmblem = `
      <g transform="translate(160 48) rotate(-6)">
        <rect x="-17" y="-11" width="34" height="22" rx="4" fill="#FFF1F2" stroke="#E11D48" stroke-width="1.8"/>
        <polyline points="-16,-10 0,3 16,-10" fill="none" stroke="#FB7185" stroke-width="1.8"/>
        <circle cx="0" cy="1" r="4" fill="#F43F5E"/>
      </g>
    `;
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240" width="320" height="240">
    <defs>
      ${p1.defs}
      ${p2.defs}
      <radialGradient id="duo_aura" cx="50%" cy="54%" r="48%">
        <stop offset="0%" stop-color="#F472B6" stop-opacity="${isIntimate ? '0.28' : '0.18'}"/>
        <stop offset="100%" stop-color="#F472B6" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <ellipse cx="160" cy="132" rx="142" ry="96" fill="url(#duo_aura)"/>
    <ellipse cx="160" cy="219" rx="112" ry="10" fill="#0F172A" fill-opacity="0.11"/>
    <g transform="translate(${x1} 8) scale(0.95)">${p1.group}</g>
    <g transform="translate(${x2} 8) scale(0.95)">${p2.group}</g>
    ${centerEmblem}
  </svg>`;

  const uri = svgToDataUri(svg);
  if (!opts.skipCache) {
    if (chibiDataUrlCache.size > 90) chibiDataUrlCache.clear();
    chibiDataUrlCache.set(cacheKey, uri);
  }
  return uri;
}

function shouldUseCoupleHomeChibi() {
  const s = window.state?.settings || {};
  if (s.ChibiUseCoupleHome === 'false') return false;
  const c1 = getPartnerChibiConfig('1');
  const c2 = getPartnerChibiConfig('2');
  return c1.avatarMode === 'studio' || c2.avatarMode === 'studio';
}

function getCoupleShareCardChibiUrl(poseType = 'cheer') {
  if (shouldUseCoupleHomeChibi()) {
    return renderCoupleDuoChibiDataUrl(poseType);
  }
  return typeof getChibiUrlForDigit === 'function' ? getChibiUrlForDigit('5') : './assets/chibi/chibi-5.png';
}

function refreshAllChibiAvatarsInDOM() {
  clearChibiRenderCache();
  const m1Av = document.getElementById('moodAvatar1');
  const m2Av = document.getElementById('moodAvatar2');
  if (m1Av && typeof getPartnerAvatarUrl === 'function') m1Av.src = getPartnerAvatarUrl('1');
  if (m2Av && typeof getPartnerAvatarUrl === 'function') m2Av.src = getPartnerAvatarUrl('2');

  const setActAv = document.getElementById('settingsActiveAvatar');
  if (setActAv && typeof getCurrentActorSlot === 'function' && typeof getPartnerAvatarUrl === 'function') {
    setActAv.src = getPartnerAvatarUrl(getCurrentActorSlot());
  }
  if (typeof renderLivingChibiBuddy === 'function') {
    renderLivingChibiBuddy(false);
  }
  if (typeof renderSettingsPartnerAvatars === 'function' && !document.getElementById('settingsModal')?.classList.contains('hidden')) {
    renderSettingsPartnerAvatars();
  }
  if (window.state?.currentTab === 'wishlist' && typeof renderWishlistPage === 'function') {
    renderWishlistPage();
  }
  if (window.state?.currentTab === 'places' && typeof renderPlaces === 'function') {
    renderPlaces();
  }
}

// ============================================================================
// INTERACTIVE CHIBI STUDIO MODAL CONTROLLER (#chibiStudioModal)
// ============================================================================

const chibiStudioState = {
  activeSlot: '1',
  activeTab: 'head',
  cfgs: { '1': null, '2': null },
  autoMood: true,
  autoWeather: true,
  useCoupleHome: true,
  simMood: 'auto',
  simWeather: 'auto'
};

function openChibiStudioModal(initialSlot = '1') {
  const s = window.state?.settings || {};
  chibiStudioState.activeSlot = ['1', '2', 'duo'].includes(String(initialSlot)) ? String(initialSlot) : '1';
  chibiStudioState.activeTab = 'head';
  chibiStudioState.cfgs = {
    '1': getPartnerChibiConfig('1'),
    '2': getPartnerChibiConfig('2')
  };
  if (chibiStudioState.activeSlot === '1' || chibiStudioState.activeSlot === '2') {
    if (chibiStudioState.cfgs[chibiStudioState.activeSlot].avatarMode === 'classic') {
      chibiStudioState.cfgs[chibiStudioState.activeSlot].avatarMode = 'studio';
    }
  }
  chibiStudioState.autoMood = s.ChibiAutoMood !== 'false';
  chibiStudioState.autoWeather = s.ChibiAutoWeather !== 'false';
  chibiStudioState.useCoupleHome = s.ChibiUseCoupleHome !== 'false';
  chibiStudioState.simMood = 'auto';
  chibiStudioState.simWeather = 'auto';

  renderChibiStudioModal();
  const m = document.getElementById('chibiStudioModal');
  if (m) {
    m.classList.remove('hidden');
    m.classList.add('flex');
  }
}

function closeChibiStudioModal() {
  const m = document.getElementById('chibiStudioModal');
  if (!m) return;
  m.classList.add('hidden');
  m.classList.remove('flex');
}

function switchChibiStudioSlot(slot) {
  chibiStudioState.activeSlot = slot;
  renderChibiStudioModal();
}

function switchChibiStudioTab(tab) {
  chibiStudioState.activeTab = tab;
  renderChibiStudioControls();
  renderChibiStudioTabPills();
}

function setChibiStudioSimMood(val) {
  chibiStudioState.simMood = val;
  renderChibiStudioStage();
}

function setChibiStudioSimWeather(val) {
  chibiStudioState.simWeather = val;
  renderChibiStudioStage();
}

function updateActiveStudioCfg(key, val) {
  const slot = chibiStudioState.activeSlot === '2' ? '2' : '1';
  const cfg = chibiStudioState.cfgs[slot];
  if (!cfg) return;
  cfg[key] = val;
  if (key !== 'avatarMode') cfg.avatarMode = 'studio';
  renderChibiStudioStage();
  renderChibiStudioControls();
}

function applyCoupleChibiPreset(presetId) {
  const c1 = chibiStudioState.cfgs['1'];
  const c2 = chibiStudioState.cfgs['2'];
  c1.avatarMode = 'studio';
  c2.avatarMode = 'studio';

  if (presetId === 'casual') {
    Object.assign(c1, { headStyle: 'hair_comma', hairColor: '#241A16', niqab: false, outfit: 'jacket_couple', outfitColor: '#9C6639', accessory: 'none' });
    Object.assign(c2, { headStyle: 'hijab_pashmina', hijabColor: '#EFE0D4', niqab: true, niqabColor: '#242129', outfit: 'gamis_date', outfitColor: '#F3A8BC', accessory: 'pin_flower' });
  } else if (presetId === 'halal') {
    Object.assign(c1, { outfit: 'halal_suit', outfitColor: '#1E293B', accessory: 'peci' });
    Object.assign(c2, { hijabColor: '#F9F5F0', niqabColor: '#F7F5F8', outfit: 'halal_bride', outfitColor: '#FFFFFF', accessory: 'crown_gold' });
  } else if (presetId === 'winter') {
    Object.assign(c1, { outfit: 'winter_coat', outfitColor: '#8B5A3C' });
    Object.assign(c2, { outfit: 'winter_coat', outfitColor: '#E6B8C8' });
  } else if (presetId === 'hoodie') {
    Object.assign(c1, { outfit: 'hoodie', outfitColor: '#84A98C' });
    Object.assign(c2, { outfit: 'hoodie', outfitColor: '#F6C8D8' });
  }
  renderChibiStudioModal();
  if (typeof showToast === 'function') showToast('Preset Couple diterapkan! Cek Pratinjau Berdua 💑');
}

function randomizeActiveChibi() {
  const cat = window.CHIBI_CATALOG;
  const slot = chibiStudioState.activeSlot === '2' ? '2' : '1';
  const cfg = chibiStudioState.cfgs[slot];
  const isFem = slot === '2';
  const poolHeads = cat.headStyles.filter(h => isFem ? (h.hijab || h.defaultGender === 'female') : !h.hijab);
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];

  cfg.avatarMode = 'studio';
  cfg.headStyle = pick(poolHeads).id;
  cfg.hairColor = pick(cat.hairColors);
  cfg.hijabColor = pick(cat.hijabColors);
  cfg.eyeStyle = pick(cat.eyeStyles).id;
  cfg.eyeColor = pick(cat.eyeColors);
  cfg.outfit = pick(cat.outfits).id;
  cfg.outfitColor = pick(cat.outfitColors);
  cfg.accessory = pick(cat.accessories).id;
  renderChibiStudioModal();
}

function renderChibiStudioModal() {
  const s = window.state?.settings || {};
  const p1 = s.Partner1 || 'Aku';
  const p2 = s.Partner2 || 'Kamu';

  const slotBar = document.getElementById('chibiStudioSlotTabs');
  if (slotBar) {
    const items = [
      { id: '1', label: `👨 ${p1}` },
      { id: '2', label: `👩 ${p2}` },
      { id: 'duo', label: '💑 Berdua' }
    ];
    slotBar.innerHTML = items.map(it => `
      <button type="button" onclick="switchChibiStudioSlot('${it.id}')"
        class="flex-1 py-1.5 px-2.5 rounded-xl text-[11px] font-bold transition truncate ${chibiStudioState.activeSlot === it.id ? 'btn-primary shadow-sm' : 'theme-soft text-muted'}">
        ${escapeHtml(it.label)}
      </button>
    `).join('');
  }

  renderChibiStudioStage();
  renderChibiStudioTabPills();
  renderChibiStudioControls();
}

function renderChibiStudioStage() {
  const imgEl = document.getElementById('chibiStudioPreviewImg');
  const tagEl = document.getElementById('chibiStudioStageLabel');
  if (!imgEl) return;

  const s = window.state?.settings || {};
  const moodOpt = chibiStudioState.simMood === 'auto'
    ? (chibiStudioState.autoMood ? undefined : 'normal')
    : chibiStudioState.simMood;
  const weatherOpt = chibiStudioState.simWeather === 'auto'
    ? (chibiStudioState.autoWeather ? undefined : 'none')
    : chibiStudioState.simWeather;

  if (chibiStudioState.activeSlot === 'duo') {
    imgEl.src = renderCoupleDuoChibiDataUrl('hug', {
      cfg1: chibiStudioState.cfgs['1'],
      cfg2: chibiStudioState.cfgs['2'],
      mood: moodOpt,
      weather: weatherOpt,
      skipCache: true
    });
    imgEl.className = 'w-52 h-40 object-contain drop-shadow-md transition-transform duration-200';
    if (tagEl) tagEl.innerText = `💑 ${s.Partner1 || 'Aku'} & ${s.Partner2 || 'Kamu'} • Pose Berdua`;
    return;
  }

  const slot = chibiStudioState.activeSlot;
  const cfg = chibiStudioState.cfgs[slot];
  const pName = slot === '2' ? (s.Partner2 || 'Kamu') : (s.Partner1 || 'Aku');

  if (cfg.avatarMode === 'photo') {
    const customPath = slot === '2' ? s.Partner2Avatar : s.Partner1Avatar;
    const url = (typeof getCachedMediaUrl === 'function' && getCachedMediaUrl(customPath)) || getPartnerDefaultChibiUrl(slot);
    imgEl.src = url;
    imgEl.className = 'w-32 h-32 rounded-full object-cover border-2 border-white shadow-md';
    if (tagEl) tagEl.innerText = `📷 ${pName} • Mode Foto Galeri`;
  } else if (cfg.avatarMode === 'classic') {
    imgEl.src = getPartnerDefaultChibiUrl(slot);
    imgEl.className = 'w-36 h-36 object-contain drop-shadow-md';
    if (tagEl) tagEl.innerText = `🧸 ${pName} • Mode Stiker Klasik`;
  } else {
    imgEl.src = renderPartnerChibiDataUrl(slot, {
      customCfg: cfg,
      mood: moodOpt,
      weather: weatherOpt,
      skipCache: true
    });
    imgEl.className = 'w-40 h-40 object-contain drop-shadow-md transition-transform duration-200';
    if (tagEl) tagEl.innerText = `🎨 ${pName} • Chibi Hybrid Aktif`;
  }
}

function renderChibiStudioTabPills() {
  const bar = document.getElementById('chibiStudioCategoryTabs');
  if (!bar) return;
  const tabs = [
    { id: 'head',   label: '✨ Kepala' },
    { id: 'face',   label: '👀 Wajah' },
    { id: 'outfit', label: '🧥 Baju' },
    { id: 'acc',    label: '🎀 Aksesori' }
  ];
  bar.innerHTML = tabs.map(t => `
    <button type="button" onclick="switchChibiStudioTab('${t.id}')"
      class="flex-1 py-1.5 px-2 rounded-xl text-[10.5px] font-bold transition whitespace-nowrap ${chibiStudioState.activeTab === t.id ? 'theme-badge text-accent border border-pink-400/40' : 'theme-soft text-muted'}">
      ${t.label}
    </button>
  `).join('');
}

function renderChibiStudioControls() {
  const body = document.getElementById('chibiStudioControlsBody');
  if (!body) return;
  const cat = window.CHIBI_CATALOG;

  if (chibiStudioState.activeSlot === 'duo') {
    body.innerHTML = `
      <div class="space-y-3">
        <div class="theme-soft p-3 rounded-2xl space-y-2">
          <p class="text-[11px] font-bold text-strong">💑 Paket Kostum Serasi Couple (1-Ketuk)</p>
          <div class="grid grid-cols-2 gap-2">
            <button type="button" onclick="applyCoupleChibiPreset('casual')" class="chibi-opt-tile">🧥 Casual Signature</button>
            <button type="button" onclick="applyCoupleChibiPreset('halal')" class="chibi-opt-tile">💍 Akad / Halal</button>
            <button type="button" onclick="applyCoupleChibiPreset('winter')" class="chibi-opt-tile">❄️ Winter Date</button>
            <button type="button" onclick="applyCoupleChibiPreset('hoodie')" class="chibi-opt-tile">☕ Cozy Hoodie</button>
          </div>
        </div>
        <div class="theme-soft p-3 rounded-2xl space-y-2">
          <p class="text-[11px] font-bold text-strong">⚡ Perilaku Otomatis Chibi Hybrid (Konsep B)</p>
          <label class="flex items-center justify-between text-[11px] font-semibold text-strong py-1 cursor-pointer">
            <span>😊 Ekspresi &amp; Properti Ikut Mood Aktif</span>
            <input type="checkbox" ${chibiStudioState.autoMood ? 'checked' : ''} onchange="chibiStudioState.autoMood=this.checked; renderChibiStudioStage()" class="w-4 h-4 accent-pink-600">
          </label>
          <label class="flex items-center justify-between text-[11px] font-semibold text-strong py-1 cursor-pointer">
            <span>🧥 Syal / Payung / Aksesori Ikut Cuaca Tema</span>
            <input type="checkbox" ${chibiStudioState.autoWeather ? 'checked' : ''} onchange="chibiStudioState.autoWeather=this.checked; renderChibiStudioStage()" class="w-4 h-4 accent-pink-600">
          </label>
          <label class="flex items-center justify-between text-[11px] font-semibold text-strong py-1 cursor-pointer">
            <span>💑 Tampil Berdua di Love Note &amp; Kartu WA</span>
            <input type="checkbox" ${chibiStudioState.useCoupleHome ? 'checked' : ''} onchange="chibiStudioState.useCoupleHome=this.checked" class="w-4 h-4 accent-pink-600">
          </label>
        </div>
      </div>
    `;
    return;
  }

  const slot = chibiStudioState.activeSlot;
  const cfg = chibiStudioState.cfgs[slot];
  const isHijab = cfg.headStyle.startsWith('hijab_');

  const modeBar = `
    <div class="flex items-center gap-1.5 pb-1">
      <button type="button" onclick="updateActiveStudioCfg('avatarMode','studio')" class="flex-1 py-1.5 rounded-xl text-[10px] font-bold ${cfg.avatarMode === 'studio' ? 'btn-primary' : 'theme-soft text-muted'}">🎨 Chibi Hybrid</button>
      <button type="button" onclick="updateActiveStudioCfg('avatarMode','photo')" class="flex-1 py-1.5 rounded-xl text-[10px] font-bold ${cfg.avatarMode === 'photo' ? 'btn-primary' : 'theme-soft text-muted'}">📷 Foto Galeri</button>
      <button type="button" onclick="updateActiveStudioCfg('avatarMode','classic')" class="flex-1 py-1.5 rounded-xl text-[10px] font-bold ${cfg.avatarMode === 'classic' ? 'btn-primary' : 'theme-soft text-muted'}">🧸 Klasik</button>
      <button type="button" onclick="randomizeActiveChibi()" class="px-2.5 py-1.5 rounded-xl text-[10px] font-bold theme-badge text-accent" title="Acak Gaya">🎲</button>
    </div>
  `;

  if (chibiStudioState.activeTab === 'head') {
    const activeColorList = isHijab ? cat.hijabColors : cat.hairColors;
    const colorKey = isHijab ? 'hijabColor' : 'hairColor';
    const currentHex = cfg[colorKey];

    body.innerHTML = modeBar + `
      <div class="space-y-3">
        <div>
          <p class="text-[10.5px] font-bold text-muted mb-1.5">Gaya Rambut &amp; Hijab</p>
          <div class="grid grid-cols-2 gap-1.5">
            ${cat.headStyles.map(h => `
              <button type="button" onclick="updateActiveStudioCfg('headStyle','${h.id}')"
                class="chibi-opt-tile ${cfg.headStyle === h.id ? 'active' : ''}">
                <span>${h.icon}</span><span class="truncate">${escapeHtml(h.name)}</span>
              </button>
            `).join('')}
          </div>
        </div>

        <div>
          <div class="flex items-center justify-between mb-1.5">
            <p class="text-[10.5px] font-bold text-muted">${isHijab ? 'Warna Hijab' : 'Warna Rambut'}</p>
            <label class="text-[10px] font-bold text-accent flex items-center gap-1 cursor-pointer">
              <span>Pilih Bebas</span>
              <input type="color" value="${currentHex}" oninput="updateActiveStudioCfg('${colorKey}', this.value)" class="w-5 h-5 rounded border-0 cursor-pointer bg-transparent">
            </label>
          </div>
          <div class="flex flex-wrap gap-2">
            ${activeColorList.map(c => `
              <button type="button" onclick="updateActiveStudioCfg('${colorKey}','${c}')"
                class="chibi-color-dot ${currentHex.toLowerCase() === c.toLowerCase() ? 'active' : ''}" style="background:${c}"></button>
            `).join('')}
          </div>
        </div>

        <div class="theme-soft p-2.5 rounded-2xl space-y-2">
          <label class="flex items-center justify-between cursor-pointer">
            <span class="text-[11px] font-bold text-strong">🧕 Pakai Niqab / Cadar</span>
            <input type="checkbox" ${cfg.niqab ? 'checked' : ''} onchange="updateActiveStudioCfg('niqab', this.checked)" class="w-4 h-4 accent-pink-600">
          </label>
          ${cfg.niqab ? `
            <div class="flex items-center gap-2 pt-1">
              <span class="text-[10px] text-muted font-semibold">Warna Cadar:</span>
              ${cat.niqabColors.map(nc => `
                <button type="button" onclick="updateActiveStudioCfg('niqabColor','${nc.hex}')" title="${nc.name}"
                  class="chibi-color-dot ${cfg.niqabColor.toLowerCase() === nc.hex.toLowerCase() ? 'active' : ''}" style="background:${nc.hex}"></button>
              `).join('')}
            </div>
          ` : ''}
        </div>

        <div>
          <p class="text-[10.5px] font-bold text-muted mb-1.5">Warna Kulit</p>
          <div class="grid grid-cols-4 gap-1.5">
            ${cat.skins.map(sk => `
              <button type="button" onclick="updateActiveStudioCfg('skin','${sk.id}')"
                class="chibi-opt-tile flex-col !py-1.5 ${cfg.skin === sk.id ? 'active' : ''}">
                <span class="w-5 h-5 rounded-full border border-black/15" style="background:${sk.base}"></span>
                <span class="text-[9.5px]">${sk.name}</span>
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    `;
    return;
  }

  if (chibiStudioState.activeTab === 'face') {
    body.innerHTML = modeBar + `
      <div class="space-y-3">
        <div>
          <p class="text-[10.5px] font-bold text-muted mb-1.5">Gaya Mata Dasar</p>
          <div class="grid grid-cols-2 gap-1.5">
            ${cat.eyeStyles.map(e => `
              <button type="button" onclick="updateActiveStudioCfg('eyeStyle','${e.id}')"
                class="chibi-opt-tile ${cfg.eyeStyle === e.id ? 'active' : ''}">${e.name}</button>
            `).join('')}
          </div>
        </div>
        <div>
          <p class="text-[10.5px] font-bold text-muted mb-1.5">Warna Iris Mata</p>
          <div class="flex flex-wrap gap-2">
            ${cat.eyeColors.map(c => `
              <button type="button" onclick="updateActiveStudioCfg('eyeColor','${c}')"
                class="chibi-color-dot ${cfg.eyeColor.toLowerCase() === c.toLowerCase() ? 'active' : ''}" style="background:${c}"></button>
            `).join('')}
          </div>
        </div>
        <div>
          <p class="text-[10.5px] font-bold text-muted mb-1.5">Rona Pipi (Blush)</p>
          <div class="grid grid-cols-3 gap-1.5">
            ${cat.blushStyles.map(b => `
              <button type="button" onclick="updateActiveStudioCfg('blushStyle','${b.id}')"
                class="chibi-opt-tile justify-center ${cfg.blushStyle === b.id ? 'active' : ''}">${b.name}</button>
            `).join('')}
          </div>
        </div>
      </div>
    `;
    return;
  }

  if (chibiStudioState.activeTab === 'outfit') {
    body.innerHTML = modeBar + `
      <div class="space-y-3">
        <div>
          <p class="text-[10.5px] font-bold text-muted mb-1.5">Pilih Pakaian Couple</p>
          <div class="grid grid-cols-2 gap-1.5">
            ${cat.outfits.map(o => `
              <button type="button" onclick="updateActiveStudioCfg('outfit','${o.id}')"
                class="chibi-opt-tile ${cfg.outfit === o.id ? 'active' : ''}">
                <span>${o.icon}</span><span class="truncate">${escapeHtml(o.name)}</span>
              </button>
            `).join('')}
          </div>
        </div>
        <div>
          <div class="flex items-center justify-between mb-1.5">
            <p class="text-[10.5px] font-bold text-muted">Warna Pakaian</p>
            <label class="text-[10px] font-bold text-accent flex items-center gap-1 cursor-pointer">
              <span>Warna Bebas</span>
              <input type="color" value="${cfg.outfitColor}" oninput="updateActiveStudioCfg('outfitColor', this.value)" class="w-5 h-5 rounded border-0 cursor-pointer bg-transparent">
            </label>
          </div>
          <div class="flex flex-wrap gap-2">
            ${cat.outfitColors.map(c => `
              <button type="button" onclick="updateActiveStudioCfg('outfitColor','${c}')"
                class="chibi-color-dot ${cfg.outfitColor.toLowerCase() === c.toLowerCase() ? 'active' : ''}" style="background:${c}"></button>
            `).join('')}
          </div>
        </div>
      </div>
    `;
    return;
  }

  body.innerHTML = modeBar + `
    <div class="space-y-3">
      <div>
        <p class="text-[10.5px] font-bold text-muted mb-1.5">Aksesoris Tetap</p>
        <div class="grid grid-cols-2 gap-1.5">
          ${cat.accessories.map(a => `
            <button type="button" onclick="updateActiveStudioCfg('accessory','${a.id}')"
              class="chibi-opt-tile ${cfg.accessory === a.id ? 'active' : ''}">
              <span>${a.icon}</span><span class="truncate">${escapeHtml(a.name)}</span>
            </button>
          `).join('')}
        </div>
      </div>

      <div class="theme-soft p-2.5 rounded-2xl space-y-1.5">
        <p class="text-[10.5px] font-bold text-accent">⚡ Fitur Pintar Chibi Hybrid (Konsep B)</p>
        <label class="flex items-center justify-between text-[10.5px] font-semibold text-strong py-0.5 cursor-pointer">
          <span>😊 Ekspresi &amp; Properti Ikut Mood</span>
          <input type="checkbox" ${chibiStudioState.autoMood ? 'checked' : ''} onchange="chibiStudioState.autoMood=this.checked; renderChibiStudioStage()" class="w-4 h-4 accent-pink-600">
        </label>
        <label class="flex items-center justify-between text-[10.5px] font-semibold text-strong py-0.5 cursor-pointer">
          <span>🧥 Syal / Payung Ikut Cuaca Tema</span>
          <input type="checkbox" ${chibiStudioState.autoWeather ? 'checked' : ''} onchange="chibiStudioState.autoWeather=this.checked; renderChibiStudioStage()" class="w-4 h-4 accent-pink-600">
        </label>
        <label class="flex items-center justify-between text-[10.5px] font-semibold text-strong py-0.5 cursor-pointer">
          <span>💑 Tampil Berdua di Love Note &amp; Kartu WA</span>
          <input type="checkbox" ${chibiStudioState.useCoupleHome ? 'checked' : ''} onchange="chibiStudioState.useCoupleHome=this.checked" class="w-4 h-4 accent-pink-600">
        </label>
      </div>
    </div>
  `;
}

async function saveChibiStudioChanges() {
  const btn = document.getElementById('btnSaveChibiStudio');
  if (btn) {
    btn.disabled = true;
    btn.innerText = 'Menyimpan Chibi...';
  }
  try {
    const c1 = sanitizeChibiConfig(chibiStudioState.cfgs['1'], '1');
    const c2 = sanitizeChibiConfig(chibiStudioState.cfgs['2'], '2');

    const updates = {
      Partner1ChibiCfg: JSON.stringify(c1),
      Partner2ChibiCfg: JSON.stringify(c2),
      ChibiAutoMood: String(Boolean(chibiStudioState.autoMood)),
      ChibiAutoWeather: String(Boolean(chibiStudioState.autoWeather)),
      ChibiUseCoupleHome: String(Boolean(chibiStudioState.useCoupleHome))
    };

    await upsertSettingsKeys(updates);
    clearChibiRenderCache();
    closeChibiStudioModal();

    if (typeof renderAll === 'function') renderAll();
    refreshAllChibiAvatarsInDOM();

    if (typeof playAppSound === 'function') playAppSound('success');
    if (typeof triggerHeartBurst === 'function') triggerHeartBurst(['💖', '✨', '🧸', '💕']);
    if (typeof showToast === 'function') showToast('Avatar Chibi Hybrid berhasil diperbarui! 🎨💖', 3200);
  } catch (err) {
    if (typeof showToast === 'function') showToast('Gagal menyimpan Chibi: ' + (err.message || 'Cek koneksi'));
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.innerText = '💾 Simpan Avatar Chibi ✨';
    }
  }
}
