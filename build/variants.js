// The five design directions: chrome switches + a homepage composition each.
const { h, raw, icon, ph, photo, img, assetUrl, largest, swirl, fmt } = require('./lib');
const C = require('./content');
const P = require('./pages');
const { hero, company, services } = C;

const ctas = (light = false) => h`
  <a class="btn btn--${light ? 'accent' : 'primary'}" href="#/services">Explore services${icon('arrow')}</a>
  <a class="btn btn--${light ? 'outline-light' : 'outline'}" href="#/investors">Investor relations</a>`;

const photo_ = photo;
const aboutSplit = (photo, reverse = false) => h`<div class="split ${reverse ? 'split--rev' : ''}">
  <div class="split__text rv"><span class="eyebrow">About Paluck</span><h2>One partner for telecom, construction and automobile services.</h2>
    <p>${company.intro}</p><p>${company.intro2}</p>${P.arrowLink('More about us', '#/about')}</div>
  <div class="split__media rv" style="--d:1">${photo === 'Corporate office, JMD Megapolis' ? photo_('corporate-office-jmd.webp', 'Paluck corporate office at JMD Megapolis, Sohna Road, Gurugram', 'ph--about') : ph(photo, 'ph--tall')}<div class="float-badge"><strong>15+ years</strong><span>Promoter-led since 2010</span></div></div>
</div>`;

const whyHead = (extra = {}) =>
  P.secHead({
    eyebrow: 'Why Paluck',
    title: 'A diversified, asset-backed model.',
    lead: 'Marquee relationships, regulatory tailwinds and proven multi-vertical execution.',
    ...extra,
  });

// ---------- 1. Horizon ----------
const horizon = {
  id: 'horizon',
  num: 1,
  name: 'Horizon',
  tagline: 'Classic corporate: full-bleed photo hero, green stats band, card grid.',
  topbar: 'contact',
  home: () => h`
  <section class="hz-hero">
    ${ph('Hero photo: transit-mixer fleet or telecom tower at dusk', 'ph--fill')}
    <div class="hz-hero__overlay"></div>
    <div class="container hz-hero__inner">
      <span class="eyebrow eyebrow--light rv">${hero.eyebrow}</span>
      <h1 class="rv" style="--d:1">${hero.title}</h1>
      <p class="lead rv" style="--d:2">${hero.lead}</p>
      <div class="hero-actions rv" style="--d:3">${ctas(true)}</div>
    </div>
  </section>
  <section class="hz-stats"><div class="container">${P.stats('stats--band')}</div></section>
  <section class="section"><div class="container">${aboutSplit('Corporate office / leadership team')}</div></section>
  <section class="section section--tint"><div class="container">
    ${P.secHead({ eyebrow: 'What we do', title: 'Six businesses. One standard of service.', lead: 'Engineering services and asset-backed rental, backed by OEM partnerships and trained field teams.', action: P.arrowLink('All services', '#/services') })}
    ${P.serviceCards()}
  </div></section>
  <section class="section"><div class="container">${whyHead()}${P.strengths()}</div></section>
  <section class="section section--tint"><div class="container">${P.investorSnapshot('inv-snap--card')}</div></section>
  <section class="section"><div class="container">
    ${P.secHead({ eyebrow: 'Our journey', title: 'From DG services to a BSE-listed group.', action: P.arrowLink('Full timeline', '#/about') })}
    ${P.journey(true, 'timeline--h')}
    <div class="hz-oems">${P.logos('OEM partners', C.logos.oem)}</div>
  </div></section>
  <section class="section section--tint"><div class="container">
    ${P.secHead({ eyebrow: 'Testimonials', title: 'What our clients say.' })}
    ${P.testimonials()}
  </div></section>
  <section class="section section--tight"><div class="container">${P.logos()}</div></section>
  ${P.ctaBand()}`,
};

