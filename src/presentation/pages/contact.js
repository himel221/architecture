import { html } from '../html.js';
import { app } from '../../composition.js';
import { pageIntro, picture } from '../components/blocks.js';
import { PROJECT_TYPES, TIMELINES } from '../../domain/entities/inquiry.js';
import { visuals } from '../../data/content/practice.js';
import { site } from '../../data/content/site.js';

const field = (id, label, control, { hint, required } = {}) => html`<div class="field" data-field="${id}">
  <label for="${id}">${label}${required ? html` <span class="req" aria-hidden="true">*</span>` : ''}</label>
  ${control}
  ${hint ? html`<p class="hint" id="${id}-hint">${hint}</p>` : ''}
  <p class="error" id="${id}-error" hidden></p>
</div>`;

export function render() {
  const view = html`
  ${pageIntro({ label: '[ contact ]', title: 'Start a project.', intro: 'A short brief is enough.' })}
  <section class="section section--tight"><div class="container contact">
    <div class="brief" data-brief-wrap>
      <form class="form" novalidate data-form aria-labelledby="form-title">
        <h2 class="h3" id="form-title">Spatial brief</h2>
        <div class="form__row">
          ${field('name', 'Name', html`<input id="name" name="name" autocomplete="name" required aria-describedby="name-error">`, { required: true })}
          ${field('email', 'Email', html`<input id="email" name="email" type="email" autocomplete="email" required aria-describedby="email-error">`, { required: true })}
        </div>
        <div class="form__row">
          ${field('type', 'Project type', html`<select id="type" name="type" required aria-describedby="type-error"><option value="">Choose…</option>${PROJECT_TYPES.map((t) => html`<option>${t}</option>`)}</select>`, { required: true })}
          ${field('timeline', 'Timeline', html`<select id="timeline" name="timeline"><option value="">Optional</option>${TIMELINES.map((t) => html`<option>${t}</option>`)}</select>`)}
        </div>
        ${field('location', 'Site location', html`<input id="location" name="location" autocomplete="off">`, { hint: 'Town or region is fine.' })}
        ${field('message', 'About the project', html`<textarea id="message" name="message" rows="6" required aria-describedby="message-hint message-error"></textarea>`, { required: true, hint: 'Goals, size, constraints.' })}
        <button class="btn" type="submit">Prepare my brief</button>
        <p class="fine">Opens an email in your mail app. Nothing is sent automatically.</p>
      </form>
      <div class="sent" data-sent hidden tabindex="-1" role="status">
        <h2 class="h3">Your brief is ready.</h2>
        <p>Send it from your email app, or copy it.</p>
        <p class="sent__actions"><a class="btn" data-mailto href="#">Open in email app</a> <button type="button" class="btn btn--ghost" data-copy>Copy brief</button> <button type="button" class="btn btn--ghost" data-edit>Edit brief</button></p>
        <p class="fine" data-copy-status role="status"></p>
        <pre class="sent__preview" data-preview></pre>
      </div>
    </div>
    <aside class="contact__aside" aria-label="Studio details">
      ${picture(visuals.contact.art, visuals.contact.alt, 'side')}
      <h2 class="h4">Studio</h2>
      <address>${site.address.map((l) => html`${l}<br>`)}</address>
      <p><a href="mailto:${site.email}">${site.email}</a><br>${site.phone}</p>
      <p>${site.hours}</p>
      <h2 class="h4">Next</h2>
      <ol class="next">
        <li>We reply within two days.</li>
        <li>A short call or visit.</li>
        <li>A clear proposal.</li>
      </ol>
    </aside>
  </div></section>`;

  const mount = (root) => {
    const form = root.querySelector('[data-form]');
    const sent = root.querySelector('[data-sent]');
    const draft = app.loadInquiryDraft();
    if (draft) Object.entries(draft).forEach(([k, v]) => { if (form.elements[k]) form.elements[k].value = v; });

    const showErrors = (errors) => {
      form.querySelectorAll('[data-field]').forEach((f) => {
        const id = f.dataset.field, el = form.elements[id], err = f.querySelector('.error');
        const msg = errors[id];
        err.hidden = !msg; err.textContent = msg ?? '';
        if (el) el.setAttribute('aria-invalid', String(Boolean(msg)));
      });
    };

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form));
      const res = app.submitInquiry(data);
      showErrors(res.errors ?? {});
      if (!res.ok) { form.elements[Object.keys(res.errors)[0]]?.focus(); return; }
      form.hidden = true; sent.hidden = false;
      sent.querySelector('[data-mailto]').href = res.mailto;
      sent.querySelector('[data-preview]').textContent = res.body;
      sent.focus();
    });

    sent.querySelector('[data-copy]').addEventListener('click', async () => {
      const st = sent.querySelector('[data-copy-status]');
      try { await navigator.clipboard.writeText(sent.querySelector('[data-preview]').textContent); st.textContent = 'Copied to clipboard.'; }
      catch { st.textContent = 'Copy failed. Select the text below and copy it manually.'; }
    });
    sent.querySelector('[data-edit]').addEventListener('click', () => { sent.hidden = true; form.hidden = false; form.elements.name.focus(); });
  };
  return { view, mount };
}
