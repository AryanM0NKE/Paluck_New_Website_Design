// Builds the site into ../site/index.html (also written as 5-meridian.html, the older local file name).
// Assets come from build/assets.json (npm run images).
//
//   npm run build                  readable output: the page is formatted with Prettier, CSS and JS inlined as written
//   npm run build -- --minify      minified CSS and JS instead (~10 KB less over the wire once compressed)
//   --out <dir>                    write the HTML somewhere else (the AWS deploy builds a minified copy this way)
const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const esbuild = require('esbuild');
const prettier = require('prettier');
const { h, raw, render, esc, iconSprite, assetUrl, largest } = require('./lib');
const C = require('./content');
const P = require('./pages');
const variants = require('./variants');

const MINIFY = process.argv.includes('--minify');
const outFlag = process.argv.indexOf('--out');
const OUT = outFlag > 0 ? path.resolve(process.argv[outFlag + 1]) : path.join(__dirname, '..', 'site');
const read = (...p) => fs.readFileSync(path.join(__dirname, ...p), 'utf8');

const page = (id, title, body, hidden = true) =>
  h`<div class="page" data-page="${id}" data-title="${title}" ${hidden ? raw('hidden') : ''}>${body}</div>`;

// Self-hosted Inter 4.001 (the files Google Fonts serves, limited to weights 400–700): Latin, plus ₹ on its own
const FONT_LATIN = assetUrl('fonts/inter-latin-400-700.woff2');
const FONT_FACES = `
@font-face {
  font-family: 'Inter';
  font-style: normal;
  font-weight: 400 700;
  font-display: swap;
  src: url(${FONT_LATIN}) format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329,
    U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
@font-face {
  font-family: 'Inter';
  font-style: normal;
  font-weight: 400 700;
  font-display: swap;
  src: url(${assetUrl('fonts/inter-rupee-400-700.woff2')}) format('woff2');
  unicode-range: U+20B9;
}`;

const SKIP_LINK_CSS = `
.skip { position: absolute; left: -9999px; top: 8px; z-index: 200; padding: 10px 14px; border-radius: 8px; background: var(--ink); color: #fff; }
.skip:focus { left: 8px; }`;

const minify = (code, loader) => esbuild.transformSync(code, { loader, minify: true }).code.trim();

function buildVariant(v) {
  const body = h`
    <a class="skip" href="#main">Skip to content</a>
    ${P.header(v)}
    <main id="main">
      ${page('home', 'Home', v.home(), false)}
      ${page('about', 'About', P.about(v))}
      ${page('services', 'Services', P.servicesIndex(v))}
      ${C.services.map((s) => page(`svc-${s.slug}`, s.name, P.service(v, s)))}
      ${page('investors', 'Investors', P.investors(v))}
      ${page('careers', 'Careers', P.careers(v))}
      ${page('gallery', 'Gallery', P.gallery(v))}
      ${page('press', 'Press', P.press(v))}
      ${page('contact', 'Contact', P.contact(v))}
    </main>
    ${P.footer(v)}
    <div class="toast" role="status" aria-live="polite"></div>`;
  const sprite = iconSprite(); // after the body, so it holds exactly the icons the pages use
  const css = [FONT_FACES, read('css', 'base.css'), read('css', `${v.id}.css`), SKIP_LINK_CSS].join('\n');
  const js = read('app.js');
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
    <title>Paluck Technologies Ltd</title>
    <meta name="description" content="${esc(C.hero.lead)}">
    <meta name="theme-color" content="#05483A">
    <link rel="icon" type="image/png" sizes="48x48" href="assets/favicon-48.png">
    <link rel="icon" type="image/png" sizes="192x192" href="assets/favicon-192.png">
    <link rel="apple-touch-icon" href="assets/favicon-192.png">
    <link rel="preload" href="${FONT_LATIN}" as="font" type="font/woff2" crossorigin>
    <link rel="preload" href="${largest('video/hero-poster.png')}" as="image" fetchpriority="high">
    <style>${MINIFY ? minify(css, 'css') : css}</style>
  </head>
  <body class="v-${v.id}">
    ${render(sprite)}
    ${render(body)}
    <script>${MINIFY ? minify(js, 'js') : js}</script>
  </body>
</html>
`;
}

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  const options = { ...(await prettier.resolveConfig(__filename)), parser: 'html' };
  for (const v of variants.filter((x) => x.id === 'meridian')) {
    const raw = buildVariant(v);
    const html = MINIFY ? raw : await prettier.format(raw, options);
    // index.html is what a host serves at "/"; 5-meridian.html keeps the old local file name working
    for (const name of ['index.html', `${v.num}-${v.id}.html`]) fs.writeFileSync(path.join(OUT, name), html);
    const kb = (n) => `${(n / 1024).toFixed(0)} KB`;
    console.log(
      `index.html (+ ${v.num}-${v.id}.html)  ${kb(html.length)}, ${kb(zlib.brotliCompressSync(html).length)} compressed` +
        (MINIFY ? ' (minified)' : ''),
    );
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
