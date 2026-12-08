/* Peoplebook submission page. Configure the Supabase project below before use. */
const SUPABASE_URL = 'https://rpzpljqzuybmdcodvuys.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_P4OsYomBHVwb9PCv3ynfrA_OUgiYpE3';

const GOLD = '#DFAC4A';
const CRIMSON = '#A62C23';

const themes = {
  'Celestial': {
    colors: ['#171E36', '#33476E', '#E8C474'],
    banner: 'Cathedral Vigil',
    caption: 'Sanctuary of the Candlelit Altar',
    subcaption: 'Illuminated by sacred flame and vow'
  },
  'Adventure': {
    colors: ['#1A291C', '#3A5236', '#D99B38'],
    banner: 'Misty Greenwood',
    caption: 'Outriders of the Mistwood',
    subcaption: 'Riding beneath ancient boughs'
  },
  'Dark Academia': {
    colors: ['#2B1C14', '#5C3E28', '#E5C687'],
    banner: 'Storm Sentinel',
    caption: 'Sworn Knights of the Storm Vigil',
    subcaption: 'Unyielding through tempest and rain'
  },
  'Cyberpunk': {
    colors: ['#281938', '#5A3378', '#E6B85C'],
    banner: "Jester's Court",
    caption: 'Troupe of the Crimson Jester',
    subcaption: 'Strings of the lute and bells of wit'
  },
  'Botanical': {
    colors: ['#222B18', '#4D5E32', '#E2C882'],
    banner: 'Laurel & Briar',
    caption: 'Keepers of the Crowned Wreath',
    subcaption: 'Bound in honour and wildflower'
  },
  'Sunset': {
    colors: ['#421414', '#8F2924', '#F0BC5E'],
    banner: 'Crimson Standard',
    caption: 'Vanguard of the Royal Battlements',
    subcaption: "Beneath the queen's high balcony"
  },
  'Ocean': {
    colors: ['#132634', '#2B526B', '#D4C4A8'],
    banner: 'Longbow Host',
    caption: 'Yeomen of the Red Cross',
    subcaption: 'Steady bow against the darkening sky'
  },
  'Monochrome': {
    colors: ['#1D1B1A', '#45413E', '#D6CEC2'],
    banner: 'Iron Bastion',
    caption: 'Wardens of Chainmail & Steel',
    subcaption: 'Tempered in battle and oath'
  }
};

const avatars = {
  Classic: 'Vigil Blade',
  Soft:    'Plumed Helm',
  Bright:  'Minstrel Harp',
  Minimal: 'Longbow',
  Neutral: "Saint's Crown"
};

const artStyles = {
  'Illustration': 'Oil on Canvas',
  'Watercolor': 'Illuminated Wash',
  'Retro': 'Woodcut Engraving',
  'Graphic': 'Stained Glass',
  'Anime-inspired': 'Gilded Fresco'
};

const titleForEnergy = {
  'Energetic': 'Knight of Perpetual Caffeination',
  'Curious': 'Grand Seeker of Forbidden Lore',
  'Creative': 'Court Bard & Unlicensed Alchemist',
  'Funny': 'Royal Jester of High Morale',
  'Quiet': 'Silent Watcher on the Battlements',
  'Adventurous': 'Errant Vagabond of Side Quests',
  'A little mysterious': 'Cloaked Enigma of the Crossroads',
  'Easygoing': 'Sworn Companion of Good Cheer'
};

const commentaryForEnergy = {
  'Energetic': 'Requires zero mead to rally',
  'Curious': 'Asks wherefore forty-seven times',
  'Creative': 'Has twelve unfinished tapestries',
  'Funny': 'Carries the entire tavern',
  'Quiet': 'Knows every whisper in the castle',
  'Adventurous': 'Proposes midnight crusades',
  'A little mysterious': 'Suspected of practicing wizardry',
  'Easygoing': 'Stout of heart, easy of company'
};

const words = [
  'Curious', 'Funny', 'Creative', 'Adventurous', 'Quiet',
  'Ambitious', 'Kind', 'Spontaneous', 'Thoughtful', 'Outgoing'
];

let selectedTheme = 'Celestial';
let selectedAvatar = 'Classic';
let selectedStyle = 'Illustration';
let selectedTags = [];
let photoFile = null;
let cardFlipped = false;

const $ = id => document.getElementById(id);

/**
 * Generates custom SVG Coat of Arms crests matching HeraldicShieldArt in MainActivity.kt.
 */
