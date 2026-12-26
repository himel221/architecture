/** Thin wrappers over the URL so pages don't touch window.location directly. */
export const getParam = (name) => new URLSearchParams(location.search).get(name);

export function setParam(name, value) {
  const url = new URL(location.href);
  if (value) url.searchParams.set(name, value);
  else url.searchParams.delete(name);
  history.replaceState(null, '', url);
}
