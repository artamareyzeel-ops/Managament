// ============================================================================
// CORE APP v3: AUTH, PIN, REALTIME, MOOD BERDUA, KIRIM PELUK, COUNTDOWN, THEME
// ============================================================================

let currentPin = '';
let tempCouplePhotoFile = null;
let tempCouplePhotoRemoved = false;
let tempLockBgFile = null;
let tempLockBgRemoved = false;
const PIN_DIGIT_ORDER = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];
const PIN_KEY_LETTERS = { '1': ' ', '2': 'ABC', '3': 'DEF', '4': 'GHI', '5': 'JKL', '6': 'MNO', '7': 'PQRS', '8': 'TUV', '9': 'WXYZ', '0': '♥' };
let tempChibiBlobs = {};
let tempChibiPreviewUrls = {};
let tempChibiResetAll = false;
let singleChibiTargetDigit = '1';
let pinClockInterval = null;
let tempSelectedTheme = 'sakura';
let tempSettingsTape = 'polka';
let tempSettingsSticker = '💌';
let currentSettingsPage = 'home';
let editingMoodSlot = 'Mood1';
let realtimeChannel = null;
let tempPartnerAvatars = { '1': null, '2': null };
let tempPartnerAvatarRemoved = { '1': false, '2': false };
let tempPartnerGenders = { '1': 'male', '2': 'female' };
let identityPickerAutoMode = false;
let lastRenderedAmbientTheme = '';
let lastFullSyncAt = 0;
let lastMediaRefreshAt = 0;
let startupDismissed = false;
const localWriteTimestamps = {};
const dirtyTabs = new Set(['home', 'finance', 'wishlist', 'places', 'memories']);

// ================= SELF-ECHO GUARD & OFFLINE GUARD (v20) =================

function markLocalTableWrite(tableName) {
  localWriteTimestamps[tableName] = Date.now();
}

function isRecentLocalWrite(tableName, windowMs = 2600) {
  const ts = localWriteTimestamps[tableName] || 0;
  return (Date.now() - ts) < windowMs;
}

function updateOfflineBanner() {
  const banner = document.getElementById('offlineStatusBanner');
  if (!banner) return;
  const isOffline = typeof navigator !== 'undefined' && navigator.onLine === false;
  banner.classList.toggle('hidden', !isOffline);
}

function dismissStartupScreen() {
  if (startupDismissed) return;
  startupDismissed = true;
  const startup = document.getElementById('startupScreen');
  if (!startup) return;
  startup.style.opacity = '0';
  startup.style.transform = 'scale(1.03)';
  setTimeout(() => { startup.style.display = 'none'; }, 380);
}

// ================= SEASONAL FANTASY TOP-RIGHT WIND ORNAMENT & PARTICLES (v22) =================