function buildShieldSvg(type, accent, bg, size = 44) {
  const uid = `sh-${type}-${Math.random().toString(36).slice(2, 6)}`;
  let emblem = '';

  if (type === 'Soft') {
    // Plumed Helm
    emblem = `
      <path d="M50 28 Q68 14 78 30 Q62 32 50 34 Z" fill="${CRIMSON}"/>
      <circle cx="50" cy="54" r="16" fill="#9AA3AD"/>
      <rect x="37" y="51" width="26" height="5" fill="#23272B"/>
      <line x1="50" y1="40" x2="50" y2="68" stroke="${accent}" stroke-width="3"/>
    `;
  } else if (type === 'Bright') {
    // Minstrel Harp
    emblem = `
      <path d="M34 66 V30 Q56 38 68 30 L46 66 Z" fill="none" stroke="${accent}" stroke-width="4.5" stroke-linejoin="round"/>
      <line x1="43" y1="33" x2="40" y2="62" stroke="${accent}" stroke-width="1.8" opacity="0.75"/>
      <line x1="49" y1="34" x2="46" y2="62" stroke="${accent}" stroke-width="1.8" opacity="0.75"/>
      <line x1="55" y1="33" x2="52" y2="62" stroke="${accent}" stroke-width="1.8" opacity="0.75"/>
      <circle cx="68" cy="30" r="5.5" fill="${CRIMSON}"/>
    `;
  } else if (type === 'Minimal') {
    // Longbow
    emblem = `
      <path d="M40 24 A28 28 0 0 1 40 76" fill="none" stroke="${accent}" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="52" y1="26" x2="52" y2="74" stroke="#FFFFFF" stroke-width="2" opacity="0.7"/>
      <line x1="30" y1="50" x2="74" y2="50" stroke="${CRIMSON}" stroke-width="4" stroke-linecap="round"/>
    `;
  } else if (type === 'Neutral') {
    // Saint's Crown
    emblem = `
      <circle cx="50" cy="50" r="23" fill="none" stroke="${accent}" stroke-width="2.5" opacity="0.35"/>
      <path d="M30 60 L28 38 L40 48 L50 32 L60 48 L72 38 L70 60 Z" fill="${accent}"/>
      <circle cx="50" cy="52" r="3.5" fill="${CRIMSON}"/>
    `;
  } else {
    // Vigil Blade
    emblem = `
      <line x1="50" y1="22" x2="50" y2="76" stroke="#D6DCE2" stroke-width="6" stroke-linecap="round"/>
      <line x1="32" y1="38" x2="68" y2="38" stroke="${accent}" stroke-width="5.5" stroke-linecap="round"/>
      <circle cx="50" cy="22" r="5.5" fill="${CRIMSON}"/>
    `;
  }

  return `
    <svg width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <radialGradient id="${uid}" cx="42%" cy="38%" r="65%">
          <stop offset="0%" stop-color="${bg}" stop-opacity="0.96"/>
          <stop offset="100%" stop-color="#0A0807"/>
        </radialGradient>
      </defs>
      <path d="M15 12 H85 V50 C85 76 50 90 50 93 C50 90 15 76 15 50 Z"
            fill="url(#${uid})" stroke="${accent}" stroke-width="5.5"/>
      <path d="M15 12 H85 V50 C85 76 50 90 50 93 C50 90 15 76 15 50 Z"
            fill="none" stroke="#FFFFFF" stroke-opacity="0.22" stroke-width="1.8"/>
      ${emblem}
    </svg>
  `;
}

/**
 * Generates custom SVG oil-painting banner scenes matching BannerSceneIllustration in MainActivity.kt.
 */
