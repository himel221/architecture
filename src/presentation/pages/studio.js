import { html } from '../html.js';
import { pageIntro, sectionHead, ctaBand, picture } from '../components/blocks.js';
import { principles, team, figures, materials, visuals } from '../../data/content/practice.js';

export function render() {
  const view = html`
  ${pageIntro({ label: '[ studio ]', title: 'A small studio, a long view.', intro: 'Twenty-two designers. Patience, rigour and listening.' })}

  <div class="container">${picture(visuals.studio.art, visuals.studio.alt, 'wide')}</div>

  <section class="section section--tight" aria-labelledby="pr"><div class="container">
    ${sectionHead({ label: '[ principles ]', title: 'Principles', id: 'pr' })}
    <ol class="steps steps--3">${principles.map(([t, d], i) => html`<li class="step" data-reveal><span class="step__n">0${i + 1}</span><h3 class="h4">${t}</h3><p>${d}</p></li>`)}</ol>
  </div></section>

  <section class="section section--dark" aria-labelledby="fig"><div class="container">
    ${sectionHead({ label: '[ in numbers ]', title: 'In numbers', id: 'fig' })}
    <dl class="figures figures--big">${figures.map((f) => html`<div><dt>${f.label}</dt><dd>${f.value}</dd></div>`)}</dl>
  </div></section>

  <section class="section" aria-labelledby="tm"><div class="container">
    ${sectionHead({ label: '[ people ]', title: 'Leadership', id: 'tm' })}
    <ul class="team">${team.map((m) => html`<li class="person" data-reveal><span class="person__mono" aria-hidden="true">${m.initials}</span><h3 class="h4">${m.name}</h3><p class="person__role">${m.role}</p><p>${m.note}</p></li>`)}</ul>
  </div></section>

  <section class="section section--tint" aria-labelledby="mat"><div class="container">
    ${sectionHead({ label: '[ materials ]', title: 'Materials', id: 'mat' })}
    <ul class="swatches swatches--big">${materials.map((m) => html`<li><span class="swatch" style="background:${m.color}" aria-hidden="true"></span>${m.name}</li>`)}</ul>
  </div></section>
  ${ctaBand({ title: 'Meet the studio.', text: 'Early conversations welcome.' })}`;
  return { view };
}
