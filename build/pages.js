// Shared markup for header, footer, reusable blocks and all inner pages.
// Variants restyle these through CSS; `v` carries the few structural switches.
const { h, raw, icon, ph, photo, img, largest, swirl, fmt } = require('./lib');
const C = require('./content');
const CH = require('./charts');
const { company, services } = C;

// header and footer share one size hint, so both pick the same file and it downloads once
const logo = (cls = '', priority = false) =>
  img('brand/logo.png', {
    cls: `logo ${cls}`.trim(),
    alt: 'Paluck Technologies Ltd',
    dims: true,
    eager: true,
    priority,
    sizes: '(max-width: 900px) 143px, 169px',
  });
const arrowLink = (label, href, cls = '') =>
  h`<a class="link-arrow ${cls}" href="${href}">${label}${icon('arrow')}</a>`;
const num = (i) => String(i + 1).padStart(2, '0');

// ---------- small building blocks ----------
function secHead({ eyebrow, title, lead, align = 'left', action }) {
  return h`<div class="sec-head sec-head--${align} rv">
    <div class="sec-head__text">${eyebrow ? h`<span class="eyebrow">${eyebrow}</span>` : ''}<h2>${title}</h2>${lead ? h`<p class="lead">${lead}</p>` : ''}</div>
    ${action || ''}
  </div>`;
}

function stats(cls = '') {
  return h`<div class="stats ${cls}">${C.stats.map(
    (s, i) => h`
    <div class="stat rv" style="--d:${i}"><div class="stat__num"><span data-count="${s.n}">${fmt(s.n)}</span><span class="stat__suf">${s.suffix}</span></div><div class="stat__label">${s.label}</div></div>`,
  )}
  </div>`;
}

const svcCard = (s, i, cls = '') => h`<a class="svc-card rv ${cls}" style="--d:${i % 3}" href="#/services/${s.slug}">
  <span class="svc-card__icon">${icon(s.icon)}</span>
  <span class="svc-card__since">Since ${s.since}</span>
  <h3>${s.name}</h3>
  <p>${s.short}</p>
  <span class="link-arrow">Learn more${icon('arrow')}</span>
</a>`;

function serviceCards(cls = '', list = services) {
  return h`<div class="svc-cards ${cls}">${list.map((s, i) => svcCard(s, i))}</div>`;
}

// Services page: "All services" showcase (dark green, photo cards)
const svxTag = { aes: 'Engineering services', ler: 'Equipment rental' };
function svcShowcase() {
  return h`<section class="section svx-sec">${swirl('svx-sec__swirl')}<div class="container">
    ${secHead({ eyebrow: 'All services', title: 'Explore each business.', lead: 'Six businesses across engineering services, asset-backed rental and clean energy. Pick one to see what we deliver, where, and for whom.' })}
    <div class="svx-grid">${services.map((s, i) => {
      const [f, pos] = C.pageHeroes[s.slug] || [];
      return h`
      <a class="svx rv" style="--d:${i % 3}" href="#/services/${s.slug}">
        <div class="svx__media">${f ? img(`photos/${f}`, { pos: pos || '50% 50%', sizes: '(max-width: 620px) 100vw, (max-width: 960px) 50vw, 400px' }) : ''}<span class="svx__num">${num(i)}</span><span class="svx__icon">${icon(s.icon)}</span></div>
        <div class="svx__body">
          <span class="svx__meta">${svxTag[s.vertical] || 'Clean energy'} · Since ${s.since}</span>
          <h3>${s.name}</h3>
          <p>${s.short}</p>
          <span class="svx__go">Explore the service${icon('arrow')}</span>
        </div>
      </a>`;
    })}</div>
  </div></section>`;
}

function serviceRows() {
  return h`<div class="svc-rows">${services.map(
    (s, i) => h`
    <a class="svc-row rv" href="#/services/${s.slug}">
      <span class="svc-row__num">${num(i)}</span>
      <span class="svc-row__name"><h3>${s.name}</h3><p>${s.short}</p></span>
      <span class="svc-row__since">Since ${s.since}</span>
      <span class="svc-row__go">${icon('arrowUp')}</span>
    </a>`,
  )}
  </div>`;
}

// Real client/OEM logos, rendered muted (grayscale, low opacity) so they sit quietly in the page.
function logos(title = 'Trusted by industry leaders', list = C.featuredLogos, cls = '') {
  return h`<div class="logos ${list.length > 6 ? 'logos--rows' : ''} ${cls} rv">
    ${title ? h`<p class="logos__title">${title}</p>` : ''}
    <ul class="logos__list">${list.map((l) => h`<li>${img(`logos/${l.slug}.png`, { alt: l.name })}</li>`)}</ul>
  </div>`;
}

function testimonials(cls = '') {
  return h`<div class="quotes ${cls}">${C.testimonials.map(
    (t, i) => h`
    <figure class="quote rv" style="--d:${i}">
      <span class="quote__mark">${icon('quote')}</span>
      <blockquote>${t.quote}</blockquote>
      <figcaption><span class="avatar">CN</span><span><strong>${t.name}</strong><small>${t.role}</small></span></figcaption>
      <span class="badge-ph">Placeholder</span>
    </figure>`,
  )}
  </div>`;
}

function journey(compact = true, cls = '') {
  const list = compact ? C.journey.filter(([y]) => C.keyYears.includes(y)) : C.journey;
  return h`<ol class="timeline ${cls}">${list.map(
    ([y, t], i) => h`
    <li class="timeline__item rv" style="--d:${i % 4}"><span class="timeline__year">${y}</span><span class="timeline__dot"></span><p>${t}</p></li>`,
  )}
  </ol>`;
}

function awardsGrid(cls = '', limit = 0) {
  const list = limit ? C.awards.slice(-limit).reverse() : C.awards;
  return h`<div class="awards ${cls}">${list.map(
    ([y, items], i) => h`
    <div class="award rv" style="--d:${i % 4}"><span class="award__year">${y}</span><ul>${items.map((a) => h`<li>${icon('award')}<span>${a}</span></li>`)}</ul></div>`,
  )}
  </div>`;
}

function strengths(cls = '') {
  return h`<div class="strengths ${cls}">${C.strengths.map(
    ([ic, t, d], i) => h`
    <div class="strength rv" style="--d:${i % 3}"><span class="strength__icon">${icon(ic)}</span><h3>${t}</h3><p>${d}</p></div>`,
  )}
  </div>`;
}