// ---------- 2. Split ----------
const split = {
  id: 'split',
  num: 2,
  name: 'Split',
  tagline: 'Calm, Apple-like: split hero with floating stats, pill buttons, soft sage sections.',
  topbar: null,
  home: () => h`
  <section class="sp-hero"><div class="container sp-hero__grid">
    <div class="sp-hero__text">
      <span class="eyebrow eyebrow--pill rv">${hero.eyebrow}</span>
      <h1 class="rv" style="--d:1">${hero.title}</h1>
      <p class="lead rv" style="--d:2">${hero.lead}</p>
      <div class="hero-actions rv" style="--d:3">${ctas()}</div>
      <div class="sp-trust rv" style="--d:4"><span>${icon('shield')}OEM-authorised</span><span>${icon('chart')}BSE SME listed</span><span>${icon('globe')}30+ states & UTs</span></div>
    </div>
    <div class="sp-hero__media rv" style="--d:2">
      ${swirl('sp-hero__swirl')}
      ${ph('Hero photo: Paluck engineer at a telecom site', 'ph--portrait')}
      <div class="chip-stat chip-stat--a"><strong>60,000+</strong><span>telecom nodes managed</span></div>
      <div class="chip-stat chip-stat--b"><strong>92</strong><span>transit mixers on rent</span></div>
    </div>
  </div></section>
  <section class="section section--tight"><div class="container">${P.logos('Trusted by industry leaders')}</div></section>
  <section class="section"><div class="container">
    ${P.secHead({
      eyebrow: 'Services',
      title: 'Everything we do, in one place.',
      lead: 'Swipe through Paluck’s businesses.',
      action: h`<div class="scroll-btns"><button type="button" class="round-btn" data-scroller-btn="-1" aria-label="Previous">${icon('arrow', 'i i--flip')}</button><button type="button" class="round-btn" data-scroller-btn="1" aria-label="Next">${icon('arrow')}</button></div>`,
    })}
    <div data-scroller>${P.serviceCards('svc-cards--scroll')}</div>
  </div></section>
  <section class="section section--tint"><div class="container">
    ${P.secHead({ eyebrow: 'Paluck in numbers', title: 'Scale that delivers.', align: 'center' })}
    ${P.stats('stats--big')}
  </div></section>
  <section class="section"><div class="container">${P.mdQuote('md-quote--center')}</div></section>
  <section class="section section--tint"><div class="container split split--top">
    <div class="sp-sticky">${P.secHead({ eyebrow: 'Our journey', title: 'Sixteen years, one steady direction.', lead: company.intro })}${P.arrowLink('Read our story', '#/about')}</div>
    ${P.journey(true, 'timeline--v')}
  </div></section>
  <section class="section"><div class="container">${P.investorSnapshot('inv-snap--card')}</div></section>
  <section class="section section--tint"><div class="container">
    ${P.secHead({ eyebrow: 'Testimonials', title: 'In our clients’ words.', align: 'center' })}
    ${P.testimonials('quotes--soft')}
  </div></section>
  ${P.ctaBand('cta--soft')}`,
};

// ---------- 3. Ledger ----------
const ledger = {
  id: 'ledger',
  num: 3,
  name: 'Ledger',
  tagline: 'Investor-forward and architectural: results bar, centred type, hairline grids, numbered services.',
  topbar: 'announce',
  home: () => h`
  <section class="lg-hero"><div class="container">
    <div class="lg-hero__meta rv"><span>Est. 2010</span><span>Gurugram, Haryana</span><span>BSE SME</span></div>
    <h1 class="lg-hero__title rv" style="--d:1">${hero.title}</h1>
    <p class="lead rv" style="--d:2">${hero.lead}</p>
    <div class="hero-actions rv" style="--d:3">${ctas()}</div>
    <div class="lg-hero__photo rv" style="--d:3">${ph('Panoramic photo: Paluck fleet and operations', 'ph--pano')}</div>
  </div></section>
  <section class="section section--tight"><div class="container">${P.stats('stats--ruled')}</div></section>
  <section class="section"><div class="container">${P.investorSnapshot('inv-snap--ledger')}</div></section>
  <section class="section section--tint"><div class="container">
    ${P.secHead({ eyebrow: 'Services', title: 'Engineering services & asset-backed rental.', lead: company.intro2, action: P.arrowLink('All services', '#/services') })}
    ${P.serviceRows()}
  </div></section>
  <section class="section"><div class="container">${whyHead()}${P.strengths('strengths--ruled')}</div></section>
  <section class="section section--tint"><div class="container lg-two">
    <div>${P.secHead({ eyebrow: 'Journey', title: 'Milestones' })}${P.journey(true, 'timeline--table')}</div>
    <div>${P.secHead({ eyebrow: 'Recognition', title: 'Recent awards' })}${P.awardsGrid('awards--compact', 5)}</div>
  </div></section>
  <section class="section"><div class="container">
    ${P.secHead({ eyebrow: 'Testimonials', title: 'Client perspectives' })}
    ${P.testimonials('quotes--ruled')}
  </div></section>
  <section class="section section--tint"><div class="container">${P.logos('Clients & partners', C.featuredLogos, 'logos--grid')}</div></section>
  ${P.ctaBand()}`,
};

