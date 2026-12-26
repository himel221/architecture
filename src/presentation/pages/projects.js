import { html } from '../html.js';
import { app } from '../../composition.js';
import { projectCard, pageIntro, ctaBand, sheetNo } from '../components/blocks.js';
import { getParam, setParam } from '../../infrastructure/browser/query.js';
import { initReveal } from '../behaviours/reveal.js';

const grid = (items, all, mode) =>
  mode === 'index'
    ? html`<ol class="proj-index">${items.map((p) => html`<li data-reveal><a href="project.html?slug=${encodeURIComponent(p.slug)}"><span class="proj-index__no">${sheetNo(p, all)}</span><span class="proj-index__t">${p.title}</span><span class="proj-index__s">${p.sector}</span><span class="proj-index__y">${p.year}</span><span class="proj-index__go" aria-hidden="true">↗</span></a></li>`)}</ol>`
    : html`<div class="proj-grid">${items.map((p) => projectCard(p, sheetNo(p, all)))}</div>`;

export function render() {
  const { sectors, counts } = app.listProjects();
  const all = app.listProjects().items;
  const state = { sector: sectors.includes(getParam('sector')) ? getParam('sector') : 'All', mode: 'plates' };

  const view = html`
  ${pageIntro({ label: '[ projects ]', title: 'Selected work', intro: 'Homes, civic buildings and workplaces.' })}
  <section class="section section--tight" aria-label="Project listing">
    <div class="container">
      <div class="toolbar">
        <div class="filters" role="group" aria-label="Filter by sector">
          ${sectors.map((s) => html`<button type="button" class="chip" data-sector="${s}" aria-pressed="${s === state.sector}">${s}<span class="chip__n">${counts[s]}</span></button>`)}
        </div>
        <div class="viewswitch" role="group" aria-label="View">
          <button type="button" class="chip" data-mode="plates" aria-pressed="true">Plates</button>
          <button type="button" class="chip" data-mode="index" aria-pressed="false">Index</button>
        </div>
      </div>
      <p class="status" role="status" aria-live="polite" data-status></p>
      <div data-results></div>
    </div>
  </section>
  ${ctaBand()}`;

  const mount = (root) => {
    const results = root.querySelector('[data-results]');
    const status = root.querySelector('[data-status]');
    const draw = () => {
      const { items } = app.listProjects({ sector: state.sector });
      results.innerHTML = String(grid(items, all, state.mode).value);
      status.textContent = `${items.length} project${items.length === 1 ? '' : 's'}${state.sector === 'All' ? '' : ` in ${state.sector}`}`;
      root.querySelectorAll('[data-sector]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.sector === state.sector)));
      root.querySelectorAll('[data-mode]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === state.mode)));
      initReveal(results);
    };
    root.addEventListener('click', (e) => {
      const s = e.target.closest('[data-sector]');
      const m = e.target.closest('[data-mode]');
      if (s) { state.sector = s.dataset.sector; setParam('sector', state.sector === 'All' ? '' : state.sector); draw(); }
      if (m) { state.mode = m.dataset.mode; draw(); }
    });
    draw();
  };
  return { view, mount };
}
