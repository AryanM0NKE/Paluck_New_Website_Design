// Paluck site server: serves ../site (compressed, cached) and the two form endpoints.
//   POST /api/contact  ·  POST /api/apply   (logic in forms.js, shared with the AWS Web Function in ../aws/api.js)
// Configure with environment variables or server/.env (see .env.example).
'use strict';
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const forms = require('./forms');

const PORT = Number(process.env.PORT) || 3000;
const SITE_DIR = path.resolve(__dirname, process.env.SITE_DIR || '../site');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml',
  '.webmanifest': 'application/manifest+json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.pdf': 'application/pdf',
  '.woff2': 'font/woff2',
};
const COMPRESSIBLE = /^(text\/|application\/(json|xml|manifest)|image\/svg)/;

// compressed copies kept in memory, keyed by file + modification time
const packed = new Map();
function compressed(file, st, enc) {
  const key = `${file}|${st.mtimeMs}|${enc}`;
  if (!packed.has(key)) {
    const buf = fs.readFileSync(file);
    packed.set(
      key,
      enc === 'br'
        ? zlib.brotliCompressSync(buf, {
            params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 11, [zlib.constants.BROTLI_PARAM_SIZE_HINT]: buf.length },
          })
        : zlib.gzipSync(buf, { level: 9 }),
    );
  }
  return packed.get(key);
}

function serveStatic(req, res) {
  let rel;
  try {
    rel = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  } catch {
    res.writeHead(400);
    return res.end();
  }
  if (rel.endsWith('/')) rel += 'index.html';
  const file = path.resolve(SITE_DIR, '.' + rel);
  if (!file.startsWith(SITE_DIR + path.sep)) {
    res.writeHead(403);
    return res.end();
  }
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      return res.end('Not found');
    }
    const type = MIME[path.extname(file).toLowerCase()] || 'application/octet-stream';
    const etag = `W/"${st.size.toString(36)}-${Math.floor(st.mtimeMs).toString(36)}"`;
    // pages revalidate on every visit (cheap 304s); fingerprinted assets (name.<hash>.ext) never change, so a year;
    // anything else (favicons) for a day
    const fingerprinted = /\.[0-9a-f]{8}\.[a-z0-9]+$/.test(file);
    const headers = {
      'Content-Type': type,
      'X-Content-Type-Options': 'nosniff',
      ETag: etag,
      'Last-Modified': st.mtime.toUTCString(),
      'Cache-Control': type.startsWith('text/html')
        ? 'no-cache'
        : fingerprinted
          ? 'public, max-age=31536000, immutable'
          : 'public, max-age=86400',
    };
    if (req.headers['if-none-match'] === etag) {
      res.writeHead(304, headers);
      return res.end();
    }

    if (COMPRESSIBLE.test(type)) {
      const accept = String(req.headers['accept-encoding'] || '');
      const enc = /\bbr\b/.test(accept) ? 'br' : /\bgzip\b/.test(accept) ? 'gzip' : null;
      headers.Vary = 'Accept-Encoding';
      if (enc) {
        const body = compressed(file, st, enc);
        res.writeHead(200, { ...headers, 'Content-Encoding': enc, 'Content-Length': body.length });
        return res.end(req.method === 'HEAD' ? undefined : body);
      }
    }
    const range = req.headers.range && /^bytes=(\d*)-(\d*)$/.exec(req.headers.range);
    if (range) {
      // videos need byte ranges to start, seek and loop
      const start = range[1] ? Number(range[1]) : st.size - Number(range[2]);
      const end = range[1] && range[2] ? Math.min(Number(range[2]), st.size - 1) : st.size - 1;
      if (!(start >= 0 && start <= end)) {
        res.writeHead(416, { 'Content-Range': `bytes */${st.size}` });
        return res.end();
      }
      res.writeHead(206, {
        ...headers,
        'Accept-Ranges': 'bytes',
        'Content-Range': `bytes ${start}-${end}/${st.size}`,
        'Content-Length': end - start + 1,
      });
      return req.method === 'HEAD' ? res.end() : fs.createReadStream(file, { start, end }).pipe(res);
    }
    res.writeHead(200, { ...headers, 'Accept-Ranges': 'bytes', 'Content-Length': st.size });
    req.method === 'HEAD' ? res.end() : fs.createReadStream(file).pipe(res);
  });
}

const api = { '/api/contact': forms.contact, '/api/apply': forms.apply };
http
  .createServer((req, res) => {
    const p = req.url.split('?')[0];
    if (api[p]) return api[p](req, res);
    if (p.startsWith('/api/')) {
      res.writeHead(404);
      return res.end();
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405);
      return res.end();
    }
    serveStatic(req, res);
  })
  .listen(PORT, () =>
    console.log(
      `Paluck site on http://localhost:${PORT}  ·  mail: ${{ smtp: `SMTP ${process.env.SMTP_HOST}`, preview: 'preview (emails saved to server/outbox)', off: 'off' }[forms.MODE]}`,
    ),
  );