// ---------- 4. Bento ----------
const bento = {
  id: 'bento',
  num: 4,
  name: 'Bento',
  tagline: 'Bento-grid layout with large rounded tiles, a floating header and card-based sections.',
  topbar: null,
  home: () => h`
  <section class="bn-hero"><div class="container"><div class="bento">
    <div class="tile tile--title rv">
      <span class="eyebrow">${hero.eyebrow}</span>
      <h1>${hero.title}</h1>
      <p class="lead">${hero.lead}</p>
      <div class="hero-actions">${ctas()}</div>
    </div>
    <div class="tile tile--photo rv" style="--d:1">${ph('Hero photo: transit mixers on a project site', 'ph--fill')}</div>
    <div class="tile tile--stat rv" style="--d:2"><span class="tile__label">Nodes managed on telecom sites</span><strong><span data-count="60000">${fmt(60000)}</span>+</strong></div>
    <a class="tile tile--green rv" style="--d:3" href="#/investors"><span class="tile__label">H1 FY2027 · PAT growth</span><strong>+41.7%</strong><span class="tile__go">${icon('arrowUp')}</span></a>
    <div class="tile tile--sage rv" style="--d:4"><span class="tile__label">Owned fleet assets</span><strong><span data-count="190">190</span></strong></div>
    <div class="tile tile--swirl rv" style="--d:5">${swirl('tile__swirl')}<span class="tile__label">Since</span><strong>2010</strong></div>
  </div></div></section>
  <section class="section"><div class="container">
    ${P.secHead({ eyebrow: 'Services', title: 'Six businesses, built on OEM partnerships.', action: P.arrowLink('All services', '#/services') })}
    ${P.serviceCards('svc-cards--bento')}
  </div></section>
  <section class="section section--flush-top"><div class="container">${P.investorSnapshot('inv-snap--bento')}</div></section>
  <section class="section section--flush-top"><div class="container">${P.stats('stats--tiles')}</div></section>
  <section class="section"><div class="container">${whyHead()}${P.strengths('strengths--tiles')}</div></section>
  <section class="section section--flush-top"><div class="container">
    ${P.secHead({ eyebrow: 'Our journey', title: 'Milestones along the way.', action: P.arrowLink('Full story', '#/about') })}
    ${P.journey(true, 'timeline--cards')}
  </div></section>
  <section class="section section--flush-top"><div class="container">
    ${P.secHead({ eyebrow: 'Testimonials', title: 'What clients say.' })}
    ${P.testimonials('quotes--tiles')}
  </div></section>
  <section class="section section--tight"><div class="container"><div class="tile tile--logos">${P.logos('Trusted by')}</div></div></section>
  ${P.ctaBand()}`,
};

// ---------- 5. Meridian ----------
const vtabs = () => h`<div class="vtabs" data-vtabs>
  <div class="vtabs__list" role="tablist" aria-label="Services">${services.map(
    (s, i) => h`
    <button class="vtab" role="tab" type="button" aria-selected="${i === 0}" data-vtab="${s.slug}">${icon(s.icon)}<span>${s.navName}</span></button>`,
  )}
  </div>
  ${services.map(
    (s, i) => h`<div class="vpanel" role="tabpanel" data-vpanel="${s.slug}" ${i ? h`hidden` : ''}>
    <div class="vpanel__text">
      <span class="eyebrow">Since ${s.since}</span><h3>${s.name}</h3><p>${s.intro}</p>
      ${(s.sections[0].items || []).length ? h`<ul class="ticks ticks--1">${s.sections[0].items.slice(0, 4).map((x) => h`<li>${icon('check')}${x}</li>`)}</ul>` : ''}
      <div class="vpanel__actions"><a class="btn btn--primary" href="#/services/${s.slug}">Explore${icon('arrow')}</a><a class="btn btn--outline" href="#/contact?service=${s.slug}">Request a quote</a></div>
    </div>
    <div class="vpanel__media">${s.img ? photo(s.img[0], s.img[1], s.img[2], { pos: s.img[3] }) : ph(s.photo, 'ph--tall')}<div class="vpanel__facts">${s.facts.slice(0, 2).map(([k, l]) => h`<div><strong>${k}</strong><span>${l}</span></div>`)}</div></div>
  </div>`,
  )}
</div>`;

