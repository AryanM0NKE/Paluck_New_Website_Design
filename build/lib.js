// Tiny HTML templating helpers: `h` auto-escapes interpolated values unless wrapped in raw().
class Raw {
  constructor(s) {
    this.s = s;
  }
  toString() {
    return this.s;
  }
}
const raw = (s) => new Raw(s);

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

function render(v) {
  if (v == null || v === false) return '';
  if (Array.isArray(v)) return v.map(render).join('');
  if (v instanceof Raw) return v.s;
  return esc(v);
}

function h(strings, ...vals) {
  let out = strings[0];
  vals.forEach((v, i) => {
    out += render(v) + strings[i + 1];
  });
  return raw(out);
}

// Line icons (24px grid, currentColor). Several paths adapted from Lucide (ISC).
const P = {
  automobile:
    '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  dg: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
  telecom:
    '<path d="M4.9 16.1C1 12.2 1 5.8 4.9 1.9"/><path d="M7.8 4.7a6.14 6.14 0 0 0-.8 7.5"/><circle cx="12" cy="9" r="2"/><path d="M16.2 4.8c2 2 2.26 5.11.8 7.47"/><path d="M19.1 1.9a9.96 9.96 0 0 1 0 14.1"/><path d="M9.5 18h5"/><path d="m8 22 4-11 4 11"/>',
  rental:
    '<path d="M2 18a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v2z"/><path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5"/><path d="M4 15v-3a6 6 0 0 1 6-6"/><path d="M14 6a6 6 0 0 1 6 6v3"/>',
  logistics:
    '<path d="M3 6h11v10H3z"/><path d="M14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
  renewable:
    '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowUp: '<path d="M7 17 17 7M8 7h9v9"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  phone:
    '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 5L2 7"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
  camera:
    '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="M18 6 6 18M6 6l12 12"/>',
  award: '<circle cx="12" cy="8" r="6"/><path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11"/>',
  quote:
    '<path d="M3 21c3 0 7-1 7-8V5c0-1.25-.76-2.02-2-2H4c-1.25 0-2 .75-2 1.97V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .01-1 1.03V20c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.76-2.02-2-2h-4c-1.25 0-2 .75-2 1.97V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/>',
  chart: '<path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/>',
  users:
    '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
  globe:
    '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  building:
    '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',
  layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>',
  flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><path d="M4 22v-7"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  help: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01"/>',
  spark:
    '<path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',
};
// Each icon is a <use> of one <symbol> in a sprite written once per page (iconSprite); stroke styling lives in CSS (.i).
const usedIcons = new Set();
const icon = (name, cls = 'i') => {
  usedIcons.add(name);
  return raw(`<svg class="${cls}" aria-hidden="true"><use href="#i-${name}"/></svg>`);
};
const iconSprite = () =>
  raw(
    `<svg class="sprite" aria-hidden="true" focusable="false"><defs>${[...usedIcons]
      .sort()
      .map((n) => `<symbol id="i-${n}" viewBox="0 0 24 24">${P[n] || ''}</symbol>`)
      .join('')}</defs></svg>`,
  );

// ---- optimised assets (build/assets.json, written by `npm run images` from media/)
let ASSETS = {};
try {
  ASSETS = require('./assets.json');
} catch {
  /* first run: images not generated yet */
}
function asset(key) {
  const a = ASSETS[key];
  if (!a) throw new Error(`Missing asset "${key}": add it under media/ and run "npm run images".`);
  return a;
}
const assetUrl = (key) => asset(key).src; // copied files: video, fonts
const largest = (key) => asset(key).srcset.at(-1)[1]; // biggest WebP, e.g. for the lightbox
// <img> with WebP srcset. o: cls, alt, pos (object-position), sizes, eager (above the fold), priority (fetchpriority=high),
// defer (src/srcset parked in data-* until script asks), dims (width/height for layout stability), attrs (extra raw attributes).
// Lazy images get sizes="auto, …": browsers that support it use the real rendered width, others the fallback.
function img(key, o = {}) {
  const a = asset(key);
  const lazy = !o.eager && !o.defer;
  const pre = o.defer ? 'data-' : '';
  const mid = a.srcset.find(([w]) => w >= 800) || a.srcset.at(-1);
  const sources =
    a.srcset.length > 1
      ? ` ${pre}src="${mid[1]}" ${pre}srcset="${a.srcset.map(([w, u]) => `${u} ${w}w`).join(', ')}" sizes="${lazy ? 'auto, ' : ''}${o.sizes || '(max-width: 760px) 100vw, 50vw'}"`
      : ` ${pre}src="${a.srcset[0][1]}"`;
  return raw(
    `<img${o.cls ? ` class="${o.cls}"` : ''}${sources} alt="${esc(o.alt || '')}"` +
      `${o.dims ? ` width="${a.width}" height="${a.height}"` : ''}${lazy ? ' loading="lazy"' : ''}${o.priority ? ' fetchpriority="high"' : ''}` +
      ` decoding="async"${o.pos ? ` style="object-position:${o.pos}"` : ''}${o.attrs ? ` ${o.attrs}` : ''}>`,
  );
}

// Photo placeholder: tinted block + caption describing the photo that should go there.
const ph = (label, cls = '') =>
  h`<div class="ph ${cls}" role="img" aria-label="Photo placeholder: ${label}"><span class="ph__tag">${icon('camera')}${label}</span></div>`;

// Decorative arcs echoing the logo's swirl.
const swirl = (cls = '') =>
  raw(
    `<svg class="swirl ${cls}" viewBox="0 0 200 200" aria-hidden="true"><g fill="none" stroke-linecap="round"><path d="M100 14A86 86 0 1 1 14 100" stroke="var(--orange)" stroke-width="7"/><path d="M100 40A60 60 0 1 1 40 100" stroke="var(--green)" stroke-width="7"/><path d="M100 66A34 34 0 1 1 66 100" stroke="var(--orange)" stroke-width="7"/><path d="M100 88A12 12 0 1 1 88 100" stroke="var(--green)" stroke-width="7"/></g></svg>`,
  );

// Real photo, same frame/aspect classes as ph(). opts: { pos: object-position, eager: above-the-fold, group: media folder (photos|team), sizes }
const photo = (file, alt, cls = '', opts = {}) =>
  h`<div class="ph ph--photo ${cls}">${img(`${opts.group || 'photos'}/${file}`, {
    alt,
    pos: opts.pos,
    eager: opts.eager,
    priority: opts.eager,
    sizes: opts.sizes,
    dims: true,
  })}</div>`;

const fmt = (n) => n.toLocaleString('en-IN');

module.exports = { h, raw, esc, render, icon, iconSprite, ph, photo, img, asset, assetUrl, largest, swirl, fmt };
