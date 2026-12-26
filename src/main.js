/** Entry point: renders shared layout and the page named by <body data-page>. */
import { mount } from './presentation/html.js';
import { header, footer } from './presentation/components/layout.js';
import { initMenu } from './presentation/behaviours/menu.js';
import { initReveal, initPageTransitions } from './presentation/behaviours/reveal.js';

const pages = {
  home: () => import('./presentation/pages/home.js'),
  projects: () => import('./presentation/pages/projects.js'),
  project: () => import('./presentation/pages/project.js'),
  studio: () => import('./presentation/pages/studio.js'),
  expertise: () => import('./presentation/pages/expertise.js'),
  contact: () => import('./presentation/pages/contact.js'),
};

async function boot() {
  const name = document.body.dataset.page;
  const main = document.getElementById('main');
  mount(document.getElementById('site-header'), header(name === 'project' ? 'projects' : name));
  mount(document.getElementById('site-footer'), footer());
  initMenu(document.querySelector('[data-header]'));

  try {
    const page = (await pages[name]()).render();
    mount(main, page.view);
    page.mount?.(main);
  } catch (err) {
    console.error(err);
    main.innerHTML = '<div class="container" style="padding:8rem 0"><h1>Something went wrong.</h1><p>Please reload the page.</p></div>';
  }
  initPageTransitions(main);
  initReveal(main);
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
boot();
