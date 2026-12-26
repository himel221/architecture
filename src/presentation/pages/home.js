import { html } from '../html.js';
import { app } from '../../composition.js';
import { artwork } from '../components/artwork.js';
import { projectCard, sectionHead, ctaBand, sheetNo, picture } from '../components/blocks.js';
import { approach, expertise, process, figures, materials, quote, visuals } from '../../data/content/practice.js';
import { site } from '../../data/content/site.js';
import { initTabs } from '../behaviours/tabs.js';

export function render() {
  const { featured, all } = app.getHomeProjects();
  const [lead, ...rest] = featured;
  const hero = all[0];

  const view = html`
  <section class="hero" aria-labelledby="hero-title">
    <div class="container hero__grid">
      <div class="hero__copy">
        <p class="eyebrow">Architecture · Interiors · Masterplanning</p>
        <h1 class="display" id="hero-title">Architecture that <em>holds</em> its&nbsp;place.</h1>
        <p class="lede">${site.name} ${site.descriptor} designs homes, cultural buildings and workplaces.</p>
        <div class="hero__actions">
          <a class="btn" href="projects.html">View projects</a>
          <a class="btn btn--ghost" href="contact.html">Start a project</a>
        </div>
      </div>
      <figure class="plate" aria-label="Featured illustration">
        <div class="plate__art">${artwork(hero.art, hero.alt)}<span class="plate__cut" aria-hidden="true"><i>A</i></span></div>
        <figcaption class="plate__title">
          <span>Plate 01</span><span>${hero.title}, elevation</span><span>Sample illustration</span>
        </figcaption>
      </figure>
    </div>
    <div class="container hero__scale" aria-hidden="true"><span>0</span><span>5 m</span><span>10 m</span><span>Scroll for selected work ↓</span></div>
  </section>

  <section class="section manifesto" aria-label="Practice statement">
    <div class="container manifesto__grid">
      <p class="eyebrow">[ the practice ]</p>
      <p class="manifesto__text" data-reveal>Calm, precise buildings, designed from the section outward.</p>
      <dl class="figures" data-reveal>${figures.map((f) => html`<div><dt>${f.label}</dt><dd>${f.value}</dd></div>`)}</dl>
    </div>
    
  </section>

  <section class="section" aria-labelledby="sel-title">
    <div class="container">
      ${sectionHead({ label: '[ selected work ]', title: 'Selected projects', id: 'sel-title' })}
      <div class="feature-grid">
        ${projectCard(lead, sheetNo(lead, all), { size: 'lg' })}
        <div class="feature-grid__side">${rest.map((p) => projectCard(p, sheetNo(p, all)))}</div>
      </div>
      <p class="more" data-reveal><a class="link-arrow" href="projects.html">All ${all.length} projects</a></p>
    </div>
  </section>

  <section class="section section--dark" aria-labelledby="app-title">
    <div class="container approach">
      ${sectionHead({ label: '[ approach ]', title: 'Our approach', id: 'app-title' })}
      <div class="tabs" data-tabs>
        <div class="tabs__list" role="tablist" aria-label="Approach">
          ${approach.map((a, i) => html`<button class="tabs__tab" role="tab" id="tab-${a.id}" aria-controls="panel-${a.id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" type="button"><span aria-hidden="true">0${i + 1}</span>${a.label}</button>`)}
        </div>
        ${approach.map((a, i) => html`<div class="tabs__panel tabs__panel--pic" role="tabpanel" id="panel-${a.id}" aria-labelledby="tab-${a.id}" ${i ? 'hidden' : ''} tabindex="0"><div class="tabs__copy"><h3 class="h3">${a.title}</h3><p class="lede lede--light">${a.text}</p></div>${picture(visuals.approach[a.id].art, visuals.approach[a.id].alt, 'side')}</div>`)}
      </div>
      <ul class="swatches" aria-label="Typical material palette">${materials.map((m) => html`<li><span class="swatch" style="background:${m.color}" aria-hidden="true"></span>${m.name}</li>`)}</ul>
    </div>
  </section>

  <section class="section" aria-labelledby="exp-title">
    <div class="container">
      ${sectionHead({ label: '[ expertise ]', title: 'Six disciplines, one studio', id: 'exp-title' })}
      <ol class="index-list">${expertise.map((e, i) => html`<li data-reveal><a href="expertise.html#${e.id}"><span class="index-list__n">0${i + 1}</span><span class="index-list__t">${e.title}</span><span class="index-list__d">${e.blurb}</span><span class="index-list__go" aria-hidden="true">↗</span></a></li>`)}</ol>
    </div>
  </section>

  <section class="section section--tint" aria-labelledby="proc-title">
    <div class="container">
      ${sectionHead({ label: '[ process ]', title: 'Our process', id: 'proc-title' })}
      <ol class="steps">${process.map((s) => html`<li class="step" data-reveal><span class="step__n">${s.n}</span><h3 class="h4">${s.title}</h3><p>${s.text}</p></li>`)}</ol>
    </div>
  </section>

  <section class="section" aria-label="Client perspective (sample)">
    <div class="container quote" data-reveal>
      <blockquote><p>“${quote.text}”</p><footer>${quote.by} </footer></blockquote>
    </div>
  </section>

  ${ctaBand()}`;

  return { view, mount: (root) => initTabs(root.querySelector('[data-tabs]')) };
}
