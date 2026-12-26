/**
 * Domain entity: Project.
 * Pure data + validation. No DOM, no storage, no framework.
 */
export const SECTORS = Object.freeze([
  'Residential',
  'Cultural',
  'Civic',
  'Workplace',
  'Hospitality',
  'Education',
]);

const REQUIRED = ['slug', 'title', 'provocation', 'sector', 'year', 'location', 'summary', 'art'];

/** @param {object} raw */
export function createProject(raw) {
  const missing = REQUIRED.filter((k) => raw[k] === undefined || raw[k] === '');
  if (missing.length) throw new Error(`Project "${raw.slug ?? '?'}" is missing: ${missing.join(', ')}`);
  if (!SECTORS.includes(raw.sector)) throw new Error(`Unknown sector "${raw.sector}"`);
  return Object.freeze({
    narrative: [],
    moves: [],
    scope: [],
    ...raw,
  });
}
