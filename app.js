/* Ye Olde Peoplebook submission page. Configure the Supabase project below before use. */
const SUPABASE_URL = 'https://rpzpljqzuybmdcodvuys.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_P4OsYomBHVwb9PCv3ynfrA_OUgiYpE3';

// Exact theme keys preserved for Android app compatibility, paired with medieval heraldry labels
const themes = {
  'Celestial': {
    colors: ['#1D2440', '#3A4E7A', '#E6C27A'],
    banner: 'Starlit Order',
    symbol: '☾',
    caption: 'ORDER OF THE ASTRAL TOWER',
    subcaption: 'Guided by starlight & prophecy'
  },
  'Adventure': {
    colors: ['#1B3426', '#2F5E44', '#D9A441'],
    banner: 'Sherwood',
    symbol: '⚔',
    caption: 'RANGERS OF THE GREENWOOD',
    subcaption: 'Ever seeking uncharted quests'
  },
  'Dark Academia': {
    colors: ['#331D15', '#6B3A26', '#E8CFA2'],
    banner: 'Scriptorium',
    symbol: '❧',
    caption: 'KEEPERS OF THE ANCIENT TOME',
    subcaption: 'Wisdom inked upon vellum'
  },
  'Cyberpunk': {
    colors: ['#2B1838', '#5D2E7A', '#7CE8D5'],
    banner: 'Alchemist',
    symbol: '⚗',
    caption: 'GUILD OF ARCANE ALCHEMISTS',
    subcaption: 'Brewing strange & wondrous sparks'
  },
  'Botanical': {
    colors: ['#24331C', '#4C6B38', '#E5D49B'],
    banner: 'Apothecary',
    symbol: '❀',
    caption: 'ROYAL APOTHECARY SOCIETY',
    subcaption: 'Rooted deep in earth & lore'
  },
  'Sunset': {
    colors: ['#4A181D', '#943338', '#F0B865'],
    banner: 'Crimson Keep',
    symbol: '♛',
    caption: 'SENTINELS OF THE CRIMSON KEEP',
    subcaption: 'Sworn to the golden standard'
  },
  'Ocean': {
    colors: ['#142E3D', '#255973', '#A3D9D6'],
    banner: 'Armada',
    symbol: '⚓',
    caption: 'MARINERS OF THE HIGH SEAS',
    subcaption: 'Steady helm in stormy waters'
  },
  'Monochrome': {
    colors: ['#232120', '#4D4845', '#D9D0C5'],
    banner: 'Ironclad',
    symbol: '🛡',
    caption: 'KNIGHTS OF THE IRON BASTION',
    subcaption: 'Unyielding in honor & steel'
  }
};

// Exact avatar keys preserved for Android app compatibility
const avatars = {
  Classic: { glyph: '⚜', label: 'Fleur' },
  Soft:    { glyph: '☁', label: 'Cloud' },
  Bright:  { glyph: '❀', label: 'Rose' },
  Minimal: { glyph: '☀', label: 'Sun' },
  Neutral: { glyph: '♛', label: 'Crown' }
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
  'Curious': "Asks 'wherefore' forty-seven times",
  'Creative': 'Hath twelve unfinished tapestries',
  'Funny': 'Carries the entire tavern',
  'Quiet': "Knows every whisper in the castle",
  'Adventurous': 'Will propose a midnight crusade',
  'A little mysterious': 'Suspected of practicing wizardry',
  'Easygoing': 'Stout of heart, easy of company'
};

const words = [
  'Curious', 'Funny', 'Creative', 'Adventurous', 'Quiet',
  'Ambitious', 'Kind', 'Spontaneous', 'Thoughtful', 'Outgoing'
];

let selectedTheme = 'Celestial';
let selectedAvatar = 'Classic';
let selectedTags = [];
let photoFile = null;
let cardFlipped = false;

const $ = id => document.getElementById(id);

function renderChoices() {
  $('avatarChoices').innerHTML = Object.entries(avatars)
    .map(([key, info]) =>
      `<button type="button" class="choice ${key === selectedAvatar && !photoFile ? 'selected' : ''}" data-avatar="${key}">${info.glyph} ${info.label}</button>`
    ).join('');

  $('themes').innerHTML = Object.entries(themes)
    .map(([key, t]) =>
      `<button type="button" class="themechoice ${key === selectedTheme ? 'selected' : ''}" data-theme="${key}"><span class="swatch" style="--c1:${t.colors[0]};--c2:${t.colors[1]}"></span>${t.banner}</button>`
    ).join('');

  $('tagChoices').innerHTML = words
    .map(w =>
      `<button type="button" class="chip ${selectedTags.includes(w) ? 'selected' : ''}" data-tag="${w}">${w}</button>`
    ).join('');
}