function mdQuote(cls = '') {
  const m = C.mdMessage;
  return h`<figure class="md-quote ${cls} rv">
    ${swirl('md-quote__swirl')}
    <span class="eyebrow">From the Managing Director</span>
    <blockquote>“${m.quote}”</blockquote>
    <figcaption><span class="avatar avatar--lg">NK</span><span><strong>${m.name}</strong><small>${m.role}</small></span></figcaption>
  </figure>`;
}

function verticalsBlock() {
  return h`<div class="verticals">${C.verticals.map(
    (vt, i) => h`
    <div class="vertical rv" style="--d:${i}">
      <div class="vertical__head"><span class="vertical__share">${vt.share}%</span><span class="vertical__rev">of FY26 revenue · ${vt.revenue}</span></div>
      <h3>${vt.name}</h3><p>${vt.desc}</p>
      <ul class="vertical__list">${services.filter((s) => s.vertical === vt.id).map((s) => h`<li><a href="#/services/${s.slug}">${icon(s.icon)}${s.navName}${icon('arrow', 'i i--go')}</a></li>`)}</ul>
    </div>`,
  )}
  </div>`;
}

function processSteps() {
  return h`<ol class="process">${C.process.map((p, i) => h`<li class="process__step rv" style="--d:${i % 4}"><span class="process__num">${num(i)}</span><span>${p}</span></li>`)}</ol>`;
}

function investorSnapshot(cls = '') {
  const L = C.investor.latest;
  return h`<div class="inv-snap ${cls}">
    <div class="inv-snap__intro rv">
      <span class="eyebrow">Investor relations</span>
      <h2>Profitable growth, stronger balance sheet.</h2>
      <p class="lead">Listed on BSE SME in 2026. FY26 EBITDA margin expanded to 22.6% and debt/equity fell to 0.28×. In H1 FY2027, revenue grew 33.6% and PAT grew 41.7%.</p>
      <a class="inv-snap__latest" href="#/investors/results"><span class="pill">New</span><span>${L.title}</span>${icon('arrow')}</a>
    </div>
    <div class="inv-snap__nums rv" style="--d:1">${C.fy26.map(([n, l]) => h`<div class="kv"><strong>${n}</strong><span>${l} · FY26</span></div>`)}</div>
    <div class="inv-snap__links rv" style="--d:2">
      ${[
        ['Results & presentations', 'results', 'chart'],
        ['Financial statements', 'financials', 'file'],
        ['General & board meetings', 'meetings', 'users'],
        ['Policies & codes', 'policies', 'shield'],
        ['Offer documents', 'offer', 'briefcase'],
      ].map(
        ([l, id, ic]) => h`
        <a class="inv-link" href="#/investors/${id}">${icon(ic)}<span>${l}</span>${icon('arrow', 'i i--go')}</a>`,
      )}
    </div>
  </div>`;
}

function ctaBand(cls = '') {
  return h`<section class="cta ${cls}"><div class="container"><div class="cta__inner rv">
    ${swirl('cta__swirl')}
    <div class="cta__text"><span class="eyebrow">Let’s build the future together</span><h2>Talk to us about your next project.</h2>
      <p>Telecom rollout and O&M, transit mixers and concrete pumps on rent, DG retrofits, fleet servicing or logistics. Tell us what you need and the right team will get in touch.</p></div>
    <div class="cta__actions">
      <a class="btn btn--accent" href="#/contact">Request a quote${icon('arrow')}</a>
      <a class="btn btn--ghost" href="tel:${company.phoneHref}">${icon('phone')}${company.phone}</a>
    </div>
  </div></div></section>`;
}

// ---------- chrome ----------
// Nav dropdowns. Section items deep-link to #/<page>/<section>, matched by [data-section] on that page.
const navMenus = [
  {
    key: 'about',
    label: 'About',
    all: 'About Paluck',
    tocSubs: { who: [['strengths', 'Competitive Strengths']] },
    items: [
      ['who', 'building', 'Who We Are', 'Our story, model and competitive strengths'],
      ['verticals', 'layers', 'Business Verticals', 'Engineering services and asset-backed rental'],
      ['journey', 'flag', 'Our Journey', 'Milestones from 2010 to the BSE listing'],
      ['recognition', 'award', 'Recognition', 'Awards from the OEMs and principals we serve'],
      ['leadership', 'users', 'Leadership', 'Promoters, board and management team'],
      ['presence', 'pin', 'Presence', 'Offices, branches and regions served'],
    ],
  },
  {
    key: 'services',
    label: 'Services',
    all: 'All services',
    items: services.map((s) => [s.slug, s.icon, s.navName, s.short]),
  },
  {
    key: 'investors',
    label: 'Investors',
    all: 'Investor relations',
    items: [
      ['spotlight', 'spark', 'Results Spotlight', 'H1 FY2027 highlights and commentary'],
      ['performance', 'chart', 'Financial Performance', 'Four-year trends, revenue mix and data'],
      ['rationale', 'target', 'Investment Rationale', 'Why invest in Paluck'],
      ['disclosures', 'file', 'Disclosures', 'Results, filings, policies and offer documents'],
    ],
  },
  {
    key: 'careers',
    label: 'Careers',
    all: 'Careers at Paluck',
    items: [
      ['why', 'spark', 'Why Join Us', 'Growth across sectors and roles'],
      ['openings', 'briefcase', 'Current Openings', 'Open roles and how to apply'],
      ['faqs', 'help', 'FAQs', 'Hiring, process and eligibility'],
      ['locations', 'pin', 'Where You’ll Build', 'Offices and sites across India'],
    ],
  },
];

function ddMenu(m) {
  return h`<li class="has-dd">
    <a class="nav__link" href="#/${m.key}" data-nav="${m.key}">${m.label}</a>
    <button class="nav__link nav__dd-btn" type="button" aria-expanded="false" aria-haspopup="true" aria-label="${m.label} sections">${icon('chevron')}</button>
    <div class="dd" role="menu">
      ${m.items.map(([slug, ic, t, d]) => h`<a class="dd__item" role="menuitem" href="#/${m.key}/${slug}"><span class="dd__icon">${icon(ic)}</span><span class="dd__text"><strong>${t}</strong><small>${d}</small></span></a>`)}
      <a class="dd__all" role="menuitem" href="#/${m.key}">${m.all}${icon('arrow')}</a>
    </div>
  </li>`;
}

