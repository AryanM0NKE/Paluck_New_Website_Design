// Form handlers shared by the local/Node server (server.js) and the AWS Lambda Web Function (../aws/api.js).
//   contact: contact-form enquiry → routed by the "I'm interested in" choice (see routing.js)
//   apply:   job application with CV attachment → HR
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const busboy = require('busboy');
const nodemailer = require('nodemailer');

// ---------- config: environment variables, or server/.env when run locally ----------
(function loadDotEnv() {
  const f = path.join(__dirname, '.env');
  if (!fs.existsSync(f)) return;
  for (const line of fs.readFileSync(f, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^(['"])(.*)\1$/, '$2');
  }
})();
const { contactRoute, careersTo } = require('./routing');

const env = process.env;
const MODE = env.MAIL_TRANSPORT || (env.SMTP_HOST ? 'smtp' : 'preview');
const FROM = env.MAIL_FROM || 'Paluck Website <no-reply@palucktechno.com>';
const SEND_ACK = env.ACK_EMAILS !== 'off';
const TRUST_PROXY = env.TRUST_PROXY === '1';
const OUTBOX = path.join(__dirname, 'outbox');
const MAX_CV = 5 * 1024 * 1024;

// SMTP password is supplied through the SMTP_PASS environment variable.
// Configure it locally in server/.env or through your hosting provider's environment settings.
async function smtpPassword() {
  return env.SMTP_PASS || '';
}

let transport = null;
let transportPass = null;
async function getTransport() {
  if (MODE !== 'smtp') {
    transport ??= nodemailer.createTransport({ streamTransport: true, buffer: true, newline: 'windows' });
    return transport;
  }
  const pass = env.SMTP_USER ? await smtpPassword() : undefined;
  if (!transport || pass !== transportPass) {
    transport = nodemailer.createTransport({
      host: env.SMTP_HOST,
      port: Number(env.SMTP_PORT) || 587,
      secure: env.SMTP_SECURE === 'true',
      auth: env.SMTP_USER ? { user: env.SMTP_USER, pass } : undefined,
    });
    transportPass = pass;
  }
  return transport;
}

// Is email actually usable right now? (On AWS the password may not have been stored in Parameter Store yet.)
async function emailReady() {
  if (MODE === 'off') return false;
  if (MODE !== 'smtp' || !env.SMTP_USER) return true;
  try {
    return !!(await smtpPassword());
  } catch (e) {
    console.error('SMTP password unavailable:', e.name, e.message);
    return false;
  }
}

async function send(msg) {
  const info = await (await getTransport()).sendMail({ from: FROM, ...msg });
  if (MODE === 'preview') {
    fs.mkdirSync(OUTBOX, { recursive: true });
    const name = `${new Date().toISOString().replace(/[:.]/g, '-')}-${crypto.randomBytes(3).toString('hex')}.eml`;
    fs.writeFileSync(path.join(OUTBOX, name), info.message);
    console.log(`[preview] ${[].concat(msg.to).join(', ')} :: ${msg.subject} → outbox/${name}`);
  }
}

// ---------- helpers ----------
const json = (res, code, body) => {
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(body));
};
const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const clean = (v, max) =>
  String(v ?? '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, max);
const oneLine = (v, max) => clean(v, max).replace(/\s+/g, ' ');
const isEmail = (s) => /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:]{2,}$/.test(s) && s.length <= 254;
const isPhone = (s) => /^\+?[\d\s()-]{7,20}$/.test(s) && (s.match(/\d/g) || []).length >= 7;
// Behind CloudFront the visitor's address arrives in CloudFront-Viewer-Address ("ip:port"), which viewers cannot forge
function clientIp(req) {
  if (TRUST_PROXY) {
    const viewer = String(req.headers['cloudfront-viewer-address'] || '').replace(/:\d+$/, '');
    const forwarded = String(req.headers['x-forwarded-for'] || '')
      .split(',')[0]
      .trim();
    if (viewer || forwarded) return viewer || forwarded;
  }
  return req.socket?.remoteAddress || '';
}

// Read and discard the rest of a request before answering it early (rate limit, oversize upload). Some hosts,
// including Lambda Web Functions, forward the whole body before the response, so answering mid-upload would stall.
function drain(req, limit = 12 * 1024 * 1024) {
  return new Promise((resolve) => {
    let size = 0;
    req.on('data', (c) => {
      size += c.length;
      if (size > limit) req.destroy();
    });
    req.on('end', resolve);
    req.on('close', resolve);
    req.on('error', resolve);
    req.resume();
  });
}

// per-IP limits over 15 minutes: 5 emails sent per form, and 40 attempts in total (so typo fixes never lock anyone out).
// In memory: on a serverless host each instance keeps its own count.
const hits = new Map(),
  WIN = 15 * 60e3;
const recent = (key) => (hits.get(key) || []).filter((t) => Date.now() - t < WIN);
function note(key) {
  const l = recent(key);
  l.push(Date.now());
  hits.set(key, l);
  return l.length;
}
const limited = (form, ip) => note(`try:${form}:${ip}`) > 40 || recent(`sent:${form}:${ip}`).length >= 5;
const sent = (form, ip) => note(`sent:${form}:${ip}`);
setInterval(() => {
  for (const [k] of hits) if (!recent(k).length) hits.delete(k);
}, 10 * 60e3).unref();

function readBody(req, limit) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (c) => {
      size += c.length;
      if (size > limit) {
        reject(Object.assign(new Error('too large'), { code: 413 }));
        req.destroy();
      } else chunks.push(c);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

// email body: plain text + a simple HTML table, every value escaped
function bodies(title, rows, note) {
  const text = `${title}\n\n${rows.map(([k, v]) => `${k}: ${v || '-'}`).join('\n')}${note ? `\n\n${note}` : ''}\n`;
  const html = `<div style="font:14px/1.5 Arial,sans-serif;color:#26332D"><h2 style="margin:0 0 12px;color:#075B46">${esc(title)}</h2>
<table cellpadding="6" style="border-collapse:collapse">${rows.map(([k, v]) => `<tr><td style="vertical-align:top;color:#64736B;white-space:nowrap">${esc(k)}</td><td style="white-space:pre-wrap">${esc(v || '-')}</td></tr>`).join('')}</table>
${note ? `<p style="color:#64736B;font-size:12px">${esc(note)}</p>` : ''}</div>`;
  return { text, html };
}
const stamp = () =>
  new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' }) + ' IST';
const NOT_SET_UP = 'Email isn’t set up on this server yet, so nothing was sent.';

// ---------- contact form ----------
async function handleContact(req, res) {
  const ip = clientIp(req);
  if (limited('contact', ip)) {
    await drain(req);
    return json(res, 429, {
      ok: false,
      error: 'Too many messages from this connection. Please try again in a few minutes.',
    });
  }
  const raw = await readBody(req, 32 * 1024);
  const type = req.headers['content-type'] || '';
  const f = type.includes('application/json') ? JSON.parse(raw || '{}') : Object.fromEntries(new URLSearchParams(raw));
  if (f.website) return json(res, 200, { ok: true }); // honeypot: bots fill the hidden field

  const d = {
    name: oneLine(f.name, 100),
    company: oneLine(f.company, 120),
    email: oneLine(f.email, 254).toLowerCase(),
    phone: oneLine(f.phone, 30),
    service: oneLine(f.service, 40),
    message: clean(f.message, 5000),
  };
  const bad = [];
  if (!d.name) bad.push('name');
  if (!isEmail(d.email)) bad.push('email');
  if (d.phone && !isPhone(d.phone)) bad.push('phone');
  const route = contactRoute(d.service);
  if (!route) bad.push('service');
  if (d.message.length < 2) bad.push('message');
  if (bad.length) return json(res, 422, { ok: false, error: 'Please check the highlighted fields.', fields: bad });
  if (!(await emailReady()))
    return json(res, 503, { ok: false, error: `${NOT_SET_UP} Please email sales@palucktechno.com.` });

  const { text, html } = bodies(
    `New website enquiry: ${route.topic}`,
    [
      ['Name', d.name],
      ['Company', d.company],
      ['Email', d.email],
      ['Phone', d.phone],
      ['Interested in', route.topic],
      ['Message', d.message],
      ['Received', stamp()],
    ],
    'Sent from the Contact page on palucktechno.com. Reply to this email to answer the sender directly.',
  );
  await send({
    to: route.to,
    replyTo: { name: d.name, address: d.email },
    subject: `Website enquiry · ${route.topic} · ${d.name}`,
    text,
    html,
  });
  sent('contact', ip);

  if (SEND_ACK) {
    const ack = bodies(
      'Thanks for contacting Paluck Technologies',
      [
        ['Your enquiry', route.topic],
        ['Your message', d.message],
      ],
      'We have received your message and the right team will get back to you shortly. This is an automatic confirmation; please do not reply to it.',
    );
    await send({ to: d.email, subject: 'We received your enquiry · Paluck Technologies', ...ack }).catch((e) =>
      console.error('ack failed:', e.message),
    );
  }
  json(res, 200, { ok: true });
}

// ---------- job application (multipart, with CV) ----------
const CV_TYPES = {
  '.pdf': { mime: 'application/pdf', magic: (b) => b.subarray(0, 5).toString('latin1') === '%PDF-' },
  '.doc': { mime: 'application/msword', magic: (b) => b.subarray(0, 4).equals(Buffer.from([0xd0, 0xcf, 0x11, 0xe0])) },
  '.docx': {
    mime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    magic: (b) => b.subarray(0, 4).equals(Buffer.from([0x50, 0x4b, 0x03, 0x04])),
  },
};
const EXPERIENCE = ['Fresher', 'Less than 2 years', '2–5 years', '5–10 years', '10+ years'];
const NOTICE = ['', 'Immediate', '15 days', '30 days', '60 days', '90 days'];

function parseApply(req) {
  return new Promise((resolve, reject) => {
    let bb;
    try {
      bb = busboy({
        headers: req.headers,
        defCharset: 'utf8',
        defParamCharset: 'utf8',
        limits: { files: 1, fileSize: MAX_CV, fields: 25, fieldSize: 6000 },
      });
    } catch (e) {
      return reject(Object.assign(e, { code: 400 }));
    }
    const fields = {};
    let file = null;
    bb.on('field', (k, v) => {
      fields[k] = v;
    });
    bb.on('file', (k, stream, info) => {
      const chunks = [];
      let truncated = false;
      stream.on('data', (c) => chunks.push(c));
      stream.on('limit', () => {
        truncated = true;
      });
      stream.on('close', () => {
        if (k === 'cv') file = { name: info.filename || '', buf: Buffer.concat(chunks), truncated };
      });
    });
    bb.on('close', () => resolve({ fields, file }));
    bb.on('error', (e) => reject(Object.assign(e, { code: 400 })));
    req.pipe(bb);
  });
}

async function handleApply(req, res) {
  const ip = clientIp(req);
  if (limited('apply', ip)) {
    await drain(req);
    return json(res, 429, {
      ok: false,
      error: 'Too many applications from this connection. Please try again in a few minutes.',
    });
  }
  if (Number(req.headers['content-length'] || 0) > MAX_CV + 64 * 1024) {
    await drain(req);
    return json(res, 413, { ok: false, error: 'Your CV is larger than 5 MB.', fields: ['cv'] });
  }
  const { fields: f, file } = await parseApply(req);
  if (f.website) return json(res, 200, { ok: true });

  const d = {
    role: oneLine(f.role, 140) || 'General application',
    name: oneLine(f.name, 100),
    email: oneLine(f.email, 254).toLowerCase(),
    phone: oneLine(f.phone, 30),
    location: oneLine(f.location, 100),
    experience: oneLine(f.experience, 40),
    employer: oneLine(f.employer, 120),
    notice: oneLine(f.notice, 20),
    linkedin: oneLine(f.linkedin, 200),
    note: clean(f.note, 3000),
    consent: f.consent === 'yes',
  };
  const bad = [];
  if (!d.name) bad.push('name');
  if (!isEmail(d.email)) bad.push('email');
  if (!isPhone(d.phone)) bad.push('phone');
  if (!d.location) bad.push('location');
  if (!EXPERIENCE.includes(d.experience)) bad.push('experience');
  if (!NOTICE.includes(d.notice)) bad.push('notice');
  if (d.linkedin && !/^https?:\/\/\S+$/i.test(d.linkedin)) bad.push('linkedin');
  if (!d.consent) bad.push('consent');
  let cvError = '';
  const ext = path.extname(file?.name || '').toLowerCase();
  if (!file || !file.buf.length) cvError = 'Please attach your CV.';
  else if (file.truncated) cvError = 'Your CV is larger than 5 MB.';
  else if (!CV_TYPES[ext] || !CV_TYPES[ext].magic(file.buf))
    cvError = 'Please upload your CV as a PDF or Word document (.pdf, .doc, .docx).';
  if (cvError) bad.push('cv');
  if (bad.length)
    return json(res, 422, {
      ok: false,
      error: cvError && bad.length === 1 ? cvError : 'Please check the highlighted fields.',
      fields: bad,
    });
  if (!(await emailReady()))
    return json(res, 503, { ok: false, error: `${NOT_SET_UP} Please email your CV to hr@palucktechno.com.` });

  const safeName =
    d.name
      .replace(/[^\p{L}\p{N} ]/gu, '')
      .trim()
      .replace(/\s+/g, '-') || 'candidate';
  const { text, html } = bodies(
    `New job application: ${d.role}`,
    [
      ['Position', d.role],
      ['Name', d.name],
      ['Email', d.email],
      ['Phone', d.phone],
      ['Current location', d.location],
      ['Experience', d.experience],
      ['Current employer', d.employer],
      ['Notice period', d.notice],
      ['LinkedIn', d.linkedin],
      ['Cover note', d.note],
      ['Received', stamp()],
    ],
    'CV attached. Sent from the Careers page on palucktechno.com. The candidate consented to their data being stored for recruitment. Reply to this email to contact the candidate.',
  );
  await send({
    to: careersTo,
    replyTo: { name: d.name, address: d.email },
    subject: `Job application · ${d.role} · ${d.name}`,
    text,
    html,
    attachments: [{ filename: `CV-${safeName}${ext}`, content: file.buf, contentType: CV_TYPES[ext].mime }],
  });
  sent('apply', ip);

  if (SEND_ACK) {
    const ack = bodies(
      'Thanks for applying to Paluck Technologies',
      [
        ['Position', d.role],
        ['Name', d.name],
      ],
      'We have received your application and CV. Our recruiters review every application; if your profile fits, we will contact you. Otherwise we keep your CV on file for future openings. This is an automatic confirmation; please do not reply to it.',
    );
    await send({ to: d.email, subject: `Application received · ${d.role} · Paluck Technologies`, ...ack }).catch((e) =>
      console.error('ack failed:', e.message),
    );
  }
  json(res, 200, { ok: true });
}

// POST-only wrapper with error handling; the same function serves the Node server and the AWS Web Function
const endpoint = (handler, name) => async (req, res) => {
  if (req.method !== 'POST') return json(res, 405, { ok: false, error: 'Method not allowed' });
  try {
    await handler(req, res);
  } catch (e) {
    console.error(name, e);
    if (!res.headersSent)
      json(res, e.code === 413 ? 413 : e.code === 400 || e instanceof SyntaxError ? 400 : 502, {
        ok: false,
        error:
          e.code === 413
            ? 'That submission is too large.'
            : 'Sorry, we could not send that right now. Please try again, or email us directly.',
      });
  }
};

module.exports = { contact: endpoint(handleContact, 'contact'), apply: endpoint(handleApply, 'apply'), MODE };