const SEASON_CORNER_SVGS = {
  // === 5 TEMA MUSIM & CUACA NYATA (v24) ===
  real_snow: `<svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M36 0 L180 0 L180 42 Q160 48 144 34 Q124 44 104 28 Q82 38 64 20 Q46 24 36 0 Z" fill="#FFFFFF" fill-opacity="0.92"/>
      <path d="M152 32 L155 68 L158 32 Z M126 28 L129 56 L132 28 Z M168 34 L170.5 58 L173 34 Z" fill="#BAE6FD" fill-opacity="0.82"/>
      <path d="M182 18 C148 30 118 44 82 58" stroke="#64748B" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M180 15 C148 27 118 41 84 54" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round"/>
      <g transform="translate(114 78)" stroke="#38BDF8" stroke-width="1.8" stroke-linecap="round">
        <line x1="-10" y1="0" x2="10" y2="0"/><line x1="0" y1="-10" x2="0" y2="10"/>
        <line x1="-7" y1="-7" x2="7" y2="7"/><line x1="-7" y1="7" x2="7" y2="-7"/>
      </g>
      <circle cx="146" cy="86" r="3.5" fill="#FFFFFF" stroke="#7DD3FC" stroke-width="1"/>
      <circle cx="84" cy="74" r="2.6" fill="#FFFFFF" fill-opacity="0.9"/>
    </svg>`,
  real_rain: `<svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g fill="#475569" fill-opacity="0.62">
        <circle cx="106" cy="24" r="22"/><circle cx="134" cy="20" r="28"/><circle cx="160" cy="28" r="24"/>
        <rect x="92" y="22" width="84" height="28" rx="14"/>
      </g>
      <g fill="#64748B" fill-opacity="0.72">
        <circle cx="120" cy="30" r="18"/><circle cx="146" cy="28" r="22"/><circle cx="168" cy="34" r="18"/>
      </g>
      <g stroke="#7DD3FC" stroke-opacity="0.78" stroke-width="1.8" stroke-linecap="round">
        <line x1="104" y1="56" x2="92" y2="86"/>
        <line x1="126" y1="54" x2="114" y2="92"/>
        <line x1="148" y1="58" x2="136" y2="88"/>
        <line x1="166" y1="56" x2="154" y2="90"/>
        <line x1="114" y1="78" x2="104" y2="106"/>
        <line x1="140" y1="76" x2="130" y2="108"/>
      </g>
      <path d="M80 60 C80 60 74 68 74 72 A6 6 0 0 0 86 72 C86 68 80 60 80 60 Z" fill="#38BDF8" fill-opacity="0.82"/>
    </svg>`,
  real_autumn: `<svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M184 10 C148 22 116 40 76 66 C58 78 44 84 30 88" stroke="#5C2D16" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M138 28 C146 52 154 74 168 96" stroke="#5C2D16" stroke-width="2.3" stroke-linecap="round"/>
      <path d="M44 36 Q82 20 112 34 T164 30" stroke="#D97706" stroke-opacity="0.4" stroke-width="1.8" stroke-linecap="round"/>
      <g transform="translate(138 34) rotate(22)">
        <path d="M0 -16 C8 -13 13 -5 11 4 C9 11 3 15 0 18 C-3 15 -9 11 -11 4 C-13 -5 -8 -13 0 -16 Z" fill="#C2410C" stroke="#7C2D12" stroke-width="1.1"/>
        <line x1="0" y1="-14" x2="0" y2="16" stroke="#FED7AA" stroke-width="1.1"/>
      </g>
      <g transform="translate(96 52) rotate(-24) scale(0.88)">
        <path d="M0 -16 C8 -13 13 -5 11 4 C9 11 3 15 0 18 C-3 15 -9 11 -11 4 C-13 -5 -8 -13 0 -16 Z" fill="#D97706" stroke="#92400E" stroke-width="1.1"/>
        <line x1="0" y1="-14" x2="0" y2="16" stroke="#FEF3C7" stroke-width="1.1"/>
      </g>
      <g transform="translate(158 76) rotate(36) scale(0.78)">
        <path d="M0 -16 C8 -13 13 -5 11 4 C9 11 3 15 0 18 C-3 15 -9 11 -11 4 C-13 -5 -8 -13 0 -16 Z" fill="#B45309"/>
      </g>
    </svg>`,
  real_cloudy: `<svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="144" cy="30" r="22" fill="#FDE047" fill-opacity="0.88"/>
      <circle cx="144" cy="30" r="34" fill="#FEF08A" fill-opacity="0.32"/>
      <g fill="#FFFFFF" fill-opacity="0.94">
        <circle cx="96" cy="40" r="20"/><circle cx="122" cy="32" r="26"/><circle cx="150" cy="40" r="22"/>
        <rect x="82" y="36" width="82" height="26" rx="13"/>
      </g>
      <g fill="#E0F2FE" fill-opacity="0.88">
        <circle cx="62" cy="58" r="13"/><circle cx="80" cy="53" r="17"/><circle cx="98" cy="59" r="13"/>
        <rect x="52" y="56" width="54" height="18" rx="9"/>
      </g>
    </svg>`,
  real_storm: `<svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g fill="#312E81" fill-opacity="0.72">
        <circle cx="96" cy="24" r="22"/><circle cx="126" cy="18" r="28"/><circle cx="158" cy="26" r="24"/>
        <rect x="80" y="20" width="94" height="28" rx="14"/>
      </g>
      <g fill="#1E293B" fill-opacity="0.9">
        <circle cx="110" cy="32" r="19"/><circle cx="138" cy="28" r="24"/><circle cx="164" cy="34" r="20"/>
        <rect x="96" y="30" width="80" height="24" rx="12"/>
      </g>
      <g style="animation: lightningBoltStrike 6.4s linear infinite;">
        <path d="M136 48 L118 78 L132 78 L112 116 L146 72 L131 72 L148 48 Z" fill="#E0E7FF" stroke="#38BDF8" stroke-width="1.4" stroke-linejoin="round"/>
        <path d="M121 80 L104 98 M134 84 L148 104" stroke="#A5B4FC" stroke-width="1.6" stroke-linecap="round"/>
      </g>
      <line x1="94" y1="60" x2="84" y2="88" stroke="#7DD3FC" stroke-opacity="0.55" stroke-width="1.6" stroke-linecap="round"/>
      <line x1="160" y1="62" x2="150" y2="92" stroke="#7DD3FC" stroke-opacity="0.55" stroke-width="1.6" stroke-linecap="round"/>
    </svg>`,

  // 1. Musim Semi: Ranting bunga sakura & kuncup daun peri bergoyang lembut
  spring_fairy: `
    <svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M184 6 C148 22, 118 44, 82 78 C64 95, 48 104, 28 112" stroke="#9D5C63" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M136 32 C142 56, 152 78, 168 98" stroke="#9D5C63" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M104 58 C88 54, 72 48, 56 36" stroke="#9D5C63" stroke-width="2.2" stroke-linecap="round"/>
      <ellipse cx="116" cy="36" rx="8" ry="4.2" transform="rotate(-28 116 36)" fill="#86EFAC" opacity="0.88"/>
      <ellipse cx="76" cy="70" rx="8.5" ry="4.2" transform="rotate(24 76 70)" fill="#86EFAC" opacity="0.88"/>
      <ellipse cx="148" cy="76" rx="7.5" ry="3.8" transform="rotate(48 148 76)" fill="#A7F3D0" opacity="0.88"/>
      <g transform="translate(142 26)">
        <circle cx="0" cy="-9" r="7.5" fill="#FBCFE8"/><circle cx="8.5" cy="-2.8" r="7.5" fill="#F9A8D4"/>
        <circle cx="5.2" cy="7.2" r="7.5" fill="#FBCFE8"/><circle cx="-5.2" cy="7.2" r="7.5" fill="#F9A8D4"/>
        <circle cx="-8.5" cy="-2.8" r="7.5" fill="#FBCFE8"/><circle cx="0" cy="0" r="4.2" fill="#FDE047"/>
      </g>
      <g transform="translate(96 60) scale(0.88)">
        <circle cx="0" cy="-9" r="7.5" fill="#F9A8D4"/><circle cx="8.5" cy="-2.8" r="7.5" fill="#FBCFE8"/>
        <circle cx="5.2" cy="7.2" r="7.5" fill="#F472B6"/><circle cx="-5.2" cy="7.2" r="7.5" fill="#FBCFE8"/>
        <circle cx="-8.5" cy="-2.8" r="7.5" fill="#F9A8D4"/><circle cx="0" cy="0" r="4.2" fill="#FEF08A"/>
      </g>
      <g transform="translate(56 36) scale(0.68)">
        <circle cx="0" cy="-9" r="7.5" fill="#FBCFE8"/><circle cx="8.5" cy="-2.8" r="7.5" fill="#F9A8D4"/>
        <circle cx="5.2" cy="7.2" r="7.5" fill="#FBCFE8"/><circle cx="-5.2" cy="7.2" r="7.5" fill="#F9A8D4"/>
        <circle cx="-8.5" cy="-2.8" r="7.5" fill="#FBCFE8"/><circle cx="0" cy="0" r="4" fill="#FDE047"/>
      </g>
      <g transform="translate(162 94) scale(0.72)">
        <circle cx="0" cy="-9" r="7.5" fill="#F9A8D4"/><circle cx="8.5" cy="-2.8" r="7.5" fill="#FBCFE8"/>
        <circle cx="5.2" cy="7.2" r="7.5" fill="#F9A8D4"/><circle cx="-5.2" cy="7.2" r="7.5" fill="#FBCFE8"/>
        <circle cx="-8.5" cy="-2.8" r="7.5" fill="#F472B6"/><circle cx="0" cy="0" r="4" fill="#FDE047"/>
      </g>
      <ellipse cx="40" cy="104" rx="6" ry="3.4" transform="rotate(-35 40 104)" fill="#F472B6" opacity="0.85"/>
    </svg>`,

  // 2. Musim Panas Terang: Untaian mutiara, bintang laut coral & kerang pastel
  summer_mermaid: `
    <svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M88 0 Q116 54 180 78" stroke="#BAE6FD" stroke-width="2" stroke-dasharray="2 7" stroke-linecap="round"/>
      <circle cx="96" cy="14" r="4" fill="#FFFFFF" stroke="#7DD3FC" stroke-width="1.2"/>
      <circle cx="109" cy="30" r="4.5" fill="#FFF1F2" stroke="#FDA4AF" stroke-width="1.2"/>
      <circle cx="126" cy="46" r="4.5" fill="#FFFFFF" stroke="#7DD3FC" stroke-width="1.2"/>
      <circle cx="146" cy="60" r="4.2" fill="#FFF1F2" stroke="#FDA4AF" stroke-width="1.2"/>
      <circle cx="166" cy="71" r="4" fill="#FFFFFF" stroke="#7DD3FC" stroke-width="1.2"/>
      <path d="M156 58 C148 82, 160 100, 150 124" stroke="#38BDF8" stroke-width="3" stroke-linecap="round" opacity="0.65"/>
      <path d="M168 64 C162 88, 174 106, 164 132" stroke="#FB7185" stroke-width="2.6" stroke-linecap="round" opacity="0.6"/>
      <g transform="translate(146 34) rotate(14)">
        <polygon points="0,-22 6,-7 22,-6 10,4 14,20 0,11 -14,20 -10,4 -22,-6 -6,-7" fill="#FDA4AF" stroke="#FB7185" stroke-width="1.8" stroke-linejoin="round"/>
        <circle cx="0" cy="1" r="3.2" fill="#FFF1F2"/>
      </g>
      <g transform="translate(110 18) rotate(-18)">
        <path d="M-14 8 C-16 -8, 16 -8, 14 8 L6 14 L-6 14 Z" fill="#BAE6FD" stroke="#38BDF8" stroke-width="1.6"/>
        <line x1="0" y1="-4" x2="0" y2="13" stroke="#38BDF8" stroke-width="1.2"/>
        <line x1="-7" y1="-1" x2="-3" y2="13" stroke="#38BDF8" stroke-width="1.2"/>
        <line x1="7" y1="-1" x2="3" y2="13" stroke="#38BDF8" stroke-width="1.2"/>
      </g>
      <circle cx="76" cy="34" r="7" fill="#E0F2FE" fill-opacity="0.55" stroke="#7DD3FC" stroke-width="1.3"/>
      <circle cx="136" cy="86" r="5.5" fill="#FFE4E6" fill-opacity="0.55" stroke="#FDA4AF" stroke-width="1.2"/>
    </svg>`,

  // 3. Musim Panas Gelap: Bulan sabit emas + lentera bintang gantung & kunang-kunang
  summer_firefly: `
    <svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M76 0 Q124 38 180 26" stroke="#FDE68A" stroke-opacity="0.45" stroke-width="1.5" stroke-dasharray="3 4"/>
      <line x1="102" y1="16" x2="102" y2="62" stroke="#FDE68A" stroke-opacity="0.55" stroke-width="1.4"/>
      <line x1="132" y1="26" x2="132" y2="88" stroke="#F9A8D4" stroke-opacity="0.55" stroke-width="1.4"/>
      <g transform="translate(152 34)">
        <path d="M10 -24 A24 24 0 1 0 24 16 A18 18 0 1 1 10 -24 Z" fill="#FDE047" opacity="0.92"/>
      </g>
      <polygon points="102,54 105,61 112,62 107,67 108,74 102,70 96,74 97,67 92,62 99,61" fill="#FBBF24"/>
      <polygon points="132,80 135,86 141,87 136.5,91.5 138,98 132,94.5 126,98 127.5,91.5 123,87 129,86" fill="#F9A8D4"/>
      <circle cx="78" cy="44" r="3.2" fill="#FEF08A"/>
      <circle cx="78" cy="44" r="7" fill="#FBBF24" opacity="0.28"/>
      <circle cx="154" cy="96" r="2.8" fill="#FEF08A"/>
      <circle cx="154" cy="96" r="6.5" fill="#FBBF24" opacity="0.26"/>
    </svg>`,

  // 4. Musim Gugur: Ranting daun maple hangat & daun semanggi (clover) dihembus angin
  autumn_maple: `
    <svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M184 8 C150 24, 122 46, 86 76 C68 92, 50 100, 34 106" stroke="#78350F" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M140 32 C146 56, 154 78, 170 100" stroke="#78350F" stroke-width="2.3" stroke-linecap="round"/>
      <g transform="translate(144 30) rotate(18)">
        <path d="M0 -16 L4 -6 L15 -9 L9 1 L17 7 L6 9 L8 18 L0 12 L-8 18 L-6 9 L-17 7 L-9 1 L-15 -9 L-4 -6 Z" fill="#EA580C" stroke="#9A3412" stroke-width="1.2"/>
      </g>
      <g transform="translate(96 64) rotate(-22) scale(0.86)">
        <path d="M0 -16 L4 -6 L15 -9 L9 1 L17 7 L6 9 L8 18 L0 12 L-8 18 L-6 9 L-17 7 L-9 1 L-15 -9 L-4 -6 Z" fill="#F59E0B" stroke="#B45309" stroke-width="1.2"/>
      </g>
      <g transform="translate(116 32) rotate(-12)">
        <circle cx="0" cy="-5.5" r="5.2" fill="#84CC16"/><circle cx="5.5" cy="0" r="5.2" fill="#65A30D"/>
        <circle cx="0" cy="5.5" r="5.2" fill="#84CC16"/><circle cx="-5.5" cy="0" r="5.2" fill="#65A30D"/>
        <circle cx="0" cy="0" r="2.2" fill="#ECFCCB"/>
      </g>
      <g transform="translate(160 84) rotate(25) scale(0.85)">
        <circle cx="0" cy="-5.5" r="5.2" fill="#84CC16"/><circle cx="5.5" cy="0" r="5.2" fill="#65A30D"/>
        <circle cx="0" cy="5.5" r="5.2" fill="#84CC16"/><circle cx="-5.5" cy="0" r="5.2" fill="#65A30D"/>
      </g>
      <g transform="translate(60 88) rotate(-35) scale(0.76)">
        <circle cx="0" cy="-5.5" r="5.2" fill="#A3E635"/><circle cx="5.5" cy="0" r="5.2" fill="#84CC16"/>
        <circle cx="0" cy="5.5" r="5.2" fill="#A3E635"/><circle cx="-5.5" cy="0" r="5.2" fill="#84CC16"/>
      </g>
    </svg>`,

  // 5. Musim Dingin: Pita cahaya aurora, ranting pinus bersalju & kristal es gantung
  winter_aurora: `
    <svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M54 8 C96 28, 134 10, 178 46" stroke="#A855F7" stroke-opacity="0.34" stroke-width="14" stroke-linecap="round"/>
      <path d="M68 18 C108 36, 140 22, 178 58" stroke="#38BDF8" stroke-opacity="0.32" stroke-width="9" stroke-linecap="round"/>
      <path d="M184 6 C148 20, 120 36, 86 56" stroke="#E0F2FE" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M150 22 L132 12 M150 22 L138 38 M126 34 L108 26 M126 34 L114 50 M104 46 L88 40" stroke="#BAE6FD" stroke-width="2.4" stroke-linecap="round"/>
      <line x1="118" y1="38" x2="118" y2="78" stroke="#BAE6FD" stroke-opacity="0.6" stroke-width="1.3"/>
      <line x1="154" y1="22" x2="154" y2="92" stroke="#E9D5FF" stroke-opacity="0.6" stroke-width="1.3"/>
      <g transform="translate(118 84)" stroke="#E0F2FE" stroke-width="1.8" stroke-linecap="round">
        <line x1="-9" y1="0" x2="9" y2="0"/><line x1="0" y1="-9" x2="0" y2="9"/>
        <line x1="-6.5" y1="-6.5" x2="6.5" y2="6.5"/><line x1="-6.5" y1="6.5" x2="6.5" y2="-6.5"/>
      </g>
      <polygon points="154,88 161,100 154,112 147,100" fill="#7DD3FC" fill-opacity="0.78" stroke="#E0F2FE" stroke-width="1.4"/>
      <circle cx="84" cy="70" r="2.6" fill="#FFFFFF" opacity="0.85"/>
      <circle cx="138" cy="64" r="2.2" fill="#BAE6FD" opacity="0.85"/>
    </svg>`,

  // === 4 TEMA ALAM 3D BARU (v26b) ===
  sunset_beach: `<svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="132" cy="40" r="26" fill="#FDE047" fill-opacity="0.72"/>
      <circle cx="132" cy="40" r="38" fill="#FB923C" fill-opacity="0.22"/>
      <path d="M180 14 Q138 22 100 54" stroke="#15803D" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M180 14 Q146 46 122 88" stroke="#166534" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M150 24 Q134 12 114 26 M136 32 Q116 26 98 44 M154 44 Q132 54 126 78" stroke="#22C55E" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="88" cy="36" r="2.5" fill="#FEF08A"/>
    </svg>`,
  sunflower_summer: `<svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(138 40)">
        <circle cx="0" cy="-20" r="9" fill="#FACC15"/><circle cx="14" cy="-14" r="9" fill="#EAB308"/>
        <circle cx="20" cy="0" r="9" fill="#FACC15"/><circle cx="14" cy="14" r="9" fill="#EAB308"/>
        <circle cx="0" cy="20" r="9" fill="#FACC15"/><circle cx="-14" cy="14" r="9" fill="#EAB308"/>
        <circle cx="-20" cy="0" r="9" fill="#FACC15"/><circle cx="-14" cy="-14" r="9" fill="#EAB308"/>
        <circle cx="0" cy="0" r="13" fill="#78350F" stroke="#451A03" stroke-width="1.5"/>
      </g>
      <ellipse cx="98" cy="54" rx="12" ry="6" transform="rotate(-24 98 54)" fill="#65A30D" fill-opacity="0.85"/>
      <ellipse cx="156" cy="84" rx="11" ry="5.5" transform="rotate(35 156 84)" fill="#84CC16" fill-opacity="0.85"/>
    </svg>`,
  after_rain_rainbow: `<svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M68 74 A76 76 0 0 1 178 12" stroke="#F472B6" stroke-opacity="0.62" stroke-width="7" stroke-linecap="round"/>
      <path d="M74 80 A70 70 0 0 1 178 20" stroke="#FACC15" stroke-opacity="0.62" stroke-width="6.5" stroke-linecap="round"/>
      <path d="M80 86 A64 64 0 0 1 178 28" stroke="#4ADE80" stroke-opacity="0.62" stroke-width="6.5" stroke-linecap="round"/>
      <path d="M86 92 A58 58 0 0 1 178 36" stroke="#38BDF8" stroke-opacity="0.68" stroke-width="6.5" stroke-linecap="round"/>
      <g fill="#FFFFFF" fill-opacity="0.92">
        <circle cx="72" cy="78" r="16"/><circle cx="90" cy="74" r="18"/><circle cx="106" cy="80" r="14"/>
      </g>
    </svg>`,
  misty_pine: `<svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M184 10 C148 24 114 44 82 68" stroke="#065F46" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M150 26 L132 14 M150 26 L140 44 M126 38 L108 28 M126 38 L116 56 M102 52 L86 44" stroke="#34D399" stroke-width="2.6" stroke-linecap="round"/>
      <ellipse cx="122" cy="84" rx="46" ry="12" fill="#A7F3D0" fill-opacity="0.22"/>
    </svg>`,

  // === 10 TEMA ANIME 3D BARU (v26b) ===
  anime_konoha: `<svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M184 10 C148 22 114 40 78 68" stroke="#9A3412" stroke-width="3.2" stroke-linecap="round"/>
      <ellipse cx="144" cy="30" rx="14" ry="7" transform="rotate(-24 144 30)" fill="#22C55E" stroke="#15803D" stroke-width="1.4"/>
      <ellipse cx="106" cy="52" rx="12" ry="6" transform="rotate(20 106 52)" fill="#4ADE80" stroke="#15803D" stroke-width="1.3"/>
      <g transform="translate(148 68)" stroke="#EA580C" stroke-width="2.2" stroke-linecap="round">
        <path d="M0 0 C6 -6 14 -2 12 6 C10 14 -4 16 -10 8 C-16 -2 -6 -14 8 -14"/>
      </g>
    </svg>`,
  anime_akatsuki: `<svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(76 16)">
        <path d="M16 42 C6 42 4 28 14 24 C16 12 34 10 42 18 C52 10 72 16 74 28 C84 30 84 44 72 44 Z" fill="#DC2626" stroke="#FFFFFF" stroke-width="2.6" stroke-linejoin="round"/>
      </g>
      <circle cx="148" cy="84" r="3" fill="#FCA5A5"/><circle cx="114" cy="76" r="2.2" fill="#EF4444"/>
    </svg>`,
  anime_wisteria: `<svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="118" y1="0" x2="118" y2="86" stroke="#A855F7" stroke-width="2"/>
      <line x1="150" y1="0" x2="150" y2="112" stroke="#C084FC" stroke-width="2"/>
      <g fill="#C084FC" fill-opacity="0.86"><circle cx="112" cy="20" r="8"/><circle cx="124" cy="24" r="8"/><circle cx="118" cy="38" r="7.5"/><circle cx="114" cy="54" r="6.5"/><circle cx="122" cy="68" r="5.5"/><circle cx="118" cy="82" r="4.5"/></g>
      <g fill="#E879F9" fill-opacity="0.84"><circle cx="144" cy="24" r="9"/><circle cx="156" cy="28" r="9"/><circle cx="150" cy="46" r="8"/><circle cx="145" cy="64" r="7"/><circle cx="154" cy="82" r="6"/><circle cx="150" cy="98" r="5"/></g>
    </svg>`,
  anime_hinokami: `<svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M78 44 C102 18 134 22 148 42 C136 38 128 46 132 54 C118 48 104 54 96 66" stroke="#38BDF8" stroke-width="4" stroke-linecap="round"/>
      <path d="M132 76 C144 54 162 46 168 24 C172 48 164 68 152 84 Z" fill="#FB923C" fill-opacity="0.85"/>
      <circle cx="104" cy="32" r="3" fill="#BAE6FD"/><circle cx="142" cy="90" r="3" fill="#FDE047"/>
    </svg>`,
  anime_comet: `<svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="68" y1="22" x2="156" y2="74" stroke="#7DD3FC" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="94" y1="42" x2="142" y2="86" stroke="#F472B6" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="156" cy="74" r="8" fill="#FFFFFF"/><circle cx="156" cy="74" r="16" fill="#38BDF8" fill-opacity="0.35"/>
      <circle cx="142" cy="86" r="4.5" fill="#FBCFE8"/>
    </svg>`,
  anime_forger: `<svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(138 38)">
        <polygon points="0,-20 5,-6 19,-6 8,3 12,18 0,9 -12,18 -8,3 -19,-6 -5,-6" fill="#FDE047" stroke="#B45309" stroke-width="1.6"/>
      </g>
      <circle cx="96" cy="40" r="11" fill="#E11D48" fill-opacity="0.82"/>
      <circle cx="98" cy="39" r="6" fill="#FB7185"/>
      <circle cx="154" cy="78" r="3" fill="#FDE047"/>
    </svg>`,
  anime_jjk: `<svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="138" cy="42" r="24" stroke="#38BDF8" stroke-opacity="0.72" stroke-width="2.4"/>
      <circle cx="138" cy="42" r="14" fill="#38BDF8" fill-opacity="0.32" stroke="#E0F2FE" stroke-width="1.6"/>
      <circle cx="138" cy="42" r="5" fill="#FFFFFF"/>
      <circle cx="96" cy="54" r="11" fill="#A855F7" fill-opacity="0.58"/>
      <polygon points="104,20 110,30 104,40 98,30" fill="#38BDF8"/>
    </svg>`,
  anime_grandline: `<svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="140" cy="38" r="18" fill="#FBBF24" stroke="#D97706" stroke-width="2"/>
      <path d="M84 68 Q106 54 128 68 T172 68" stroke="#38BDF8" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M96 82 Q118 70 140 82 T176 82" stroke="#BAE6FD" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,
  anime_ghibli: `<svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="138" cy="42" r="17" fill="#1E293B"/>
      <circle cx="132" cy="40" r="4.5" fill="#FFFFFF"/><circle cx="144" cy="40" r="4.5" fill="#FFFFFF"/>
      <circle cx="133" cy="40" r="2" fill="#0F172A"/><circle cx="145" cy="40" r="2" fill="#0F172A"/>
      <polygon points="116,58 120,64 126,65 121,69 122,76 116,72 110,76 111,69 106,65 112,64" fill="#F472B6"/>
      <ellipse cx="102" cy="32" rx="10" ry="5" transform="rotate(-20 102 32)" fill="#4ADE80"/>
    </svg>`,
  anime_frieren: `<svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(138 42)">
        <circle cx="0" cy="-12" r="7" fill="#93C5FD"/><circle cx="11" cy="-4" r="7" fill="#60A5FA"/>
        <circle cx="7" cy="10" r="7" fill="#93C5FD"/><circle cx="-7" cy="10" r="7" fill="#60A5FA"/>
        <circle cx="-11" cy="-4" r="7" fill="#93C5FD"/><circle cx="0" cy="0" r="4.5" fill="#FEF08A"/>
      </g>
      <line x1="80" y1="22" x2="112" y2="54" stroke="#E0F2FE" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round"/>
      <circle cx="112" cy="54" r="3" fill="#FFFFFF"/>
    </svg>`
};

const LOCKSCREEN_CLASSIC_CORNER_SVGS = {
  sakura: `<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M118 58 S98 45 98 31 C98 23 104 18 110 18 C114 18 116.5 21 118 24 C119.5 21 122 18 126 18 C132 18 138 23 138 31 C138 45 118 58 118 58 Z" fill="#F472B6" fill-opacity="0.62"/>
      <path d="M84 36 S72 28 72 20 C72 15 76 12 80 12 C82 12 83.2 14 84 15.5 C84.8 14 86 12 88 12 C92 12 96 15 96 20 C96 28 84 36 84 36 Z" fill="#FBCFE8" fill-opacity="0.72"/>
      <circle cx="138" cy="74" r="3" fill="#F9A8D4" fill-opacity="0.8"/>
    </svg>`,
  velvet: `<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M118 14 A22 22 0 1 0 138 50 A16.5 16.5 0 1 1 118 14 Z" fill="#F3B89A" fill-opacity="0.78"/>
      <polygon points="88,28 92,37 88,46 84,37" fill="#EC6D9A" fill-opacity="0.75"/>
      <circle cx="136" cy="70" r="2.6" fill="#F3B89A" fill-opacity="0.85"/>
    </svg>`,
  kuromi: `<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(120 36) rotate(12)">
        <path d="M0 0 L-22 -14 C-27 -5 -27 7 -22 15 Z M0 0 L22 -14 C27 -5 27 7 22 15 Z" fill="#FF7EB6" fill-opacity="0.76"/>
        <path d="M-4 4 L-13 24 L-3 19 Z M4 4 L13 24 L3 19 Z" fill="#F472B6" fill-opacity="0.68"/>
        <circle cx="0" cy="0" r="6.5" fill="#FFC2DC"/>
      </g>
      <circle cx="84" cy="24" r="3" fill="#FFC2DC" fill-opacity="0.8"/>
    </svg>`,
  berry: `<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(124 36) rotate(14)">
        <path d="M-14 -4 C-14 -15 14 -15 14 -4 C14 8 6 19 0 21 C-6 19 -14 8 -14 -4 Z" fill="#FF6B9D" fill-opacity="0.78"/>
        <path d="M-8 -13 L0 -7 L8 -13 L4 -18 L-4 -18 Z" fill="#6EE7B7" fill-opacity="0.88"/>
        <circle cx="-4" cy="-1" r="1.4" fill="#FFF5F9"/><circle cx="4" cy="1" r="1.4" fill="#FFF5F9"/><circle cx="0" cy="8" r="1.4" fill="#FFF5F9"/>
      </g>
      <circle cx="92" cy="26" r="6" fill="#FFD1E3" fill-opacity="0.58"/>
    </svg>`,
  midnight: `<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      <polyline points="76,22 104,36 126,24 142,54" stroke="#7DD3FC" stroke-opacity="0.62" stroke-width="1.5"/>
      <circle cx="76" cy="22" r="3.2" fill="#818CF8"/>
      <circle cx="104" cy="36" r="3.8" fill="#FFFFFF"/>
      <circle cx="142" cy="54" r="3" fill="#7DD3FC"/>
      <polygon points="126,14 128.5,21 136,21.5 130.2,26 132,33 126,29 120,33 121.8,26 116,21.5 123.5,21" fill="#FDE68A"/>
    </svg>`,
  crimson: `<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      <polyline points="96,10 150,10 150,64" stroke="#F5CBA7" stroke-opacity="0.68" stroke-width="2"/>
      <g transform="translate(126 34)">
        <circle cx="0" cy="0" r="14" fill="#FB7185" fill-opacity="0.72"/>
        <circle cx="2" cy="-1" r="9" fill="#BE123C" fill-opacity="0.82"/>
        <circle cx="1" cy="0" r="4.5" fill="#F5CBA7" fill-opacity="0.88"/>
      </g>
    </svg>`,
  emerald: `<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M156 8 Q122 26 92 52" stroke="#34D399" stroke-opacity="0.78" stroke-width="2.4" stroke-linecap="round"/>
      <ellipse cx="134" cy="24" rx="9" ry="4" transform="rotate(26 134 24)" fill="#34D399" fill-opacity="0.72"/>
      <ellipse cx="116" cy="38" rx="9" ry="4" transform="rotate(22 116 38)" fill="#6EE7B7" fill-opacity="0.72"/>
      <ellipse cx="98" cy="48" rx="8" ry="3.6" transform="rotate(16 98 48)" fill="#FDE68A" fill-opacity="0.78"/>
    </svg>`,
  obsidian: `<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      <polyline points="92,10 150,10 150,68" stroke="#F0C36D" stroke-opacity="0.85" stroke-width="2.2"/>
      <polyline points="106,18 142,18 142,54" stroke="#F0C36D" stroke-opacity="0.52" stroke-width="1.3"/>
      <polygon points="124,26 136,42 124,58 112,42" stroke="#F0C36D" stroke-opacity="0.85" stroke-width="1.8"/>
      <polygon points="124,33 130,42 124,51 118,42" fill="#F0C36D" fill-opacity="0.72"/>
    </svg>`
};

let lastRenderedCornerTheme = '';
let lastRenderedPinTheme = '';

function updateHeroThemeSparkles(themeId) {
  const tObj = window.THEMES?.find(t => t.id === themeId) || window.THEMES?.[0];
  const pts = tObj?.particles || ['✨', '💕', '🌸'];
  const sp1 = document.getElementById('heroSparkle1');
  const sp2 = document.getElementById('heroSparkle2');
  const sp3 = document.getElementById('heroSparkle3');
  if (sp1) sp1.innerText = pts[0] || '✨';
  if (sp2) sp2.innerText = pts[1] || '💕';
  if (sp3) sp3.innerText = pts[2] || '✨';
}

function renderSeasonCornerDecor(themeId) {
  updateHeroThemeSparkles(themeId);
  const showAmbient = window.state?.settings?.ShowAmbient !== 'false';
  document.documentElement.setAttribute('data-ambient', showAmbient ? 'on' : 'off');
  const box = document.getElementById('seasonCornerDecor');
  if (!box) return;
  const svgHtml = SEASON_CORNER_SVGS[themeId] || '';

  if (!svgHtml || !showAmbient) {
    box.classList.add('hidden');
    box.innerHTML = '';
    lastRenderedCornerTheme = '';
    return;
  }

  box.classList.remove('hidden');
  if (lastRenderedCornerTheme !== themeId) {
    box.innerHTML = svgHtml;
    lastRenderedCornerTheme = themeId;
  }
}

// Reusable GPU-friendly atmosphere builder for BOTH Main App & Lockscreen (all 18 themes!)
function populateThemeAtmosphere(container, themeId, isLockscreen = false) {
  if (!container) return;
  container.innerHTML = '';

  const themeObj = window.THEMES.find(t => t.id === themeId) || window.THEMES[0];
  const icons = themeObj.particles;
  const physics = themeObj.physics || 'classic';

  // 1. REAL SNOWFALL (2-depth crisp & distant snow grains)
  if (physics === 'real_snowfall') {
    for (let i = 0; i < 7; i++) {
      const near = document.createElement('span');
      near.className = 'weather-snow-near';
      near.innerText = i % 2 === 0 ? '❄️' : '❅';
      near.style.left = (6 + (i * 13) % 86) + '%';
      near.style.fontSize = (13 + (i % 3) * 4) + 'px';
      near.style.color = isLockscreen ? '#FFFFFF' : '#38BDF8';
      near.style.animationDuration = (7.2 + (i % 4) * 1.9) + 's';
      near.style.animationDelay = (-i * 1.35) + 's';
      container.appendChild(near);

      const far = document.createElement('span');
      far.className = 'weather-snow-far';
      far.innerText = '•';
      far.style.left = (11 + (i * 15) % 84) + '%';
      far.style.fontSize = (16 + (i % 3) * 5) + 'px';
      far.style.color = isLockscreen ? '#E0F2FE' : '#7DD3FC';
      far.style.animationDuration = (10.5 + (i % 3) * 2.4) + 's';
      far.style.animationDelay = (-i * 1.7 - 0.6) + 's';
      container.appendChild(far);
    }
    return;
  }

  // 2. REAL RAIN (Slanted raindrop streaks + expanding water ripples at bottom)
  if (physics === 'real_rain') {
    for (let i = 0; i < 15; i++) {
      const drop = document.createElement('span');
      drop.className = 'weather-rain-streak';
      drop.style.left = (4 + (i * 7) % 94) + '%';
      drop.style.height = (30 + (i % 4) * 9) + 'px';
      drop.style.animationDuration = (0.95 + (i % 4) * 0.18) + 's';
      drop.style.animationDelay = (-i * 0.19) + 's';
      container.appendChild(drop);
    }
    for (let r = 0; r < 4; r++) {
      const rip = document.createElement('span');
      rip.className = 'weather-rain-ripple';
      rip.style.left = (14 + r * 22) + '%';
      rip.style.bottom = (isLockscreen ? (3 + (r % 2) * 4) : (12 + (r % 2) * 5)) + '%';
      rip.style.animationDuration = (2.4 + r * 0.45) + 's';
      rip.style.animationDelay = (-r * 0.75) + 's';
      container.appendChild(rip);
    }
    return;
  }

  // 3. REAL AUTUMN (3D tumbling natural oak/maple leaves + translucent wind swirl ribbons)
  if (physics === 'real_autumn') {
    const leafColors = ['#C2410C', '#D97706', '#B45309', '#9A3412'];
    for (let w = 0; w < 3; w++) {
      const swirl = document.createElement('div');
      swirl.className = 'weather-wind-swirl';
      swirl.style.top = (14 + w * 24) + '%';
      swirl.style.right = (4 + w * 12) + '%';
      swirl.style.width = '120px';
      swirl.style.height = '38px';
      swirl.style.animationDuration = (6.2 + w * 1.4) + 's';
      swirl.style.animationDelay = (-w * 2.1) + 's';
      swirl.innerHTML = `<svg viewBox="0 0 120 38" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 24 Q42 6 78 20 T114 14" stroke="${isLockscreen ? '#FED7AA' : '#C2410C'}" stroke-opacity="0.45" stroke-width="2" stroke-linecap="round"/></svg>`;
      container.appendChild(swirl);
    }
    for (let i = 0; i < 8; i++) {
      const leaf = document.createElement('div');
      leaf.className = 'weather-autumn-leaf';
      leaf.style.top = (-4 + (i * 6) % 30) + '%';
      leaf.style.right = (-4 + (i * 11) % 52) + '%';
      const sz = 16 + (i % 3) * 5;
      leaf.style.width = sz + 'px';
      leaf.style.height = sz + 'px';
      leaf.style.animationDuration = (7.2 + (i % 4) * 1.8) + 's';
      leaf.style.animationDelay = (-i * 1.25) + 's';
      const col = leafColors[i % leafColors.length];
      leaf.innerHTML = `<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14 2 C20 5 24 11 22 18 C20 23 16 25 14 27 C12 25 8 23 6 18 C4 11 8 5 14 2 Z" fill="${col}" fill-opacity="0.86"/><line x1="14" y1="4" x2="14" y2="26" stroke="#FEF3C7" stroke-width="1.2"/></svg>`;
      container.appendChild(leaf);
    }
    return;
  }

  // 4. REAL CLOUDY (Multi-layered puffy cumulus clouds walking across the sky!)
  if (physics === 'real_cloudy') {
    const cloudConfigs = isLockscreen
      ? [
          { top: '3%', w: 148, dur: 24, delay: -3, op: 0.56 },
          { top: '10%', w: 118, dur: 30, delay: -14, op: 0.44 },
          { top: '17%', w: 134, dur: 27, delay: -21, op: 0.38 },
          { top: '6%', w: 96, dur: 20, delay: -9, op: 0.48 }
        ]
      : [
          { top: '4%', w: 162, dur: 23, delay: -2, op: 0.82 },
          { top: '13%', w: 128, dur: 29, delay: -13, op: 0.72 },
          { top: '24%', w: 146, dur: 26, delay: -19, op: 0.64 },
          { top: '38%', w: 116, dur: 32, delay: -8, op: 0.52 },
          { top: '8%', w: 104, dur: 20, delay: -16, op: 0.68 }
        ];

    cloudConfigs.forEach(cfg => {
      const cl = document.createElement('div');
      cl.className = 'weather-cloud-walker';
      cl.style.top = cfg.top;
      cl.style.width = cfg.w + 'px';
      cl.style.height = Math.round(cfg.w * 0.52) + 'px';
      cl.style.setProperty('--cloud-op', String(cfg.op));
      cl.style.animationDuration = cfg.dur + 's';
      cl.style.animationDelay = cfg.delay + 's';
      cl.innerHTML = `<svg viewBox="0 0 150 78" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g fill="#FFFFFF">
          <circle cx="44" cy="46" r="22"/><circle cx="76" cy="34" r="28"/><circle cx="110" cy="46" r="22"/>
          <rect x="28" y="42" width="98" height="26" rx="13"/>
        </g>
        <path d="M34 62 H120" stroke="#BAE6FD" stroke-opacity="0.55" stroke-width="3" stroke-linecap="round"/>
      </svg>`;
      container.appendChild(cl);
    });
    return;
  }

  // 5. REAL STORM / MENDUNG PETIR (Rolling storm clouds + radiating forked lightning bolts + rain streaks!)
  if (physics === 'real_storm') {
    const flash = document.createElement('div');
    flash.className = 'weather-sky-flash';
    flash.style.animationDuration = '6.4s';
    container.appendChild(flash);

    // 2 Rolling dark thunderhead clouds at the upper sky edge
    [
      { left: '-6%', w: 230, dur: 9.5, delay: 0 },
      { left: '44%', w: 240, dur: 11.2, delay: -4.2 }
    ].forEach(sc => {
      const cloud = document.createElement('div');
      cloud.className = 'weather-storm-cloud';
      cloud.style.left = sc.left;
      cloud.style.width = sc.w + 'px';
      cloud.style.height = '86px';
      cloud.style.animationDuration = sc.dur + 's';
      cloud.style.animationDelay = sc.delay + 's';
      cloud.innerHTML = `<svg viewBox="0 0 220 84" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g fill="#1E293B" fill-opacity="${isLockscreen ? '0.62' : '0.82'}">
          <circle cx="52" cy="34" r="30"/><circle cx="104" cy="26" r="38"/><circle cx="160" cy="34" r="32"/>
          <rect x="26" y="28" width="166" height="34" rx="17"/>
        </g>
      </svg>`;
      container.appendChild(cloud);
    });

    // 2 Forked Radiating SVG Lightning Bolts (staggered strikes on upper-right & upper-left!)
    [
      { posProp: 'right', posVal: '7%', w: 124, h: 250, dur: '6.4s', delay: '0s' },
      { posProp: 'left', posVal: '8%', w: 106, h: 215, dur: '9.2s', delay: '-3.7s' }
    ].forEach(b => {
      const bolt = document.createElement('div');
      bolt.className = 'weather-lightning-bolt';
      bolt.style[b.posProp] = b.posVal;
      bolt.style.width = b.w + 'px';
      bolt.style.height = b.h + 'px';
      bolt.style.animationDuration = b.dur;
      bolt.style.animationDelay = b.delay;
      bolt.innerHTML = `<svg viewBox="0 0 120 240" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M68 4 L44 68 L64 68 L36 144 L56 144 L28 232" stroke="#E0E7FF" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M48 72 L18 114 M58 106 L92 152 M42 156 L14 196" stroke="#7DD3FC" stroke-width="1.9" stroke-linecap="round"/>
      </svg>`;
      container.appendChild(bolt);
    });

    // 12 Wind-driven slanted rain streaks
    for (let i = 0; i < 12; i++) {
      const drop = document.createElement('span');
      drop.className = 'weather-rain-streak';
      drop.style.left = (5 + (i * 8) % 92) + '%';
      drop.style.height = (34 + (i % 3) * 10) + 'px';
      drop.style.animationDuration = (0.82 + (i % 3) * 0.15) + 's';
      drop.style.animationDelay = (-i * 0.17) + 's';
      container.appendChild(drop);
    }
    return;
  }

  if (physics === 'breeze_petals' || physics === 'breeze_autumn') {
    for (let i = 0; i < 8; i++) {
      const el = document.createElement('span');
      el.className = 'ambient-wind-leaf';
      el.innerText = icons[i % icons.length];
      el.style.top = (-4 + (i * 5) % 34) + '%';
      el.style.right = (-4 + (i * 9) % 46) + '%';
      el.style.fontSize = (12 + (i % 4) * 3) + 'px';
      el.style.animationDuration = (7.5 + (i % 4) * 2.1) + 's';
      el.style.animationDelay = (-i * 1.35) + 's';
      container.appendChild(el);
    }
    return;
  }

  if (physics === 'mermaid_bubbles') {
    for (let i = 0; i < 8; i++) {
      const el = document.createElement('span');
      el.className = 'ambient-mermaid-bubble';
      el.innerText = icons[i % icons.length];
      el.style.top = (2 + (i * 7) % 44) + '%';
      el.style.right = (2 + (i * 11) % 62) + '%';
      el.style.fontSize = (12 + (i % 3) * 4) + 'px';
      el.style.animationDuration = (8 + (i % 4) * 2.2) + 's';
      el.style.animationDelay = (-i * 1.4) + 's';
      container.appendChild(el);
    }
    return;
  }

  if (physics === 'firefly_glow') {
    for (let i = 0; i < 8; i++) {
      const el = document.createElement('span');
      el.className = 'ambient-firefly';
      el.innerText = icons[i % icons.length];
      el.style.top = (6 + (i * 11) % 72) + '%';
      el.style.right = (6 + (i * 13) % 78) + '%';
      el.style.fontSize = (11 + (i % 3) * 3.5) + 'px';
      el.style.animationDuration = (5.2 + (i % 4) * 1.6) + 's';
      el.style.animationDelay = (-i * 0.95) + 's';
      container.appendChild(el);
    }
    return;
  }

  if (physics === 'winter_snow') {
    for (let i = 0; i < 8; i++) {
      const el = document.createElement('span');
      el.className = 'ambient-snow';
      el.innerText = icons[i % icons.length];
      el.style.left = (14 + (i * 11) % 84) + '%';
      el.style.fontSize = (11 + (i % 4) * 3) + 'px';
      el.style.animationDuration = (8.5 + (i % 4) * 2.3) + 's';
      el.style.animationDelay = (-i * 1.5) + 's';
      container.appendChild(el);
    }
    return;
  }

  // === V26b NEW ANIME & NATURE 3D PHYSICS ===
  if (physics === 'comet_streak') {
    for (let c = 0; c < 4; c++) {
      const st = document.createElement('span');
      st.className = 'weather-comet-streak';
      st.style.top = (6 + c * 16) + '%';
      st.style.right = (-20 + c * 14) + '%';
      st.style.animationDuration = (4.8 + c * 1.6) + 's';
      st.style.animationDelay = (-c * 1.9) + 's';
      container.appendChild(st);
    }
    for (let i = 0; i < 7; i++) {
      const el = document.createElement('span');
      el.className = 'ambient-firefly';
      el.innerText = icons[i % icons.length];
      el.style.top = (8 + (i * 12) % 74) + '%';
      el.style.right = (8 + (i * 15) % 80) + '%';
      el.style.fontSize = (11 + (i % 3) * 3) + 'px';
      el.style.animationDuration = (4.8 + (i % 3) * 1.5) + 's';
      el.style.animationDelay = (-i * 0.9) + 's';
      container.appendChild(el);
    }
    return;
  }

  if (physics === 'jjk_void') {
    const jjkColors = ['rgba(56,189,248,0.55)', 'rgba(192,132,252,0.55)', 'rgba(125,211,252,0.48)'];
    for (let i = 0; i < 8; i++) {
      const orb = document.createElement('span');
      orb.className = 'weather-jjk-orb';
      const sz = 10 + (i % 4) * 7;
      orb.style.width = sz + 'px';
      orb.style.height = sz + 'px';
      orb.style.left = (8 + (i * 12) % 84) + '%';
      orb.style.top = (10 + (i * 14) % 78) + '%';
      const col = jjkColors[i % jjkColors.length];
      orb.style.background = `radial-gradient(circle, #FFFFFF 0%, ${col} 55%, transparent 100%)`;
      orb.style.boxShadow = `0 0 14px ${col}`;
      orb.style.animationDuration = (4.2 + (i % 4) * 1.1) + 's';
      orb.style.animationDelay = (-i * 0.85) + 's';
      container.appendChild(orb);
    }
    return;
  }

  if (physics === 'wisteria_fall') {
    for (let i = 0; i < 9; i++) {
      const el = document.createElement('span');
      el.className = 'weather-wisteria-petal';
      el.innerText = icons[i % icons.length];
      el.style.left = (6 + (i * 11) % 88) + '%';
      el.style.fontSize = (12 + (i % 3) * 3.5) + 'px';
      el.style.animationDuration = (7.4 + (i % 4) * 1.9) + 's';
      el.style.animationDelay = (-i * 1.3) + 's';
      container.appendChild(el);
    }
    return;
  }

  if (physics === 'akatsuki_cloud') {
    for (let i = 0; i < 4; i++) {
      const cl = document.createElement('div');
      cl.className = 'weather-akatsuki-walker';
      cl.style.top = (8 + i * 19) + '%';
      cl.style.width = (88 + (i % 2) * 28) + 'px';
      cl.style.height = '48px';
      cl.style.setProperty('--cloud-op', isLockscreen ? '0.45' : '0.68');
      cl.style.animationDuration = (20 + i * 4.5) + 's';
      cl.style.animationDelay = (-i * 5.2) + 's';
      cl.innerHTML = `<svg viewBox="0 0 100 56" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M18 44 C8 44 6 30 16 26 C18 14 36 12 44 20 C54 12 74 18 76 30 C86 32 86 46 74 46 Z" fill="#DC2626" stroke="#FFFFFF" stroke-width="2.4" stroke-linejoin="round"/></svg>`;
      container.appendChild(cl);
    }
    return;
  }

  if (physics === 'mist_drift') {
    for (let m = 0; m < 4; m++) {
      const mist = document.createElement('div');
      mist.className = 'weather-mist-ribbon';
      mist.style.top = (14 + m * 20) + '%';
      mist.style.animationDuration = (16 + m * 4) + 's';
      mist.style.animationDelay = (-m * 4.5) + 's';
      container.appendChild(mist);
    }
    for (let i = 0; i < 6; i++) {
      const el = document.createElement('span');
      el.className = 'ambient-firefly';
      el.innerText = icons[i % icons.length];
      el.style.top = (12 + (i * 14) % 72) + '%';
      el.style.right = (10 + (i * 16) % 78) + '%';
      el.style.fontSize = (11 + (i % 2) * 3) + 'px';
      el.style.animationDuration = (6.0 + (i % 3) * 1.4) + 's';
      el.style.animationDelay = (-i * 1.1) + 's';
      container.appendChild(el);
    }
    return;
  }

  if (physics === 'sunset_dust' || physics === 'hinokami_sparks') {
    for (let i = 0; i < 9; i++) {
      const el = document.createElement('span');
      el.className = 'ambient-firefly';
      el.innerText = icons[i % icons.length];
      el.style.top = (8 + (i * 11) % 76) + '%';
      el.style.right = (6 + (i * 13) % 84) + '%';
      el.style.fontSize = (11 + (i % 3) * 3.5) + 'px';
      el.style.animationDuration = (4.6 + (i % 4) * 1.4) + 's';
      el.style.animationDelay = (-i * 0.85) + 's';
      container.appendChild(el);
    }
    return;
  }

  // Classic rising particles (10 elemen ringan)
  for (let i = 0; i < 10; i++) {
    const el = document.createElement('span');
    el.className = 'ambient-heart';
    el.innerText = icons[i % icons.length];
    el.style.left = ((i * 9.5 + 4) % 92) + '%';
    el.style.fontSize = (11 + (i % 4) * 2.5) + 'px';
    el.style.animationDuration = (9 + (i % 5) * 2.1) + 's';
    el.style.animationDelay = (-i * 1.45) + 's';
    container.appendChild(el);
  }
}

