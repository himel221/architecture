# Oriel Marrow Architects — sample website

A fictional architecture-studio site. All firm, project, people and figure content is invented sample content; photographs are freely licensed stock images from Wikimedia Commons (see credits.html), not work by the fictional studio.

## Run
    node server.mjs        # http://localhost:5173  (PORT=8080 node server.mjs to change)
Any static server works (ES modules need http://, not file://). No build step, no dependencies.

## Architecture (dependencies point inward)
    src/domain/          entities + pure rules (Project, Inquiry, projectPolicy)
    src/application/     use cases; depend only on domain + injected ports
    src/infrastructure/  adapters: project repository, mailto inquiry gateway, URL helpers
    src/data/content/    sample content (swap for a CMS adapter)
    src/presentation/    html helper, components, pages, behaviours (menu, tabs, reveal)
    src/composition.js   composition root wiring adapters to use cases
    src/styles/          tokens -> base -> layout -> components -> pages
Pages: index, projects, project?slug=, studio, expertise, contact.