function buildBannerSceneSvg(themeKey, styleKey, className = 'art-svg') {
  const t = themes[themeKey] || themes['Celestial'];
  const [c1, c2, accent] = t.colors;
  const uid = `${themeKey.replace(/\s+/g, '')}-${styleKey.replace(/\s+/g, '')}-${Math.random().toString(36).slice(2, 6)}`;

  let scene = '';
  if (themeKey === 'Celestial') {
    scene = `
      <circle cx="228" cy="63" r="45" fill="none" stroke="${accent}" stroke-width="3" opacity="0.32"/>
      <circle cx="228" cy="63" r="30" fill="none" stroke="${accent}" stroke-width="2" opacity="0.18"/>
      <circle cx="228" cy="63" r="28" fill="#FFE599" opacity="0.32"/>
      <circle cx="66" cy="36" r="3" fill="${accent}" opacity="0.85"/>
      <circle cx="132" cy="27" r="3" fill="${accent}" opacity="0.85"/>
      <circle cx="168" cy="45" r="3" fill="${accent}" opacity="0.85"/>
    `;
  } else if (themeKey === 'Adventure') {
    scene = `
      <rect width="300" height="150" fill="#D8D5C8" opacity="0.1"/>
      <path d="M276 150 Q252 82 270 22 M258 78 Q204 63 162 33 M216 57 Q186 39 192 18"
            fill="none" stroke="#000000" stroke-width="7" stroke-linecap="round" opacity="0.48"/>
      <path d="M222 72 Q246 51 267 66 Q240 75 222 72 Z" fill="${CRIMSON}" opacity="0.85"/>
    `;
  } else if (themeKey === 'Dark Academia') {
    scene = `
      <path d="M0 150 V114 Q150 93 300 117 V150 Z" fill="#000000" opacity="0.52"/>
      <line x1="228" y1="39" x2="228" y2="126" stroke="#D6DCE2" stroke-width="5" opacity="0.65"/>
      <line x1="207" y1="63" x2="249" y2="63" stroke="${accent}" stroke-width="4" opacity="0.8"/>
      <g stroke="#FFFFFF" stroke-width="1.5" opacity="0.14">
        <line x1="45" y1="15" x2="31" y2="102"/><line x1="69" y1="15" x2="55" y2="102"/>
        <line x1="93" y1="15" x2="79" y2="102"/><line x1="117" y1="15" x2="103" y2="102"/>
        <line x1="141" y1="15" x2="127" y2="102"/><line x1="165" y1="15" x2="151" y2="102"/>
        <line x1="189" y1="15" x2="175" y2="102"/><line x1="213" y1="15" x2="199" y2="102"/>
        <line x1="237" y1="15" x2="223" y2="102"/><line x1="261" y1="15" x2="247" y2="102"/>
      </g>
    `;
  } else if (themeKey === 'Cyberpunk') {
    scene = `
      <path d="M180 150 V82 A48 61 0 0 1 276 82 V150" fill="none" stroke="${accent}" stroke-width="5" opacity="0.34"/>
      <polygon points="228,45 246,69 228,93 210,69" fill="${CRIMSON}" opacity="0.55"/>
    `;
  } else if (themeKey === 'Botanical') {
    const blossoms = [0, 1, 2, 3, 4, 5].map(i => {
      const a = i * 0.45;
      const bx = (228 + 39 * Math.cos(a)).toFixed(1);
      const by = (72 + 39 * Math.sin(a)).toFixed(1);
      return `<circle cx="${bx}" cy="${by}" r="10" fill="${accent}" opacity="0.35"/><circle cx="${bx}" cy="${by}" r="5" fill="${CRIMSON}" opacity="0.45"/>`;
    }).join('');
    scene = blossoms;
  } else if (themeKey === 'Sunset') {
    scene = `
      <rect x="0" y="93" width="300" height="57" fill="#000000" opacity="0.48"/>
      <rect x="216" y="51" width="48" height="99" fill="#000000" opacity="0.55"/>
      <polygon points="210,51 240,21 270,51" fill="#000000" opacity="0.62"/>
      <polygon points="240,21 282,27 240,34.5" fill="${CRIMSON}" opacity="0.9"/>
    `;
  } else if (themeKey === 'Ocean') {
    scene = `
      <g stroke="${accent}" stroke-width="2.5" opacity="0.42">
        <line x1="168" y1="24" x2="194" y2="78"/><line x1="192" y1="24" x2="218" y2="78"/>
        <line x1="216" y1="24" x2="242" y2="78"/><line x1="240" y1="24" x2="266" y2="78"/>
      </g>
      <g stroke="#000000" stroke-width="7" opacity="0.52">
        <line x1="186" y1="150" x2="200" y2="84"/><line x1="213" y1="150" x2="227" y2="84"/>
        <line x1="240" y1="150" x2="254" y2="84"/><line x1="267" y1="150" x2="281" y2="84"/>
      </g>
    `;
  } else {
    scene = `
      <line x1="186" y1="0" x2="288" y2="150" stroke="#FFFFFF" stroke-width="22" opacity="0.16"/>
      <line x1="228" y1="0" x2="318" y2="150" stroke="${accent}" stroke-width="10" opacity="0.22"/>
    `;
  }

  let styleOverlay = '';
  if (styleKey === 'Graphic') {
    styleOverlay = `
      <g stroke="#000000" stroke-width="3" opacity="0.42">
        <line x1="0" y1="0" x2="135" y2="150"/>
        <line x1="105" y1="0" x2="255" y2="150"/>
        <line x1="225" y1="0" x2="75" y2="150"/>
      </g>
    `;
  } else if (styleKey === 'Retro') {
    styleOverlay = `
      <defs>
        <pattern id="hatch-${uid}" width="10" height="10" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0" x2="0" y2="10" stroke="#000000" stroke-width="2" opacity="0.24"/>
        </pattern>
      </defs>
      <rect width="300" height="150" fill="url(#hatch-${uid})"/>
    `;
  } else if (styleKey === 'Watercolor') {
    styleOverlay = `<circle cx="84" cy="52" r="95" fill="${accent}" opacity="0.22"/>`;
  } else if (styleKey === 'Anime-inspired') {
    styleOverlay = `<polygon points="30,0 108,0 204,150 126,150" fill="#FFFFFF" opacity="0.14"/>`;
  } else {
    styleOverlay = `<rect width="300" height="150" fill="url(#vig-${uid})"/>`;
  }

  return `
    <svg class="${className}" viewBox="0 0 300 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="bg-${uid}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${c1}"/>
          <stop offset="100%" stop-color="${c2}"/>
        </linearGradient>
        <radialGradient id="glow-${uid}" cx="74%" cy="34%" r="55%">
          <stop offset="0%" stop-color="${accent}" stop-opacity="0.26"/>
          <stop offset="100%" stop-color="${accent}" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="vig-${uid}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#000000" stop-opacity="0.22"/>
          <stop offset="50%" stop-color="#000000" stop-opacity="0"/>
          <stop offset="100%" stop-color="#000000" stop-opacity="0.46"/>
        </linearGradient>
      </defs>
      <rect width="300" height="150" fill="url(#bg-${uid})"/>
      <rect width="300" height="150" fill="url(#glow-${uid})"/>
      ${scene}
      ${styleOverlay}
      <circle cx="10" cy="10" r="2.8" fill="${GOLD}" opacity="0.65"/>
      <circle cx="290" cy="10" r="2.8" fill="${GOLD}" opacity="0.65"/>
      <circle cx="10" cy="140" r="2.8" fill="${GOLD}" opacity="0.65"/>
      <circle cx="290" cy="140" r="2.8" fill="${GOLD}" opacity="0.65"/>
    </svg>
  `;
}

