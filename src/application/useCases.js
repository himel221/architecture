/**
 * Application layer: use cases orchestrate domain rules over ports.
 * Receives its dependencies (repositories, gateways) by injection.
 */
import { SECTORS } from '../domain/entities/project.js';
import { validateInquiry } from '../domain/entities/inquiry.js';
import { filterBySector, featured, countBySector, related, neighbours } from '../domain/services/projectPolicy.js';

export function createUseCases({ projects, inquiries }) {
  return {
    listProjects({ sector } = {}) {
      const all = projects.findAll();
      return {
        items: filterBySector(all, sector),
        sectors: ['All', ...SECTORS.filter((s) => countBySector(all)[s])],
        counts: { All: all.length, ...countBySector(all) },
      };
    },

    getHomeProjects() {
      const all = projects.findAll();
      return { featured: featured(all), all };
    },

    getProjectDetail(slug) {
      const project = projects.findBySlug(slug);
      if (!project) return null;
      const all = projects.findAll();
      return { project, related: related(project, all), ...neighbours(project, all) };
    },

    submitInquiry(input) {
      const errors = validateInquiry(input);
      if (Object.keys(errors).length) return { ok: false, errors };
      inquiries.saveDraft(input);
      return { ok: true, ...inquiries.send(input) };
    },

    loadInquiryDraft: () => inquiries.loadDraft(),
    clearInquiryDraft: () => inquiries.clearDraft(),
  };
}
