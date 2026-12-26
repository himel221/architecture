/** Tiny safe templating: interpolations are escaped unless wrapped with raw(). */
const RAW = Symbol('raw');
export const raw = (s) => ({ [RAW]: true, value: String(s) });

const escapeMap = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => escapeMap[c]);

export const toHtml = (v) =>
  Array.isArray(v) ? v.map(toHtml).join('')
  : v == null || v === false ? ''
  : v[RAW] ? v.value
  : esc(v);

export const html = (strings, ...vals) =>
  raw(strings.reduce((out, s, i) => out + s + (i < vals.length ? toHtml(vals[i]) : ''), ''));

export const mount = (el, view) => { el.innerHTML = toHtml(view); };