function renderChoices() {
  const activeT = themes[selectedTheme] || themes['Celestial'];

  $('clearPhotoBtn').hidden = !photoFile;

  $('avatarChoices').innerHTML = Object.entries(avatars)
    .map(([key, label]) => {
      const isSel = key === selectedAvatar && !photoFile;
      return `
        <button type="button" class="shieldchoice ${isSel ? 'selected' : ''}" data-avatar="${key}">
          ${buildShieldSvg(key, isSel ? GOLD : activeT.colors[2], activeT.colors[0], 40)}
          <span>${label}</span>
        </button>
      `;
    }).join('');

  $('themes').innerHTML = Object.entries(themes)
    .map(([key, t]) => `
      <button type="button" class="themechoice ${key === selectedTheme ? 'selected' : ''}" data-theme="${key}">
        ${buildBannerSceneSvg(key, selectedStyle, 'bannerthumb')}
        <span class="bannerlabel">${t.banner}</span>
      </button>
    `).join('');

  $('styleChoices').innerHTML = Object.entries(artStyles)
    .map(([key, label]) =>
      `<button type="button" class="chip ${key === selectedStyle ? 'selected' : ''}" data-style="${key}">${label}</button>`
    ).join('');

  $('tagChoices').innerHTML = words
    .map(w =>
      `<button type="button" class="chip ${selectedTags.includes(w) ? 'selected' : ''}" data-tag="${w}">${w}</button>`
    ).join('');
}

function resolveRoyalTitle() {
  const energy = $('energy').value;
  const hon = $('honorific').value;
  const base = titleForEnergy[energy] || 'Sworn Companion of Good Cheer';
  if (!hon) return base;
  if (hon === 'Sir' || hon === 'Lady') return `${hon} ${base}`;
  return `${hon} · ${base}`;
}

