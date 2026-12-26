/** Reusable presentational blocks shared by several pages. */
import { html } from '../html.js';
import { artwork } from './artwork.js';

export const sheetNo = (project, all) => `P-${String(all.findIndex((p) => p.slug === project.slug) + 1).padStart(2, '0')}`;

export function projectCard(p, no, { size = 'md', loading } = {}) {
  return html`<article class="card card--${size}" data-reveal>
    <a class="card__link" href="project.html?slug=${encodeURIComponent(p.slug)}">
      <figure class="card__fig">${artwork(p.art, p.alt)}<span class="card__no" aria-hidden="true">${no}</span></figure>
      <div class="card__body">
        <p class="card__prov">${p.provocation}</p>
        <h3 class="card__title">${p.title}</h3>
        <p class="card__meta">${p.sector} · ${p.year}<span class="card__go" aria-hidden="true">↗</span></p>
      </div>
    </a>
  </article>`;
}

/** Illustration in a figure. `variant`: wide | thumb | side. */
export function picture(art, alt, variant = 'wide') {
  return html`<figure class="pic pic--${variant}" data-reveal>${artwork(art, alt, { decorative: !alt })}</figure>`;
}

export function sectionHead({ label, title, intro, id }) {
  return html`<header class="section-head" data-reveal>
    <p class="eyebrow">${label}</p>
    <h2 class="h2" ${id ? html`id="${id}"` : ''}>${title}</h2>
    ${intro ? html`<p class="lede">${intro}</p>` : ''}
  </header>`;
}

export function pageIntro({ label, title, intro }) {
  return html`<section class="page-intro"><div class="container">
    <p class="eyebrow">${label}</p>
    <h1 class="h1">${title}</h1>
    ${intro ? html`<p class="lede lede--wide">${intro}</p>` : ''}
  </div></section>`;
}

export function ctaBand({ title = 'Have a project in mind?', text = 'We reply within two working days.' } = {}) {
  return html`<section class="cta-band"><div class="container cta-band__row" data-reveal>
    <div><h2 class="h2 h2--light">${title}</h2><p class="lede lede--light">${text}</p></div>
    <a class="btn btn--light" href="contact.html">Send a brief</a>
  </div></section>`;
}