// Home hero: L&T-style slider. Text slides in from the left; tabs show progress and switch slides.
const heroSlider = () => {
  const S = C.heroSlides;
  // The video's source is set by script after the page has loaded (phone-sized crop on narrow portrait screens, none for
  // reduced motion / data saver), so it never competes with the first paint. Later slides' photos load just before they show.
  const media = (m, i) =>
    m.video
      ? h`<video class="hs__media-el" muted loop playsinline preload="none" poster="${largest(m.poster)}" aria-hidden="true" data-video="${assetUrl(m.video)}" data-video-mobile="${assetUrl(m.videoMobile)}"></video>`
      : img(m.img, { cls: 'hs__media-el', pos: m.pos, sizes: '100vw', eager: !i, priority: !i, defer: !!i });
  return h`<section class="hs" data-hero aria-roledescription="carousel" aria-label="Paluck highlights">
    <div class="hs__bgs">${S.map((sl, i) => h`<div class="hs__bg ${sl.media.video ? 'hs__bg--video' : ''} ${i ? '' : 'is-active'}" data-hs-bg>${media(sl.media, i)}</div>`)}<div class="hs__shade"></div></div>
    <div class="container hs__inner">
      <div class="hs__slides">${S.map(
        (sl, i) => h`
        <div class="hs__slide ${i ? '' : 'is-active'}" data-hs-slide role="group" aria-roledescription="slide" aria-label="${i + 1} of ${S.length}: ${sl.label}" ${i ? raw('hidden') : ''}>
          <span class="eyebrow eyebrow--light hs-a" style="--i:0">${sl.eyebrow}</span>
          ${i ? h`<h2 class="hs__title hs-a" style="--i:1">${sl.title}</h2>` : h`<h1 class="hs__title hs-a" style="--i:1">${sl.title}</h1>`}
          <p class="lead hs-a" style="--i:2">${sl.lead}</p>
          <div class="hero-actions hs-a" style="--i:3">${sl.home ? ctas(true) : h`<a class="btn btn--accent" href="${sl.href}">Explore the service${icon('arrow')}</a><a class="btn btn--outline-light" href="#/contact?service=${sl.slug}">Request a quote</a>`}</div>
        </div>`,
      )}</div>
      <div class="hs__nav">
        <div class="hs__tabs" role="tablist" aria-label="Choose a highlight">${S.map(
          (sl, i) => h`
          <button class="hs__tab ${i ? '' : 'is-active'}" type="button" role="tab" aria-selected="${!i}" data-hs-go="${i}" style="--dur:${sl.dur}s"><span class="hs__bar"><i></i></span><span class="hs__num">${String(i + 1).padStart(2, '0')}</span><span class="hs__label">${sl.label}</span></button>`,
        )}</div>
        <div class="hs__ctrl">
          <button class="hs__btn" type="button" data-hs-prev aria-label="Previous slide">${icon('arrow', 'i hs__prev')}</button>
          <button class="hs__btn" type="button" data-hs-pause aria-pressed="false" aria-label="Pause slideshow"><span class="hs__pause" aria-hidden="true"></span></button>
          <button class="hs__btn" type="button" data-hs-next aria-label="Next slide">${icon('arrow')}</button>
        </div>
      </div>
    </div>
  </section>`;
};

const meridian = {
  id: 'meridian',
  num: 5,
  name: 'Meridian',
  tagline: 'Bold green hero with a transparent header, overlapping stats card, tabbed services.',
  topbar: null,
  home: () => h`
  ${heroSlider()}
  <div class="container md-stats">${P.stats('stats--card')}</div>
  <section class="section section--tint"><div class="container">${aboutSplit('Corporate office, JMD Megapolis', true)}</div></section>
  <section class="section"><div class="container">
    ${P.secHead({ eyebrow: 'What we do', title: 'Explore our services.', lead: 'Select a business to see what Paluck delivers.' })}
    ${vtabs()}
  </div></section>
  <section class="section md-why">${swirl('md-why__swirl')}<div class="container">${whyHead()}${P.strengths()}</div></section>
  <section class="section md-ir"><div class="container">${P.investorSnapshot('inv-snap--dark')}</div></section>
  <section class="section section--tint"><div class="container">
    ${P.secHead({ eyebrow: 'Our journey', title: 'Steady growth since 2010.', action: P.arrowLink('Full timeline', '#/about') })}
    ${P.journey(true, 'timeline--h timeline--stepper')}
  </div></section>
  <section class="section"><div class="container">
    ${P.secHead({ eyebrow: 'Testimonials', title: 'Trusted by clients across India.' })}
    ${P.testimonials()}
  </div></section>
  <section class="section section--line"><div class="container">${P.logos(undefined, undefined, 'logos--grid')}</div></section>
  ${P.ctaBand('cta--md')}`,
};

module.exports = [horizon, split, ledger, bento, meridian];