function initAmbientParticles(themeId) {
  const container = document.getElementById('ambientBg');
  if (!container) return;
  if (lastRenderedAmbientTheme === themeId && container.childElementCount > 0) return;
  lastRenderedAmbientTheme = themeId;
  populateThemeAtmosphere(container, themeId, false);
}

// Render atmosfer hidup & hiasan sudut di Lockscreen (berlaku untuk SEMUA 18 tema, aman di atas wallpaper!)
function renderPinScreenThemeAtmosphere(themeId) {
  const targetId = themeId || getActiveThemeId();
  const layer = document.getElementById('pinAtmosphereLayer');
  const ambientBox = document.getElementById('pinThemeAmbient');
  const cornerBox = document.getElementById('pinThemeCorner');
  if (!layer || !ambientBox || !cornerBox) return;

  const showAmbient = window.state?.settings?.ShowAmbient !== 'false';
  if (!showAmbient) {
    layer.classList.add('hidden');
    return;
  }
  layer.classList.remove('hidden');

  if (lastRenderedPinTheme === targetId && ambientBox.childElementCount > 0) return;
  lastRenderedPinTheme = targetId;

  populateThemeAtmosphere(ambientBox, targetId, true);

  const cornerSvg = SEASON_CORNER_SVGS[targetId] || LOCKSCREEN_CLASSIC_CORNER_SVGS[targetId] || '';
  if (cornerSvg) {
    cornerBox.innerHTML = cornerSvg;
    cornerBox.classList.remove('hidden');
  } else {
    cornerBox.innerHTML = '';
    cornerBox.classList.add('hidden');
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
  const url = normalizeSupabaseUrl(document.getElementById('cfgSupabaseUrl').value);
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
    window.state.pinUnlocked = true;
    window._identityPickerDismissedForEmail = '';
    localStorage.removeItem('ourFutureActiveSlot');
    localStorage.removeItem('ourFutureActiveSlotEmail');
    hideAuthScreen();
    await loadAllData(false);
    setupRealtime();
    if (getDetectedActorSlot()) {
      showToast(`Selamat datang kembali, ${getCurrentActorName()} 💖`);
    }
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
    window._identityPickerDismissedForEmail = '';
    localStorage.removeItem('ourFutureActiveSlot');
    localStorage.removeItem('ourFutureActiveSlotEmail');
    closeIdentityPickerModal(false);
    toggleSettingsModal(false);
    hidePinScreen();
    showAuthScreen();
    showToast('Berhasil keluar 👋');
  } catch (err) {
    showToast('Gagal keluar: ' + err.message);
  }
}

// ================= OPSIONAL PIN LOCK 6 DIGIT =================

function updatePinClock() {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

  const timeEl = document.getElementById('pinClockTime');
  const dateEl = document.getElementById('pinClockDate');
  if (timeEl) timeEl.innerText = `${hh}:${mm}`;
  if (dateEl) dateEl.innerText = `${days[now.getDay()]}, ${now.getDate()} ${months[now.getMonth()]}`;
}

function parsePinChibiPack() {
  try {
    const raw = window.state.settings.PinChibiPack;
    if (!raw) return {};
    const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch (_) {
    return {};
  }
}

function getChibiUrlForDigit(digit) {
  const pack = parsePinChibiPack();
  if (pack[digit]) {
    const signed = getCachedMediaUrl(pack[digit]);
    if (signed) return signed;
  }
  return `./assets/chibi/chibi-${digit}.png`;
}

function applyPinKeypadChibis() {
  const useChibi = window.state.settings.UsePinChibi !== 'false';
  const grid = document.getElementById('pinKeypadGrid');
  if (grid) {
    grid.className = 'relative z-10 grid grid-cols-3 gap-x-7 gap-y-3.5 pb-1';
  }

  PIN_DIGIT_ORDER.forEach(digit => {
    const btn = document.getElementById(`pinKey_${digit}`);
    if (!btn) return;
    const url = getChibiUrlForDigit(digit);
    btn.classList.toggle('has-chibi', useChibi);
    btn.innerHTML = `
      <span class="pin-bubble-glass"></span>
      <span class="pin-key-num">${digit}</span>
      ${useChibi ? `<img src="${url}" class="pin-chibi-edge" alt="Chibi ${digit}" loading="eager" onerror="this.style.display='none'">` : ''}
    `;
  });
}

function applyPinWallpaper() {
  const screen = document.getElementById('pinScreen');
  const bgLayer = document.getElementById('pinBgLayer');
  const bgImg = document.getElementById('pinBgImg');
  if (!screen || !bgLayer || !bgImg) return;

  const s = window.state.settings || {};
  const bgUrl = getCachedMediaUrl(s.LockBgPhoto);
  const blurMode = s.LockBgBlur || 'soft';

  if (bgUrl) {
    if (bgImg.src !== bgUrl) bgImg.src = bgUrl;
    bgImg.className = `pin-bg-img pin-blur-${blurMode}`;
    bgLayer.classList.remove('hidden');
    screen.classList.add('has-wallpaper');
  } else {
    bgLayer.classList.add('hidden');
    bgImg.removeAttribute('src');
    screen.classList.remove('has-wallpaper');
  }

  const dur = getTogetherDuration(s.Anniversary);
  const pinBadge = document.getElementById('pinDaysBadge');
  if (pinBadge) {
    if (dur) {
      pinBadge.innerText = `💕 ${dur.compact} bersama`;
    } else {
      pinBadge.innerText = `💕 ${s.Partner1 || 'Aku'} & ${s.Partner2 || 'Kamu'}`;
    }
  }

  applyPinKeypadChibis();
}

function showPinScreen() {
  currentPin = '';
  updatePinDots();
  updatePinClock();

  document.body.classList.add('pin-locked-active');
  const screen = document.getElementById('pinScreen');
  screen.style.opacity = '1';
  screen.style.transform = 'scale(1)';
  screen.classList.remove('hidden');
  screen.classList.add('flex');

  applyPinWallpaper();
  renderPinScreenThemeAtmosphere(getActiveThemeId());
  if (typeof renderCelebrationTakeover === 'function') renderCelebrationTakeover();

  clearInterval(pinClockInterval);
  pinClockInterval = setInterval(updatePinClock, 15000);
}

function hidePinScreen() {
  clearInterval(pinClockInterval);
  pinClockInterval = null;
  document.body.classList.remove('pin-locked-active');
  const screen = document.getElementById('pinScreen');
  screen.classList.add('hidden');
  screen.classList.remove('flex');
  screen.style.opacity = '1';
  screen.style.transform = 'scale(1)';
  if (window.state.session && window.state.pinUnlocked) {
    setTimeout(() => checkIdentityAfterLoad(), 180);
  }
}

function lockAppManually() {
  window.state.pinUnlocked = false;
  showPinScreen();
}

function playUnlockTransition(animType, onHideLockscreen, isTest = false) {
  const mode = animType || window.state.settings.UnlockAnim || 'cinematic';
  const screen = document.getElementById('pinScreen');

  if (mode === 'cinematic' && typeof playCinematicUnlockTransition === 'function') {
    playCinematicUnlockTransition({
      withPortal: true,
      speed: document.getElementById('setWelcomeSpeed')?.value || window.state.settings.WelcomeSpeed || 'cinematic',
      onHideLockscreen,
      isTest
    });
    return;
  }

  if (mode === 'none') {
    if (screen && !screen.classList.contains('hidden')) {
      screen.style.opacity = '0';
      setTimeout(() => {
        if (onHideLockscreen) onHideLockscreen();
      }, 170);
    } else if (onHideLockscreen) {
      onHideLockscreen();
    }
    return;
  }

  if (mode === 'curtain') {
    const shell = document.getElementById('unlockCurtainOverlay');
    const emblem = document.getElementById('unlockEmblem');
    const leftHalf = document.getElementById('unlockCurtainLeft');
    const rightHalf = document.getElementById('unlockCurtainRight');
    const bgUrl = getCachedMediaUrl(window.state.settings.LockBgPhoto);

    const imgHtml = bgUrl ? `<img src="${bgUrl}" alt=""><div class="pin-bg-overlay"></div>` : '';
    if (leftHalf) leftHalf.innerHTML = imgHtml;
    if (rightHalf) rightHalf.innerHTML = imgHtml;

    shell.classList.remove('hidden', 'open');
    emblem.classList.remove('play');
    void shell.offsetWidth; // Force reflow

    // Sembunyikan layar PIN tepat di balik tirai tertutup
    if (onHideLockscreen) onHideLockscreen();

    emblem.classList.add('play');
    triggerHeartBurst(['💖', '✨', '🔓', '💕']);

    setTimeout(() => {
      shell.classList.add('open');
    }, 110);

    setTimeout(() => {
      shell.classList.add('hidden');
      shell.classList.remove('open');
      emblem.classList.remove('play');
    }, 680);
    return;
  }

  if (mode === 'zoom') {
    triggerHeartBurst(['✨', '💖', '🌸']);
    if (screen && !screen.classList.contains('hidden')) {
      screen.style.opacity = '0';
      screen.style.transform = 'scale(1.12)';
      setTimeout(() => {
        if (onHideLockscreen) onHideLockscreen();
      }, 320);
    } else if (onHideLockscreen) {
      onHideLockscreen();
    }

    const homeSec = document.getElementById('tab-home');
    if (homeSec) {
      homeSec.classList.remove('home-stagger-active');
      void homeSec.offsetWidth;
      homeSec.classList.add('home-stagger-active');
      setTimeout(() => homeSec.classList.remove('home-stagger-active'), 650);
    }
    return;
  }

  if (mode === 'chibi') {
    const overlay = document.getElementById('unlockChibiOverlay');
    const chibiImg = document.getElementById('unlockChibiImg');
    const chibiWrap = document.getElementById('unlockChibiPop');
    const chibiTitle = document.getElementById('unlockChibiText');

    if (chibiImg) {
      const useDuo = typeof shouldUseCoupleHomeChibi === 'function' && shouldUseCoupleHomeChibi();
      chibiImg.src = useDuo ? renderCoupleDuoChibiDataUrl('hug') : getChibiUrlForDigit('0');
      chibiImg.className = useDuo
        ? 'w-44 h-36 object-contain drop-shadow-2xl'
        : 'w-32 h-32 object-contain drop-shadow-2xl';
    }
    if (chibiTitle) chibiTitle.innerText = `Welcome, ${window.state.settings.Partner1 || 'Aku'} & ${window.state.settings.Partner2 || 'Kamu'} ♥`;

    if (screen && !screen.classList.contains('hidden')) {
      screen.style.opacity = '0';
      screen.style.transform = 'scale(1.04)';
      setTimeout(() => { if (onHideLockscreen) onHideLockscreen(); }, 220);
    } else if (onHideLockscreen) {
      onHideLockscreen();
    }

    overlay.classList.remove('hidden');
    chibiWrap.classList.remove('unlock-chibi-pop');
    void chibiWrap.offsetWidth;
    chibiWrap.classList.add('unlock-chibi-pop');
    triggerHeartBurst(['💖', '✨', '🤗', '🌸']);

    setTimeout(() => {
      overlay.classList.add('hidden');
    }, 640);
  }
}

function testUnlockAnimation() {
  const selected = document.getElementById('setUnlockAnim')?.value || 'cinematic';
  toggleSettingsModal(false);
  setTimeout(() => playUnlockTransition(selected, null, true), 120);
}

function pressPin(num) {
  if (currentPin.length >= 6) return;
  currentPin += num;
  updatePinDots();

  const btn = document.getElementById(`pinKey_${num}`);
  if (btn) {
    btn.classList.remove('pin-key-pop');
    void btn.offsetWidth;
    btn.classList.add('pin-key-pop');
  }

  if (currentPin.length === 6) {
    setTimeout(() => {
      const validPin = String(window.state.settings.PIN || '123456');
      if (currentPin === validPin) {
        window.state.pinUnlocked = true;
        playUnlockTransition(window.state.settings.UnlockAnim || 'curtain', hidePinScreen);
      } else {
        const dots = document.getElementById('pinDots');
        dots.classList.add('animate-shake');
        setTimeout(() => {
          dots.classList.remove('animate-shake');
          currentPin = '';
          updatePinDots();
        }, 380);
      }
    }, 110);
  }
}

function clearPin() {
  currentPin = currentPin.slice(0, -1);
  updatePinDots();
}

function resetPinInput() {
  currentPin = '';
  updatePinDots();
}

function updatePinDots() {
  const dots = document.getElementById('pinDots')?.children;
  if (!dots) return;
  for (let i = 0; i < 6; i++) {
    dots[i].className = i < currentPin.length ? 'pin-dot filled' : 'pin-dot';
  }
  const resetBtn = document.getElementById('pinResetBtn');
  if (resetBtn) {
    resetBtn.style.opacity = currentPin.length > 0 ? '1' : '0';
    resetBtn.style.pointerEvents = currentPin.length > 0 ? 'auto' : 'none';
  }
}

// Dukungan keyboard fisik saat layar PIN aktif (laptop/PC)
document.addEventListener('keydown', (ev) => {
  const pinScreen = document.getElementById('pinScreen');
  if (!pinScreen || pinScreen.classList.contains('hidden')) return;
  if (/^\d$/.test(ev.key)) {
    ev.preventDefault();
    pressPin(ev.key);
  } else if (ev.key === 'Backspace') {
    ev.preventDefault();
    clearPin();
  } else if (ev.key === 'Escape') {
    ev.preventDefault();
    resetPinInput();
  }
});

// ================= HELPER SIMPAN SINGLE SETTING =================

async function upsertSettingsKeys(updatesObj) {
  window.state.settings = { ...window.state.settings, ...updatesObj };
  localStorage.setItem('ourFutureSettings', JSON.stringify(window.state.settings));
  if (!window.sb || !window.state.session) return;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    updateOfflineBanner();
    throw new Error('Tidak ada koneksi internet. Coba lagi saat sinyal kembali.');
  }
  markLocalTableWrite('settings');
  const rows = Object.entries(updatesObj).map(([key, value]) => ({ key, value: String(value) }));
  const { error } = await window.sb.from('settings').upsert(rows, { onConflict: 'key' });
  if (error) throw error;
}