function normalizeInstagram(input) {
  const value = input.trim();
  if (!value) return '';
  if (/^https?:\/\//i.test(value)) return value;
  const username = value.replace(/^@/, '');
  if (/^[A-Za-z0-9._]{1,30}$/.test(username)) {
    return `https://www.instagram.com/${username}/`;
  }
  return value;
}

function normalizeWhatsApp(input) {
  const value = input.trim();
  if (!value) return '';
  if (/^https?:\/\//i.test(value)) return value;
  if (/^(wa\.me|www\.wa\.me|api\.whatsapp\.com|www\.whatsapp\.com|whatsapp\.com)\//i.test(value)) {
    return `https://${value}`;
  }
  if (/^whatsapp:/i.test(value)) return value;
  const international = value.startsWith('+') || value.startsWith('00');
  if (!international) return value;
  let digits = value.replace(/\D/g, '');
  if (value.startsWith('00')) digits = digits.slice(2);
  return digits.length >= 7 && digits.length <= 15 ? `https://wa.me/${digits}` : value;
}

function preview() {
  const t = themes[selectedTheme] || themes['Celestial'];
  const energy = $('energy').value;
  const nameVal = $('name').value.trim() || 'Thy Name';
  const aboutVal = $('about').value.trim() || 'A traveler whose deeds remain unrecorded in the royal archives.';
  const styleDisplay = artStyles[selectedStyle] || selectedStyle;
  const royalTitle = resolveRoyalTitle();

  const cardEl = $('card');
  cardEl.className = `card style-${selectedStyle}`;
  cardEl.style.setProperty('--c1', t.colors[0]);
  cardEl.style.setProperty('--c2', t.colors[1]);
  cardEl.style.setProperty('--c3', t.colors[2]);

  if (!cardFlipped) {
    const avatarContent = photoFile
      ? `<img id="previewImg" alt="Portrait">`
      : buildShieldSvg(selectedAvatar, t.colors[2], t.colors[0], 48);

    cardEl.innerHTML = `
      <div class="cardinner">
        <div class="cardtop">
          <span class="cardtop-left">FOLIO · PROOF</span>
          <span class="cardtop-right">
            <span class="cardtop-diamond"></span>
            <span>${escapeHtml(t.banner)}</span>
          </span>
        </div>
        <div class="art">
          ${buildBannerSceneSvg(selectedTheme, selectedStyle, 'art-svg')}
          <div class="artlabel">
            <small>${escapeHtml(t.caption)}</small>
            <span>${escapeHtml(t.subcaption)}</span>
          </div>
        </div>
        <div class="identityrow">
          <div class="avatar-ring">
            <div class="avatar" id="avatar">${avatarContent}</div>
          </div>
          <div class="identitytext">
            <div class="cardname">${escapeHtml(nameVal)}</div>
            <div class="cardsubtitle">${escapeHtml(royalTitle)}</div>
          </div>
        </div>
        ${selectedTags.length ? `<div class="tags">${selectedTags.slice(0, 3).map(w => `<span class="tag">${escapeHtml(w)}</span>`).join('')}</div>` : ''}
        <div class="storylabel">Chronicle</div>
        <p class="previewAbout">${escapeHtml(aboutVal)}</p>
        <div class="cardfoot">
          <span>${escapeHtml(styleDisplay)}</span>
          <span style="color:var(--gold)">Turn parchment ⇄</span>
        </div>
      </div>
    `;
    if (photoFile) {
      const im = $('previewImg');
      if (im) im.src = URL.createObjectURL(photoFile);
    }
  } else {
    cardEl.innerHTML = `
      <div class="cardinner">
        <div class="cardtop">
          <span>Verso Seal &amp; Attributes</span>
          <span class="cardtop-left">FOLIO · PROOF</span>
        </div>
        <div class="verso-box">
          <div class="verso-row"><span>Humour</span><span>${escapeHtml(energy)}</span></div>
          <div class="verso-row"><span>Augury</span><span style="color:var(--text)">${escapeHtml(commentaryForEnergy[energy] || '')}</span></div>
          <div class="verso-row"><span>Medium</span><span>${escapeHtml(styleDisplay)}</span></div>
          <div class="verso-row"><span>Crossroads</span><span>${escapeHtml($('met').value || 'Unspecified')}</span></div>
        </div>
        <div class="storylabel">Sealed marginalia</div>
        <p class="previewAbout" style="font-style: italic;">Upon approval by the Keeper, this folio shall be sealed into the Royal Codex.</p>
        <div class="cardfoot">
          <span>Fellowship</span>
          <span style="color:var(--gold)">Turn recto ⇄</span>
        </div>
      </div>
    `;
  }
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, m => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[m]));
}

renderChoices();
preview();

$('card').addEventListener('click', () => {
  cardFlipped = !cardFlipped;
  preview();
});

$('resetBtn').addEventListener('click', () => {
  if (!confirm('Erase all filled fields and start a fresh folio?')) return;
  $('profileForm').reset();
  selectedTheme = 'Celestial';
  selectedAvatar = 'Classic';
  selectedStyle = 'Illustration';
  selectedTags = [];
  photoFile = null;
  cardFlipped = false;
  $('status').textContent = '';
  renderChoices();
  preview();
});

