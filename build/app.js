// Mockup runtime: hash router, reveal-on-scroll, count-up, nav, tabs, filters, chart tooltips, form.
(() => {
  const d = document;
  d.documentElement.classList.add('js');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pages = [...d.querySelectorAll('[data-page]')];
  const header = d.querySelector('[data-header]');

  // ---- reveal + count-up
  const io =
    'IntersectionObserver' in window
      ? new IntersectionObserver(
          (es) =>
            es.forEach((e) => {
              if (e.isIntersecting) {
                e.target.classList.add('in');
                io.unobserve(e.target);
              }
            }),
          { rootMargin: '0px 0px -6% 0px', threshold: 0.06 },
        )
      : null;
  const countIO =
    'IntersectionObserver' in window
      ? new IntersectionObserver(
          (es) =>
            es.forEach((e) => {
              if (e.isIntersecting) {
                countUp(e.target);
                countIO.unobserve(e.target);
              }
            }),
          { threshold: 0.4 },
        )
      : null;
  function countUp(el) {
    const end = +el.dataset.count,
      t0 = performance.now(),
      dur = 1300;
    const step = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))).toLocaleString('en-IN');
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  function arm(page) {
    page.querySelectorAll('.rv:not(.in)').forEach((el) => (io ? io.observe(el) : el.classList.add('in')));
    if (reduce || !countIO) return;
    page.querySelectorAll('[data-count]:not([data-armed])').forEach((el) => {
      el.dataset.armed = 1;
      el.textContent = '0';
      countIO.observe(el);
    });
  }

  // ---- router (#/path?query)
  let current = null;
  function route() {
    const raw = location.hash.replace(/^#/, '') || '/';
    if (!raw.startsWith('/')) return;
    const [path, query] = raw.split('?');
    const seg = path.split('/').filter(Boolean);
    let id = 'home',
      sub = null;
    if (seg[0] === 'services') id = seg[1] ? `svc-${seg[1]}` : 'services';
    else if (['about', 'investors', 'careers', 'gallery', 'press', 'contact'].includes(seg[0])) {
      id = seg[0];
      sub = seg[1];
    }
    const page = pages.find((p) => p.dataset.page === id) || pages[0];
    // #/<page>/<section> lands on that [data-section]; within the same page it scrolls smoothly
    const target = sub && page.querySelector(`[data-section="${CSS.escape(sub)}"]`);
    const samePage = page === current && target;
    const prev = current;
    current = page;
    if (!samePage) {
      pages.forEach((p) => {
        p.hidden = p !== page;
      });
      // a page that was hidden replays its entrance on its own; only a re-click on the open page needs the forced restart
      if (page === prev) {
        page.classList.remove('is-entering');
        void page.offsetWidth;
      } else prev?.classList.remove('is-entering');
      page.classList.add('is-entering');
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    d.querySelectorAll('[data-nav]').forEach((a) => a.classList.toggle('is-active', a.dataset.nav === seg[0]));
    setMenu(false);
    closeDDs();
    d.title = `${page.dataset.title} · Paluck Technologies`;
    if (id === 'investors' && !target) {
      selectInvTab(sub || 'general');
      if (sub) requestAnimationFrame(() => d.getElementById('documents')?.scrollIntoView({ behavior: 'instant' }));
    } else if (id === 'investors' && !samePage) selectInvTab('general');
    if (target)
      requestAnimationFrame(() =>
        target.scrollIntoView({ behavior: samePage && !reduce ? 'smooth' : 'instant', block: 'start' }),
      );
    if (id === 'home') d.querySelector('[data-hero]')?.dispatchEvent(new Event('hs:reset'));
    else d.querySelector('[data-hero] video')?.pause(); // no decoding (or downloading) behind other pages
    if (id === 'contact') {
      const s = new URLSearchParams(query || '').get('service');
      const sel = d.querySelector('[data-service-select]');
      if (sel && s) sel.value = s;
    }
    arm(page);
    watchAside(page);
    d.body.classList.toggle('has-rail', !!page.querySelector('.page-rail'));
    onScroll();
  }

  // ---- banner photos of other pages load lazily; start one early when a link to its page is pointed at, focused or touched
  function warm(e) {
    const a = e.target.closest?.('a[href^="#/"]');
    if (!a) return;
    const [top, sub] = a.getAttribute('href').slice(2).split(/[/?]/);
    const id = top === 'services' ? (sub ? `svc-${sub}` : 'services') : top || 'home';
    const im = d.querySelector(`[data-page="${CSS.escape(id)}"][hidden] .page-hero__bg img[loading="lazy"]`);
    if (im) im.loading = 'eager';
  }
  ['pointerover', 'focusin', 'touchstart'].forEach((t) => d.addEventListener(t, warm, { passive: true }));

  // ---- header state
  const wide = matchMedia('(min-width: 1101px)');
  const onScroll = () =>
    header.classList.toggle(
      'is-scrolled',
      window.scrollY > 8 || (d.body.classList.contains('has-rail') && wide.matches),
    );
  wide.addEventListener('change', onScroll);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---- nav dropdowns (About, Services, Investors, Careers)
  const dds = [...d.querySelectorAll('.has-dd')];
  const canHover = matchMedia('(hover: hover)').matches;
  function openDD(dd, v) {
    dd.classList.toggle('is-open', v);
    dd.querySelector('.nav__dd-btn').setAttribute('aria-expanded', v);
  }
  function closeDDs(except) {
    dds.forEach((x) => {
      if (x !== except) openDD(x, false);
    });
  }
  dds.forEach((dd) => {
    let timer;
    dd.querySelector('.nav__dd-btn').addEventListener('click', () => {
      const v = canHover || !dd.classList.contains('is-open');
      closeDDs(dd);
      openDD(dd, v);
    });
    if (canHover) {
      dd.addEventListener('mouseenter', () => {
        clearTimeout(timer);
        closeDDs(dd);
        openDD(dd, true);
      });
      dd.addEventListener('mouseleave', () => {
        timer = setTimeout(() => openDD(dd, false), 140);
      });
    }
    dd.addEventListener('focusout', (e) => {
      if (!dd.contains(e.relatedTarget)) openDD(dd, false);
    });
  });

  // ---- mobile menu
  const toggle = d.querySelector('.nav-toggle');
  const mnav = d.getElementById('mnav');
  function setMenu(v) {
    mnav.hidden = !v;
    toggle.setAttribute('aria-expanded', v);
    header.classList.toggle('menu-open', v);
  }
  toggle.addEventListener('click', () => setMenu(mnav.hidden));

  // ---- toast (mockup-only links)
  const toastEl = d.querySelector('.toast');
  let toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }

  d.addEventListener('click', (e) => {
    dds.forEach((dd) => {
      if (!dd.contains(e.target)) openDD(dd, false);
    });
    // re-clicking a link to the current hash fires no hashchange; route again so it still scrolls
    const same = e.target.closest('a[href^="#/"]');
    const sc = e.target.closest('[data-scroll]');
    if (sc) {
      e.preventDefault();
      d.getElementById(sc.dataset.scroll)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    } else if (same && same.getAttribute('href') === location.hash) {
      e.preventDefault();
      route();
    }
    const mock = e.target.closest('[data-mock]');
    if (mock) {
      e.preventDefault();
      toast(mock.dataset.mock);
    }
  });
  d.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDDs();
      setMenu(false);
    }
  });

  // ---- service page "on this page" highlight
  let asideIO;
  function watchAside(page) {
    asideIO?.disconnect();
    const links = [...page.querySelectorAll('.svc-aside [data-scroll], .page-rail [data-toc]')];
    const key = (a) => a.dataset.scroll || a.dataset.toc;
    const targetOf = (a) =>
      a.dataset.scroll ? d.getElementById(a.dataset.scroll) : page.querySelector(`[data-section="${a.dataset.toc}"]`);
    if (!links.length || !('IntersectionObserver' in window)) return;
    asideIO = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) links.forEach((a) => a.classList.toggle('is-active', targetOf(a) === e.target));
        }),
      { rootMargin: '-30% 0px -60% 0px' },
    );
    links.forEach((a) => {
      const t = targetOf(a);
      if (t) asideIO.observe(t);
    });
  }

  // ---- investor tabs → sub-category dropdown → accordions
  const inv = d.querySelector('[data-inv]');
  function selectInvTab(id) {
    if (!inv) return;
    const tabs = [...inv.querySelectorAll('[data-tab]')];
    if (!tabs.some((t) => t.dataset.tab === id)) id = 'general';
    tabs.forEach((t) => {
      const on = t.dataset.tab === id;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
    });
    inv.querySelectorAll('[data-panel]').forEach((p) => {
      p.hidden = p.dataset.panel !== id;
      if (!p.hidden) arm(p);
    });
  }
  if (inv) {
    inv.addEventListener('click', (e) => {
      const t = e.target.closest('[data-tab]');
      if (!t) return;
      selectInvTab(t.dataset.tab);
      history.replaceState(null, '', `#/investors/${t.dataset.tab}`);
    });
    inv.querySelector('[role="tablist"]').addEventListener('keydown', (e) => {
      if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
      const tabs = [...inv.querySelectorAll('[data-tab]')];
      const i = tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true');
      const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
      next.focus();
      next.click();
    });
    inv.addEventListener('change', (e) => {
      const sel = e.target.closest('[data-sub-select]');
      if (!sel) return;
      sel
        .closest('[data-panel]')
        .querySelectorAll('[data-sub]')
        .forEach((s) => {
          s.hidden = s.dataset.sub !== sel.value;
        });
    });
  }

  // ---- home hero slider: progress bars drive auto-advance; pause button; reduced motion = manual only
  d.querySelectorAll('[data-hero]').forEach((root) => {
    const slides = [...root.querySelectorAll('[data-hs-slide]')];
    const bgs = [...root.querySelectorAll('[data-hs-bg]')];
    const tabs = [...root.querySelectorAll('[data-hs-go]')];
    const video = root.querySelector('video');
    const pauseBtn = root.querySelector('[data-hs-pause]');
    const onHome = () => !root.closest('[data-page]')?.hidden;
    let cur = 0,
      paused = reduce,
      loaded = d.readyState === 'complete';
    // later slides' photos sit in data-* until needed: the current one, and the next one once the page has loaded
    function slideImg(i) {
      const im = bgs[(i + bgs.length) % bgs.length].querySelector('img[data-src]');
      if (!im) return;
      if (im.dataset.srcset) im.srcset = im.dataset.srcset;
      im.src = im.dataset.src;
      im.removeAttribute('data-src');
      im.removeAttribute('data-srcset');
    }
    // hero video: no download until the page has loaded and Home is on screen; phones in portrait get the cropped file;
    // nothing at all with reduced motion or data saver (the poster frame stays). Slide 1's bar waits while it buffers.
    let videoOn = !!video && !reduce && !navigator.connection?.saveData;
    const stopWaiting = () => root.classList.remove('is-buffering');
    if (videoOn) {
      root.classList.add('is-buffering');
      video.addEventListener('playing', stopWaiting);
      video.addEventListener('waiting', () => {
        if (cur === 0) root.classList.add('is-buffering');
      });
      video.addEventListener('error', () => {
        videoOn = false;
        stopWaiting();
      });
    }
    function startVideo() {
      if (!videoOn || !loaded || !onHome()) return;
      if (!video.getAttribute('src')) {
        video.src = matchMedia('(max-width: 760px) and (max-aspect-ratio: 3/4)').matches
          ? video.dataset.videoMobile
          : video.dataset.video;
        setTimeout(stopWaiting, 8000); // a very slow connection shouldn't hold the slideshow forever
      }
      if (cur === 0)
        video.play().catch(() => {
          videoOn = false;
          stopWaiting();
        }); // e.g. autoplay blocked: keep the poster
    }
    function show(i) {
      cur = (i + slides.length) % slides.length;
      slides.forEach((sl, k) => {
        sl.hidden = k !== cur;
        sl.classList.toggle('is-active', k === cur);
      });
      bgs.forEach((b, k) => b.classList.toggle('is-active', k === cur));
      tabs.forEach((t, k) => {
        t.setAttribute('aria-selected', k === cur);
        t.classList.remove('is-active');
      });
      void root.offsetWidth; // restart the progress-bar animation on the new tab
      tabs[cur].classList.add('is-active');
      slideImg(cur);
      if (loaded) slideImg(cur + 1);
      if (video) {
        if (cur === 0) startVideo();
        else video.pause();
      }
    }
    function setPaused(v) {
      paused = v;
      root.classList.toggle('is-paused', v);
      pauseBtn.setAttribute('aria-pressed', v);
      pauseBtn.setAttribute('aria-label', v ? 'Play slideshow' : 'Pause slideshow');
    }
    tabs.forEach((t) => {
      t.addEventListener('click', () => show(+t.dataset.hsGo));
      t.querySelector('.hs__bar i').addEventListener('animationend', () => {
        if (!paused && t.classList.contains('is-active')) show(cur + 1);
      });
    });
    root.querySelector('[data-hs-prev]').addEventListener('click', () => show(cur - 1));
    root.querySelector('[data-hs-next]').addEventListener('click', () => show(cur + 1));
    pauseBtn.addEventListener('click', () => setPaused(!paused));
    root.querySelector('[role="tablist"]').addEventListener('keydown', (e) => {
      if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
      show(cur + (e.key === 'ArrowRight' ? 1 : -1));
      tabs[cur].focus();
    });
    const afterLoad = () => {
      loaded = true;
      if (onHome()) {
        startVideo();
        slideImg(cur + 1);
      }
    };
    if (loaded) setTimeout(afterLoad);
    else addEventListener('load', () => setTimeout(afterLoad), { once: true });
    // once the visitor scrolls, the figures card rises into place and the slide tabs lift above it
    const statsCard = d.querySelector('[data-page="home"] .md-stats');
    const onHeroScroll = () => {
      const up = window.scrollY > 8;
      root.classList.toggle('is-scrolled', up);
      statsCard?.classList.toggle('is-up', up);
    };
    addEventListener('scroll', onHeroScroll, { passive: true });
    // opening Home (logo, footer, breadcrumbs) always starts on the first slide, with the video from its start
    root.addEventListener('hs:reset', () => {
      if (video) video.currentTime = 0;
      show(0);
      if (loaded) slideImg(1);
    });
    onHeroScroll();
    setPaused(paused);
    show(0);
  });

  // ---- Meridian vertical service tabs
  d.querySelectorAll('[data-vtabs]').forEach((root) => {
    root.addEventListener('click', (e) => {
      const b = e.target.closest('[data-vtab]');
      if (!b) return;
      root.querySelectorAll('[data-vtab]').forEach((x) => x.setAttribute('aria-selected', x === b));
      root.querySelectorAll('[data-vpanel]').forEach((p) => {
        p.hidden = p.dataset.vpanel !== b.dataset.vtab;
      });
    });
  });

  // ---- Split horizontal scroller
  d.querySelectorAll('[data-scroller-btn]').forEach((b) =>
    b.addEventListener('click', () => {
      const track = b.closest('.container').querySelector('[data-scroller] .svc-cards');
      const card = track.querySelector('.svc-card');
      track.scrollBy({ left: +b.dataset.scrollerBtn * (card.offsetWidth + 20), behavior: reduce ? 'auto' : 'smooth' });
    }),
  );

  // ---- gallery filter
  d.querySelectorAll('.chips--filter').forEach((bar) =>
    bar.addEventListener('click', (e) => {
      const c = e.target.closest('[data-filter]');
      if (!c) return;
      bar.querySelectorAll('[data-filter]').forEach((x) => {
        x.classList.toggle('is-active', x === c);
        x.setAttribute('aria-pressed', x === c);
      });
      d.querySelectorAll('.gallery__item').forEach((it) =>
        it.classList.toggle('is-hidden', c.dataset.filter !== 'All' && it.dataset.cat !== c.dataset.filter),
      );
    }),
  );

  // ---- About › Presence: filter offices by state
  d.querySelectorAll('[data-office-filter]').forEach((bar) =>
    bar.addEventListener('click', (e) => {
      const c = e.target.closest('[data-region]');
      if (!c) return;
      const r = c.dataset.region,
        scope = bar.parentElement;
      bar.querySelectorAll('[data-region]').forEach((x) => {
        x.classList.toggle('is-active', x === c);
        x.setAttribute('aria-pressed', x === c);
      });
      let shown = 0;
      scope.querySelectorAll('.office').forEach((o) => {
        const on = r === 'All' || o.dataset.regions.split('|').includes(r);
        o.classList.toggle('is-hidden', !on);
        if (on) {
          shown++;
          o.classList.add('in');
        }
      });
      const empty = scope.querySelector('.offices__empty');
      empty.hidden = shown > 0;
      empty.querySelector('[data-region-name]').textContent = r;
    }),
  );

  // ---- gallery lightbox: opens the clicked photo; arrows step through the photos the filter currently shows
  const lb = d.querySelector('[data-lb]');
  if (lb) {
    const img = lb.querySelector('.lb__img'),
      cap = lb.querySelector('[data-lb-cap]'),
      count = lb.querySelector('[data-lb-count]');
    let list = [],
      at = 0;
    const visible = () => [...d.querySelectorAll('.gallery__item:not(.is-hidden) [data-lightbox]')];
    function showAt(i) {
      at = (i + list.length) % list.length;
      const b = list[at];
      img.classList.remove('is-in');
      img.src = b.dataset.lightbox;
      img.alt = b.dataset.caption;
      cap.textContent = b.dataset.caption;
      count.textContent = `${at + 1} / ${list.length}`;
      requestAnimationFrame(() => img.classList.add('is-in'));
    }
    d.addEventListener('click', (e) => {
      const b = e.target.closest('[data-lightbox]');
      if (!b) return;
      list = visible();
      showAt(list.indexOf(b));
      lb.showModal();
    });
    lb.querySelector('[data-lb-prev]').addEventListener('click', () => showAt(at - 1));
    lb.querySelector('[data-lb-next]').addEventListener('click', () => showAt(at + 1));
    lb.querySelector('[data-lb-close]').addEventListener('click', () => lb.close());
    lb.addEventListener('click', (e) => {
      if (e.target === lb) lb.close();
    });
    lb.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') showAt(at - 1);
      if (e.key === 'ArrowRight') showAt(at + 1);
    });
  }

  // ---- chart tooltips (hover + keyboard focus)
  const tip = d.createElement('div');
  tip.className = 'chart-tip';
  tip.setAttribute('role', 'status');
  d.body.appendChild(tip);
  const showTip = (el) => {
    const r = el.getBoundingClientRect();
    tip.textContent = el.dataset.tip;
    tip.style.left = `${r.left + r.width / 2}px`;
    tip.style.top = `${r.top}px`;
    tip.classList.add('show');
  };
  const hideTip = () => tip.classList.remove('show');
  d.addEventListener('mouseover', (e) => {
    const t = e.target.closest('[data-tip]');
    t ? showTip(t) : hideTip();
  });
  d.addEventListener('focusin', (e) => {
    const t = e.target.closest('[data-tip]');
    t ? showTip(t) : hideTip();
  });
  addEventListener('scroll', hideTip, { passive: true });

  // ---- forms → backend (server/server.js emails them). Opened as a local file there is no server to post to.
  const EMAIL_RE = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:]{2,}$/;
  function checkForm(form) {
    let first = null;
    form.querySelectorAll('input:not([type=hidden]):not([name=website]), select, textarea').forEach((f) => {
      const v = f.type === 'file' || f.type === 'checkbox' ? '' : f.value.trim();
      let bad = false;
      if (f.type === 'checkbox') bad = f.required && !f.checked;
      else if (f.type === 'file') bad = (f.required && !f.files.length) || !!f.dataset.error;
      else if (f.required && !v) bad = true;
      else if (v && f.type === 'email') bad = !EMAIL_RE.test(v);
      else if (v && f.type === 'tel') bad = (v.match(/\d/g) || []).length < 7 || !/^\+?[\d\s()-]+$/.test(v);
      else if (v && f.type === 'url') bad = !/^https?:\/\/\S+$/i.test(v);
      f.closest('.field')?.classList.toggle('is-invalid', bad);
      if (bad && !first) first = f;
    });
    first?.focus();
    return !first;
  }
  function markFields(form, names = []) {
    names.forEach((n) => form.querySelector(`[name="${n}"]`)?.closest('.field')?.classList.add('is-invalid'));
    form.querySelector('.field.is-invalid input, .field.is-invalid select, .field.is-invalid textarea')?.focus();
  }
  function setStatus(form, msg, kind) {
    const st = form.querySelector('.form__status');
    st.textContent = msg;
    st.dataset.kind = kind || '';
  }
  function busy(form, on, label) {
    const b = form.querySelector('[type=submit]'),
      l = b.querySelector('.btn__label');
    if (on) {
      b.dataset.label = l.textContent;
      l.textContent = label;
    } else if (b.dataset.label) l.textContent = b.dataset.label;
    b.disabled = on;
    b.classList.toggle('is-busy', on);
    form.setAttribute('aria-busy', on);
  }
  async function submitForm(form, body) {
    if (location.protocol === 'file:') return { ok: false, offline: true };
    try {
      const r = await fetch(form.getAttribute('action'), {
        method: 'POST',
        body,
        headers: { Accept: 'application/json' },
      });
      return await r.json().catch(() => ({ ok: false, error: `Server error (${r.status}).` }));
    } catch {
      return { ok: false, offline: true };
    }
  }
  // clear a field's error as soon as it is edited
  const unmark = (e) => {
    e.target.closest?.('form .field.is-invalid')?.classList.remove('is-invalid');
    const st = e.target.form?.querySelector('.form__status');
    if (st?.dataset.kind && !e.target.form.querySelector('.field.is-invalid')) {
      st.textContent = '';
      st.dataset.kind = '';
    }
  };
  d.addEventListener('input', unmark);
  d.addEventListener('change', unmark);

  // contact form: the server routes it by "I'm interested in" (sales / investors / hr + sales)
  const TEAM = { investor: 'investor relations team', other: 'team' };
  d.querySelectorAll('[data-form]').forEach((form) =>
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (form.getAttribute('aria-busy') === 'true') return;
      if (!checkForm(form)) return setStatus(form, 'Please fill in the highlighted fields.', 'error');
      const service = form.elements.service.value;
      busy(form, true, 'Sending…');
      setStatus(form, '');
      const res = await submitForm(form, new URLSearchParams(new FormData(form)));
      busy(form, false);
      if (res.ok) {
        form.reset();
        setStatus(
          form,
          `Thanks! Your message has been sent. Our ${TEAM[service] || 'sales team'} will get back to you shortly, and a confirmation is on its way to your inbox.`,
          'ok',
        );
      } else if (res.offline) {
        setStatus(
          form,
          'We couldn’t reach the server, so your message wasn’t sent. Please try again, or email sales@palucktechno.com.',
          'error',
        );
      } else {
        markFields(form, res.fields);
        setStatus(form, res.error || 'Something went wrong. Please try again.', 'error');
      }
    }),
  );

  // careers: "Apply now" / "Email HR" open the application form (details + CV upload) → HR
  const apply = d.querySelector('[data-apply]');
  if (apply) {
    const form = apply.querySelector('[data-apply-form]'),
      cv = form.querySelector('[data-cv]'),
      dropText = form.querySelector('[data-drop-text]');
    const drop = form.querySelector('[data-drop]'),
      done = form.querySelector('[data-apply-done]');
    const parts = ['[data-apply-body]', '[data-apply-foot]'].map((q) => form.querySelector(q));
    const DROP_DEFAULT = dropText.innerHTML,
      MAX = 5 * 1024 * 1024; // matches the server limit
    const showDone = (on) => {
      parts.forEach((x) => {
        x.hidden = on;
      });
      done.hidden = !on;
    };
    const resetFile = () => {
      cv.dataset.error = '';
      dropText.innerHTML = DROP_DEFAULT;
      drop.classList.remove('has-file');
    };
    d.addEventListener('click', (e) => {
      const b = e.target.closest('[data-apply-role]');
      if (!b) return;
      const role = b.dataset.applyRole;
      if (!done.hidden) {
        form.reset();
        resetFile();
        showDone(false);
      }
      form.querySelector('[data-apply-role-input]').value = role;
      form.querySelector('[data-apply-role-label]').textContent =
        role === 'General application'
          ? 'General application: we’ll consider you for current and future roles.'
          : `Position: ${role}`;
      setStatus(form, '');
      form.querySelectorAll('.is-invalid').forEach((x) => x.classList.remove('is-invalid'));
      apply.showModal();
      parts[0].scrollTop = 0;
    });
    apply.querySelectorAll('[data-apply-close]').forEach((b) => b.addEventListener('click', () => apply.close()));
    cv.addEventListener('change', () => {
      const f = cv.files[0];
      resetFile();
      if (!f) return;
      if (!/\.(pdf|docx?)$/i.test(f.name))
        cv.dataset.error = 'Please choose a PDF or Word document (.pdf, .doc, .docx).';
      else if (f.size > MAX) cv.dataset.error = 'That file is larger than 5 MB.';
      dropText.textContent =
        cv.dataset.error ||
        `${f.name} · ${f.size < 1048576 ? Math.max(1, Math.round(f.size / 1024)) + ' KB' : (f.size / 1048576).toFixed(1) + ' MB'}`;
      drop.classList.toggle('has-file', !cv.dataset.error);
      cv.closest('.field').classList.toggle('is-invalid', !!cv.dataset.error);
    });
    ['dragenter', 'dragover'].forEach((t) => drop.addEventListener(t, () => drop.classList.add('is-over')));
    ['dragleave', 'drop'].forEach((t) => drop.addEventListener(t, () => drop.classList.remove('is-over')));
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (form.getAttribute('aria-busy') === 'true') return;
      if (!checkForm(form))
        return setStatus(form, cv.dataset.error || 'Please fill in the highlighted fields.', 'error');
      busy(form, true, 'Uploading…');
      setStatus(form, '');
      const res = await submitForm(form, new FormData(form));
      busy(form, false);
      if (res.ok) showDone(true);
      else if (res.offline)
        setStatus(
          form,
          'We couldn’t reach the server, so your application wasn’t sent. Please try again, or email your CV to hr@palucktechno.com.',
          'error',
        );
      else {
        markFields(form, res.fields);
        setStatus(form, res.error || 'Something went wrong. Please try again.', 'error');
      }
    });
  }

  addEventListener('hashchange', route);
  route();
})();