// Safe Merge (fetch-then-merge) agar perubahan bersamaan dari 2 HP tidak saling timpa
async function safeMutateJsonSetting(key, mutatorFn, fallbackValue = []) {
  let baseVal = fallbackValue;
  try {
    baseVal = JSON.parse(window.state.settings[key] || JSON.stringify(fallbackValue));
  } catch (_) {
    baseVal = fallbackValue;
  }

  if (window.sb && window.state.session && (typeof navigator === 'undefined' || navigator.onLine !== false)) {
    try {
      const { data, error } = await window.sb.from('settings').select('value').eq('key', key).maybeSingle();
      if (!error && data?.value !== undefined && data?.value !== null && data.value !== '') {
        baseVal = JSON.parse(data.value);
      }
    } catch (_) {}
  }

  const nextVal = mutatorFn(baseVal);
  await upsertSettingsKeys({ [key]: JSON.stringify(nextVal) });
  return nextVal;
}

async function safeMutateMultipleJsonSettings(keys, mutatorFn) {
  const freshMap = {};
  keys.forEach(k => {
    try { freshMap[k] = JSON.parse(window.state.settings[k] || 'null'); } catch (_) { freshMap[k] = null; }
  });

  if (window.sb && window.state.session && (typeof navigator === 'undefined' || navigator.onLine !== false)) {
    try {
      const { data, error } = await window.sb.from('settings').select('key,value').in('key', keys);
      if (!error && Array.isArray(data)) {
        data.forEach(row => {
          try { freshMap[row.key] = JSON.parse(row.value); } catch (_) {}
        });
      }
    } catch (_) {}
  }

  const nextObj = mutatorFn(freshMap) || {};
  const payload = {};
  Object.entries(nextObj).forEach(([k, v]) => {
    payload[k] = typeof v === 'string' ? v : JSON.stringify(v);
  });
  await upsertSettingsKeys(payload);
  return nextObj;
}

// ================= INTERAKTIF BERANDA: MOOD, KIRIM PELUK, QUICK NOTE, QUICK THEME =================

function openMoodModal(slot) {
  editingMoodSlot = slot;
  const pName = slot === 'Mood1' ? (window.state.settings.Partner1 || 'Aku') : (window.state.settings.Partner2 || 'Kamu');
  const currentMood = window.state.settings[slot] || '🥰 Bahagia';

  document.getElementById('moodModalTitle').innerText = `Mood ${pName} Hari Ini`;
  document.getElementById('moodOptionsGrid').innerHTML = window.MOOD_OPTIONS.map(m => {
    const active = m === currentMood;
    return `
      <button type="button" onclick="selectMood('${escapeHtml(m)}')"
        class="p-3 rounded-2xl text-xs font-bold text-left transition active:scale-95 ${active ? 'btn-primary' : 'theme-soft text-strong'}">
        ${escapeHtml(m)}
      </button>`;
  }).join('');

  const modal = document.getElementById('moodModal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeMoodModal() {
  const modal = document.getElementById('moodModal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

async function selectMood(moodText) {
  closeMoodModal();
  const targetSlot = editingMoodSlot === 'Mood2' ? '2' : '1';
  if (typeof setChibiReactiveFocus === 'function') {
    setChibiReactiveFocus('mood', targetSlot);
  }
  try {
    await upsertSettingsKeys({ [editingMoodSlot]: moodText });
    if (typeof recordCoupleActivity === 'function') await recordCoupleActivity('mood', `mengganti mood ke ${moodText}`);
    applyBrandingAndHero();
    if (typeof refreshAllChibiAvatarsInDOM === 'function') refreshAllChibiAvatarsInDOM();
    if (typeof renderHomeExtras === 'function') renderHomeExtras();
    showToast(`Mood diperbarui: ${moodText}`);
  } catch (err) {
    showToast('Gagal memperbarui mood: ' + err.message);
  }
}

// ================= KIRIM & SALING BALAS GESTUR MANIS BERDUA (v22) =================

const COUPLE_GESTURES = {
  hug: {
    id: 'hug',
    icon: '🤗',
    label: 'Peluk Hangat',
    btnReply: '🤗 Balas Peluk',
    sendVerb: 'kirim peluk hangat 🤗',
    replyNotifVerb: 'membalas peluk hangatmu 🤗💕',
    pairText: 'saling berpelukan hangat! 💕',
    chibiQuote: 'Ciee, hangat banget habis saling pelukan erat berdua! 🤗💕',
    burst: ['🤗', '💖', '💕', '✨']
  },
  kiss: {
    id: 'kiss',
    icon: '💋',
    label: 'Cium Jauh',
    btnReply: '💋 Balas Cium',
    sendVerb: 'kirim cium jauh 💋',
    replyNotifVerb: 'membalas cium jauh darimu 💋💕',
    pairText: 'saling kirim cium jauh! 💕',
    chibiQuote: 'Ciee, saling kirim cium jauh nih~ pipinya langsung merah tuh! 💋💕',
    burst: ['💋', '💖', '💘', '✨']
  },
  miss: {
    id: 'miss',
    icon: '💌',
    label: 'Kangen Banget',
    btnReply: '💌 Kangen Juga',
    sendVerb: 'lagi kangen banget 💌',
    replyNotifVerb: 'membalas: kangen banget juga! 💌💕',
    pairText: 'lagi saling kangen banget! 💕',
    chibiQuote: 'Sama-sama lagi kangen berat yaa~ semoga cepat ketemu! 💌🥺',
    burst: ['💌', '🥺', '💖', '✨']
  },
  cheer: {
    id: 'cheer',
    icon: '✨',
    label: 'Kirim Semangat',
    btnReply: '✨ Semangat Juga',
    sendVerb: 'kirim semangat hari ini ✨',
    replyNotifVerb: 'membalas kirim semangat juga! ✨💕',
    pairText: 'saling kirim semangat! 💕',
    chibiQuote: 'Yeay! Saling support terus ya pasangan favoritku! ✨🚀',
    burst: ['✨', '🔥', '💖', '🌟']
  }
};

let isGestureTrayOpen = false;

function getGestureMeta(type) {
  return COUPLE_GESTURES[type] || COUPLE_GESTURES.hug;
}

function parseCoupleGesture() {
  try {
    const raw = window.state.settings.CoupleGesture;
    if (!raw) return null;
    const obj = typeof raw === 'string' ? JSON.parse(raw) : raw;
    return (obj && typeof obj === 'object' && obj.type) ? obj : null;
  } catch (_) {
    return null;
  }
}

function formatHHMM(isoStr) {
  const d = isoStr ? new Date(isoStr) : new Date();
  if (isNaN(d.getTime())) return '';
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

function toggleCoupleGestureTray(forceState) {
  isGestureTrayOpen = typeof forceState === 'boolean' ? forceState : !isGestureTrayOpen;
  renderCoupleGestureUI();
}

function onMainCoupleGestureClick() {
  const g = parseCoupleGesture();
  const mySlot = getCurrentActorSlot();
  if (g && !g.replied && g.fromSlot && g.fromSlot !== mySlot) {
    replyCoupleGesture();
  } else {
    toggleCoupleGestureTray();
  }
}

function renderCoupleGestureUI() {
  const s = window.state.settings || {};
  const mySlot = getCurrentActorSlot();
  const partnerSlot = mySlot === '1' ? '2' : '1';
  const partnerName = getPartnerNameBySlot(partnerSlot);
  const g = parseCoupleGesture();

  const mainBtn = document.getElementById('btnCoupleGestureMain');
  const trayEl = document.getElementById('coupleGestureTray');
  const pokeEl = document.getElementById('lastPokeText');
  const dailyBadge = document.getElementById('gestureDailyBadge');
  const subBtn = document.getElementById('btnGestureToggleTray');

  if (trayEl) {
    trayEl.classList.toggle('hidden', !isGestureTrayOpen);
  }

  const todayStr = new Date().toISOString().slice(0, 10);
  const dailyCnt = (g && g.dayDate === todayStr) ? (Number(g.dailyReplyCount) || 0) : 0;
  if (dailyBadge) {
    if (dailyCnt > 0) {
      dailyBadge.innerText = `💕 ${dailyCnt}x saling balas`;
      dailyBadge.classList.remove('hidden');
    } else {
      dailyBadge.classList.add('hidden');
    }
  }

  const isPendingFromPartner = Boolean(g && !g.replied && g.fromSlot && g.fromSlot !== mySlot);
  const isPendingFromMe = Boolean(g && !g.replied && g.fromSlot && g.fromSlot === mySlot);

  if (isPendingFromPartner) {
    const meta = getGestureMeta(g.type);
    const sender = g.fromName || partnerName;
    const tStr = formatHHMM(g.sentAt);
    if (mainBtn) {
      mainBtn.innerHTML = `<span>${escapeHtml(meta.btnReply)}</span>`;
      mainBtn.classList.add('gesture-reply-pulse');
    }
    if (pokeEl) {
      pokeEl.innerText = `${meta.icon} ${sender} ${meta.sendVerb}${tStr ? ' • ' + tStr : ''} — Ketuk untuk balas!`;
    }
    if (subBtn) subBtn.innerText = isGestureTrayOpen ? 'Tutup ▴' : 'Ganti ▾';
  } else {
    if (mainBtn) {
      mainBtn.innerHTML = `<span>🤗</span><span>${isGestureTrayOpen ? 'Tutup' : 'Sapa ▾'}</span>`;
      mainBtn.classList.remove('gesture-reply-pulse');
    }
    if (isPendingFromMe && g) {
      const meta = getGestureMeta(g.type);
      const tStr = formatHHMM(g.sentAt);
      if (pokeEl) {
        pokeEl.innerText = `${meta.icon} Kamu ${meta.sendVerb}${tStr ? ' • ' + tStr : ''} (menunggu ${partnerName}...)`;
      }
    } else if (g && g.replied) {
      const meta = getGestureMeta(g.type);
      const p1 = s.Partner1 || 'Aku';
      const p2 = s.Partner2 || 'Kamu';
      const tStr = formatHHMM(g.repliedAt || g.sentAt);
      if (pokeEl) {
        pokeEl.innerText = `${meta.icon} ${p1} & ${p2} ${meta.pairText}${tStr ? ' • ' + tStr : ''}`;
      }
    } else if (pokeEl) {
      pokeEl.innerText = s.LastPoke || 'Ketuk Sapa untuk kirim peluk atau cium jauh ke pasangan!';
    }
    if (subBtn) subBtn.innerText = isGestureTrayOpen ? 'Tutup ▴' : 'Kirim Sapa →';
  }
}

async function sendCoupleGesture(typeId = 'hug') {
  const meta = getGestureMeta(typeId);
  const actor = getCurrentActorName();
  const mySlot = getCurrentActorSlot();
  const nowIso = new Date().toISOString();
  const todayStr = nowIso.slice(0, 10);
  const hhmm = formatHHMM(nowIso);

  const prev = parseCoupleGesture();
  const prevCount = (prev && prev.dayDate === todayStr) ? (Number(prev.dailyReplyCount) || 0) : 0;

  const nextGesture = {
    type: meta.id,
    fromSlot: mySlot,
    fromName: actor,
    sentAt: nowIso,
    replied: false,
    repliedBy: '',
    repliedAt: '',
    dayDate: todayStr,
    dailyReplyCount: prevCount
  };
  const summaryLine = `${actor} ${meta.sendVerb} • ${hhmm}`;

  isGestureTrayOpen = false;
  if (typeof playAppSound === 'function') playAppSound('hug');
  triggerHeartBurst(meta.burst);

  try {
    await upsertSettingsKeys({
      LastPoke: summaryLine,
      CoupleGesture: JSON.stringify(nextGesture)
    });
    renderCoupleGestureUI();
    if (typeof recordCoupleActivity === 'function') {
      await recordCoupleActivity('hug', `${meta.sendVerb} — yuk balas di Beranda!`);
    }
    showToast(`${meta.icon} Terkirim! Menunggu balasan pasangan 💖`);
  } catch (err) {
    showToast('Gagal mengirim sapaan: ' + err.message);
  }
}

async function replyCoupleGesture() {
  const prev = parseCoupleGesture();
  if (!prev) return toggleCoupleGestureTray(true);

  const meta = getGestureMeta(prev.type);
  const myName = getCurrentActorName();
  const s = window.state.settings || {};
  const p1 = s.Partner1 || 'Aku';
  const p2 = s.Partner2 || 'Kamu';
  const senderName = prev.fromName || (myName === p1 ? p2 : p1);
  const nowIso = new Date().toISOString();
  const todayStr = nowIso.slice(0, 10);
  const hhmm = formatHHMM(nowIso);

  const baseCount = (prev.dayDate === todayStr) ? (Number(prev.dailyReplyCount) || 0) : 0;
  const nextGesture = {
    ...prev,
    replied: true,
    repliedBy: myName,
    repliedAt: nowIso,
    dayDate: todayStr,
    dailyReplyCount: baseCount + 1
  };
  const pairedLine = `${meta.icon} ${p1} & ${p2} ${meta.pairText} • ${hhmm}`;

  isGestureTrayOpen = false;
  if (typeof playAppSound === 'function') playAppSound('success');
  triggerHeartBurst(meta.burst);

  try {
    await upsertSettingsKeys({
      LastPoke: pairedLine,
      CoupleGesture: JSON.stringify(nextGesture)
    });
    renderCoupleGestureUI();
    if (typeof renderLivingChibiBuddy === 'function') renderLivingChibiBuddy(true);
    if (typeof recordCoupleActivity === 'function') {
      await recordCoupleActivity('hug', `${meta.replyNotifVerb} (${senderName} & ${myName})`);
    }
    showToast(`${pairedLine}`, 3400);
  } catch (err) {
    showToast('Gagal membalas sapaan: ' + err.message);
  }
}

function sendCoupleHug() {
  onMainCoupleGestureClick();
}

function openQuickNoteModal() {
  document.getElementById('quickNoteInput').value = window.state.settings.Quote || '';
  if (typeof renderQuickNotePickers === 'function') {
    tempQuickTape = window.state.settings.TapeStyle || 'polka';
    tempQuickSticker = window.state.settings.NoteSticker || '💌';
    renderQuickNotePickers();
  }
  const m = document.getElementById('quickNoteModal');
  m.classList.remove('hidden');
  m.classList.add('flex');
  setTimeout(() => document.getElementById('quickNoteInput')?.focus(), 100);
}

function closeQuickNoteModal() {
  if (typeof applyTapeStyle === 'function') {
    applyTapeStyle(window.state.settings.TapeStyle || 'polka');
  }
  const m = document.getElementById('quickNoteModal');
  m.classList.add('hidden');
  m.classList.remove('flex');
}

async function saveQuickNote(e) {
  e.preventDefault();
  const val = document.getElementById('quickNoteInput').value.trim();
  if (!val) return showToast('Tulis catatan kecil dulu ya 💌');
  try {
    const updates = { Quote: val };
    if (typeof tempQuickTape !== 'undefined') updates.TapeStyle = tempQuickTape;
    if (typeof tempQuickSticker !== 'undefined') updates.NoteSticker = tempQuickSticker;
    await upsertSettingsKeys(updates);
    if (typeof recordCoupleActivity === 'function') await recordCoupleActivity('note', 'memperbarui Love Note & washi tape');
    closeQuickNoteModal();
    applyBrandingAndHero();
    if (typeof renderHomeExtras === 'function') renderHomeExtras();
    triggerHeartBurst([updates.NoteSticker || '💌', '✨', '💖']);
    showToast('Love Note & Washi Tape diperbarui 💌');
  } catch (err) {
    showToast('Gagal menyimpan catatan: ' + err.message);
  }
}

function cycleThemeQuick() {
  const current = getActiveThemeId();
  const idx = window.THEMES.findIndex(t => t.id === current);
  const next = window.THEMES[(idx + 1) % window.THEMES.length];
  selectThemeOption(next.id);
}

// ================= LOAD DATA & REALTIME SYNC =================

function collectAllMediaPaths(settingsObj = window.state.settings || {}) {
  let chibiPaths = [];
  try {
    const parsedPack = JSON.parse(settingsObj.PinChibiPack || '{}');
    chibiPaths = Object.values(parsedPack || {}).filter(Boolean);
  } catch (_) {}

  let capsulePaths = [];
  try {
    const parsedCaps = JSON.parse(settingsObj.TimeCapsules || '[]');
    capsulePaths = (Array.isArray(parsedCaps) ? parsedCaps : []).map(c => c.photoPath).filter(Boolean);
  } catch (_) {}

  let outfitPaths = [];
  try {
    const parsedOutfits = JSON.parse(settingsObj.PlaceOutfits || '{}');
    if (parsedOutfits && typeof parsedOutfits === 'object') {
      outfitPaths = Object.values(parsedOutfits).map(o => o?.photoPath).filter(Boolean);
    }
  } catch (_) {}

  return [
    settingsObj.CouplePhoto,
    settingsObj.LockBgPhoto,
    settingsObj.Partner1Avatar,
    settingsObj.Partner2Avatar,
    ...chibiPaths,
    ...capsulePaths,
    ...outfitPaths,
    ...(window.state.places || []).map(p => p.foto_url),
    ...(window.state.memories || []).map(m => m.foto_url)
  ].filter(Boolean);
}

// Auto-segarkan Signed URL privat sebelum kedaluwarsa (0 byte kuota penyimpanan)
async function refreshExpiringMediaUrls(forceAll = false) {
  if (!window.sb || !window.state.session) return false;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return false;
  const now = Date.now();
  const paths = collectAllMediaPaths();
  const expiring = paths.filter(p => {
    if (!p || p.startsWith('http') || p.startsWith('data:')) return false;
    const c = window.state.mediaCache[p];
    if (forceAll) return true;
    return !c || !c.url || c.expiresAt <= now + 10 * 60 * 1000;
  });
  if (!expiring.length) return false;
  // Kosongkan cache untuk path yang hampir habis agar prefetchMediaUrls membuat Signed URL segar
  expiring.forEach(p => { delete window.state.mediaCache[p]; });
  await prefetchMediaUrls(expiring);
  lastMediaRefreshAt = Date.now();
  renderSmart('all');
  return true;
}

function setSyncButtonsLoading(isLoading) {
  const qSyncIcon = document.getElementById('settingsQuickSyncIcon');
  if (qSyncIcon) qSyncIcon.innerText = isLoading ? '⏳' : '↻';
}

async function loadAllData(silent = false) {
  if (!window.sb || !window.state.session) return;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    updateOfflineBanner();
    if (!silent) showToast('Sedang offline — menampilkan data tersimpan 📡');
    return;
  }
  setSyncButtonsLoading(true);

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

    await prefetchMediaUrls(collectAllMediaPaths(settingsObj));
    lastFullSyncAt = Date.now();
    lastMediaRefreshAt = Date.now();

    renderSmart('all');

    if (settingsObj.RequirePIN === 'true' && !window.state.pinUnlocked) {
      showPinScreen();
    } else {
      checkIdentityAfterLoad();
      if (typeof maybePlayLaunchWelcome === 'function') maybePlayLaunchWelcome();
    }

    if (typeof checkAndDispatchDueRemindersInApp === 'function') {
      setTimeout(() => checkAndDispatchDueRemindersInApp(), 1500);
    }
    if (!silent) showToast('Tersinkronisasi dengan ruang kita 💖');
  } catch (err) {
    console.error(err);
    showToast('Gagal memuat data: ' + (err.message || 'Cek koneksi'));
  } finally {
    setSyncButtonsLoading(false);
  }
}

// Smart Partial Sync: hanya ambil tabel yang berubah dari HP pasangan (super hemat & bebas kedip!)
async function loadTableData(tableName) {
  if (!window.sb || !window.state.session) return;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return;

  try {
    if (tableName === 'settings') {
      const { data, error } = await window.sb.from('settings').select('*');
      if (error) throw error;
      const settingsObj = { ...window.state.settings };
      (data || []).forEach(row => { settingsObj[row.key] = String(row.value ?? ''); });
      window.state.settings = settingsObj;
      localStorage.setItem('ourFutureSettings', JSON.stringify(settingsObj));
      await prefetchMediaUrls(collectAllMediaPaths(settingsObj));
      renderSmart('settings');
    } else if (tableName === 'targets' || tableName === 'transaksi') {
      const [tarRes, txRes] = await Promise.all([
        window.sb.from('targets').select('*').order('created_at', { ascending: true }),
        window.sb.from('transaksi').select('*').order('tanggal', { ascending: false }).order('created_at', { ascending: false })
      ]);
      if (tarRes.error) throw tarRes.error;
      if (txRes.error) throw txRes.error;
      window.state.targets = tarRes.data || [];
      window.state.transaksi = txRes.data || [];
      renderSmart('finance');
    } else if (tableName === 'places') {
      const { data, error } = await window.sb.from('places').select('*').order('created_at', { ascending: false });
      if (error) throw error;
      window.state.places = data || [];
      await prefetchMediaUrls(window.state.places.map(p => p.foto_url));
      renderSmart('places');
    } else if (tableName === 'memories') {
      const { data, error } = await window.sb.from('memories').select('*').order('tanggal', { ascending: false }).order('created_at', { ascending: false });
      if (error) throw error;
      window.state.memories = data || [];
      await prefetchMediaUrls(window.state.memories.map(m => m.foto_url));
      renderSmart('memories');
    } else {
      await loadAllData(true);
    }
  } catch (err) {
    console.warn('Partial sync gagal:', tableName, err);
  }
}

function setupRealtime() {
  if (!window.sb || realtimeChannel) return;
  const pendingTables = new Set();
  const pendingPayloads = {};
  let debounceTimer = null;

  const onRemoteChange = (tableName, payload) => {
    // Tahan pantulan Realtime dari perubahan yang baru dibuat HP ini sendiri (anti-kedip!)
    if (isRecentLocalWrite(tableName)) return;

    const prevLog = typeof parseActivityLog === 'function' ? parseActivityLog() : [];
    const prevTopId = prevLog[0]?.id || '';
    pendingTables.add(tableName);
    pendingPayloads[tableName] = payload;

    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(async () => {
      const tables = [...pendingTables];
      const payloadsCopy = { ...pendingPayloads };
      pendingTables.clear();

      if (tables.length >= 3) {
        await loadAllData(true);
      } else {
        for (const tbl of tables) {
          await loadTableData(tbl);
        }
      }

      const nextLog = typeof parseActivityLog === 'function' ? parseActivityLog() : [];
      const me = getCurrentActorName();
      let partnerNotified = false;
      if (nextLog[0] && nextLog[0].id !== prevTopId && nextLog[0].actor !== me) {
        const act = nextLog[0];
        showToast(`🔔 ${act.actor} ${act.text}`, 3400);
        partnerNotified = true;
      } else if (payloadsCopy.transaksi?.new?.oleh && payloadsCopy.transaksi.new.oleh !== me) {
        const tx = payloadsCopy.transaksi.new;
        showToast(`💖 ${tx.oleh} baru saja mencatat ${tx.kategori} (${formatRp(tx.nominal)})`, 3400);
        partnerNotified = true;
      } else if (payloadsCopy.memories?.new?.oleh && payloadsCopy.memories.new.oleh !== me) {
        const mm = payloadsCopy.memories.new;
        showToast(`📸 ${mm.oleh} mengunggah kenangan "${mm.judul || 'baru'}"`, 3400);
        partnerNotified = true;
      } else if (payloadsCopy.places?.new?.oleh && payloadsCopy.places.new.oleh !== me) {
        const pl = payloadsCopy.places.new;
        showToast(`🗺️ ${pl.oleh} menambah tempat "${pl.nama || 'baru'}"`, 3400);
        partnerNotified = true;
      }
      if (partnerNotified && typeof playAppSound === 'function') {
        playAppSound('notif');
      }
    }, 320);
  };

  realtimeChannel = window.sb
    .channel('couple-space-realtime')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'settings' }, (p) => onRemoteChange('settings', p))
    .on('postgres_changes', { event: '*', schema: 'public', table: 'targets' }, (p) => onRemoteChange('targets', p))
    .on('postgres_changes', { event: '*', schema: 'public', table: 'transaksi' }, (p) => onRemoteChange('transaksi', p))
    .on('postgres_changes', { event: '*', schema: 'public', table: 'places' }, (p) => onRemoteChange('places', p))
    .on('postgres_changes', { event: '*', schema: 'public', table: 'memories' }, (p) => onRemoteChange('memories', p))
    .subscribe();
}


