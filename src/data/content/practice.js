/** Studio, expertise and process content. Fictional sample copy. */
export const expertise = [
  {
    id: 'architecture',
    title: 'Architecture',
    blurb: 'New buildings, designed from the section outward.',
    deliverables: ['Feasibility and site studies', 'Concept to technical design', 'Planning and permitting support', 'Construction-stage review'],
  },
  {
    id: 'interiors',
    title: 'Interior architecture',
    blurb: 'Interiors that belong to the building.',
    deliverables: ['Space planning', 'Bespoke joinery', 'Material and colour palettes', 'Furniture and fit-out coordination'],
  },
  {
    id: 'masterplanning',
    title: 'Masterplanning',
    blurb: 'Plans for neighbourhoods and campuses that grow well.',
    deliverables: ['Capacity and massing studies', 'Public realm strategy', 'Phasing plans', 'Design guidelines'],
  },
  {
    id: 'reuse',
    title: 'Adaptive reuse',
    blurb: 'A long second life for existing buildings.',
    deliverables: ['Condition and heritage surveys', 'Reuse feasibility', 'Conservation strategy', 'Retrofit design'],
  },
  {
    id: 'performance',
    title: 'Sustainability and performance',
    blurb: 'Passive-first design, backed by modelling.',
    deliverables: ['Daylight and thermal modelling', 'Whole-life carbon assessment', 'Material selection guidance', 'Post-occupancy review'],
  },
  {
    id: 'delivery',
    title: 'Design delivery',
    blurb: 'What is drawn is what gets built.',
    deliverables: ['Tender documentation', 'Site inspections', 'Quality control', 'Handover and aftercare'],
  },
];

export const process = [
  { n: '01', title: 'Brief', text: 'Listen, visit, test the brief.' },
  { n: '02', title: 'Concept', text: 'Sketch and section until one idea stands out.' },
  { n: '03', title: 'Develop', text: 'Coordinate structure, services and materials.' },
  { n: '04', title: 'Deliver', text: 'Stay on site through handover.' },
];

export const approach = [
  {
    id: 'place',
    label: 'Place',
    title: 'Begin with what is already there.',
    text: 'Climate, topography and neighbours shape every decision.',
  },
  {
    id: 'material',
    label: 'Material',
    title: 'Fewer materials, used honestly.',
    text: 'A small, durable palette that ages well.',
  },
  {
    id: 'time',
    label: 'Time',
    title: 'Design for the second century.',
    text: 'Buildings outlast briefs. We plan for change.',
  },
];

export const principles = [
  ['Section before style', 'Height, light and structure come before surface.'],
  ['Restraint is a skill', 'We edit until every element earns its place.'],
  ['Make it buildable', 'A drawing that cannot be built is unfinished.'],
];

export const team = [
  { name: 'Mara Ellison', role: 'Founding principal', initials: 'ME', note: 'Concept and clients.' },
  { name: 'Tomas Reyes', role: 'Principal, delivery', initials: 'TR', note: 'Technical design and delivery.' },
  { name: 'Ines Okafor', role: 'Associate, sustainability', initials: 'IO', note: 'Performance and materials.' },
  { name: 'Jonas Weber', role: 'Associate, interiors', initials: 'JW', note: 'Interiors and joinery.' },
];

export const figures = [
  { value: '14', label: 'Years of practice' },
  { value: '60+', label: 'Projects completed' },
  { value: '22', label: 'Studio members' },
  { value: '6', label: 'Disciplines under one roof' },
];

export const materials = [
  { name: 'Rammed earth', color: '#a9876a' },
  { name: 'Oak', color: '#b98e5b' },
  { name: 'Lime brick', color: '#d6c7ad' },
  { name: 'Zinc', color: '#7d8a8c' },
  { name: 'Board-marked concrete', color: '#8f8d86' },
  { name: 'Weathered steel', color: '#8a4a2b' },
];

export const quote = {
  text: 'They asked better questions, and the building shows it.',
  by: 'Sample client, Courtyard House',
};

/** Illustration recipes for pages beyond the project cards (generated drawings, see artwork.js). */
export const visuals = {
  studio: { art: { kind: 'court', tone: 'sage', seed: 5 }, alt: 'Illustration of two timber wings around a planted courtyard.' },
  contact: { art: { kind: 'pavilion', tone: 'mist', seed: 9 }, alt: 'Illustration of a glazed pavilion under a thin roof plate.' },
  approach: {
    place: { art: { kind: 'terraces', tone: 'sage', seed: 14 }, alt: 'Illustration of stepped terraces following a sloping site.' },
    material: { art: { kind: 'saw', tone: 'clay', seed: 27 }, alt: 'Illustration of a sawtooth-roofed building in a restrained palette.' },
    time: { art: { kind: 'arcade', tone: 'dusk', seed: 33 }, alt: 'Illustration of a long arcade built to last.' },
  },
  expertise: {
    architecture: { kind: 'tower', tone: 'dusk', seed: 41 },
    interiors: { kind: 'pavilion', tone: 'clay', seed: 52 },
    masterplanning: { kind: 'terraces', tone: 'mist', seed: 63 },
    reuse: { kind: 'saw', tone: 'mist', seed: 74 },
    performance: { kind: 'court', tone: 'sage', seed: 85 },
    delivery: { kind: 'arcade', tone: 'night', seed: 96 },
  },
};
