/** Composition root: the only place concrete adapters are wired to use cases. */
import { createUseCases } from './application/useCases.js';
import { createStaticProjectRepository } from './infrastructure/repositories/staticProjectRepository.js';
import { createMailtoInquiryGateway } from './infrastructure/inquiry/mailtoInquiryGateway.js';
import { site } from './data/content/site.js';

export const app = createUseCases({
  projects: createStaticProjectRepository(),
  inquiries: createMailtoInquiryGateway({ recipient: site.email }),
});