// Full-height "On this page" rail on the left edge of About / Investors / Careers.
function pageRail(key, cta) {
  const m = navMenus.find((x) => x.key === key);
  const link = (slug, t, cls = '') => h`<li><a class="${cls}" href="#/${key}/${slug}" data-toc="${slug}">${t}</a></li>`;
  return h`<aside class="page-rail" aria-label="On this page"><div class="page-rail__inner">
    <a class="page-rail__page" href="#/${key}">${m.all}</a>
    <p class="page-rail__title">On this page</p>
    <ul class="page-rail__list">${m.items.map(([slug, , t]) => h`${link(slug, t)}${((m.tocSubs || {})[slug] || []).map(([s2, t2]) => link(s2, t2, 'page-rail__sub'))}`)}</ul>
    <div class="page-rail__cta"><strong>${cta[0]}</strong><p>${cta[1]}</p>${cta[2]}</div>
  </div></aside>`;
}
const withRail = (key, cta, body) =>
  h`<div class="rail-layout">${pageRail(key, cta)}<div class="rail-main">${body}</div></div>`;

const mnavMenu = (m) => h`<details><summary>${m.label}${icon('chevron')}</summary>
  ${m.items.map(([slug, ic, t]) => h`<a class="mnav__sub" href="#/${m.key}/${slug}">${icon(ic)}${t}</a>`)}
  <a class="mnav__sub" href="#/${m.key}">${m.all}</a>
</details>`;

function header(v) {
  const top =
    v.topbar === 'contact'
      ? h`<div class="topbar"><div class="container topbar__inner">
        <span class="topbar__item">${icon('phone')}<a href="tel:${company.phoneHref}">${company.phone}</a></span>
        <span class="topbar__item">${icon('mail')}<a href="mailto:${company.email}">${company.email}</a></span>
        <a class="topbar__ir" href="#/investors">BSE SME listed · Investor relations${icon('arrow')}</a>
      </div></div>`
      : v.topbar === 'announce'
        ? h`<div class="topbar topbar--announce"><div class="container topbar__inner">
          <span class="pill pill--light">H1 FY27</span>
          <span class="topbar__msg">Revenue +33.6% · PAT +41.7% year on year</span>
          <a class="topbar__ir" href="#/investors">View results${icon('arrow')}</a>
        </div></div>`
        : '';
  return h`${top}<header class="site-header" data-header>
    <div class="navbar"><div class="container navbar__inner">
      <a class="brand" href="#/" aria-label="Paluck Technologies home">${logo('', true)}</a>
      <nav class="nav" aria-label="Primary"><ul class="nav__list">
        ${navMenus.map(ddMenu)}
        <li><a class="nav__link" href="#/gallery" data-nav="gallery">Gallery</a></li>
        <li><a class="nav__link" href="#/press" data-nav="press">Press</a></li>
      </ul></nav>
      <a class="btn btn--primary btn--sm navbar__cta" href="#/contact">Contact us</a>
      <button class="nav-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mnav">${icon('menu')}</button>
    </div></div>
    <div class="mnav" id="mnav" hidden><div class="container">
      ${navMenus.map(mnavMenu)}
      <a href="#/gallery">Gallery</a><a href="#/press">Press</a>
      <a class="btn btn--primary" href="#/contact">Contact us</a>
    </div></div>
  </header>`;
}

function footer() {
  return h`<footer class="site-footer"><div class="container">
    <div class="footer__grid">
      <div class="footer__brand">
        <a href="#/" aria-label="Paluck Technologies home">${logo('logo--footer')}</a>
        <p>${company.tagline}</p>
        <div class="footer__badges"><span>BSE SME listed</span><span>Est. 2010</span><span>30+ states & UTs</span></div>
      </div>
      <div><h3>Company</h3><ul><li><a href="#/about">About us</a></li><li><a href="#/careers">Careers</a></li><li><a href="#/gallery">Gallery</a></li><li><a href="#/press">Press</a></li><li><a href="#/contact">Contact</a></li></ul></div>
      <div><h3>Services</h3><ul>${services.map((s) => h`<li><a href="#/services/${s.slug}">${s.navName}</a></li>`)}</ul></div>
      <div><h3>Investors</h3><ul><li><a href="#/investors">Overview</a></li><li><a href="#/investors/results">Results & presentations</a></li><li><a href="#/investors/financials">Financials</a></li><li><a href="#/investors/policies">Policies & codes</a></li><li><a href="#/investors/offer">Offer documents</a></li></ul></div>
      <div class="footer__contact"><h3>Contact</h3>
        <p>${icon('pin')}<span>${company.corporate}</span></p>
        <p>${icon('phone')}<span><a href="tel:${company.phoneHref}">${company.phone}</a><br><a href="tel:${company.phone2Href}">${company.phone2}</a></span></p>
        <p>${icon('mail')}<a href="mailto:${company.email}">${company.email}</a></p>
      </div>
    </div>
    <div class="footer__bottom"><span>© 2026 Paluck Technologies Ltd. All rights reserved.</span><span>CIN ${company.cin}</span></div>
  </div></footer>`;
}

function pageHero(v, { eyebrow, title, lead, crumbs = [], photo, actions, bg }) {
  return h`<section class="page-hero ${bg ? 'page-hero--photo' : ''}">
    ${bg ? h`<div class="page-hero__bg">${img(`photos/${bg[0]}`, { pos: bg[1] || '50% 50%', sizes: '100vw' })}</div>` : h`<div class="page-hero__media">${ph(photo || 'Section banner photo', 'ph--banner')}</div>`}
    ${swirl('page-hero__swirl')}
    <div class="container page-hero__inner">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="#/">Home</a>${crumbs.map(([l, href]) => (href ? h`<span>/</span><a href="${href}">${l}</a>` : h`<span>/</span><span aria-current="page">${l}</span>`))}</nav>
      ${eyebrow ? h`<span class="eyebrow">${eyebrow}</span>` : ''}
      <h1>${title}</h1>
      ${lead ? h`<p class="lead">${lead}</p>` : ''}
      ${actions ? h`<div class="page-hero__actions">${actions}</div>` : ''}
    </div>
  </section>`;
}