function preview() {
  const t = themes[selectedTheme] || themes['Celestial'];
  const energy = $('energy').value;
  const nameVal = $('name').value.trim() || 'Thy Name';
  const aboutVal = $('about').value.trim() || 'A mysterious traveler whose deeds remain unwritten in the royal archives.';
  const metVal = $('met').value ? $('met').value.toUpperCase() : 'UNMARKED CROSSROADS';
  const styleVal = 'ILLUMINATED IN ' + $('style').value.toUpperCase();
  const royalTitle = titleForEnergy[energy] || 'Sworn Companion of Good Cheer';

  const cardEl = $('card');
  cardEl.style.setProperty('--c1', t.colors[0]);
  cardEl.style.setProperty('--c2', t.colors[1]);
  cardEl.style.setProperty('--c3', t.colors[2]);

  if (!cardFlipped) {
    cardEl.innerHTML = `
      <div class="cardinner">
        <div class="cardtop">
          <span>⚜ ${t.banner.toUpperCase()}</span>
          <span>ROYAL FOLIO</span>
        </div>
        <div class="art">
          <div class="cornercross">✠</div>
          <div class="ornament">${t.symbol}</div>
          <div class="avatar" id="avatar">${photoFile ? '<img id="previewImg" alt="Portrait">' : avatars[selectedAvatar].glyph}</div>
          <div class="artlabel">
            <small>${t.caption}</small>
            <span>${t.subcaption}</span>
          </div>
        </div>
        <div class="cardbody">
          <div class="cardname">${escapeHtml(nameVal)}</div>
          <div class="cardsubtitle">${royalTitle}</div>
          <div class="tags">${selectedTags.map(w => `<span class="tag">${escapeHtml(w)}</span>`).join('')}</div>
          <div class="storylabel">❧ THE BARD'S TALE</div>
          <p class="previewAbout">${escapeHtml(aboutVal)}</p>
          <div class="cardfoot">
            <span>${escapeHtml(metVal)}</span>
            <span>${escapeHtml(styleVal)}</span>
          </div>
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
          <span>VERSO // HERALDIC ATTRIBUTES</span>
          <span>FOLIO PROOF</span>
        </div>
        <div class="cardbody" style="min-height: 365px; display: flex; flex-direction: column; justify-content: space-between;">
          <div>
            <div class="verso-box">
              <div class="verso-row"><span>HUMOUR</span><span>${escapeHtml(energy)}</span></div>
              <div class="verso-row"><span>DIAGNOSIS</span><span style="color:var(--text)">${commentaryForEnergy[energy] || ''}</span></div>
              <div class="verso-row"><span>BANNER</span><span>${t.banner}</span></div>
              <div class="verso-row"><span>CROSSROADS</span><span>${escapeHtml($('met').value || 'An unmarked crossroads')}</span></div>
            </div>
            <div class="storylabel">❧ SCRIBE'S NOTE</div>
            <p class="previewAbout" style="font-style: italic;">Upon approval by the Keeper, this folio shall be bound into Ye Olde Peoplebook.</p>
          </div>
          <div class="cardfoot">
            <span>SEALED BY ORDER OF THE REALM</span>
            <span style="color:var(--gold)">TURN BACK ↺</span>
          </div>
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

$('tagChoices').addEventListener('click', e => {
  const b = e.target.closest('[data-tag]');
  if (!b) return;
  const w = b.dataset.tag;
  selectedTags = selectedTags.includes(w) ? selectedTags.filter(x => x !== w) : [...selectedTags, w];
  renderChoices();
  preview();
});

['name', 'about', 'energy', 'met', 'style'].forEach(id => $(id).addEventListener('input', preview));

$('galleryBtn').addEventListener('click', () => $('photo').click());
$('cameraBtn').addEventListener('click', () => $('cameraPhoto').click());

function handlePhotoChange(input) {
  const f = input.files[0];
  if (!f) {
    photoFile = null;
    renderChoices();
    preview();
    return;
  }
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(f.type)) {
    $('status').textContent = 'The court painters only accept JPG, PNG, or WebP tapestries.';
    input.value = '';
    photoFile = null;
    renderChoices();
    preview();
    return;
  }
  if (f.size > 20 * 1024 * 1024) {
    $('status').textContent = 'This tapestry exceeds 20 MB. Please choose a lighter portrait.';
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

function cleanSocial(v) {
  const s = v.trim();
  if (!s) return '';
  if (/^https?:\/\//i.test(s)) return s;
  return s;
}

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
  btn.textContent = 'Dispatching Carrier Pigeon…';

  try {
    let photo_path = '';
    if (photoFile) {
      const prepared = await compressPhoto(photoFile);
      photo_path = await uploadPhoto(prepared);
    }

    const payload = {
      status: 'pending',
      name: $('name').value.trim(),
      social: cleanSocial($('social').value),
      extra_social: cleanSocial($('extra_social').value),
      phone: $('phone').value.trim(),
      about: $('about').value.trim(),
      tags: selectedTags.join(' · '),
      energy: $('energy').value,
      met: $('met').value,
      theme: selectedTheme,
      style: $('style').value,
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
        <h2>Thy Pigeon Hath Taken Flight!</h2>
        <p>Thy illuminated folio has arrived at the Royal Rookery for review. Once the Keeper grants audience, thou shalt be bound into the Codex.</p>
        <p>Thou mayest safely close this parchment now.</p>
      </div>
    `;
  } catch (err) {
    console.error(err);
    $('status').textContent = 'Alas, a mishap occurred! ' + (err.message || 'Please try again.');
    btn.disabled = false;
    btn.innerHTML = 'Affix Seal &amp; Dispatch Pigeon <span>⚜</span>';
  }
});