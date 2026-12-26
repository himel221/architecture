/**
 * Motion layer: staggered content entrances + smooth page-to-page transitions.
 * Content stays visible without JS or with reduced motion.
 */
const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Direct children of these containers are revealed one by one (list-like groups). */
const GROUPS = 'ol, ul, dl, .proj-grid, .figures, .steps, .team, .index-list, .proj-index, [class*="__grid"], [class*="-grid"]';

/** Tag every visible content block with data-reveal and a stagger index (idempotent). */
function tag(scope) {
  const mark = (el, i) => {
    if (el.dataset.motion) return;
    if (!el.hasAttribute('data-reveal') && el.querySelector('[data-reveal]')) return; // wrapper: its children animate instead
    el.dataset.motion = '1';
    el.setAttribute('data-reveal', '');
    el.style.setProperty('--i', String(i % 5)); // cap stagger so long lists never feel slow
    if (el.matches('figure, .plate, .card, .card__fig')) el.dataset.reveal = 'media';
  };
  const walk = (parent) => {
    let i = 0;
    [...parent.children].forEach((el) => {
      if (el.matches('script, style, [hidden], .skip-link, [data-results], [data-status]')) return;
      if (el.matches(GROUPS) && !el.hasAttribute('data-reveal')) { [...el.children].forEach((c, n) => mark(c, n)); return; }
      if (el.matches('.hero__copy')) { walk(el); return; }
      mark(el, i++);
    });
  };
  scope.querySelectorAll('.hero__grid > .plate').forEach((el) => mark(el, 2));
  scope.querySelectorAll('.hero__scale').forEach((el) => mark(el, 4));
  scope.querySelectorAll('section > .container:not(.hero__scale):not([data-reveal])').forEach(walk);
  // Elements already tagged in templates still get a sibling-based stagger.
  scope.querySelectorAll('[data-reveal]:not([data-motion])').forEach((el) => {
    const sibs = [...el.parentElement.children].filter((c) => c.hasAttribute('data-reveal'));
    mark(el, sibs.indexOf(el));
  });
}

/** Count figures up from 0 when they scroll into view (e.g. "60+" -> 0..60+). */
function initCountUp(scope) {
  const nums = [...scope.querySelectorAll('.figures dd:not([data-counted])')];
  nums.forEach((el) => {
    el.dataset.counted = '1';
    const m = el.textContent.trim().match(/^([^\d]*)([\d,.]+)(.*)$/);
    if (!m) return;
    const [, pre, num, post] = m;
    const target = parseFloat(num.replace(/,/g, ''));
    const decimals = (num.split('.')[1] || '').length;
    const fmt = (v) => pre + v.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + post;
    el.setAttribute('aria-label', el.textContent.trim());
    el.style.minWidth = el.offsetWidth + 'px';
    if (reduce() || !('IntersectionObserver' in window)) return;
    el.textContent = fmt(0);
    const run = () => {
      const t0 = performance.now(), dur = 1600;
      const tick = (t) => {
        const k = Math.min(1, (t - t0) / dur);
        el.textContent = fmt(target * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(tick); else el.textContent = fmt(target);
      };
      requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver((es) => { if (es[0].isIntersecting) { io.disconnect(); run(); } }, { threshold: 0.6 });
    io.observe(el);
  });
}

export function initReveal(scope = document) {
  tag(scope);
  initCountUp(scope);
  const els = scope.querySelectorAll('[data-reveal]:not(.is-in)');
  if (reduce() || !('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('is-in')); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
  els.forEach((e) => io.observe(e));
}

/** Slide/fade the incoming page, and ease the outgoing one away before navigating. */
export function initPageTransitions(main) {
  const root = document.documentElement;
  if (!reduce()) { main.classList.add('page-enter'); root.classList.add('is-entered'); }

  addEventListener('pageshow', (e) => { if (e.persisted) root.classList.remove('is-leaving'); });
  if (reduce()) return;

  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest('a[href]');
    if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || !/^https?:$/.test(url.protocol)) return;
    if (url.pathname === location.pathname && url.search === location.search) return; // same page / hash jump
    e.preventDefault();
    root.classList.add('is-leaving');
    setTimeout(() => { location.href = url.href; }, 360);
  });
}
