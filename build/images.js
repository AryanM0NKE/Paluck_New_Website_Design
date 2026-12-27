// Asset pipeline: media/ (originals, not deployed) → site/assets/ (optimised, content-hashed) + build/assets.json.
// Run after adding or replacing any photo, logo, video or font:   npm run images   (then npm run build)
//   photos/team/logos/press/brand → WebP at several widths (srcset), EXIF-rotated, metadata stripped
//   video/*.mp4, fonts/*.woff2     → copied as-is (already encoded), with a content hash in the name
// Hashed names mean a changed file always gets a new URL, so the host can cache /assets for a year.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const sharp = require('sharp');

const ROOT = path.join(__dirname, '..');
const MEDIA = path.join(ROOT, 'media');
const OUT = path.join(ROOT, 'site', 'assets');
const MANIFEST = path.join(__dirname, 'assets.json');

// widths are capped at each original's width; quality is WebP quality (0-100)
const IMAGE_GROUPS = {
  photos: { widths: [480, 800, 1200, 1600], quality: 72 }, // cards ≈ 400px wide, full-bleed heroes up to 1600px
  team: { widths: [104, 320, 640], quality: 76 }, // 42–52px avatars (2x) and ~300px leader portraits
  logos: { widths: [320], quality: 88 }, // client logos, shown ≤ 140px wide
  press: { widths: [96], quality: 88 }, // publisher icons, shown at 28–48px
  brand: { widths: [240, 480], quality: 80, alphaQuality: 80, only: ['logo.png'] }, // header/footer logo, ~170px wide
  video: { widths: [832], quality: 60, only: ['hero-poster.png'] }, // hero video poster (first frame), shown under a dark tint
};
const COPY_GROUPS = { video: ['.mp4', '.webm'], fonts: ['.woff2'] };

const sha = (buf) => crypto.createHash('sha1').update(buf).digest('hex');
const old = fs.existsSync(MANIFEST) ? JSON.parse(fs.readFileSync(MANIFEST, 'utf8')) : {};
const manifest = {};
const keep = new Set();
const rel = (abs) => path.relative(path.join(ROOT, 'site'), abs).split(path.sep).join('/');
const exists = (r) => fs.existsSync(path.join(ROOT, 'site', r));
let made = 0,
  reused = 0;

async function image(group, file, cfg) {
  const src = path.join(MEDIA, group, file);
  const key = `${group}/${file}`;
  const input = fs.readFileSync(src);
  const hash = sha(input) + `|${cfg.widths}|${cfg.quality}|${cfg.alphaQuality ?? 90}`;
  const prev = old[key];
  if (prev && prev.source === hash && prev.srcset.every(([, u]) => exists(u))) {
    manifest[key] = prev;
    prev.srcset.forEach(([, u]) => keep.add(u));
    reused++;
    return;
  }
  const meta = await sharp(input)
    .rotate()
    .toBuffer({ resolveWithObject: true })
    .then((r) => r.info);
  const widths = [...new Set(cfg.widths.map((w) => Math.min(w, meta.width)))].sort((a, b) => a - b);
  const stem = path
    .parse(file)
    .name.toLowerCase()
    .replace(/[^a-z0-9]+/g, '-');
  fs.mkdirSync(path.join(OUT, group), { recursive: true });
  const srcset = [];
  for (const w of widths) {
    const buf = await sharp(input)
      .rotate()
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: cfg.quality, alphaQuality: cfg.alphaQuality ?? 90, effort: 6, smartSubsample: true })
      .toBuffer();
    const out = path.join(OUT, group, `${stem}-${w}.${sha(buf).slice(0, 8)}.webp`);
    fs.writeFileSync(out, buf);
    srcset.push([w, rel(out)]);
    keep.add(rel(out));
    made++;
  }
  manifest[key] = { source: hash, width: meta.width, height: meta.height, srcset };
}

function copy(group, file) {
  const buf = fs.readFileSync(path.join(MEDIA, group, file));
  const { name, ext } = path.parse(file);
  const out = path.join(OUT, group, `${name}.${sha(buf).slice(0, 8)}${ext}`);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  if (!fs.existsSync(out)) {
    fs.writeFileSync(out, buf);
    made++;
  } else reused++;
  manifest[`${group}/${file}`] = { src: rel(out), bytes: buf.length };
  keep.add(rel(out));
}

(async () => {
  for (const [group, cfg] of Object.entries(IMAGE_GROUPS)) {
    const dir = path.join(MEDIA, group);
    if (!fs.existsSync(dir)) continue;
    const files = fs
      .readdirSync(dir)
      .filter((f) => /\.(jpe?g|png|webp)$/i.test(f) && (!cfg.only || cfg.only.includes(f)));
    for (const f of files) await image(group, f, cfg);
  }
  for (const [group, exts] of Object.entries(COPY_GROUPS)) {
    const dir = path.join(MEDIA, group);
    if (!fs.existsSync(dir)) continue;
    fs.readdirSync(dir)
      .filter((f) => exts.includes(path.extname(f).toLowerCase()))
      .forEach((f) => copy(group, f));
  }
  // remove outputs that no longer belong to any source
  let removed = 0;
  for (const group of new Set([...Object.keys(IMAGE_GROUPS), ...Object.keys(COPY_GROUPS)])) {
    const dir = path.join(OUT, group);
    if (!fs.existsSync(dir)) continue;
    for (const f of fs.readdirSync(dir))
      if (!keep.has(`assets/${group}/${f}`)) {
        fs.rmSync(path.join(dir, f));
        removed++;
      }
  }
  const sorted = Object.fromEntries(
    Object.keys(manifest)
      .sort()
      .map((k) => [k, manifest[k]]),
  );
  fs.writeFileSync(MANIFEST, JSON.stringify(sorted, null, 1) + '\n');
  console.log(
    `assets: ${made} written, ${reused} unchanged, ${removed} stale removed → build/assets.json (${Object.keys(sorted).length} entries)`,
  );
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
