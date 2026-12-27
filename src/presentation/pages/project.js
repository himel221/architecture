import { html } from '../html.js';
import { app } from '../../composition.js';
import { photo } from '../components/photo.js';
import { projectCard, ctaBand, sheetNo } from '../components/blocks.js';
import { getParam } from '../../infrastructure/browser/query.js';

export function render() {
  const detail = app.getProjectDetail(getParam('slug'));
  const all = app.listProjects().items;

  if (!detail) {
    document.title = 'Project not found · Oriel Marrow Architects';
    return { view: html`<section class="page-intro"><div class="container"><p class="eyebrow">[ 404 ]</p><h1 class="h1">Project not found.</h1><p class="lede">Try the full list.</p><p><a class="btn" href="projects.html">All projects</a></p></div></section>` };
  }

  const { project: p, related, prev, next } = detail;
  document.title = `${p.title} · Oriel Marrow Architects`;
  document.querySelector('meta[name="description"]')?.setAttribute('content', `${p.title}, ${p.sector.toLowerCase()} sample project. ${p.summary}`);

  const meta = [['Sector', p.sector], ['Year', p.year], ['Location', p.location], ['Area', p.area], ['Status', p.status], ['Scope', p.scope.join(', ')]];

  const view = html`
  <article>
    <header class="proj-hero">
      <div class="container">
        <nav aria-label="Breadcrumb" class="crumbs"><a href="projects.html">Projects</a><span aria-hidden="true"> / </span><span aria-current="page">${p.title}</span></nav>
        <p class="eyebrow">${sheetNo(p, all)} · ${p.sector}</p>
        <h1 class="h1">${p.title}</h1>
        <p class="proj-hero__prov">${p.provocation}</p>
      </div>
      <figure class="proj-hero__fig">${photo(p.art, p.alt)}<figcaption class="fine container">Stock photograph, not a studio project.</figcaption></figure>
    </header>

    <div class="container proj-body">
      <dl class="titleblock">${meta.map(([k, v]) => html`<div><dt>${k}</dt><dd>${v}</dd></div>`)}</dl>
      <div class="proj-story">
        <p class="lede lede--wide">${p.summary}</p>
      </div>
    </div>

    <section class="section section--tint" aria-labelledby="moves"><div class="container">
      <header class="section-head"><p class="eyebrow">[ design moves ]</p><h2 class="h2" id="moves">Key decisions</h2></header>
      <ol class="steps steps--3">${p.moves.map(([t, d], i) => html`<li class="step" data-reveal><span class="step__n">0${i + 1}</span><h3 class="h4">${t}</h3><p>${d}</p></li>`)}</ol>
    </div></section>

    <nav class="pager container" aria-label="Project navigation">
      <a href="project.html?slug=${prev.slug}" rel="prev"><span class="eyebrow">Previous</span><span class="pager__t">← ${prev.title}</span></a>
      <a href="project.html?slug=${next.slug}" rel="next"><span class="eyebrow">Next</span><span class="pager__t">${next.title} →</span></a>
    </nav>
  </article>

  <section class="section" aria-labelledby="rel"><div class="container">
    <header class="section-head"><p class="eyebrow">[ related ]</p><h2 class="h2" id="rel">Related</h2></header>
    <div class="proj-grid proj-grid--3">${related.map((r) => projectCard(r, sheetNo(r, all)))}</div>
  </div></section>
  ${ctaBand({ title: `Planning something like ${p.title}?` })}`;
  return { view };
}
