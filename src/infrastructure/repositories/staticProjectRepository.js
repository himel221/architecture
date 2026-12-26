/**
 * Repository adapter backed by in-memory sample data.
 * Contract (the application layer relies only on this):
 *   findAll(): Project[]    findBySlug(slug): Project | undefined
 * Swap this file for an API/CMS adapter without touching other layers.
 */
import { createProject } from '../../domain/entities/project.js';
import { rawProjects } from '../../data/content/projects.js';

export function createStaticProjectRepository(records = rawProjects) {
  const projects = records.map(createProject);
  return {
    findAll: () => projects,
    findBySlug: (slug) => projects.find((p) => p.slug === slug),
  };
}
