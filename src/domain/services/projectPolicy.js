/** Domain services: pure functions over Project entities. */

export const filterBySector = (projects, sector) =>
  !sector || sector === 'All' ? projects : projects.filter((p) => p.sector === sector);

export const featured = (projects) => projects.filter((p) => p.featured);

export function countBySector(projects) {
  return projects.reduce((acc, p) => ({ ...acc, [p.sector]: (acc[p.sector] ?? 0) + 1 }), {});
}

/** Same-sector first, then nearest in year; never the project itself. */
export function related(project, projects, limit = 3) {
  return projects
    .filter((p) => p.slug !== project.slug)
    .map((p) => ({ p, score: (p.sector === project.sector ? 10 : 0) - Math.abs(p.year - project.year) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.p);
}

export function neighbours(project, projects) {
  const i = projects.findIndex((p) => p.slug === project.slug);
  return {
    prev: projects[(i - 1 + projects.length) % projects.length],
    next: projects[(i + 1) % projects.length],
  };
}