$('castHeraldryBtn').addEventListener('click', () => {
  const themeKeys = Object.keys(themes);
  const styleKeys = Object.keys(artStyles);
  const avatarKeys = Object.keys(avatars);
  selectedTheme = themeKeys[Math.floor(Math.random() * themeKeys.length)];
  selectedStyle = styleKeys[Math.floor(Math.random() * styleKeys.length)];
  selectedAvatar = avatarKeys[Math.floor(Math.random() * avatarKeys.length)];
  renderChoices();
  preview();
});

$('avatarChoices').addEventListener('click', e => {
  const b = e.target.closest('[data-avatar]');
  if (!b) return;
  selectedAvatar = b.dataset.avatar;
  photoFile = null;
  $('photo').value = '';
  $('cameraPhoto').value = '';
  cardFlipped = false;
  renderChoices();
  preview();
});

$('themes').addEventListener('click', e => {
  const b = e.target.closest('[data-theme]');
  if (!b) return;
  selectedTheme = b.dataset.theme;
  renderChoices();
  preview();
});

$('styleChoices').addEventListener('click', e => {
  const b = e.target.closest('[data-style]');
  if (!b) return;
  selectedStyle = b.dataset.style;
  renderChoices();
  preview();
});

$('tagChoices').addEventListener('click', e => {
  const b = e.target.closest('[data-tag]');
  if (!b) return;
  const w = b.dataset.tag;
  selectedTags = selectedTags.includes(w) ? selectedTags.filter(x => x !== w) : [...selectedTags, w];
  renderChoices();
  preview();
});

['name', 'about', 'energy', 'met', 'honorific'].forEach(id => $(id).addEventListener('input', preview));

$('galleryBtn').addEventListener('click', () => $('photo').click());
$('cameraBtn').addEventListener('click', () => $('cameraPhoto').click());
$('clearPhotoBtn').addEventListener('click', () => {
  photoFile = null;
  $('photo').value = '';
  $('cameraPhoto').value = '';
  $('status').textContent = '';
  renderChoices();
  preview();
});

function handlePhotoChange(input) {
  const f = input.files[0];
  if (!f) {
    photoFile = null;
    renderChoices();
    preview();
    return;
  }
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(f.type)) {
    $('status').textContent = 'The court painters only accept JPG, PNG, or WebP portraits.';
    input.value = '';
    photoFile = null;
    renderChoices();
    preview();
    return;
  }
  if (f.size > 20 * 1024 * 1024) {
    $('status').textContent = 'This portrait exceeds 20 MB. Please choose a lighter file.';
    input.value = '';
    photoFile = null;
    renderChoices();
    preview();
    return;
  }
  photoFile = f;
  cardFlipped = false;
  $('status').textContent = f.size > 5 * 1024 * 1024
    ? 'Grand portrait selected. The scribes shall resize it before dispatch.'
    : 'Portrait affixed to folio.';
  renderChoices();
  preview();
}

$('photo').addEventListener('change', () => handlePhotoChange($('photo')));
$('cameraPhoto').addEventListener('change', () => handlePhotoChange($('cameraPhoto')));

async function compressPhoto(file) {
  if (!('createImageBitmap' in window)) {
    throw new Error('Thy browser lacks the alchemy to prepare this portrait. Try a newer vessel.');
  }
  const bitmap = await createImageBitmap(file);
  try {
    const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Could not prepare the portrait.');
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);

    let quality = 0.86;
    let blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', quality));
    while (blob && blob.size > 5 * 1024 * 1024 && quality > 0.42) {
      quality -= 0.1;
      blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', quality));
    }
    if (!blob || blob.size > 5 * 1024 * 1024) {
      throw new Error('The portrait remains heavier than 5 MB after resizing. Choose another.');
    }
    if (blob.size < file.size) {
      $('status').textContent = `Portrait prepared (${(file.size / 1048576).toFixed(1)} MB → ${(blob.size / 1048576).toFixed(1)} MB).`;
    }
    return blob;
  } finally {
    bitmap.close?.();
  }
}

async function uploadPhoto(file) {
  const path = `${crypto.randomUUID()}.jpg`;
  const r = await fetch(`${SUPABASE_URL}/storage/v1/object/photos/${path}`, {
    method: 'POST',
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      'Content-Type': 'image/jpeg',
      'x-upsert': 'false'
    },
    body: file
  });
  if (!r.ok) {
    throw new Error('Portrait upload failed. Thy scroll was not dispatched with a missing likeness. ' + await r.text());
  }
  return path;
}