// ================= 11 GAYA BINGKAI FOTO PASANGAN 3D (v25a) =================

const COUPLE_FRAME_STYLES = [
  { id: 'adaptive',  label: '✨ Adaptif Tema',     fullLabel: '✨ Adaptif Ikut Tema (Otomatis)' },
  { id: 'royal',     label: '👑 Royal Pearl',      fullLabel: '👑 Royal Filigree Pearl 3D' },
  { id: 'ice',       label: '❄️ Crystal Salju',    fullLabel: '❄️ Crystal Frost & Salju 3D' },
  { id: 'heart',     label: '💗 Crystal Heart',    fullLabel: '💗 Sweet Crystal Heart 3D' },
  { id: 'floral',    label: '🌸 Sakura Wreath',    fullLabel: '🌸 Botanical Sakura Wreath 3D' },
  { id: 'starlight', label: '🪞 Gold Mirror',      fullLabel: '🪞 Starlight Gold Mirror 3D' },
  { id: 'aqua',      label: '🫧 Mermaid Shell',    fullLabel: '🫧 Mermaid Pearl & Shell 3D' },
  { id: 'autumn',    label: '🍁 Maple Clover',     fullLabel: '🍁 Maple & Clover Filigree 3D' },
  { id: 'stamp',     label: '🎟️ Perangko 3D',      fullLabel: '🎟️ Scalloped Scrapbook Stamp 3D' },
  { id: 'polaroid',  label: '🖼️ Polaroid',         fullLabel: '🖼️ Polaroid Romantis Klasik' },
  { id: 'circle',    label: '⭕ Bulat Elegan',     fullLabel: '⭕ Bulat Elegan Klasik' }
];

const THEME_TO_ADAPTIVE_FRAME = {
  real_snow: 'ice',
  winter_aurora: 'ice',
  real_rain: 'aqua',
  real_cloudy: 'aqua',
  summer_mermaid: 'aqua',
  real_autumn: 'autumn',
  autumn_maple: 'autumn',
  emerald: 'autumn',
  real_storm: 'starlight',
  summer_firefly: 'starlight',
  midnight: 'starlight',
  obsidian: 'starlight',
  spring_fairy: 'floral',
  crimson: 'floral',
  sakura: 'heart',
  kuromi: 'heart',
  berry: 'heart',
  velvet: 'royal',
  sunset_beach: 'autumn',
  sunflower_summer: 'floral',
  after_rain_rainbow: 'aqua',
  misty_pine: 'autumn',
  anime_konoha: 'autumn',
  anime_akatsuki: 'starlight',
  anime_wisteria: 'floral',
  anime_hinokami: 'aqua',
  anime_comet: 'starlight',
  anime_forger: 'royal',
  anime_jjk: 'starlight',
  anime_grandline: 'aqua',
  anime_ghibli: 'floral',
  anime_frieren: 'ice'
};

function resolveEffectiveFrameId(rawStyle) {
  const clean = String(rawStyle || 'adaptive').trim();
  const valid = COUPLE_FRAME_STYLES.some(f => f.id === clean) ? clean : 'polaroid';
  if (valid === 'adaptive') {
    const tid = typeof getActiveThemeId === 'function' ? getActiveThemeId() : 'sakura';
    return THEME_TO_ADAPTIVE_FRAME[tid] || 'royal';
  }
  return valid;
}

function renderCoupleFrameElement(el, sizeClasses, photoUrl, rawStyle) {
  if (!el) return;
  const eff = resolveEffectiveFrameId(rawStyle);
  const mediaHTML = photoUrl
    ? `<img src="${photoUrl}" class="w-full h-full object-cover" alt="Couple">`
    : `<div class="frame-placeholder w-full h-full flex items-center justify-center text-white" style="background: var(--hero-grad);">👩‍❤️‍👨</div>`;

  if (eff === 'circle' || eff === 'polaroid') {
    const cls = eff === 'circle' ? 'frame-circle' : 'frame-polaroid';
    el.className = `${cls} ${sizeClasses} flex items-center justify-center overflow-hidden`;
    el.innerHTML = mediaHTML;
    return;
  }

  let shapeKind = 'frame-3d-ring';
  if (eff === 'heart') shapeKind = 'frame-3d-heart';
  else if (eff === 'stamp') shapeKind = 'frame-3d-stamp';

  el.className = `frame-3d ${shapeKind} frame-3d-${eff} ${sizeClasses}`;
  el.innerHTML = `<div class="frame-photo-inner flex items-center justify-center">${mediaHTML}</div>`;
}

function refreshAllCoupleFrames() {
  const s = window.state?.settings || {};
  const photoUrl = getCachedMediaUrl(s.CouplePhoto);
  const rawStyle = s.FrameStyle || 'polaroid';
  renderCoupleFrameElement(document.getElementById('startupFrame'), 'w-32 h-32 text-5xl', photoUrl, rawStyle);
  renderCoupleFrameElement(document.getElementById('pinFrame'), 'w-20 h-20 text-3xl animate-float', photoUrl, rawStyle);
  renderCoupleFrameElement(document.getElementById('heroCoupleFrame'), 'w-24 h-24 text-3xl', photoUrl, rawStyle);
}

function selectSettingsFrameChip(styleId) {
  const sel = document.getElementById('setFrameStyle');
  if (sel) sel.value = styleId;
  renderSettingsPhotoPreview();
}

function renderSettingsFrameChips(activeId) {
  const wrap = document.getElementById('settingsFrameChips');
  if (!wrap) return;
  wrap.innerHTML = COUPLE_FRAME_STYLES.map(f => `
    <button type="button" onclick="selectSettingsFrameChip('${f.id}')"
      class="frame-style-chip ${activeId === f.id ? 'active' : ''}">
      ${escapeHtml(f.label)}
    </button>
  `).join('');
}

// ================= RENDER BRANDING, HERO BANNER & COUPLE WIDGETS =================

function applyBrandingAndHero() {
  const s = window.state.settings;
  const title = s.AppTitle || 'Our Future';
  const p1 = s.Partner1 || 'Aku';
  const p2 = s.Partner2 || 'Kamu';
  const photoUrl = getCachedMediaUrl(s.CouplePhoto);

  applyTheme(getActiveThemeId());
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

  // Sapaan waktu dinamis
  const greetEl = document.getElementById('heroGreeting');
  if (greetEl) greetEl.innerText = `${getTimeGreeting()}, ruang kita ✨`;

  // Anniversary & Penghitung Lama Bersama (Format Ringkas: Tahun, Bulan, Hari)
  const togetherDur = getTogetherDuration(s.Anniversary);
  const annivBadge = document.getElementById('heroDaysBadge');
  const startupAnniv = document.getElementById('startupAnniv');
  if (togetherDur) {
    if (annivBadge) {
      annivBadge.innerText = `💕 ${togetherDur.compact} bersama`;
      annivBadge.classList.remove('hidden');
    }
    if (startupAnniv) {
      startupAnniv.innerText = `${togetherDur.compact} bersama sejak ${formatPrettyDate(s.Anniversary)}`;
      startupAnniv.classList.remove('hidden');
    }
  } else {
    if (annivBadge) {
      annivBadge.innerText = '✨ Atur tanggal jadian di ⚙️';
      annivBadge.classList.remove('hidden');
    }
    startupAnniv?.classList.add('hidden');
  }

  // Countdown Pintar (Format Ringkas Sejajar: Tahun, Bulan, Hari)
  let cdTitle = s.CountdownTitle || '';
  let cdDate = s.CountdownDate || '';
  if (!cdDate && window.state.targets?.length) {
    const withDeadlines = window.state.targets
      .filter(t => t.deadline && daysUntil(t.deadline) !== null && daysUntil(t.deadline) >= 0)
      .sort((a, b) => new Date(a.deadline) - new Date(b.deadline));
    if (withDeadlines.length) {
      cdTitle = `${withDeadlines[0].ikon || '💍'} ${withDeadlines[0].nama}`;
      cdDate = withDeadlines[0].deadline;
    }
  }
  window._activeCountdownMeta = { title: cdTitle || 'Hari Spesial', date: cdDate };
  const cdPill = document.getElementById('heroCountdownPill');
  if (cdPill) {
    const cdDur = getCountdownDuration(cdDate);
    if (cdDur) {
      cdPill.innerText = cdDur.totalDays === 0
        ? `🎉 Hari ini: ${cdTitle || 'Hari Spesial'}!`
        : `⏳ ${cdDur.compact} menuju ${cdTitle || 'Hari Spesial'}`;
      cdPill.classList.remove('hidden');
    } else {
      cdPill.classList.add('hidden');
    }
  }

  // Mood Berdua & Kirim Peluk Widget + Avatar Chibi Masing-Masing
  const m1Name = document.getElementById('moodName1');
  const m2Name = document.getElementById('moodName2');
  const m1Val = document.getElementById('moodVal1');
  const m2Val = document.getElementById('moodVal2');
  const m1Av = document.getElementById('moodAvatar1');
  const m2Av = document.getElementById('moodAvatar2');
  if (m1Name) m1Name.innerText = p1;
  if (m2Name) m2Name.innerText = p2;
  if (m1Val) m1Val.innerText = s.Mood1 || '🥰 Bahagia';
  if (m2Val) m2Val.innerText = s.Mood2 || '💖 Semangat';
  if (m1Av) m1Av.src = getPartnerAvatarUrl('1');
  if (m2Av) m2Av.src = getPartnerAvatarUrl('2');

  renderCoupleGestureUI();

  // Bingkai Foto Pasangan (11 Gaya Bingkai 3D & Klasik + Adaptif Tema)
  refreshAllCoupleFrames();
  applyPinWallpaper();

  const ha = document.getElementById('headerAvatar');
  if (ha) {
    ha.innerHTML = photoUrl
      ? `<img src="${photoUrl}" class="w-full h-full rounded-full object-cover" alt="Couple">`
      : `<div class="w-full h-full rounded-full flex items-center justify-center text-base theme-soft">👩‍❤️‍👨</div>`;
  }

  // Quote / Love Note
  const quoteEl = document.getElementById('displayQuote');
  if (quoteEl) quoteEl.innerText = `"${s.Quote || 'Langkah kecil hari ini, untuk masa depan kita berdua.'}"`;

  const qLockLabel = document.getElementById('settingsQuickLockLabel');
  if (qLockLabel) qLockLabel.innerText = s.RequirePIN === 'true' ? 'Kunci PIN' : 'Atur PIN';

  const ambientEl = document.getElementById('ambientBg');
  if (ambientEl) ambientEl.style.display = s.ShowAmbient === 'false' ? 'none' : 'block';
  const activeTheme = getActiveThemeId();
  renderSeasonCornerDecor(activeTheme);
  renderPinScreenThemeAtmosphere(activeTheme);
}


function onHeroDaysClick() {
  const s = window.state.settings || {};
  const dur = getTogetherDuration(s.Anniversary);
  if (!dur) {
    toggleSettingsModal(true);
    return;
  }
  showToast(`💕 Total ${dur.inclusiveDays.toLocaleString('id-ID')} hari bersama sejak ${formatPrettyDate(s.Anniversary)}`, 3200);
}

function onHeroCountdownClick() {
  const meta = window._activeCountdownMeta || {};
  const dur = getCountdownDuration(meta.date);
  if (!dur) return;
  if (dur.totalDays === 0) {
    showToast(`🎉 Selamat! Hari ini adalah ${meta.title}!`, 3200);
  } else {
    showToast(`⏳ Total ${dur.totalDays.toLocaleString('id-ID')} hari lagi menuju ${meta.title}`, 3200);
  }
}

function renderTabByName(tab) {
  try {
    if (tab === 'finance' && typeof renderFinance === 'function') renderFinance();
    else if (tab === 'places' && typeof renderPlaces === 'function') renderPlaces();
    else if (tab === 'memories' && typeof renderMemories === 'function') renderMemories();
    else if (tab === 'wishlist' && typeof renderWishlistPage === 'function') renderWishlistPage();
    dirtyTabs.delete(tab);
  } catch (e) {
    console.error(`Render ${tab} error:`, e);
  }
}

