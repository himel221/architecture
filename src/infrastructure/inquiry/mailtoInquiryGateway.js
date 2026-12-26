/**
 * Inquiry gateway adapter. This sample has no backend, so a brief is
 * composed into a mailto: link the visitor sends from their own mail app,
 * and a copy is kept in localStorage so the form survives a reload.
 * Contract: send(inquiry) -> { mailto, body }   saveDraft / loadDraft / clearDraft
 */
const KEY = 'oriel-marrow:inquiry-draft';

export function createMailtoInquiryGateway({ recipient, storage = globalThis.localStorage }) {
  const safe = (fn, fallback) => {
    try { return fn(); } catch { return fallback; }
  };
  return {
    send(i) {
      const body = [
        `Name: ${i.name}`,
        `Email: ${i.email}`,
        `Project type: ${i.type}`,
        `Location: ${i.location || 'Not given'}`,
        `Timeline: ${i.timeline || 'Not given'}`,
        '',
        i.message,
      ].join('\n');
      const subject = `Project inquiry: ${i.type}`;
      const mailto = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      return { mailto, body };
    },
    saveDraft: (d) => safe(() => storage.setItem(KEY, JSON.stringify(d))),
    loadDraft: () => safe(() => JSON.parse(storage.getItem(KEY) ?? 'null'), null),
    clearDraft: () => safe(() => storage.removeItem(KEY)),
  };
}