$('profileForm').addEventListener('submit', async e => {
  e.preventDefault();
  $('status').textContent = '';

  if (!SUPABASE_URL.startsWith('https://') || SUPABASE_ANON_KEY.startsWith('YOUR_')) {
    $('status').textContent = 'The Keeper of the Realm must still configure the citadel URL and key in app.js.';
    return;
  }

  const btn = $('submitBtn');
  btn.disabled = true;
  btn.textContent = 'Dispatching to Castle Rookery…';

  try {
    let photo_path = '';
    if (photoFile) {
      const prepared = await compressPhoto(photoFile);
      photo_path = await uploadPhoto(prepared);
    }

    const payload = {
      status: 'pending',
      name: $('name').value.trim(),
      social: normalizeInstagram($('social').value),
      extra_social: normalizeWhatsApp($('extra_social').value),
      phone: $('phone').value.trim(),
      about: $('about').value.trim(),
      tags: selectedTags.join(' · '),
      energy: $('energy').value,
      title: resolveRoyalTitle(),
      met: $('met').value,
      theme: selectedTheme,
      style: selectedStyle,
      avatar: selectedAvatar,
      photo_path
    };

    const r = await fetch(`${SUPABASE_URL}/rest/v1/submissions`, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal'
      },
      body: JSON.stringify(payload)
    });

    if (!r.ok) {
      if (photo_path) {
        throw new Error('Thy folio could not reach the citadel. Thy portrait awaits in temporary storage; try again. ' + await r.text());
      }
      throw new Error(await r.text());
    }

    $('profileForm').innerHTML = `
      <div class="success">
        <div class="symbol">🕊</div>
        <h2>Thy Scroll Hath Arrived!</h2>
        <p>Thy illuminated folio has reached the Castle Rookery for review. Once the Keeper grants audience, thou shalt be bound into the Royal Codex.</p>
        <p>Thou mayest safely close this parchment now.</p>
      </div>
    `;
  } catch (err) {
    console.error(err);
    $('status').textContent = 'Alas, a mishap occurred! ' + (err.message || 'Please try again.');
    btn.disabled = false;
    btn.innerHTML = 'Seal &amp; Dispatch to Rookery <span>⚜</span>';
  }
});

/* ================= PRIVATE OWNER CARD =================
   QR tokens are placed in the URL fragment (#card=...), so they are not sent
   automatically in HTTP requests or normal referrer headers. The token is sent
   only in the POST body to the verification Edge Function. */