// Render Cerdas (Lazy Render per Tab): hanya render Beranda + tab yang sedang aktif!
function renderSmart(scope = 'all') {
  const activeTab = window.state.currentTab || 'home';
  try { applyBrandingAndHero(); } catch (e) { console.error('Hero render error:', e); }
  try { if (typeof renderCelebrationTakeover === 'function') renderCelebrationTakeover(); } catch (e) { console.error('Celebration render error:', e); }

  if (scope === 'all' || scope === 'settings') {
    ['finance', 'wishlist', 'places', 'memories'].forEach(t => dirtyTabs.add(t));
    try { if (typeof renderHomeExtras === 'function') renderHomeExtras(); } catch (e) { console.error('Extras render error:', e); }
    // Update ringkasan Beranda yang ringan
    if (activeTab === 'home') {
      try { if (typeof renderHomeMemoriesStrip === 'function') renderHomeMemoriesStrip(); } catch (_) {}
      try { if (typeof renderFinance === 'function') { renderFinance(); dirtyTabs.delete('finance'); } } catch (_) {}
    } else {
      renderTabByName(activeTab);
    }
    if (!document.getElementById('settingsModal')?.classList.contains('hidden')) {
      renderSettingsHomeSummary();
      if (typeof refreshPushSettingsUI === 'function') refreshPushSettingsUI();
      if (typeof renderReminderSettingsPanel === 'function') renderReminderSettingsPanel();
    }
    return;
  }

  dirtyTabs.add(scope);
  if (scope === 'finance') {
    // Selalu segarkan angka tabungan Beranda + tab finance jika aktif
    renderTabByName('finance');
  } else if (scope === 'memories') {
    try { if (typeof renderHomeMemoriesStrip === 'function') renderHomeMemoriesStrip(); } catch (_) {}
    if (activeTab === 'memories') renderTabByName('memories');
  } else if (scope === 'places') {
    if (activeTab === 'places' || activeTab === 'home') renderTabByName('places');
  } else if (activeTab === scope) {
    renderTabByName(scope);
  }
}

function renderAll() {
  renderSmart('all');
}

// ================= NAVIGASI & QUICK ACTION SHEET =================