function offices() {
  return h`<div class="offices">${C.offices.map(
    ([t, a, regions = [], img], i) => h`
    <div class="office ${img ? 'office--photo' : ''} rv" style="--d:${i % 4}" data-regions="${regions.join('|')}">${img ? photo(img, t, 'office__photo') : ''}<div class="office__body">${icon('pin')}<div><strong>${t}</strong><p>${a}</p><a class="link-arrow link-arrow--sm" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(a)}" target="_blank" rel="noopener">Directions${icon('arrowUp')}</a></div></div></div>`,
  )}
  </div>`;
}

// ---------- pages ----------
function about(v) {
  return withRail(
    'about',
    [
      'Work with Paluck',
      'Tell us what you need and the right team will reply.',
      h`<a class="btn btn--primary btn--sm" href="#/contact">Contact us</a>`,
    ],
    h`
  ${pageHero(v, { bg: C.pageHeroes.about, eyebrow: 'About Paluck', title: 'From DG services to a multi-vertical infrastructure-services platform.', lead: company.intro, crumbs: [['About']], photo: 'Corporate office, JMD Megapolis' })}
  <section class="section" data-section="who"><div class="container">
    <div class="split">
      <div class="split__text rv"><span class="eyebrow">Who we are</span><h2>One partner across telecom, construction and automobile.</h2><p>${company.intro}</p><p>${company.intro2}</p>
        <ul class="ticks ticks--1"><li>${icon('check')}Established 2010, headquartered in Gurugram, Haryana</li><li>${icon('check')}Operations across 30+ states & union territories</li><li>${icon('check')}Listed on BSE SME (2026)</li></ul></div>
      <div class="split__media rv" style="--d:1">${photo('corporate-office-team.jpg', 'The Paluck team at the corporate office, Gurugram', 'ph--tall', { pos: '42% 50%' })}</div>
    </div>
    <div class="about-stats">${stats('stats--card')}</div>
    <div class="subsec" data-section="strengths">
      <div class="subsec__head rv"><span class="eyebrow">Competitive strengths</span><h3>Why clients and investors choose Paluck.</h3></div>
      ${strengths()}
    </div>
  </div></section>
  <section class="section section--tint" data-section="verticals"><div class="container">
    ${secHead({ eyebrow: 'Business verticals', title: 'Two verticals. A balanced 51 / 49 revenue mix.', lead: 'No single-segment dependency: engineering services and asset-backed rental diversify cyclical risk.', action: arrowLink('All services', '#/services') })}
    ${verticalsBlock()}
  </div></section>
  <section class="section" id="journey" data-section="journey"><div class="container">
    ${secHead({ eyebrow: 'Our journey', title: 'Sixteen years of steady expansion.', lead: 'From incorporation in 2010 to a successful SME IPO on BSE in 2026.' })}
    ${journey(false, 'timeline--full')}
  </div></section>
  <section class="section section--tint" data-section="recognition"><div class="container">
    ${secHead({ eyebrow: 'Recognition', title: 'Awards & recognitions.', lead: 'Recognised by the OEMs and principals we work with.' })}
    ${awardsGrid()}
  </div></section>
  <section class="section" data-section="leadership"><div class="container">
    ${secHead({ eyebrow: 'Leadership', title: 'Experienced, promoter-led leadership.', lead: 'Core management team retained for 10+ years.' })}
    <div class="leaders">${C.leaders.map((l, i) => h`<div class="leader rv" style="--d:${i}">${l.photo ? photo(`${l.photo}-portrait.jpg`, l.name, 'ph--portrait', { group: 'team', pos: '50% 30%', sizes: '(max-width: 860px) 100vw, 33vw' }) : ph(`Portrait: ${l.name}`, 'ph--portrait')}<h3>${l.name}</h3><span class="leader__role">${l.role}</span><p>${l.bio}</p></div>`)}</div>
    <div class="leader-quote">${mdQuote()}</div>
    ${C.team.map(
      (g) =>
        h`<div class="team-group rv"><h3>${g.group}</h3><div class="team">${g.people.map(
          ([n, r, f]) => h`
      <div class="person">${
        f
          ? h`${img(`team/${f}.jpg`, { cls: 'avatar avatar--photo', sizes: '52px', attrs: 'width="48" height="48"' })}`
          : h`<span class="avatar">${n
              .split(' ')
              .map((p) => p[0])
              .slice(0, 2)
              .join('')}</span>`
      }<span><strong>${n}</strong><small>${r}</small></span></div>`,
        )}</div></div>`,
    )}
  </div></section>
  <section class="section section--tint" data-section="presence"><div class="container">
    ${secHead({ eyebrow: 'Presence', title: 'Offices, branches & regions.' })}
    <div class="chips chips--regions rv" role="group" aria-label="Filter offices by state" data-office-filter>
      <button type="button" class="chip is-active" data-region="All" aria-pressed="true">All locations<span class="chip__count">${C.offices.length}</span></button>
      ${C.regions.map((r) => {
        const n = C.offices.filter(([, , rg = []]) => rg.includes(r)).length;
        return h`<button type="button" class="chip" data-region="${r}" aria-pressed="false">${r}${n ? h`<span class="chip__count">${n}</span>` : ''}</button>`;
      })}
    </div>
    ${offices()}
    <div class="offices__empty" hidden>${icon('globe')}<div><strong>On-site teams in <span data-region-name></span></strong><p>There is no listed office here yet. Paluck’s teams work on-site across this region. <a href="#/contact">Contact us</a> and the right team will reach out.</p></div></div>
  </div></section>
  ${ctaBand()}`,
  );
}

function servicesIndex(v) {
  return h`
  ${pageHero(v, { eyebrow: 'Our services', title: 'Engineering services and asset-backed rental, under one roof.', lead: 'Telecom engineering, OEM-authorised automobile and power services, construction-equipment & RMC rental and fleet logistics.', crumbs: [['Services']], bg: C.pageHeroes.services })}
  <section class="section"><div class="container">${verticalsBlock()}</div></section>
  ${svcShowcase()}
  <section class="section"><div class="container">
    ${secHead({ eyebrow: 'How we work', title: 'One process, from order to after-sales.' })}
    ${processSteps()}
  </div></section>
  <section class="section section--tint"><div class="container">
    ${logos('OEM partners', C.logos.oem)}
    <div class="logos-gap"></div>
    ${logos('Telecom OEMs & operators', C.logos.telecom)}
  </div></section>
  ${ctaBand()}`;
}

function service(v, s) {
  const id = (i) => `${s.slug}-s${i}`;
  const others = services.filter((x) => x.slug !== s.slug).slice(0, 3);
  return h`
  ${pageHero(v, {
    bg: C.pageHeroes[s.slug],
    eyebrow: `Service · Since ${s.since}`,
    title: s.name,
    lead: s.short,
    crumbs: [['Services', '#/services'], [s.navName]],
    photo: s.photo,
    actions: h`<a class="btn btn--accent" href="#/contact?service=${s.slug}">Request a quote${icon('arrow')}</a><a class="btn btn--ghost" href="tel:${company.phoneHref}">${icon('phone')}Call us</a>`,
  })}
  <section class="section section--tight"><div class="container"><div class="facts">${s.facts.map(
    ([k, l], i) => h`
    <div class="fact rv ${k === '—' ? 'fact--ph' : ''}" style="--d:${i}"><strong>${k}</strong><span>${l}</span></div>`,
  )}</div></div></section>
  <section class="section section--flush-top"><div class="container svc-layout">
    <aside class="svc-aside"><div class="svc-aside__inner">
      <p class="svc-aside__title">On this page</p>
      <ul><li><a href="#/services/${s.slug}" data-scroll="${s.slug}-overview">Overview</a></li>${s.sections.map((x, i) => h`<li><a href="#/services/${s.slug}" data-scroll="${id(i)}">${x.title}</a></li>`)}${s.logos.length ? h`<li><a href="#/services/${s.slug}" data-scroll="${s.slug}-clients">Partners & clients</a></li>` : ''}</ul>
      <div class="svc-aside__cta"><strong>Need this service?</strong><p>Our team will scope your requirement.</p><a class="btn btn--primary btn--sm" href="#/contact?service=${s.slug}">Request a quote</a></div>
    </div></aside>
    <div class="svc-body">
      ${s.placeholder ? h`<div class="note-ph rv">${icon('file')}<span><strong>Content needed.</strong> This page uses placeholder sections. Replace them with Paluck’s clean-energy offerings and projects.</span></div>` : ''}
      <div class="svc-overview rv" id="${s.slug}-overview"><div><span class="eyebrow">Overview</span><p class="svc-overview__lead">${s.intro}</p></div>${s.pageImgs ? h`<div class="svc-mosaic">${s.pageImgs.map(([f, alt, pos, cap]) => h`<figure class="svc-mosaic__item">${photo(f, alt, '', { pos })}<figcaption class="ph__tag">${icon('camera')}${cap}</figcaption></figure>`)}</div>` : s.pageImg ? photo(s.pageImg[0], s.pageImg[1], 'ph--wide', { pos: s.pageImg[2] }) : ph(s.photo, 'ph--wide')}</div>
      ${s.sections.map(
        (x, i) => h`<section class="svc-sec rv ${x.placeholder ? 'svc-sec--ph' : ''}" id="${id(i)}">
        <div class="svc-sec__head"><span class="svc-sec__num">${num(i)}</span><h2>${x.title}</h2></div>
        ${x.text ? h`<p>${x.text}</p>` : ''}
        ${x.items ? h`<ul class="ticks">${x.items.map((it) => h`<li>${icon('check')}${it}</li>`)}</ul>` : ''}
      </section>`,
      )}
      ${s.logos.length ? h`<section class="svc-sec rv" id="${s.slug}-clients"><div class="svc-sec__head"><span class="svc-sec__num">${num(s.sections.length)}</span><h2>Partners & clients</h2></div>${logos('', s.logos, 'logos--grid-sm')}</section>` : ''}
    </div>
  </div></section>
  <section class="section section--tint"><div class="container">
    ${secHead({ eyebrow: 'Explore more', title: 'Other Paluck services', action: arrowLink('All services', '#/services') })}
    <div class="svc-cards svc-cards--3">${others.map((o, i) => svcCard(o, i))}</div>
  </div></section>
  ${ctaBand()}`;
}

function docItem(doc) {
  return h`<li class="doc"><span class="doc__icon">${icon('file')}</span><span class="doc__title">${doc.title}${doc.date ? h`<small>${doc.date}</small>` : ''}</span><span class="doc__type">PDF</span><a class="doc__dl" href="#" data-mock="Links to the real PDF in the live build" aria-label="Download ${doc.title} ${doc.date}">${icon('download')}<span>Download</span></a></li>`;
}

function investors(v) {
  const g = C.investor.general;
  const tabs = C.investor.tabs;
  const H1 = C.h1fy27;
  const general = h`<div class="inv-panel" role="tabpanel" data-panel="general">
    <div class="info-grid">
      <div class="info rv info--wide"><h3>Company</h3><p>${g.incorporation}</p><dl><div><dt>CIN</dt><dd>${company.cin}</dd></div><div><dt>GSTN</dt><dd>${company.gstn}</dd></div><div><dt>Exchange</dt><dd>BSE SME</dd></div></dl></div>
      <div class="info rv"><h3>Registered office</h3><p>${company.registered}</p></div>
      <div class="info rv"><h3>Corporate office</h3><p>${company.corporate}</p><p>${company.phone} · ${company.phone2}<br><a href="mailto:${company.investorEmail}">${company.investorEmail}</a></p></div>
      <div class="info rv"><h3>Investor grievances</h3><p><strong>${g.grievance[0]}</strong><br>${g.grievance[1]}<br><a href="mailto:${g.grievance[2]}">${g.grievance[2]}</a></p></div>
      <div class="info rv"><h3>Registrar & share transfer agent</h3><p><strong>${g.rta[0]}</strong><br>${g.rta[1]}<br>${g.rta[2]}</p></div>
      <div class="info rv"><h3>Board & key managerial personnel</h3><ul class="kmp">${[...C.team[0].people, ...C.team[1].people].map(([n, r]) => h`<li><strong>${n}</strong><span>${r.split(' · ')[0]}</span></li>`)}</ul></div>
    </div>
  </div>`;
  const panels = tabs.map((t) => {
    const count = (s) => s.years.reduce((a, [, x]) => a + (Array.isArray(x) ? x.length : x.docs.length + x.more), 0);
    return h`<div class="inv-panel" role="tabpanel" data-panel="${t.id}" hidden>
      <div class="inv-toolbar">
        <label class="field field--inline"><span>Category</span>
          <span class="select-wrap"><select class="select" data-sub-select>${t.subs.map((s) => h`<option value="${s.id}">${s.label}</option>`)}</select>${icon('chevron')}</span>
        </label>
        <span class="inv-toolbar__hint">${t.subs.length > 1 ? `${t.subs.length} categories` : ''}</span>
      </div>
      ${t.subs.map(
        (s, si) => h`<div class="inv-sub" data-sub="${s.id}" ${si ? raw('hidden') : ''}>
        <p class="inv-sub__count">${count(s)} documents</p>
        ${s.years.map(([y, x], yi) => {
          const list = Array.isArray(x) ? { docs: x, more: 0 } : x;
          const n = list.docs.length + list.more;
          return h`<details class="acc" ${yi === 0 ? raw('open') : ''}><summary><span class="acc__title">${y}</span><span class="acc__meta">${n} ${n === 1 ? 'document' : 'documents'}</span>${icon('chevron', 'i acc__chev')}</summary>
            <div class="acc__body"><ul class="docs">${list.docs.map(docItem)}${list.more ? h`<li class="doc doc--more">+ ${list.more} more in ${y} (complete list in the live build)</li>` : ''}</ul></div></details>`;
        })}
      </div>`,
      )}
    </div>`;
  });
  return withRail(
    'investors',
    [
      'Investor queries',
      'Write to the company secretary’s office.',
      h`<a class="btn btn--primary btn--sm" href="mailto:${company.investorEmail}">Email investors desk</a>`,
    ],
    h`
  ${pageHero(v, {
    bg: C.pageHeroes.investors,
    eyebrow: 'Investor relations',
    title: 'Investors',
    lead: 'Results, financial statements, meeting records, policies and offer documents for shareholders of Paluck Technologies Ltd (BSE SME).',
    crumbs: [['Investors']],
    photo: 'Corporate office exterior',
    actions: h`<a class="btn btn--accent" href="#/investors/results" data-inv-jump="results">H1 FY2027 presentation${icon('arrow')}</a><a class="btn btn--ghost" href="mailto:${company.investorEmail}">${icon('mail')}Investor contact</a>`,
  })}
  <section class="section section--tight" data-section="spotlight"><div class="container">
    <div class="sec-head rv"><div class="sec-head__text"><span class="eyebrow">Results spotlight</span><h2>H1 FY2027 highlights</h2><p class="lead">${H1.label}</p></div></div>
    <div class="h1-tiles">${H1.tiles.map(([n, l, dl], i) => h`<div class="kv kv--tile rv" style="--d:${i % 3}"><span>${l}</span><strong>${n}</strong><em>${dl}</em></div>`)}</div>
    <figure class="commentary rv"><blockquote>${H1.commentary}</blockquote><figcaption>Navin Katiyar, Managing Director · management commentary, H1 FY2027</figcaption></figure>
  </div></section>
  <section class="section section--tint" data-section="performance"><div class="container">
    ${secHead({ eyebrow: 'Financial performance', title: 'Four years of profitable growth.', lead: 'EBITDA margin expanded from 16.1% (FY23) to 22.6% (FY26) while debt/equity fell from 2.66× to 0.28×.' })}
    ${CH.financialCharts()}
    ${CH.revenueMix()}
    ${CH.dataTable()}
  </div></section>
  <section class="section" data-section="rationale"><div class="container">
    ${secHead({ eyebrow: 'Investment rationale', title: 'Why invest in Paluck.' })}
    <div class="rationale">${C.rationale.map(([t, d], i) => h`<div class="rationale__item rv" style="--d:${i % 3}"><span class="rationale__num">${num(i)}</span><h3>${t}</h3><p>${d}</p></div>`)}</div>
  </div></section>
  <section class="section section--tint" id="documents" data-section="disclosures"><div class="container">
    ${secHead({ eyebrow: 'Disclosures', title: 'Documents & filings', lead: 'Choose a section, then a category, then a year.' })}
    <div class="inv" data-inv>
      <div class="inv-tabs" role="tablist" aria-label="Investor documents">
        <button class="inv-tab" role="tab" type="button" aria-selected="true" data-tab="general">General Details</button>
        ${tabs.map((t) => h`<button class="inv-tab" role="tab" type="button" aria-selected="false" data-tab="${t.id}">${t.label}</button>`)}
      </div>
      ${general}${panels}
    </div>
    <p class="fine rv">Forward-looking statements on this page are based on current assumptions and are subject to risks and uncertainties; actual results may differ materially.</p>
  </div></section>`,
  );
}

function careers(v) {
  const K = C.careers;
  return withRail(
    'careers',
    [
      'Send your CV',
      'Don’t see your role? We’d still like to hear from you.',
      h`<button class="btn btn--primary btn--sm" type="button" data-apply-role="General application">Email HR</button>`,
    ],
    h`
  ${pageHero(v, {
    bg: C.pageHeroes.careers,
    eyebrow: 'Careers',
    title: 'Build India’s infrastructure with us.',
    lead: K.intro,
    crumbs: [['Careers']],
    photo: 'Team at work / workshop',
    actions: h`<a class="btn btn--accent" href="#/careers" data-scroll="openings">View openings${icon('arrow')}</a>`,
  })}
  <section class="section" data-section="why"><div class="container">
    ${secHead({ eyebrow: 'Why join us', title: 'A place to grow across sectors.' })}
    <div class="why">${K.why.map(([ic, t, d], i) => h`<div class="why__item rv" style="--d:${i}"><span class="why__icon">${icon(ic)}</span><h3>${t}</h3><p>${d}</p></div>`)}</div>
    <div class="life-strip">${K.life.map(([f, cap, pos], i) => h`<figure class="life-strip__item rv" style="--d:${i}">${photo(f, cap, '', { pos })}<figcaption>${cap}</figcaption></figure>`)}</div>
  </div></section>
  <section class="section section--tint" id="openings" data-section="openings"><div class="container">
    ${secHead({ eyebrow: 'Current openings', title: 'Open roles', lead: 'Apply online in a couple of minutes: add your details and attach your CV. It goes straight to our HR team.' })}
    <div class="jobs">${K.openings.map(
      (
        [t, dpt],
        i,
      ) => h`<div class="job rv" style="--d:${i}"><div><h3>${t}</h3><span class="job__meta">${icon('briefcase')}${dpt}<span>·</span>${icon('pin')}Gurugram / on site</span></div>
      <button class="btn btn--primary btn--sm" type="button" data-apply-role="${t} · ${dpt}">Apply now${icon('arrow')}</button></div>`,
    )}</div>
    <p class="jobs__note rv">Don’t see your role? <button class="link-btn" type="button" data-apply-role="General application">Send us your CV</button> and we’ll keep it on file, or email <a href="mailto:${company.hrEmail}">${company.hrEmail}</a>.</p>
  </div></section>
  <section class="section" data-section="faqs"><div class="container split split--top">
    <div class="rv">${secHead({ eyebrow: 'FAQs', title: 'Frequently asked questions' })}</div>
    <div class="faq">${K.faq.map(([q, a], i) => h`<details class="acc" ${i === 0 ? raw('open') : ''}><summary><span class="acc__title">${q}</span>${icon('chevron', 'i acc__chev')}</summary><div class="acc__body"><p>${a}</p></div></details>`)}</div>
  </div></section>
  <section class="section section--tint" data-section="locations"><div class="container">${secHead({ eyebrow: 'Where you’ll build', title: 'Offices and sites across India.' })}${offices()}</div></section>
  <dialog class="apply" data-apply aria-labelledby="apply-title">
    <form class="apply__form" data-apply-form action="api/apply" method="post" enctype="multipart/form-data" novalidate>
      <header class="apply__head">
        <div><span class="eyebrow">Apply to Paluck</span><h2 id="apply-title">Job application</h2><p class="apply__role" data-apply-role-label></p></div>
        <button class="apply__close" type="button" data-apply-close aria-label="Close">${icon('close')}</button>
      </header>
      <div class="apply__body" data-apply-body>
        <input type="hidden" name="role" data-apply-role-input>
        <div class="form__grid">
          <label class="field"><span>Full name *</span><input required name="name" autocomplete="name" maxlength="100"></label>
          <label class="field"><span>Email *</span><input required type="email" name="email" autocomplete="email" maxlength="254"></label>
          <label class="field"><span>Phone *</span><input required type="tel" name="phone" autocomplete="tel" maxlength="20" placeholder="+91"></label>
          <label class="field"><span>Current location *</span><input required name="location" autocomplete="address-level2" maxlength="100" placeholder="City"></label>
          <label class="field"><span>Total experience *</span><span class="select-wrap"><select class="select" name="experience" required>
            <option value="">Select</option><option>Fresher</option><option>Less than 2 years</option><option>2–5 years</option><option>5–10 years</option><option>10+ years</option>
          </select>${icon('chevron')}</span></label>
          <label class="field"><span>Notice period</span><span class="select-wrap"><select class="select" name="notice">
            <option value="">Select</option><option>Immediate</option><option>15 days</option><option>30 days</option><option>60 days</option><option>90 days</option>
          </select>${icon('chevron')}</span></label>
          <label class="field"><span>Current employer</span><input name="employer" autocomplete="organization" maxlength="120"></label>
          <label class="field"><span>LinkedIn profile</span><input type="url" name="linkedin" maxlength="200" placeholder="https://"></label>
          <div class="field field--full field--file">
            <span>CV / résumé *</span>
            <label class="drop" data-drop>
              <input type="file" name="cv" accept=".pdf,.doc,.docx" required data-cv>
              <span class="drop__icon">${icon('upload')}</span>
              <span class="drop__text" data-drop-text><strong>Choose a file</strong> or drag it here</span>
              <span class="drop__hint">PDF or Word (.pdf, .doc, .docx), up to 5 MB</span>
            </label>
          </div>
          <label class="field field--full"><span>Cover note</span><textarea name="note" rows="3" maxlength="3000" placeholder="Optional: anything you’d like us to know"></textarea></label>
          <label class="field field--full field--check"><input type="checkbox" name="consent" value="yes" required><span>I agree that Paluck Technologies may store and use my details and CV for recruitment, including future openings. *</span></label>
        </div>
        <label class="hp" aria-hidden="true">Leave this empty<input name="website" tabindex="-1" autocomplete="off"></label>
      </div>
      <footer class="apply__foot" data-apply-foot>
        <p class="form__status" role="status" aria-live="polite"></p>
        <button class="btn btn--accent" type="submit"><span class="btn__label">Submit application</span>${icon('arrow')}</button>
      </footer>
      <div class="apply__done" data-apply-done hidden>
        <span class="apply__tick">${icon('check')}</span>
        <h2>Application sent</h2>
        <p>Thanks! Your application and CV have gone to our HR team, and a confirmation is on its way to your inbox. If your profile fits, we’ll be in touch.</p>
        <button class="btn btn--primary" type="button" data-apply-close>Close</button>
      </div>
    </form>
  </dialog>`,
  );
}

function gallery(v) {
  const cats = ['All', ...new Set(C.gallery.map(([, , c]) => c))];
  return h`
  ${pageHero(v, { bg: C.pageHeroes.gallery, eyebrow: 'Gallery', title: 'Life at Paluck.', lead: 'Our offices and workshops, our fleet, team events and the recognition we have earned from partners.', crumbs: [['Gallery']], photo: 'Annual event highlight' })}
  <section class="section"><div class="container">
    <div class="chips chips--filter" role="group" aria-label="Filter gallery">${cats.map((c, i) => h`<button type="button" class="chip ${i ? '' : 'is-active'}" data-filter="${c}" aria-pressed="${i === 0}">${c}</button>`)}</div>
    <div class="gallery">${C.gallery.map(([f, t, c], i) => h`<figure class="gallery__item rv" style="--d:${i % 3}" data-cat="${c}"><button class="gallery__open" type="button" data-lightbox="${largest(`photos/${f}`)}" data-caption="${t}" aria-label="Open photo: ${t}">${photo(f, t, 'ph--natural', { sizes: '(max-width: 620px) 100vw, (max-width: 960px) 50vw, 33vw' })}</button><figcaption><strong>${t}</strong><span>${c}</span></figcaption></figure>`)}</div>
  </div></section>
  <dialog class="lb" data-lb aria-label="Photo viewer">
    <figure class="lb__fig"><img class="lb__img" alt=""><figcaption class="lb__cap"><span data-lb-cap></span><span class="lb__count" data-lb-count></span></figcaption></figure>
    <button class="lb__btn lb__btn--prev" type="button" data-lb-prev aria-label="Previous photo">${icon('arrow', 'i lb__flip')}</button>
    <button class="lb__btn lb__btn--next" type="button" data-lb-next aria-label="Next photo">${icon('arrow')}</button>
    <button class="lb__btn lb__btn--close" type="button" data-lb-close aria-label="Close">${icon('close')}</button>
  </dialog>`;
}

// Publisher site icon, saved as media/press/<host>.png (host without www.)
const pressLogo = (p, cls = '') =>
  img(`press/${new URL(p.url).hostname.replace(/^www\./, '')}.png`, {
    cls: `press__logo ${cls}`.trim(),
    attrs: 'width="40" height="40"',
  });

function press(v) {
  const [first, ...rest] = C.press;
  return h`
  ${pageHero(v, { bg: C.pageHeroes.press, eyebrow: 'Press & media', title: 'Paluck in the news.', lead: 'Coverage of Paluck Technologies’ BSE SME IPO and business across leading financial media.', crumbs: [['Press']], photo: 'BSE SME listing ceremony' })}
  <section class="section"><div class="container">
    <a class="press-feature rv" href="${first.url}" target="_blank" rel="noopener">
      ${photo('progrow-leadership.jpg', 'Paluck leadership team celebrating on stage', 'ph--wide', { pos: '50% 35%' })}
      <div><span class="press__outlet">${pressLogo(first)}${first.outlet}<span class="tag">${first.lang}</span></span><h2>${first.title}</h2><span class="link-arrow">Read article${icon('arrowUp')}</span></div>
    </a>
    <div class="press-list">${rest.map(
      (p, i) => h`<a class="press-item rv" style="--d:${i % 3}" href="${p.url}" target="_blank" rel="noopener">
      ${pressLogo(p, 'press__logo--lg')}<span class="press-item__body"><span class="press__outlet">${p.outlet}<span class="tag">${p.lang}</span></span><h3>${p.title}</h3><span class="link-arrow link-arrow--sm">Read${icon('arrowUp')}</span></span></a>`,
    )}</div>
    <div class="media-box rv"><div><h3>Media enquiries</h3><p>For press and media requests, write to us and our team will respond.</p></div><a class="btn btn--primary" href="mailto:${company.email}">${icon('mail')}${company.email}</a></div>
  </div></section>`;
}

function contact(v) {
  return h`
  ${pageHero(v, { bg: C.pageHeroes.contact, eyebrow: 'Contact', title: 'Let’s build the future together.', lead: 'Quotes, service requests, partnerships and investor queries. Reach the right Paluck team directly.', crumbs: [['Contact']], photo: 'Corporate office reception' })}
  <section class="section"><div class="container contact">
    <form class="form card form--tint rv" data-form action="api/contact" method="post" novalidate>
      <h2>Send us a message</h2>
      <p class="form__intro">Tell us what you need. The right Paluck team will get back to you.</p>
      <div class="form__grid">
        <label class="field"><span>Full name *</span><input required name="name" autocomplete="name"></label>
        <label class="field"><span>Company</span><input name="company" autocomplete="organization"></label>
        <label class="field"><span>Email *</span><input required type="email" name="email" autocomplete="email"></label>
        <label class="field"><span>Phone</span><input type="tel" name="phone" autocomplete="tel"></label>
        <label class="field field--full"><span>I’m interested in *</span><span class="select-wrap"><select class="select" name="service" required data-service-select>
          <option value="">Select a service</option>${services.map((s) => h`<option value="${s.slug}">${s.name}</option>`)}<option value="investor">Investor relations</option><option value="other">Something else</option>
        </select>${icon('chevron')}</span></label>
        <label class="field field--full"><span>Message *</span><textarea required name="message" rows="5"></textarea></label>
      </div>
      <label class="hp" aria-hidden="true">Leave this empty<input name="website" tabindex="-1" autocomplete="off"></label>
      <p class="form__privacy">We use your details only to respond to this enquiry.</p>
      <button class="btn btn--accent" type="submit"><span class="btn__label">Send message</span>${icon('arrow')}</button>
      <p class="form__status" role="status" aria-live="polite"></p>
    </form>
    <div class="contact__side">
      <div class="card rv" style="--d:1"><h3>Corporate office</h3><p>${icon('pin')}<span>${company.corporate}</span></p><p>${icon('phone')}<span><a href="tel:${company.phoneHref}">${company.phone}</a><br><a href="tel:${company.phone2Href}">${company.phone2}</a></span></p></div>
      <div class="card rv" style="--d:2"><h3>Email the right team</h3><dl class="emails">
        <div><dt>Sales & services</dt><dd><a href="mailto:${company.email}">${company.email}</a></dd></div>
        <div><dt>Investors</dt><dd><a href="mailto:${company.investorEmail}">${company.investorEmail}</a></dd></div>
        <div><dt>Careers</dt><dd><a href="mailto:${company.hrEmail}">${company.hrEmail}</a></dd></div>
        <div><dt>Company secretary</dt><dd><a href="mailto:${company.csEmail}">${company.csEmail}</a></dd></div>
      </dl></div>
      <div class="map map--real rv" style="--d:3">${img('photos/map-jmd.jpg', { cls: 'map__img', alt: 'Street map around JMD Megapolis, Sohna Road, Sector 48, Gurugram', sizes: '(max-width: 900px) 100vw, 50vw' })}<span class="map__pin" style="left:49.97%;top:51.95%">${icon('pin')}</span><span class="map__label">JMD Megapolis, Sector 48</span><span class="map__credit">© OpenStreetMap contributors</span>
        <a class="btn btn--light btn--sm" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('JMD Megapolis Sohna Road Gurugram')}" target="_blank" rel="noopener">Open in Google Maps${icon('arrowUp')}</a></div>
    </div>
  </div></section>
  <section class="section section--tint"><div class="container">${secHead({ eyebrow: 'Branches', title: 'Offices & branches' })}${offices()}</div></section>`;
}

module.exports = {
  logo,
  secHead,
  stats,
  serviceCards,
  serviceRows,
  svcCard,
  logos,
  testimonials,
  journey,
  awardsGrid,
  strengths,
  mdQuote,
  verticalsBlock,
  processSteps,
  investorSnapshot,
  ctaBand,
  arrowLink,
  offices,
  header,
  footer,
  pageHero,
  about,
  servicesIndex,
  service,
  investors,
  careers,
  gallery,
  press,
  contact,
};