(async function openPrivateOwnerCardIfRequested() {
  const fragment = decodeURIComponent(
    location.hash.startsWith('#') ? location.hash.slice(1) : ''
  );
  const token = new URLSearchParams(fragment).get('card');
  if (!token) return;

  // Remove the bearer token from the visible address bar/history as soon as read.
  history.replaceState(null, '', location.pathname + location.search);

  const css = `
    body.private-owner-mode { min-height:100vh; display:grid; place-items:center; padding:24px; }
    .private-owner-shell { width:min(100%,520px); margin:auto; }
    .private-owner-panel { background:var(--panel); border:1px solid var(--line-strong); border-radius:18px; overflow:hidden; box-shadow:0 24px 70px rgba(0,0,0,.42); }
    .private-owner-art { min-height:150px; display:grid; place-items:center; background:radial-gradient(circle at 50% 20%,rgba(223,172,74,.22),transparent 58%),linear-gradient(135deg,#211810,#39251a); border-bottom:1px solid var(--line); }
    .private-owner-avatar { width:104px; height:104px; display:grid; place-items:center; overflow:hidden; border-radius:50%; background:#1b1511; border:2px solid var(--gold); box-shadow:0 0 0 7px rgba(223,172,74,.10); }
    .private-owner-avatar img { width:100%; height:100%; display:block; object-fit:cover; }
    .private-owner-content { padding:28px; text-align:center; }
    .private-owner-eyebrow { color:var(--gold); letter-spacing:.18em; font:700 10px Cinzel,serif; text-transform:uppercase; }
    .private-owner-name { color:var(--text); font:700 clamp(25px,7vw,34px) Cinzel,serif; margin:12px 0 8px; overflow-wrap:anywhere; }
    .private-owner-copy { color:var(--secondary); font:14px/1.7 Lora,serif; margin:0 auto 22px; max-width:34ch; }
    .private-owner-links { display:grid; gap:11px; }
    .private-owner-link { display:block; padding:14px 18px; border-radius:8px; text-decoration:none; font:700 13px Cinzel,serif; letter-spacing:.04em; }
    .private-owner-link.primary { color:#17110a; background:var(--gold); }
    .private-owner-link.secondary { color:var(--text); border:1px solid var(--line-strong); background:var(--elevated); }
    .private-owner-foot { color:var(--muted); font:11px/1.6 Lora,serif; margin:22px 0 0; }
    .private-owner-error { color:var(--secondary); text-align:center; padding:36px 26px; }
    .private-owner-error h1 { color:var(--text); font:700 23px Cinzel,serif; }
  `;
  const style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);
  document.body.classList.add('private-owner-mode');
  document.body.innerHTML = `<main class="private-owner-shell"><section class="private-owner-panel"><div class="private-owner-error"><h1>Verifying private seal…</h1><p>Please wait while the Keeper checks this invitation.</p></div></section></main>`;

  const showError = (heading, message) => {
    document.body.innerHTML = `<main class="private-owner-shell"><section class="private-owner-panel"><div class="private-owner-error"><div class="private-owner-eyebrow">PEOPLEBOOK · PRIVATE CARD</div><h1>${escapeHtml(heading)}</h1><p>${escapeHtml(message)}</p></div></section></main>`;
  };

  try {
    const response = await fetch(`${SUPABASE_URL}/functions/v1/get-owner-card`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: SUPABASE_ANON_KEY
      },
      cache: 'no-store',
      referrerPolicy: 'no-referrer',
      body: JSON.stringify({ token })
    });
    if (!response.ok) {
      showError('Seal expired or revoked', 'This private card is unavailable. Ask the owner to show you a current QR code.');
      return;
    }

    const owner = await response.json();
    const name = typeof owner.display_name === 'string' ? owner.display_name.trim() : '';
    const instagramRaw = typeof owner.instagram === 'string' ? owner.instagram.trim() : '';
    const whatsappRaw = typeof owner.whatsapp === 'string' ? owner.whatsapp.trim() : '';
    const safePhotoUrl = (() => {
      const raw = typeof owner.photo_url === 'string' ? owner.photo_url.trim() : '';
      if (!raw) return '';
      try {
        const u = new URL(raw, SUPABASE_URL);
        const expectedOrigin = new URL(SUPABASE_URL).origin;
        return u.protocol === 'https:' && u.origin === expectedOrigin &&
          u.pathname.startsWith('/storage/v1/object/sign/owner-card-portraits/') ? u.href : '';
      } catch { return ''; }
    })();
    const portraitMarkup = safePhotoUrl
      ? `<img src="${escapeHtml(safePhotoUrl)}" alt="Portrait" referrerpolicy="no-referrer">`
      : buildShieldSvg('Soft', '#DFAC4A', '#1B1511', 76);

    const safeInstagram = (() => {
      if (!instagramRaw) return '';
      const normalized = normalizeInstagram(instagramRaw);
      try {
        const u = new URL(normalized);
        return u.protocol === 'https:' && ['instagram.com', 'www.instagram.com'].includes(u.hostname.toLowerCase()) ? u.href : '';
      } catch { return ''; }
    })();
    const safeWhatsApp = (() => {
      if (!whatsappRaw) return '';
      const normalized = normalizeWhatsApp(whatsappRaw);
      try {
        const u = new URL(normalized);
        return u.protocol === 'https:' && ['wa.me', 'www.whatsapp.com', 'whatsapp.com', 'api.whatsapp.com'].includes(u.hostname.toLowerCase()) ? u.href : '';
      } catch { return ''; }
    })();

    const links = [
      safeInstagram ? `<a class="private-owner-link primary" href="${escapeHtml(safeInstagram)}" target="_blank" rel="noopener noreferrer">Open Instagram</a>` : '',
      safeWhatsApp ? `<a class="private-owner-link secondary" href="${escapeHtml(safeWhatsApp)}" target="_blank" rel="noopener noreferrer">Open WhatsApp</a>` : ''
    ].filter(Boolean).join('');

    document.body.innerHTML = `
      <main class="private-owner-shell">
        <section class="private-owner-panel">
          <div class="private-owner-art"><div class="private-owner-avatar">${portraitMarkup}</div></div>
          <div class="private-owner-content">
            <div class="private-owner-eyebrow">PEOPLEBOOK · PRIVATE CARD</div>
            <h1 class="private-owner-name">${escapeHtml(name || 'Connect With Me')}</h1>
            <p class="private-owner-copy">A personal contact card shared with you by its owner.</p>
            <div class="private-owner-links">${links || '<p class="private-owner-copy">The owner has not added any contact links yet.</p>'}</div>
            <p class="private-owner-foot">This card is private to people who have its QR invitation. The owner can revoke access at any time.</p>
          </div>
        </section>
      </main>`;
  } catch (error) {
    console.error('Private card verification failed');
    showError('Could not verify this seal', 'Please check your connection and try scanning again.');
  }
})();
