/** Mobile menu dialog with focus trap, Escape to close, and focus restore. */
export function initMenu(header) {
  const menu = header.parentElement.querySelector('[data-menu]');
  const openBtn = header.querySelector('[data-menu-open]');
  const closeBtn = menu.querySelector('button[data-menu-close]');
  const focusables = () => [...menu.querySelectorAll('a[href], button')];

  let timer;
  const close = ({ restoreFocus = true } = {}) => {
    menu.classList.remove('is-open');
    openBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('is-locked');
    clearTimeout(timer);
    timer = setTimeout(() => { menu.hidden = true; }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 380);
    if (restoreFocus) openBtn.focus();
  };
  const open = () => {
    clearTimeout(timer);
    menu.hidden = false;
    void menu.offsetWidth; // let the browser paint the closed state so the slide-in animates
    menu.classList.add('is-open');
    openBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('is-locked');
    requestAnimationFrame(() => closeBtn.focus());
  };
  openBtn.addEventListener('click', open);
  menu.querySelectorAll('[data-menu-close]').forEach((el) => el.addEventListener('click', () => close()));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) close({ restoreFocus: false }); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('is-open')) close(); });
  menu.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const f = focusables(), first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  matchMedia('(min-width: 900px)').addEventListener('change', (m) => { if (m.matches && !menu.hidden) close(); });

  const onScroll = () => header.classList.toggle('is-scrolled', scrollY > 24);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}
