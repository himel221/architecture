import { html } from '../html.js';
import { site } from '../../data/content/site.js';

const mark = html`<svg class="brand__mark" viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path d="M3 29V13L16 3l13 10v16" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M11 29V17h10v12" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M16 3v14" stroke="currentColor" stroke-width="1.6"/></svg>`;

export function header(activePage) {
  const links = site.nav.map(
    (n) => html`<li><a class="nav__link" href="${n.href}" ${n.page === activePage ? html`aria-current="page"` : ''}>${n.label}</a></li>`
  );
  return html`<header class="header" data-header>
    <div class="container header__row">
      <a class="brand" href="index.html" aria-label="${site.name} ${site.descriptor}, home">${mark}<span class="brand__text"><span class="brand__name">${site.name}</span><span class="brand__desc">${site.descriptor}</span></span></a>
      <nav class="nav" aria-label="Primary"><ul class="nav__list">${links}</ul></nav>
      <a class="btn btn--small header__cta" href="contact.html">Start a project</a>
      <button class="menu-btn" type="button" aria-expanded="false" aria-controls="mobile-menu" data-menu-open><span class="menu-btn__label">Menu</span><span class="menu-btn__bars" aria-hidden="true"></span></button>
    </div>
  </header>
    <div class="mobile-menu" id="mobile-menu" role="dialog" aria-modal="true" aria-label="Site menu" hidden data-menu>
      <div class="mobile-menu__scrim" data-menu-close></div>
      <div class="mobile-menu__panel">
        <div class="mobile-menu__top">
          <span class="mobile-menu__title">Menu</span>
          <button class="menu-close" type="button" aria-label="Close menu" data-menu-close><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M5 5l14 14M19 5L5 19" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button>
        </div>
        <nav aria-label="Mobile"><ol class="mobile-menu__list">${[{ label: 'Home', href: 'index.html', page: 'home' }, ...site.nav].map(
          (n, i) => html`<li style="--i:${i}"><a href="${n.href}" ${n.page === activePage ? html`aria-current="page"` : ''}><span class="mobile-menu__n">0${i + 1}</span><span class="mobile-menu__t">${n.label}</span><span class="mobile-menu__arrow" aria-hidden="true">→</span></a></li>`
        )}</ol></nav>
        <div class="mobile-menu__bottom">
          <a class="btn mobile-menu__cta" href="contact.html">Start a project</a>
          <p class="mobile-menu__foot"><a href="mailto:${site.email}">${site.email}</a><br>${site.hours}</p>
        </div>
      </div>
    </div>`;
}

export function footer() {
  return html`<footer class="footer">
    <div class="container">
      <div class="footer__cta">
        <p class="eyebrow eyebrow--light">Next project</p>
        <h2 class="footer__big"><a href="contact.html">Let’s draw it together<span aria-hidden="true"> →</span></a></h2>
      </div>
      <div class="footer__grid">
        <div><p class="footer__h">${site.name} ${site.descriptor}</p><address>${site.address.map((l) => html`${l}<br>`)}</address></div>
        <div><p class="footer__h">Studio</p><ul class="footer__list"><li><a href="mailto:${site.email}">${site.email}</a></li><li>${site.phone}</li><li>${site.hours}</li></ul></div>
        <div><p class="footer__h">Explore</p><ul class="footer__list">${site.nav.map((n) => html`<li><a href="${n.href}">${n.label}</a></li>`)}</ul></div>
      </div>
      <div class="footer__legal"><p>${site.sampleNotice}</p><p>© ${new Date().getFullYear()} ${site.name} ${site.descriptor} (sample). <a href="credits.html">Photo credits</a></p></div>
    </div>
  </footer>`;
}
