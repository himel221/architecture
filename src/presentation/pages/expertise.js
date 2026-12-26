import { html } from '../html.js';
import { pageIntro, sectionHead, ctaBand, picture } from '../components/blocks.js';
import { expertise, process, visuals } from '../../data/content/practice.js';

const faqs = [
  ['How early should we involve an architect?', 'Early, ideally before buying a site.'],
  ['Do you work on small projects?', 'Yes. Scale matters less than ambition.'],
  ['How are fees structured?', 'A fixed fee per stage, agreed in advance.'],
  ['Can you work with our contractor and engineers?', 'Yes, or we can recommend partners.'],
];

export function render() {
  const view = html`
  ${pageIntro({ label: '[ expertise ]', title: 'What we do.', intro: 'Six disciplines, four stages.' })}

  <section class="section section--tight"><div class="container">
    <ol class="exp-list">${expertise.map((e, i) => html`<li class="exp" id="${e.id}" data-reveal>
      <span class="exp__n">0${i + 1}</span>
      <div><h2 class="h3">${e.title}</h2><p class="lede">${e.blurb}</p>${picture(visuals.expertise[e.id], '', 'thumb')}</div>
      <ul class="exp__list" aria-label="${e.title} deliverables">${e.deliverables.map((d) => html`<li>${d}</li>`)}</ul>
    </li>`)}</ol>
  </div></section>

  <section class="section section--tint" aria-labelledby="pr"><div class="container">
    ${sectionHead({ label: '[ process ]', title: 'Our process', id: 'pr' })}
    <ol class="steps">${process.map((s) => html`<li class="step" data-reveal><span class="step__n">${s.n}</span><h3 class="h4">${s.title}</h3><p>${s.text}</p></li>`)}</ol>
  </div></section>

  <section class="section" aria-labelledby="fq"><div class="container faq">
    ${sectionHead({ label: '[ questions ]', title: 'Questions', id: 'fq' })}
    <div>${faqs.map(([q, a]) => html`<details class="faq__item"><summary>${q}</summary><p>${a}</p></details>`)}</div>
  </div></section>
  ${ctaBand()}`;
  return { view };
}