function switchTab(tab) {
  window.state.currentTab = tab;
  document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
  document.getElementById('tab-' + tab)?.classList.add('active');

  ['home', 'finance', 'wishlist', 'places', 'memories'].forEach(id => {
    document.getElementById('nav-' + id)?.classList.toggle('active', id === tab);
  });

  if (dirtyTabs.has(tab)) {
    renderTabByName(tab);
  } else {
    if (tab === 'finance' && window.state.financeSubTab === 'report') {
      renderHistoryAndChart();
    }
    if (tab === 'wishlist' && typeof renderWishlistPage === 'function') {
      renderWishlistPage();
    }
  }
  if (tab === 'places' && typeof refreshPlacesMapView === 'function') {
    setTimeout(() => refreshPlacesMapView(), 120);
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

const SETTINGS_PAGE_TITLES = {
  home: 'Pengaturan',
  profile: 'Profil & Hari Spesial 💕',
  personalize: 'Tampilan, Love Note & Lagu ✨',
  security: 'Keamanan & Layar Kunci 🔐',
  email: 'Notifikasi Push & Email 🔔'
};

const FAV_THEMES_STORAGE_KEY = 'ourFutureFavThemes';
let themeModalCategory = 'auto'; // 'weather' | 'fantasy' | 'classic' | 'anime'
let themeModalFilter = 'all';    // 'all' | 'light' | 'dark' | 'fav'

function getFavoriteThemeIds() {
  try {
    const raw = localStorage.getItem(FAV_THEMES_STORAGE_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr : [];
  } catch (_) {
    return [];
  }
}

function toggleFavoriteTheme(themeId, ev) {
  if (ev) ev.stopPropagation();
  const favs = new Set(getFavoriteThemeIds());
  if (favs.has(themeId)) {
    favs.delete(themeId);
  } else {
    favs.add(themeId);
  }
  localStorage.setItem(FAV_THEMES_STORAGE_KEY, JSON.stringify([...favs]));
  renderThemeSwatches();
}

function getThemeCategoryKey(t) {
  if (t.anime3d) return 'anime';
  if (t.realWeather || t.nature3d) return 'weather';
  if (t.seasonal) return 'fantasy';
  return 'classic';
}

function setThemeModalCategory(catId) {
  themeModalCategory = catId;
  if (themeModalFilter === 'fav') themeModalFilter = 'all';
  renderThemeSwatches();
}

function setThemeModalFilter(filterId) {
  themeModalFilter = filterId;
  renderThemeSwatches();
}

function openThemeModal() {
  tempSelectedTheme = getActiveThemeId();
  const activeObj = window.THEMES.find(t => t.id === tempSelectedTheme) || window.THEMES[0];
  themeModalCategory = getThemeCategoryKey(activeObj);
  themeModalFilter = 'all';
  renderThemeSwatches();
  const m = document.getElementById('themeModal');
  if (!m) return;
  m.classList.remove('hidden');
  m.classList.add('flex');
}

function closeThemeModal() {
  const m = document.getElementById('themeModal');
  if (!m) return;
  m.classList.add('hidden');
  m.classList.remove('flex');
}

function buildThemeTileHTML(t, activeId, favSet) {
  const isSel = activeId === t.id;
  const isFav = favSet.has(t.id);
  const subTag = t.seasonTag
    ? `${t.seasonTag} • ${t.dark ? '🌙 Gelap' : '☀️ Terang'}`
    : (t.dark ? '🌙 Gelap' : '☀️ Terang');
  return `
    <div onclick="selectThemeOption('${t.id}')" role="button" tabindex="0"
      class="theme-picker-tile cursor-pointer ${isSel ? 'selected' : ''}">
      <div class="flex items-center justify-between w-full gap-1">
        <div class="flex items-center gap-1.5 min-w-0">
          <span class="text-lg leading-none">${t.emoji}</span>
          <div class="flex -space-x-1">
            ${t.colors.map(c => `<span class="w-3 h-3 rounded-full border border-white/70 shadow-sm" style="background:${c}"></span>`).join('')}
          </div>
        </div>
        <button type="button" onclick="toggleFavoriteTheme('${t.id}', event)"
          class="theme-fav-star ${isFav ? 'active' : ''}" title="${isFav ? 'Hapus dari Favorit' : 'Simpan ke Favorit'}">
          ${isFav ? '⭐' : '☆'}
        </button>
      </div>
      <div class="w-full space-y-0.5 text-left">
        <div class="flex items-center justify-between gap-1 w-full">
          <span class="text-[11px] font-bold text-strong truncate">${escapeHtml(t.name)}</span>
          ${isSel ? '<span class="text-[8.5px] font-extrabold text-accent shrink-0">✓ Aktif</span>' : ''}
        </div>
        <p class="text-[9px] font-semibold text-muted truncate">${escapeHtml(subTag)}</p>
      </div>
    </div>`;
}

function renderThemeSwatches() {
  const container = document.getElementById('themeSwatchGrid');
  if (!container) return;
  const activeId = getActiveThemeId();
  const activeObj = window.THEMES.find(t => t.id === activeId) || window.THEMES[0];
  const favSet = new Set(getFavoriteThemeIds());
  const isActiveFav = favSet.has(activeObj.id);

  if (!['weather', 'fantasy', 'classic', 'anime'].includes(themeModalCategory)) {
    themeModalCategory = getThemeCategoryKey(activeObj);
  }

  const counts = {
    weather: window.THEMES.filter(t => getThemeCategoryKey(t) === 'weather').length,
    fantasy: window.THEMES.filter(t => getThemeCategoryKey(t) === 'fantasy').length,
    classic: window.THEMES.filter(t => getThemeCategoryKey(t) === 'classic').length,
    anime: window.THEMES.filter(t => getThemeCategoryKey(t) === 'anime').length
  };

  const catTabs = [
    { id: 'weather', label: '🌦️ Cuaca & Alam', cnt: counts.weather },
    { id: 'fantasy', label: '🧚 Fantasy',       cnt: counts.fantasy },
    { id: 'classic', label: '🎨 Klasik',        cnt: counts.classic },
    { id: 'anime',   label: '🎌 Anime 3D',      cnt: counts.anime }
  ];

  const filters = [
    { id: 'all',   label: 'Semua' },
    { id: 'light', label: '☀️ Terang' },
    { id: 'dark',  label: '🌙 Gelap' },
    { id: 'fav',   label: `⭐ Favorit (${favSet.size})` }
  ];

  let list = window.THEMES.filter(t => {
    if (themeModalFilter === 'fav') return favSet.has(t.id);
    return getThemeCategoryKey(t) === themeModalCategory;
  });

  if (themeModalFilter === 'light') list = list.filter(t => !t.dark);
  else if (themeModalFilter === 'dark') list = list.filter(t => t.dark);

  let gridBodyHTML = '';
  if (themeModalCategory === 'anime' && counts.anime === 0 && themeModalFilter !== 'fav') {
    gridBodyHTML = `
      <div class="theme-soft p-3.5 rounded-2xl text-center space-y-2 border border-dashed border-theme">
        <p class="text-xs font-extrabold text-strong">🎌 Rak 10 Tema Anime 3D Siap!</p>
        <p class="text-[10px] text-muted leading-relaxed">
          Rak kategori ini sudah disiapkan khusus untuk <b>Naruto (Konoha &amp; Akatsuki), Kimetsu no Yaiba, Jujutsu Kaisen (Gojo), Spy x Family, Kimi no Na wa, One Piece, Studio Ghibli, &amp; Frieren</b> di Tahap 2 (<b>v26b</b>)!
        </p>
      </div>`;
  } else if (list.length === 0) {
    gridBodyHTML = `
      <div class="theme-soft p-4 rounded-2xl text-center space-y-1">
        <p class="text-xs font-bold text-strong">${themeModalFilter === 'fav' ? '⭐ Belum ada tema favorit' : 'Tidak ada tema di filter ini'}</p>
        <p class="text-[10px] text-muted">${themeModalFilter === 'fav' ? 'Ketuk ikon ☆ di pojok kartu tema mana saja untuk menyimpannya ke Favorit!' : 'Coba ganti filter Terang/Gelap di atas ya.'}</p>
      </div>`;
  } else {
    gridBodyHTML = `
      <div class="grid grid-cols-2 gap-2">
        ${list.map(t => buildThemeTileHTML(t, activeId, favSet)).join('')}
      </div>`;
  }

  const subtitleEl = document.getElementById('themeModalCountSub');
  if (subtitleEl) {
    subtitleEl.innerText = `${window.THEMES.length} tema 3D hidup • Tersimpan instan 0ms di HP ini`;
  }

  container.innerHTML = `
    <!-- Active Theme Spotlight Banner -->
    <div class="theme-active-banner p-3 rounded-2xl flex items-center justify-between gap-2.5">
      <div class="flex items-center gap-2.5 min-w-0">
        <span class="w-9 h-9 rounded-2xl theme-card flex items-center justify-center text-lg shrink-0 shadow-sm">${activeObj.emoji}</span>
        <div class="min-w-0">
          <p class="text-[9px] font-extrabold uppercase tracking-wider text-accent">Tema Aktif di HP Ini</p>
          <p class="text-xs font-extrabold text-strong truncate">${escapeHtml(activeObj.name)} <span class="text-[10px] font-semibold text-muted">• ${activeObj.dark ? '🌙 Gelap' : '☀️ Terang'}</span></p>
        </div>
      </div>
      <button type="button" onclick="toggleFavoriteTheme('${activeObj.id}', event)"
        class="px-2.5 py-1.5 rounded-xl text-[10px] font-bold theme-card shrink-0 active:scale-90 transition">
        ${isActiveFav ? '⭐ Favorit' : '☆ Favoritkan'}
      </button>
    </div>

    <!-- 4 Horizontal Category Tabs -->
    <div class="grid grid-cols-4 gap-1">
      ${catTabs.map(ct => {
        const isCatActive = themeModalFilter !== 'fav' && themeModalCategory === ct.id;
        return `
          <button type="button" onclick="setThemeModalCategory('${ct.id}')"
            class="theme-cat-tab ${isCatActive ? 'active' : ''}">
            <span class="truncate">${ct.label}</span>
            <span class="text-[8.5px] opacity-75">${ct.cnt > 0 ? ct.cnt : 'v26b'}</span>
          </button>`;
      }).join('')}
    </div>

    <!-- Quick Light / Dark / Favorite Filter Chips -->
    <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
      ${filters.map(fl => `
        <button type="button" onclick="setThemeModalFilter('${fl.id}')"
          class="theme-filter-chip ${themeModalFilter === fl.id ? 'active' : ''}">
          ${fl.label}
        </button>
      `).join('')}
    </div>

    <!-- Filtered 2-Column Theme Grid -->
    ${gridBodyHTML}
  `;
}

function selectThemeOption(themeId) {
  const tObj = window.THEMES.find(t => t.id === themeId);
  if (!tObj) return;
  tempSelectedTheme = tObj.id;
  localStorage.setItem(LOCAL_THEME_KEY, tObj.id);
  if (typeof setChibiReactiveFocus === 'function' && window.state?.settings?.ChibiAutoWeather !== 'false') {
    setChibiReactiveFocus('weather');
  }
  applyTheme(tObj.id);
  refreshAllCoupleFrames();
  renderThemeSwatches();
  if (window.state.currentTab === 'finance' && window.state.financeSubTab === 'report' && typeof renderHistoryAndChart === 'function') {
    renderHistoryAndChart();
  }
  showToast(`Tema HP ini: ${tObj.emoji} ${tObj.name} ✨`);
}

function renderSettingsHomeSummary() {
  const s = window.state.settings || {};
  const p1 = s.Partner1 || 'Aku';
  const p2 = s.Partner2 || 'Kamu';
  const photoUrl = getCachedMediaUrl(s.CouplePhoto);

  const av = document.getElementById('settingsHomeAvatar');
  if (av) {
    av.innerHTML = photoUrl
      ? `<img src="${photoUrl}" class="w-full h-full rounded-[14px] object-cover" alt="Couple">`
      : `<div class="w-full h-full rounded-[14px] flex items-center justify-center text-xl theme-soft">👩‍❤️‍👨</div>`;
  }
  const namesEl = document.getElementById('settingsHomeNames');
  if (namesEl) namesEl.innerText = `${p1} & ${p2}`;
  const subEl = document.getElementById('settingsHomeSubtitle');
  if (subEl) subEl.innerText = `${s.AppTitle || 'Our Future'} • Ruang Kita`;

  const emailTxt = window.state.session?.user?.email || '-';
  const mySlot = getCurrentActorSlot();
  const detectedSlot = getDetectedActorSlot();
  const myName = getCurrentActorName();
  const myAvatarUrl = getPartnerAvatarUrl(mySlot);

  const activeAv = document.getElementById('settingsActiveAvatar');
  if (activeAv) activeAv.src = myAvatarUrl;
  const activeName = document.getElementById('settingsActiveActorLabel');
  if (activeName) activeName.innerText = detectedSlot ? `Login sebagai ${myName}` : `Belum tertaut (sementara: ${myName})`;
  const activeMail = document.getElementById('settingsActiveEmailLabel');
  if (activeMail) activeMail.innerText = emailTxt;

  const persPrev = document.getElementById('settingsPersonalizePreview');
  if (persPrev) {
    persPrev.innerText = (s.SongTitle || '').trim()
      ? `Washi tape, galeri • ♪ ${s.SongTitle}`
      : 'Love Note, washi tape, galeri & soundtrack lagu';
  }
  const secPrev = document.getElementById('settingsSecurityPreview');
  if (secPrev) {
    secPrev.innerText = s.RequirePIN === 'true'
      ? 'PIN 6 digit aktif • Wallpaper, chibi & animasi'
      : 'PIN belum aktif • Ketuk untuk aktifkan keamanan';
  }
  const mailPrev = document.getElementById('settingsEmailPreview');
  if (mailPrev) {
    const allSubs = typeof parsePushSubscriptions === 'function' ? parsePushSubscriptions() : { '1': [], '2': [] };
    const c1 = allSubs['1'].length;
    const c2 = allSubs['2'].length;
    if (s.PushEnabled === 'true' && (c1 > 0 || c2 > 0)) {
      mailPrev.innerText = `${p1} (${c1} HP) • ${p2} (${c2} HP)${s.EmailNotifEnabled === 'true' ? ' • Email aktif' : ''}`;
    } else if (s.EmailNotifEnabled === 'true') {
      mailPrev.innerText = 'Email aktif • Push layar utama belum diaktifkan';
    } else {
      mailPrev.innerText = 'Atur notifikasi Push, lencana angka & email';
    }
  }
  const qLockLabel = document.getElementById('settingsQuickLockLabel');
  if (qLockLabel) qLockLabel.innerText = s.RequirePIN === 'true' ? 'Kunci PIN' : 'Atur PIN';
}

function renderSettingsPersonalizePickers() {
  const tapes = typeof TAPE_STYLES !== 'undefined' ? TAPE_STYLES : [
    { id: 'pastel', label: '🌸 Polos' },
    { id: 'polka', label: '🫧 Polkadot' },
    { id: 'gingham', label: '🎀 Kotak' },
    { id: 'stripes', label: '🍬 Garis' },
    { id: 'ribbon', label: '✨ Pita' }
  ];
  const stickers = typeof NOTE_STICKERS !== 'undefined' ? NOTE_STICKERS : ['💌', '🎀', '🧸', '🌸', '🍓', '🦋', '💍', '✨'];

  const tapeWrap = document.getElementById('settingsTapePicker');
  if (tapeWrap) {
    tapeWrap.innerHTML = tapes.map(t => `
      <button type="button" onclick="selectSettingsTape('${t.id}')"
        class="cat-chip ${tempSettingsTape === t.id ? 'active' : ''} text-[10px] font-bold px-2.5 py-1 rounded-full active:scale-95">
        ${t.label}
      </button>
    `).join('');
  }
  const stWrap = document.getElementById('settingsStickerPicker');
  if (stWrap) {
    stWrap.innerHTML = stickers.map(st => `
      <button type="button" onclick="selectSettingsSticker('${st}')"
        class="w-8 h-8 rounded-xl flex items-center justify-center text-base transition active:scale-90 ${tempSettingsSticker === st ? 'btn-primary' : 'theme-card'}">
        ${st}
      </button>
    `).join('');
  }
}

function selectSettingsTape(id) {
  tempSettingsTape = id;
  if (typeof applyTapeStyle === 'function') applyTapeStyle(id);
  renderSettingsPersonalizePickers();
}

function selectSettingsSticker(emoji) {
  tempSettingsSticker = emoji;
  renderSettingsPersonalizePickers();
}

function handleSettingsTopBack() {
  if (currentSettingsPage === 'home') {
    toggleSettingsModal(false);
  } else {
    openSettingsPage('home');
  }
}

function handleSettingsQuickLock() {
  if (window.state.settings.RequirePIN === 'true') {
    toggleSettingsModal(false);
    lockAppManually();
  } else {
    openSettingsPage('security');
    showToast('Aktifkan PIN 6 digit dulu di sini 🔐');
  }
}

function exportFullBackupJSON() {
  try {
    const s = { ...(window.state.settings || {}) };
    // Jangan ikutkan token rahasia & langganan perangkat sementara agar file cadangan aman disimpan
    delete s.PushSubscriptions;
    delete s.EmailSecretToken;
    const backup = {
      app: 'Our Future',
      version: 'v30',
      exportedAt: new Date().toISOString(),
      couple: `${s.Partner1 || 'Aku'} & ${s.Partner2 || 'Kamu'}`,
      data: {
        settings: s,
        targets: window.state.targets || [],
        transaksi: window.state.transaksi || [],
        places: window.state.places || [],
        memories: window.state.memories || []
      }
    };
    const json = JSON.stringify(backup, null, 2);
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `OurFuture_Backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    showToast('Cadangan data (.json) berhasil diunduh ke perangkatmu! 💾', 3200);
  } catch (err) {
    showToast('Gagal membuat cadangan: ' + (err.message || 'Error'));
  }
}

function openSettingsPage(pageId = 'home') {
  if (pageId === 'song') pageId = 'personalize';
  if (pageId === 'system') pageId = 'home';
  currentSettingsPage = pageId;
  const pages = ['home', 'profile', 'personalize', 'security', 'email'];
  pages.forEach(p => {
    document.getElementById('settingsView_' + p)?.classList.toggle('hidden', p !== pageId);
  });

  const titleEl = document.getElementById('settingsHeaderTitle');
  if (titleEl) titleEl.innerText = SETTINGS_PAGE_TITLES[pageId] || 'Pengaturan';

  const verPill = document.getElementById('settingsHeaderVerPill');
  if (verPill) verPill.classList.toggle('hidden', pageId !== 'home');

  const footerBar = document.getElementById('settingsFooterBar');
  const showSaveBar = ['profile', 'personalize', 'security', 'email'].includes(pageId);
  if (footerBar) footerBar.classList.toggle('hidden', !showSaveBar);

  if (pageId === 'home') {
    renderSettingsHomeSummary();
    const cfg = getSupabaseConfig();
    const uEl = document.getElementById('setSysSupabaseUrl');
    const kEl = document.getElementById('setSysSupabaseKey');
    if (uEl) uEl.value = cfg.url.includes('GANTI-') ? '' : cfg.url;
    if (kEl) kEl.value = cfg.key.includes('GANTI-') ? '' : cfg.key;
  }
  if (pageId === 'profile') {
    renderSettingsPhotoPreview();
    renderSettingsPartnerAvatars();
  }
  if (pageId === 'personalize') renderSettingsPersonalizePickers();
  if (pageId === 'security') {
    renderSettingsLockBgPreview();
    renderSettingsChibiGrid();
  }
  if (pageId === 'email') {
    if (typeof refreshPushSettingsUI === 'function') refreshPushSettingsUI();
    if (typeof renderReminderSettingsPanel === 'function') renderReminderSettingsPanel();
  }

  document.getElementById('settingsScrollBody')?.scrollTo({ top: 0, behavior: 'auto' });
}

function clearLocalAppCache() {
  localStorage.removeItem('ourFutureMediaCache');
  localStorage.removeItem('ourFutureGeoCache');
  localStorage.removeItem('ourFutureMemMetaCache');
  window.state.mediaCache = {};
  showToast('Cache lokal dibersihkan! Memuat ulang data... 🧹');
  loadAllData(true);
}

function saveSettingsSupabaseConfig() {
  const url = normalizeSupabaseUrl(document.getElementById('setSysSupabaseUrl')?.value || '');
  const key = (document.getElementById('setSysSupabaseKey')?.value || '').trim();
  if (!url.startsWith('https://') || key.length < 20) {
    return showToast('URL atau Anon Key Supabase tidak valid!');
  }
  localStorage.setItem('ourFutureSupabaseCfg', JSON.stringify({ url, key }));
  showToast('Koneksi Supabase disimpan! Memuat ulang... 🔌');
  setTimeout(() => window.location.reload(), 650);
}

function toggleSettingsModal(show, initialPage = 'home') {
  const m = document.getElementById('settingsModal');
  if (show) {
    const s = window.state.settings;
    tempCouplePhotoFile = null;
    tempCouplePhotoRemoved = false;
    tempLockBgFile = null;
    tempLockBgRemoved = false;
    tempChibiBlobs = {};
    tempChibiPreviewUrls = {};
    tempChibiResetAll = false;
    tempPartnerAvatars = { '1': null, '2': null };
    tempPartnerAvatarRemoved = { '1': false, '2': false };
    tempPartnerGenders = {
      '1': getPartnerGender('1'),
      '2': getPartnerGender('2')
    };
    tempSettingsTape = s.TapeStyle || 'polka';
    tempSettingsSticker = s.NoteSticker || '💌';

    document.getElementById('setAppTitle').value = s.AppTitle || 'Our Future';
    document.getElementById('setPartner1').value = s.Partner1 || 'Aku';
    document.getElementById('setPartner2').value = s.Partner2 || 'Kamu';
    document.getElementById('setPartner1Email').value = getPartnerEmail('1');
    document.getElementById('setPartner2Email').value = getPartnerEmail('2');
    document.getElementById('setAnniversary').value = cleanDate(s.Anniversary);
    document.getElementById('setCountdownTitle').value = s.CountdownTitle || '';
    document.getElementById('setCountdownDate').value = cleanDate(s.CountdownDate);
    document.getElementById('setQuote').value = s.Quote || '';
    document.getElementById('setFrameStyle').value = s.FrameStyle || 'polaroid';
    document.getElementById('setRequirePin').checked = s.RequirePIN === 'true';
    document.getElementById('setPin').value = s.PIN || '123456';
    document.getElementById('setShowAmbient').checked = s.ShowAmbient !== 'false';
    const cbAutoMood = document.getElementById('setChibiAutoMood');
    const cbAutoWeather = document.getElementById('setChibiAutoWeather');
    const cbDuoHome = document.getElementById('setChibiUseCoupleHome');
    if (cbAutoMood) cbAutoMood.checked = s.ChibiAutoMood !== 'false';
    if (cbAutoWeather) cbAutoWeather.checked = s.ChibiAutoWeather !== 'false';
    if (cbDuoHome) cbDuoHome.checked = s.ChibiUseCoupleHome !== 'false';

    const wlPaperSel = document.getElementById('setWishlistPaper');
    if (wlPaperSel) wlPaperSel.value = typeof getCurrentWishlistPaper === 'function' ? getCurrentWishlistPaper() : (s.WishlistPaper || 'cream');
    const albumSel = document.getElementById('setAlbumLayout');
    if (albumSel) albumSel.value = typeof getCurrentAlbumLayout === 'function' ? getCurrentAlbumLayout() : (s.AlbumLayout || 'magazine');

    const songTitleEl = document.getElementById('setSongTitle');
    if (songTitleEl) songTitleEl.value = s.SongTitle || '';
    const songArtistEl = document.getElementById('setSongArtist');
    if (songArtistEl) songArtistEl.value = s.SongArtist || '';
    const songUrlEl = document.getElementById('setSongUrl');
    if (songUrlEl) songUrlEl.value = s.SongUrl || '';

    const blurSel = document.getElementById('setLockBgBlur');
    if (blurSel) blurSel.value = s.LockBgBlur || 'soft';
    const animSel = document.getElementById('setUnlockAnim');
    if (animSel) animSel.value = s.UnlockAnim || 'cinematic';
    const wLaunchCb = document.getElementById('setWelcomeOnLaunch');
    if (wLaunchCb) wLaunchCb.checked = s.WelcomeOnLaunch !== 'false';
    const wSpeedSel = document.getElementById('setWelcomeSpeed');
    if (wSpeedSel) wSpeedSel.value = s.WelcomeSpeed || 'cinematic';
    const wWhisperIn = document.getElementById('setWelcomeWhisperInput');
    if (wWhisperIn && typeof parseWelcomeWhisper === 'function') {
      const ww = parseWelcomeWhisper();
      wWhisperIn.value = (ww && ww.fromSlot === getCurrentActorSlot()) ? ww.message : '';
    }
    if (typeof renderWelcomeWhisperStatus === 'function') renderWelcomeWhisperStatus('welcomeWhisperStatusText');
    const chibiToggle = document.getElementById('setUsePinChibi');
    if (chibiToggle) chibiToggle.checked = s.UsePinChibi !== 'false';

    const soundSel = document.getElementById('setSoundTheme');
    if (soundSel && typeof getCurrentSoundTheme === 'function') {
      soundSel.value = getCurrentSoundTheme();
    }
    const pushOn = document.getElementById('setPushEnabled');
    if (pushOn) pushOn.checked = s.PushEnabled === 'true';
    const pushPub = document.getElementById('setPushVapidPublicKey');
    if (pushPub) pushPub.value = s.PushVapidPublicKey || '';
    document.getElementById('vapidGeneratedBox')?.classList.add('hidden');
    if (typeof parsePushTriggers === 'function') {
      const ptr = parsePushTriggers();
      ['hug', 'finance', 'memory', 'wishlist', 'capsule', 'place', 'note', 'mood'].forEach(k => {
        const cb = document.getElementById('setPushTrig_' + k);
        if (cb) cb.checked = Boolean(ptr[k]);
      });
    }

    const emailOn = document.getElementById('setEmailNotifEnabled');
    if (emailOn) emailOn.checked = s.EmailNotifEnabled === 'true';
    const emailUrlEl = document.getElementById('setEmailWebhookUrl');
    if (emailUrlEl) emailUrlEl.value = s.EmailWebhookUrl || '';
    const emailSecEl = document.getElementById('setEmailSecretToken');
    if (emailSecEl) emailSecEl.value = s.EmailSecretToken || '';
    if (typeof parseEmailTriggers === 'function') {
      const tr = parseEmailTriggers();
      ['hug', 'finance', 'memory', 'wishlist', 'capsule', 'place', 'note', 'mood'].forEach(k => {
        const cb = document.getElementById('setEmailTrig_' + k);
        if (cb) cb.checked = Boolean(tr[k]);
      });
    }

    renderSettingsHomeSummary();
    renderSettingsPhotoPreview();
    renderSettingsPartnerAvatars();
    renderSettingsLockBgPreview();
    renderSettingsChibiGrid();
    renderSettingsPersonalizePickers();
    openSettingsPage(initialPage || 'home');
  } else {
    if (typeof applyTapeStyle === 'function') {
      applyTapeStyle(window.state.settings.TapeStyle || 'polka');
    }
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
  showToast('Foto pasangan siap! Klik Simpan Perubahan ✨');
}

function removeCouplePhoto() {
  tempCouplePhotoFile = null;
  tempCouplePhotoRemoved = true;
  renderSettingsPhotoPreview();
}

function previewFrameStyle() { renderSettingsPhotoPreview(); }

function renderSettingsPhotoPreview() {
  const preview = document.getElementById('settingsPhotoPreview');
  if (!preview) return;
  const rawStyle = document.getElementById('setFrameStyle')?.value || 'polaroid';

  let src = '';
  if (tempCouplePhotoFile) {
    src = URL.createObjectURL(tempCouplePhotoFile);
  } else if (!tempCouplePhotoRemoved) {
    src = getCachedMediaUrl(window.state.settings.CouplePhoto);
  }

  renderCoupleFrameElement(preview, 'w-24 h-24 text-3xl', src, rawStyle);
  renderSettingsFrameChips(rawStyle);
}

function handleLockBgUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  tempLockBgFile = file;
  tempLockBgRemoved = false;
  renderSettingsLockBgPreview();
  showToast('Wallpaper layar PIN siap! Klik Simpan Perubahan ✨');
}

function removeLockBg() {
  tempLockBgFile = null;
  tempLockBgRemoved = true;
  renderSettingsLockBgPreview();
}

function renderSettingsLockBgPreview() {
  const preview = document.getElementById('settingsLockBgPreview');
  if (!preview) return;

  let src = '';
  if (tempLockBgFile) {
    src = URL.createObjectURL(tempLockBgFile);
  } else if (!tempLockBgRemoved) {
    src = getCachedMediaUrl(window.state.settings.LockBgPhoto);
  }

  const blurMode = document.getElementById('setLockBgBlur')?.value || 'soft';
  const dotColor = src ? 'bg-white/90' : 'bg-accent';
  const textColor = src ? 'text-white drop-shadow' : 'text-strong';

  preview.innerHTML = `
    ${src ? `<img src="${src}" class="absolute inset-0 w-full h-full object-cover pin-blur-${blurMode} scale-105" alt="BG">` : ''}
    ${src ? '<div class="pin-bg-overlay"></div>' : ''}
    <div class="relative z-10 h-full flex flex-col items-center justify-between py-3 px-2">
      <div class="text-center">
        <p class="text-xs font-bold leading-none ${textColor}">12:30</p>
        <p class="text-[7px] opacity-80 mt-0.5 ${textColor}">Our Future ♥</p>
      </div>
      <div class="flex gap-1">
        <span class="w-1.5 h-1.5 rounded-full ${dotColor}"></span>
        <span class="w-1.5 h-1.5 rounded-full ${dotColor}"></span>
        <span class="w-1.5 h-1.5 rounded-full ${dotColor}"></span>
        <span class="w-1.5 h-1.5 rounded-full border ${src ? 'border-white/80' : 'border-theme'}"></span>
      </div>
      <div class="grid grid-cols-3 gap-1 opacity-85">
        ${[1,2,3,4,5,6].map(() => `<span class="w-3.5 h-3.5 rounded-full ${src ? 'bg-white/30 border border-white/40' : 'bg-white/85 border border-theme'}"></span>`).join('')}
      </div>
    </div>`;
}


// ================= CHIBI PIN KEYPAD: AUTO-SLICE 5x2 & SINGLE SLOT =================

function removeOuterWhiteAndFitCanvas(sourceCanvas, outSize = 180) {
  const cw = sourceCanvas.width;
  const ch = sourceCanvas.height;
  const sctx = sourceCanvas.getContext('2d', { willReadFrequently: true });
  const imgData = sctx.getImageData(0, 0, cw, ch);
  const d = imgData.data;

  // Cek apakah pojok gambar berwarna putih polos -> jika ya, hapus background putih luar secara flood-fill
  const isWhiteAt = (px, py) => {
    const idx = (py * cw + px) * 4;
    return d[idx + 3] < 20 || (d[idx] > 238 && d[idx + 1] > 238 && d[idx + 2] > 238);
  };

  const cornersWhite =
    (isWhiteAt(0, 0) ? 1 : 0) +
    (isWhiteAt(cw - 1, 0) ? 1 : 0) +
    (isWhiteAt(0, ch - 1) ? 1 : 0) +
    (isWhiteAt(cw - 1, ch - 1) ? 1 : 0);

  if (cornersWhite >= 3) {
    const visited = new Uint8Array(cw * ch);
    const queue = new Int32Array(cw * ch);
    let head = 0, tail = 0;

    const tryEnqueue = (x, y) => {
      const pos = y * cw + x;
      if (visited[pos]) return;
      if (isWhiteAt(x, y)) {
        visited[pos] = 1;
        queue[tail++] = pos;
      }
    };

    for (let x = 0; x < cw; x++) { tryEnqueue(x, 0); tryEnqueue(x, ch - 1); }
    for (let y = 0; y < ch; y++) { tryEnqueue(0, y); tryEnqueue(cw - 1, y); }

    while (head < tail) {
      const pos = queue[head++];
      const x = pos % cw;
      const y = (pos - x) / cw;
      d[pos * 4 + 3] = 0;
      if (x > 0) tryEnqueue(x - 1, y);
      if (x < cw - 1) tryEnqueue(x + 1, y);
      if (y > 0) tryEnqueue(x, y - 1);
      if (y < ch - 1) tryEnqueue(x, y + 1);
    }
    sctx.putImageData(imgData, 0, 0);
  }

  // Hitung bounding box piksel non-transparan
  let minX = cw, minY = ch, maxX = -1, maxY = -1;
  for (let y = 0; y < ch; y++) {
    for (let x = 0; x < cw; x++) {
      if (d[(y * cw + x) * 4 + 3] > 20) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  const outCanvas = document.createElement('canvas');
  outCanvas.width = outSize;
  outCanvas.height = outSize;
  const octx = outCanvas.getContext('2d');

  if (maxX < minX || maxY < minY) {
    octx.drawImage(sourceCanvas, 0, 0, outSize, outSize);
    return outCanvas;
  }

  const bw = maxX - minX + 1;
  const bh = maxY - minY + 1;
  const pad = 6;
  const avail = outSize - pad * 2;
  const scale = Math.min(avail / bw, avail / bh);
  const dw = Math.max(1, Math.round(bw * scale));
  const dh = Math.max(1, Math.round(bh * scale));
  octx.drawImage(sourceCanvas, minX, minY, bw, bh, Math.round((outSize - dw) / 2), Math.round((outSize - dh) / 2), dw, dh);
  return outCanvas;
}

function loadFileToImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Gagal membaca gambar'));
    reader.onload = (e) => {
      const img = new Image();
      img.onerror = () => reject(new Error('Format gambar tidak didukung'));
      img.onload = () => resolve(img);
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}

function canvasToPngBlob(canvas) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(b => (b ? resolve(b) : reject(new Error('Gagal memproses PNG'))), 'image/png');
  });
}

async function handleChibiGridUpload(event) {
  const file = event.target.files[0];
  event.target.value = '';
  if (!file) return;

  showToast('✂️ Memotong otomatis 10 pose chibi...');
  try {
    const img = await loadFileToImage(file);
    const cellW = img.width / 5;
    const cellH = img.height / 2;

    tempChibiResetAll = false;
    for (let i = 0; i < PIN_DIGIT_ORDER.length; i++) {
      const digit = PIN_DIGIT_ORDER[i];
      const col = i % 5;
      const row = Math.floor(i / 5);

      const cellCanvas = document.createElement('canvas');
      cellCanvas.width = Math.round(cellW);
      cellCanvas.height = Math.round(cellH);
      const cctx = cellCanvas.getContext('2d');
      cctx.drawImage(
        img,
        Math.round(col * cellW),
        Math.round(row * cellH),
        Math.round(cellW),
        Math.round(cellH),
        0,
        0,
        cellCanvas.width,
        cellCanvas.height
      );

      const cleanCanvas = removeOuterWhiteAndFitCanvas(cellCanvas, 180);
      const blob = await canvasToPngBlob(cleanCanvas);
      tempChibiBlobs[digit] = blob;
      tempChibiPreviewUrls[digit] = URL.createObjectURL(blob);
    }

    const toggle = document.getElementById('setUsePinChibi');
    if (toggle) toggle.checked = true;
    renderSettingsChibiGrid();
    showToast('10 chibi siap! Klik Simpan Perubahan ✨');
  } catch (err) {
    console.error(err);
    showToast('Gagal memotong grid chibi: ' + err.message);
  }
}

function openSingleChibiPicker(digit) {
  singleChibiTargetDigit = digit;
  document.getElementById('singleChibiInput')?.click();
}

async function handleSingleChibiUpload(event) {
  const file = event.target.files[0];
  event.target.value = '';
  if (!file) return;

  try {
    const img = await loadFileToImage(file);
    const maxSrc = 360;
    const scale = Math.min(1, maxSrc / Math.max(img.width, img.height));
    const srcCanvas = document.createElement('canvas');
    srcCanvas.width = Math.max(1, Math.round(img.width * scale));
    srcCanvas.height = Math.max(1, Math.round(img.height * scale));
    srcCanvas.getContext('2d').drawImage(img, 0, 0, srcCanvas.width, srcCanvas.height);

    const cleanCanvas = removeOuterWhiteAndFitCanvas(srcCanvas, 180);
    const blob = await canvasToPngBlob(cleanCanvas);

    tempChibiResetAll = false;
    tempChibiBlobs[singleChibiTargetDigit] = blob;
    tempChibiPreviewUrls[singleChibiTargetDigit] = URL.createObjectURL(blob);

    const toggle = document.getElementById('setUsePinChibi');
    if (toggle) toggle.checked = true;
    renderSettingsChibiGrid();
    showToast(`Chibi angka ${singleChibiTargetDigit} siap! Klik Simpan Perubahan ✨`);
  } catch (err) {
    showToast('Gagal memproses gambar: ' + err.message);
  }
}

function resetChibiPackToDefault() {
  tempChibiBlobs = {};
  tempChibiPreviewUrls = {};
  tempChibiResetAll = true;
  renderSettingsChibiGrid();
  showToast('Dikembalikan ke Chibi bawaan. Klik Simpan Perubahan ✨');
}

function renderSettingsChibiGrid() {
  const grid = document.getElementById('settingsChibiGrid');
  if (!grid) return;

  grid.innerHTML = PIN_DIGIT_ORDER.map(digit => {
    let src = `./assets/chibi/chibi-${digit}.png`;
    if (tempChibiPreviewUrls[digit]) {
      src = tempChibiPreviewUrls[digit];
    } else if (!tempChibiResetAll) {
      src = getChibiUrlForDigit(digit);
    }
    return `
      <button type="button" onclick="openSingleChibiPicker('${digit}')" class="settings-chibi-slot" title="Ketuk untuk ganti chibi angka ${digit}">
        <span class="settings-chibi-num">${digit}</span>
        <img src="${src}" alt="Chibi ${digit}">
      </button>`;
  }).join('');
}

// ================= IDENTITY PICKER (PILIH SIAPA YANG LOGIN) & AVATAR CHIBI PRIA/WANITA (v19) =================

function maskEmailShort(email) {
  const clean = normalizeEmail(email);
  if (!clean || !clean.includes('@')) return clean || '-';
  const [name, domain] = clean.split('@');
  if (name.length <= 3) return `${name[0] || ''}**@${domain}`;
  return `${name.slice(0, 3)}***@${domain}`;
}

function checkIdentityAfterLoad() {
  if (!window.state.session) return;
  const pinEl = document.getElementById('pinScreen');
  if (pinEl && !pinEl.classList.contains('hidden')) return;

  const myEmail = normalizeEmail(window.state.session?.user?.email);
  if (!myEmail) return;

  const detected = getDetectedActorSlot();
  if (detected === '1' || detected === '2') {
    localStorage.setItem('ourFutureActiveSlot', detected);
    localStorage.setItem('ourFutureActiveSlotEmail', myEmail);
    if (typeof syncCurrentDevicePushSlotIfNeeded === 'function') {
      syncCurrentDevicePushSlotIfNeeded(detected);
    }
    if (identityPickerAutoMode) closeIdentityPickerModal(false);
    return;
  }

  if (window._identityPickerDismissedForEmail !== myEmail) {
    openIdentityPickerModal(true);
  }
}

function openIdentityPickerModal(isAuto = false) {
  const m = document.getElementById('identityPickerModal');
  if (!m) return;
  identityPickerAutoMode = Boolean(isAuto);

  const myEmail = normalizeEmail(window.state.session?.user?.email);
  const emailDisplay = document.getElementById('identityPickerEmail');
  if (emailDisplay) emailDisplay.innerText = myEmail || '-';

  const subTitle = document.getElementById('identityPickerSubtitle');
  if (subTitle) {
    subTitle.innerText = isAuto
      ? 'Gmail kamu belum tertaut ke salah satu profil. Pilih siapa kamu agar mood, tabungan & notifikasi tepat sasaran!'
      : 'Pilih profil yang sedang login di perangkat ini. Gmail & notifikasi HP ini akan otomatis tersinkron.';
  }

  const cardsWrap = document.getElementById('identityPickerCards');
  if (cardsWrap) {
    const slots = ['1', '2'];
    cardsWrap.innerHTML = slots.map(slot => {
      const name = getPartnerNameBySlot(slot);
      const gender = getPartnerGender(slot);
      const genderLabel = gender === 'female' ? '👩 Wanita' : '👨 Pria';
      const avatarUrl = getPartnerAvatarUrl(slot);
      const linkedEmail = getPartnerEmail(slot);
      const isMe = Boolean(myEmail && linkedEmail && linkedEmail === myEmail);
      const isOther = Boolean(linkedEmail && !isMe);

      let statusHtml = '<span class="text-[9.5px] font-bold text-accent">✨ Belum tertaut</span>';
      if (isMe) {
        statusHtml = '<span class="text-[9.5px] font-bold text-emerald-500">✓ Akun Saat Ini</span>';
      } else if (isOther) {
        statusHtml = `<span class="text-[9px] text-muted truncate max-w-full">Tertaut: ${escapeHtml(maskEmailShort(linkedEmail))}</span>`;
      }

      return `
        <button type="button" onclick="selectLoginIdentity('${slot}')"
          class="identity-card ${isMe ? 'active' : ''}">
          <span class="text-[9px] font-bold theme-badge px-2 py-0.5 rounded-full">${genderLabel}</span>
          <div class="identity-chibi-stage">
            <img src="${escapeHtml(avatarUrl)}" alt="${escapeHtml(name)}" onerror="this.src='./assets/chibi/chibi-0.png'">
          </div>
          <p class="font-serif-romantic text-base font-bold text-strong truncate w-full leading-tight">${escapeHtml(name)}</p>
          ${statusHtml}
        </button>`;
    }).join('');
  }

  m.classList.remove('hidden');
  m.classList.add('flex');
}

function closeIdentityPickerModal(markDismissed = false) {
  if (markDismissed) {
    window._identityPickerDismissedForEmail = normalizeEmail(window.state.session?.user?.email);
  }
  identityPickerAutoMode = false;
  const m = document.getElementById('identityPickerModal');
  if (!m) return;
  m.classList.add('hidden');
  m.classList.remove('flex');
}

async function selectLoginIdentity(slot) {
  if (slot !== '1' && slot !== '2') return;
  const myEmail = normalizeEmail(window.state.session?.user?.email);
  if (!myEmail) return showToast('Silakan login terlebih dahulu ya!');

  const targetName = getPartnerNameBySlot(slot);
  const currentLinked = getPartnerEmail(slot);
  if (currentLinked && currentLinked !== myEmail) {
    if (!confirm(`Profil "${targetName}" sebelumnya tertaut ke ${currentLinked}. Pindahkan ke Gmail kamu (${myEmail})?`)) {
      return;
    }
  }

  const otherSlot = slot === '1' ? '2' : '1';
  const otherEmail = getPartnerEmail(otherSlot);

  const updates = {};
  if (slot === '1') {
    updates.Partner1Email = myEmail;
    updates.EmailNotif1 = myEmail;
    if (otherEmail === myEmail) {
      updates.Partner2Email = '';
      updates.EmailNotif2 = '';
    }
  } else {
    updates.Partner2Email = myEmail;
    updates.EmailNotif2 = myEmail;
    if (otherEmail === myEmail) {
      updates.Partner1Email = '';
      updates.EmailNotif1 = '';
    }
  }

  try {
    await upsertSettingsKeys(updates);
    localStorage.setItem('ourFutureActiveSlot', slot);
    localStorage.setItem('ourFutureActiveSlotEmail', myEmail);
    window._identityPickerDismissedForEmail = '';

    let movedPush = false;
    if (typeof rebindPushSubscriptionToSlot === 'function') {
      movedPush = await rebindPushSubscriptionToSlot(slot, true);
    }

    closeIdentityPickerModal(false);
    renderAll();
    renderSettingsHomeSummary();
    if (typeof refreshPushSettingsUI === 'function') refreshPushSettingsUI();

    const p1In = document.getElementById('setPartner1Email');
    const p2In = document.getElementById('setPartner2Email');
    if (p1In) p1In.value = getPartnerEmail('1');
    if (p2In) p2In.value = getPartnerEmail('2');

    triggerHeartBurst(['💖', '✨', '🎉']);
    showToast(movedPush
      ? `Halo ${targetName}! Akun & notifikasi Push HP ini sudah disinkronkan 💖`
      : `Halo ${targetName}! Akun ini sekarang tertaut ke profilmu 💖`, 3400);
  } catch (err) {
    console.error(err);
    showToast('Gagal menyimpan identitas login: ' + (err.message || 'Cek koneksi'));
  }
}

function setTempPartnerGender(slot, gender) {
  tempPartnerGenders[slot] = gender === 'female' ? 'female' : 'male';
  renderSettingsPartnerAvatars();
}

function handlePartnerAvatarUpload(slot, event) {
  const file = event.target.files?.[0];
  event.target.value = '';
  if (!file) return;
  tempPartnerAvatars[slot] = file;
  tempPartnerAvatarRemoved[slot] = false;
  renderSettingsPartnerAvatars();
  const nm = document.getElementById(slot === '2' ? 'setPartner2' : 'setPartner1')?.value.trim() || getPartnerNameBySlot(slot);
  showToast(`Foto ${nm} siap! Klik Simpan Perubahan ✨`);
}

function resetPartnerAvatar(slot) {
  tempPartnerAvatars[slot] = null;
  tempPartnerAvatarRemoved[slot] = true;
  renderSettingsPartnerAvatars();
  showToast('Dikembalikan ke Chibi Hybrid! Klik Simpan Perubahan ✨');
}

function renderSettingsPartnerAvatars() {
  ['1', '2'].forEach(slot => {
    const imgEl = document.getElementById(`settingsPartnerAvatarPreview_${slot}`);
    const nameEl = document.getElementById(`settingsPartnerAvatarName_${slot}`);
    const modeTagEl = document.getElementById(`settingsPartnerAvatarModeTag_${slot}`);
    const btnM = document.getElementById(`btnGender_${slot}_male`);
    const btnF = document.getElementById(`btnGender_${slot}_female`);
    const gender = tempPartnerGenders[slot] || getPartnerGender(slot);

    if (nameEl) {
      const inp = document.getElementById(slot === '2' ? 'setPartner2' : 'setPartner1');
      nameEl.innerText = inp?.value.trim() || getPartnerNameBySlot(slot);
    }

    if (btnM) btnM.classList.toggle('active', gender === 'male');
    if (btnF) btnF.classList.toggle('active', gender === 'female');

    if (imgEl) {
      let src = gender === 'female' ? './assets/chibi/chibi-female.png' : './assets/chibi/chibi-male.png';
      let modeText = '🎨 Hybrid';
      if (tempPartnerAvatars[slot]) {
        src = URL.createObjectURL(tempPartnerAvatars[slot]);
        modeText = '📷 Foto Baru';
      } else if (tempPartnerAvatarRemoved[slot]) {
        if (typeof renderPartnerChibiDataUrl === 'function' && typeof getDefaultPartnerChibiConfig === 'function') {
          const defCfg = getDefaultPartnerChibiConfig(slot, gender);
          defCfg.avatarMode = 'studio';
          src = renderPartnerChibiDataUrl(slot, { customCfg: defCfg, skipCache: true });
          modeText = '🎨 Hybrid';
        }
      } else if (typeof getPartnerChibiConfig === 'function') {
        const cfg = getPartnerChibiConfig(slot);
        if (cfg.avatarMode === 'photo') {
          const customPath = slot === '2' ? window.state.settings.Partner2Avatar : window.state.settings.Partner1Avatar;
          const cached = getCachedMediaUrl(customPath);
          if (cached) {
            src = cached;
            modeText = '📷 Foto';
          } else {
            src = renderPartnerChibiDataUrl(slot);
          }
        } else if (cfg.avatarMode === 'classic') {
          modeText = '🧸 Klasik';
        } else {
          src = renderPartnerChibiDataUrl(slot);
          modeText = '🎨 Hybrid';
        }
      }
      imgEl.src = src;
      if (modeTagEl) modeTagEl.innerText = modeText;
    }
  });
}

async function uploadPartnerAvatarMedia(file) {
  const isPngLike = /png|webp/i.test(file.type || '') || /\.(png|webp)$/i.test(file.name || '');
  if (isPngLike) {
    const img = await loadFileToImage(file);
    const maxSrc = 360;
    const scale = Math.min(1, maxSrc / Math.max(img.width, img.height));
    const srcCanvas = document.createElement('canvas');
    srcCanvas.width = Math.max(1, Math.round(img.width * scale));
    srcCanvas.height = Math.max(1, Math.round(img.height * scale));
    srcCanvas.getContext('2d').drawImage(img, 0, 0, srcCanvas.width, srcCanvas.height);
    const cleanCanvas = removeOuterWhiteAndFitCanvas(srcCanvas, 240);
    const blob = await canvasToPngBlob(cleanCanvas);
    return uploadBlobMedia(blob, 'avatars', 'png', 'image/png');
  }
  return uploadMedia(file, 'avatars', { maxDim: 360, square: true, quality: 0.86 });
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

    let lockBgPath = window.state.settings.LockBgPhoto || '';
    if (tempLockBgRemoved) {
      if (lockBgPath) await deleteMedia(lockBgPath);
      lockBgPath = '';
    } else if (tempLockBgFile) {
      const oldBgPath = lockBgPath;
      lockBgPath = await uploadMedia(tempLockBgFile, 'lockbg', { maxDim: 1080, square: false, quality: 0.78 });
      if (oldBgPath) await deleteMedia(oldBgPath);
    }

    // Upload / Reset custom Chibi PIN Pack
    let chibiPack = parsePinChibiPack();
    if (tempChibiResetAll) {
      for (const oldPath of Object.values(chibiPack)) {
        if (oldPath) await deleteMedia(oldPath);
      }
      chibiPack = {};
    } else {
      const digitsToUpload = Object.keys(tempChibiBlobs);
      if (digitsToUpload.length) {
        btn.innerText = `Mengunggah ${digitsToUpload.length} Chibi...`;
        for (const d of digitsToUpload) {
          const oldPath = chibiPack[d];
          const newPath = await uploadBlobMedia(tempChibiBlobs[d], 'chibi', 'png', 'image/png');
          chibiPack[d] = newPath;
          if (oldPath) await deleteMedia(oldPath);
        }
      }
    }

    let p1AvatarPath = window.state.settings.Partner1Avatar || '';
    if (tempPartnerAvatarRemoved['1']) {
      if (p1AvatarPath) await deleteMedia(p1AvatarPath);
      p1AvatarPath = '';
    } else if (tempPartnerAvatars['1']) {
      const oldP1Av = p1AvatarPath;
      p1AvatarPath = await uploadPartnerAvatarMedia(tempPartnerAvatars['1']);
      if (oldP1Av) await deleteMedia(oldP1Av);
    }

    let p2AvatarPath = window.state.settings.Partner2Avatar || '';
    if (tempPartnerAvatarRemoved['2']) {
      if (p2AvatarPath) await deleteMedia(p2AvatarPath);
      p2AvatarPath = '';
    } else if (tempPartnerAvatars['2']) {
      const oldP2Av = p2AvatarPath;
      p2AvatarPath = await uploadPartnerAvatarMedia(tempPartnerAvatars['2']);
      if (oldP2Av) await deleteMedia(oldP2Av);
    }

    const p1EmailClean = normalizeEmail(document.getElementById('setPartner1Email').value);
    const p2EmailClean = normalizeEmail(document.getElementById('setPartner2Email').value);

    const updates = {
      AppTitle: document.getElementById('setAppTitle').value.trim() || 'Our Future',
      Partner1: document.getElementById('setPartner1').value.trim() || 'Aku',
      Partner2: document.getElementById('setPartner2').value.trim() || 'Kamu',
      Partner1Email: p1EmailClean,
      Partner2Email: p2EmailClean,
      Partner1Gender: tempPartnerGenders['1'] || 'male',
      Partner2Gender: tempPartnerGenders['2'] || 'female',
      Partner1Avatar: p1AvatarPath,
      Partner2Avatar: p2AvatarPath,
      Partner1ChibiCfg: (() => {
        if (typeof getPartnerChibiConfig !== 'function') return window.state.settings.Partner1ChibiCfg || '';
        const c1 = tempPartnerAvatarRemoved['1']
          ? getDefaultPartnerChibiConfig('1', tempPartnerGenders['1'] || 'male')
          : getPartnerChibiConfig('1');
        if (tempPartnerAvatars['1']) c1.avatarMode = 'photo';
        else if (tempPartnerAvatarRemoved['1']) c1.avatarMode = 'studio';
        return JSON.stringify(c1);
      })(),
      Partner2ChibiCfg: (() => {
        if (typeof getPartnerChibiConfig !== 'function') return window.state.settings.Partner2ChibiCfg || '';
        const c2 = tempPartnerAvatarRemoved['2']
          ? getDefaultPartnerChibiConfig('2', tempPartnerGenders['2'] || 'female')
          : getPartnerChibiConfig('2');
        if (tempPartnerAvatars['2']) c2.avatarMode = 'photo';
        else if (tempPartnerAvatarRemoved['2']) c2.avatarMode = 'studio';
        return JSON.stringify(c2);
      })(),
      ChibiAutoMood: String(document.getElementById('setChibiAutoMood')?.checked !== false),
      ChibiAutoWeather: String(document.getElementById('setChibiAutoWeather')?.checked !== false),
      ChibiUseCoupleHome: String(document.getElementById('setChibiUseCoupleHome')?.checked !== false),
      Anniversary: document.getElementById('setAnniversary').value,
      CountdownTitle: document.getElementById('setCountdownTitle').value.trim(),
      CountdownDate: document.getElementById('setCountdownDate').value,
      Quote: document.getElementById('setQuote').value.trim(),
      CouplePhoto: couplePhotoPath,
      LockBgPhoto: lockBgPath,
      LockBgBlur: document.getElementById('setLockBgBlur')?.value || 'soft',
      UsePinChibi: String(document.getElementById('setUsePinChibi')?.checked !== false),
      PinChibiPack: JSON.stringify(chibiPack),
      UnlockAnim: document.getElementById('setUnlockAnim')?.value || 'cinematic',
      WelcomeOnLaunch: String(document.getElementById('setWelcomeOnLaunch')?.checked !== false),
      WelcomeSpeed: document.getElementById('setWelcomeSpeed')?.value || 'cinematic',
      FrameStyle: document.getElementById('setFrameStyle').value,
      TapeStyle: tempSettingsTape || (window.state.settings.TapeStyle || 'polka'),
      NoteSticker: tempSettingsSticker || (window.state.settings.NoteSticker || '💌'),
      WishlistPaper: (() => {
        const v = document.getElementById('setWishlistPaper')?.value || (window.state.settings.WishlistPaper || 'cream');
        localStorage.setItem('ourFutureLocalWishlistPaper', v);
        return v;
      })(),
      AlbumLayout: (() => {
        const v = document.getElementById('setAlbumLayout')?.value || (window.state.settings.AlbumLayout || 'magazine');
        localStorage.setItem('ourFutureLocalAlbumLayout', v);
        return v;
      })(),
      SongTitle: (document.getElementById('setSongTitle')?.value || '').trim(),
      SongArtist: (document.getElementById('setSongArtist')?.value || '').trim(),
      SongUrl: (document.getElementById('setSongUrl')?.value || '').trim(),
      RequirePIN: String(requirePin),
      PIN: /^\d{6}$/.test(pin) ? pin : (window.state.settings.PIN || '123456'),
      ShowAmbient: String(document.getElementById('setShowAmbient').checked),
      SoundTheme: (() => {
        const v = document.getElementById('setSoundTheme')?.value || 'musicbox';
        localStorage.setItem('ourFutureSoundTheme', v);
        return v;
      })(),
      PushEnabled: String(Boolean(document.getElementById('setPushEnabled')?.checked)),
      PushVapidPublicKey: (document.getElementById('setPushVapidPublicKey')?.value || '').trim(),
      PushTriggers: JSON.stringify({
        hug: Boolean(document.getElementById('setPushTrig_hug')?.checked),
        finance: Boolean(document.getElementById('setPushTrig_finance')?.checked),
        memory: Boolean(document.getElementById('setPushTrig_memory')?.checked),
        wishlist: Boolean(document.getElementById('setPushTrig_wishlist')?.checked),
        capsule: Boolean(document.getElementById('setPushTrig_capsule')?.checked),
        place: Boolean(document.getElementById('setPushTrig_place')?.checked),
        note: Boolean(document.getElementById('setPushTrig_note')?.checked),
        mood: Boolean(document.getElementById('setPushTrig_mood')?.checked)
      }),
      EmailNotifEnabled: String(Boolean(document.getElementById('setEmailNotifEnabled')?.checked)),
      EmailWebhookUrl: (document.getElementById('setEmailWebhookUrl')?.value || '').trim(),
      EmailSecretToken: (document.getElementById('setEmailSecretToken')?.value || '').trim(),
      EmailNotif1: p1EmailClean,
      EmailNotif2: p2EmailClean,
      EmailTriggers: JSON.stringify({
        hug: Boolean(document.getElementById('setEmailTrig_hug')?.checked),
        finance: Boolean(document.getElementById('setEmailTrig_finance')?.checked),
        memory: Boolean(document.getElementById('setEmailTrig_memory')?.checked),
        wishlist: Boolean(document.getElementById('setEmailTrig_wishlist')?.checked),
        capsule: Boolean(document.getElementById('setEmailTrig_capsule')?.checked),
        place: Boolean(document.getElementById('setEmailTrig_place')?.checked),
        note: Boolean(document.getElementById('setEmailTrig_note')?.checked),
        mood: Boolean(document.getElementById('setEmailTrig_mood')?.checked)
      })
    };

    await upsertSettingsKeys(updates);
    checkIdentityAfterLoad();
    renderAll();
    renderSettingsHomeSummary();
    if (typeof refreshPushSettingsUI === 'function') refreshPushSettingsUI();
    openSettingsPage('home');
    showToast('Pengaturan tersimpan 💖');
  } catch (err) {
    console.error(err);
    showToast('Gagal menyimpan pengaturan: ' + err.message);
  } finally {
    btn.disabled = false;
    btn.innerText = 'Simpan Perubahan';
  }
}

// ================= INISIALISASI APLIKASI =================

async function initApp() {
  const bootStart = Date.now();
  renderSmart('all');
  updateOfflineBanner();
  if (typeof registerOurFutureSW === 'function') registerOurFutureSW();

  window.addEventListener('online', () => {
    updateOfflineBanner();
    showToast('Koneksi kembali! Menyinkronkan data... ✨');
    if (window.state.session) loadAllData(true);
  });
  window.addEventListener('offline', () => {
    updateOfflineBanner();
    showToast('Sedang offline — mode baca aktif 📡');
  });

  // Visibility cooldown 15 detik + auto-segarkan Signed URL foto sebelum 1 jam habis
  document.addEventListener('visibilitychange', () => {
    document.body.classList.toggle('app-bg-paused', document.visibilityState !== 'visible');
    if (document.visibilityState !== 'visible' || !window.state.session) return;
    const sinceSync = Date.now() - lastFullSyncAt;
    const sinceMedia = Date.now() - lastMediaRefreshAt;
    if (sinceMedia > 40 * 60 * 1000) {
      refreshExpiringMediaUrls(false);
    }
    if (sinceSync > 15000) {
      loadAllData(true);
    }
  });

  // Auto-segarkan Signed URL setiap 35 menit jika web dibiarkan terbuka lama
  setInterval(() => {
    if (document.visibilityState === 'visible' && window.state.session) {
      refreshExpiringMediaUrls(false);
    }
  }, 35 * 60 * 1000);

  const now = new Date();
  const filterMonth = document.getElementById('filterMonth');
  if (filterMonth) {
    filterMonth.value = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  }

  // Batas maksimum splash hanya 600ms (jauh lebih cepat dari 1500ms sebelumnya!)
  const fallbackSplashTimer = setTimeout(() => dismissStartupScreen(), 600);
  const finishSplashQuickly = () => {
    clearTimeout(fallbackSplashTimer);
    const waitMore = Math.max(0, 280 - (Date.now() - bootStart));
    setTimeout(() => dismissStartupScreen(), waitMore);
  };

  if (!initSupabaseClient()) {
    showAuthScreen();
    finishSplashQuickly();
    return;
  }

  try {
    const { data: { session } } = await window.sb.auth.getSession();
    if (session) {
      window.state.session = session;
      hideAuthScreen();
      if (window.state.settings.RequirePIN === 'true' && !window.state.pinUnlocked) {
        showPinScreen();
      }
      finishSplashQuickly();
      await loadAllData(true);
      if (window.state.settings.RequirePIN === 'true' && !window.state.pinUnlocked) {
        applyPinWallpaper();
      }
      setupRealtime();
    } else {
      showAuthScreen();
      finishSplashQuickly();
    }
  } catch (err) {
    console.error(err);
    showAuthScreen();
    finishSplashQuickly();
  }

  window.sb.auth.onAuthStateChange((event, session) => {
    window.state.session = session;
    if (event === 'SIGNED_OUT') {
      showAuthScreen();
    }
  });
}

document.addEventListener('DOMContentLoaded', initApp);
