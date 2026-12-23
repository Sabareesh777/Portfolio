export const PROJECTS = [
  {
    slug: 'sri-bhoomi-organics',
    index: '01',
    title: 'Sri Bhoomi Organics',
    altTitle: '',
    category: 'Full-Stack E-Commerce',
    year: '',
    role: 'Full-Stack Developer',
    client: 'Sri Bhoomi Organics',
    shortDescription:
      'MERN-stack e-commerce web application with a React storefront and admin interface, Node.js and Express API, MongoDB Atlas, and Cloudinary media storage.',
    introduction:
      'An end-to-end e-commerce build designed around natural organic products, pairing a customer-facing storefront with a dedicated admin workflow for catalog and media management.',
    overview:
      'Sri Bhoomi Organics is a MERN-stack e-commerce project built to support online product discovery, shopping workflows, and administrative catalog operations from a single cohesive architecture.',
    objective:
      'Provide a clean, responsive browsing and shopping experience for customers while giving store administrators a straightforward interface to manage products and production media assets.',
    contribution:
      'Designed and implemented the React storefront and admin interface, built the Node.js and Express backend API routes, structured MongoDB Atlas data models, and integrated Cloudinary for production image storage.',
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB Atlas', 'Cloudinary'],
    features: [
      'Customer product catalog browsing with category organization and responsive layouts.',
      'Shopping flow supporting item selection, cart state management, and order preparation.',
      'Dedicated admin interface for managing product listings and store inventory.',
      'Production image upload and delivery pipeline backed by Cloudinary.',
    ],
    decisions: [
      {
        title: 'Dedicated Admin Interface Alongside Storefront',
        detail:
          'Separated customer shopping views from administrative catalog controls while sharing consistent component patterns and API contracts.',
      },
      {
        title: 'External Media Storage with Cloudinary',
        detail:
          'Offloaded product photography to Cloudinary instead of storing binary blobs in MongoDB, keeping database documents lightweight and image URLs consistent across environments.',
      },
    ],
    challenges: [
      {
        challenge: 'Keeping product media synchronized during catalog updates',
        solution:
          'Connected the admin product form directly to the Express upload route and Cloudinary asset responses so image URLs are validated and persisted cleanly with each MongoDB record.',
      },
      {
        challenge: 'Coordinating storefront and admin state cleanly',
        solution:
          'Structured predictable REST endpoints in Express so storefront reads and admin mutations follow a single source of truth in MongoDB Atlas.',
      },
    ],
    coverImage: '/images/projects/sri-bhoomi-organics/01.jpeg',
    galleryImages: [
      {
        src: '/images/projects/sri-bhoomi-organics/01.jpeg',
        alt: 'Illustrative storefront overview plate for Sri Bhoomi Organics',
        caption: 'Storefront catalog and organic product browsing overview (illustrative placeholder).',
        isPlaceholder: true,
      },
      {
        src: '/images/projects/sri-bhoomi-organics/02.jpeg',
        alt: 'Illustrative MERN architecture diagram for Sri Bhoomi Organics',
        caption: 'MERN architecture connecting React, Express, MongoDB Atlas, and Cloudinary (illustrative placeholder).',
        isPlaceholder: true,
      },
      {
        src: '/images/projects/sri-bhoomi-organics/03.jpeg',
        alt: 'Illustrative admin inventory workflow plate for Sri Bhoomi Organics',
        caption: 'Admin catalog and media upload workflow study (illustrative placeholder).',
        isPlaceholder: true,
      },
    ],
    liveUrl: '',
    githubUrl: '',
    statusNote: 'Illustrative sample plates shown; actual application screenshots can be substituted directly in project data.',
    placeholderTone: 'plum',
  },
  {
    slug: 'f6-gym',
    index: '02',
    title: 'F6 Gym',
    altTitle: 'F6 Fitness Studio',
    category: 'Web Application',
    year: '',
    role: 'Full-Stack Web Developer',
    client: 'F6 Fitness Studio',
    shortDescription:
      'Fitness studio website built with Next.js, React, and TypeScript, featuring membership and gallery administration alongside Fitness Hub tools.',
    introduction:
      'A web platform for F6 Fitness Studio combining studio information, member-oriented Fitness Hub utilities, and administrative controls for memberships and studio galleries.',
    overview:
      'F6 Gym (F6 Fitness Studio) is built with Next.js, React, and TypeScript to present studio details clearly to visitors while equipping staff with practical membership and media administration workflows.',
    objective:
      'Unify public studio presentation, interactive Fitness Hub utilities, and day-to-day membership and gallery administration inside a fast, type-safe web application.',
    contribution:
      'Implemented the frontend pages and interactive components in Next.js, React, and TypeScript, including studio information views, Fitness Hub tools, and administrative workflows for memberships and gallery updates.',
    technologies: ['Next.js', 'React', 'TypeScript'],
    features: [
      'Public studio presentation covering gym information, programs, and visual media.',
      'Membership management workflows for organizing member records and plans.',
      'Gallery administration allowing studio photos and updates to be maintained.',
      'Integrated Fitness Hub tools tailored to gym visitors and members.',
    ],
    decisions: [
      {
        title: 'Type-Safe Models with TypeScript',
        detail:
          'Used TypeScript across components and administrative forms to catch payload mismatches early between membership views, Fitness Hub utilities, and data handlers.',
      },
      {
        title: 'Unified Studio & Admin Architecture in Next.js',
        detail:
          'Structured public studio routes alongside administrative sections within one Next.js codebase for consistent navigation and shared UI primitives.',
      },
    ],
    challenges: [
      {
        challenge: 'Balancing promotional studio presentation with practical admin utilities',
        solution:
          'Kept public-facing studio sections focused on clear hierarchy and photography while isolating membership and gallery administration into structured management views.',
      },
    ],
    coverImage: '/images/projects/f6-gym/01.jpeg',
    galleryImages: [
      {
        src: '/images/projects/f6-gym/01.jpeg',
        alt: 'Illustrative studio showcase plate for F6 Gym',
        caption: 'F6 Gym studio showcase and public landing overview (illustrative placeholder).',
        isPlaceholder: true,
      },
      {
        src: '/images/projects/f6-gym/02.jpeg',
        alt: 'Illustrative membership and gallery administration plate for F6 Gym',
        caption: 'Membership and gallery administration workspace study (illustrative placeholder).',
        isPlaceholder: true,
      },
      {
        src: '/images/projects/f6-gym/03.jpeg',
        alt: 'Illustrative Fitness Hub tools plate for F6 Gym',
        caption: 'Fitness Hub interactive utilities overview (illustrative placeholder).',
        isPlaceholder: true,
      },
    ],
    liveUrl: '',
    githubUrl: '',
    statusNote: 'Illustrative sample plates shown; actual application screenshots can be substituted directly in project data.',
    placeholderTone: 'ember',
  },
  {
    slug: 'sign-language-recognition-glove',
    index: '03',
    title: 'Sign Language Recognition Glove',
    altTitle: '',
    category: 'Concept / Assistive Tech',
    year: '',
    role: 'Project Concept',
    client: '',
    shortDescription:
      'Provisional portfolio entry exploring a wearable sign-language recognition concept. Verified hardware details and results will be added once confirmed.',
    introduction:
      'An early-stage assistive technology concept listed in the portfolio archive. Technical specifications and implementation details are intentionally held provisional pending confirmation.',
    overview:
      'Sign Language Recognition Glove is documented as a concept entry exploring how wearable gesture capture could bridge sign-language communication.',
    objective:
      'Explore accessible gesture-to-text or speech translation workflows while keeping scope, hardware choices, and evaluation criteria provisional until finalized.',
    contribution: '',
    technologies: [],
    features: [],
    decisions: [],
    challenges: [],
    coverImage: '/images/projects/sign-language-recognition-glove/01.jpg',
    galleryImages: [
      {
        src: '/images/projects/sign-language-recognition-glove/01.jpg',
        alt: 'Illustrative concept plate for Sign Language Recognition Glove',
        caption: 'Concept archive overview (illustrative placeholder — details pending).',
        isPlaceholder: true,
      },
      {
        src: '/images/projects/sign-language-recognition-glove/02.jpg',
        alt: 'Illustrative gesture mapping study plate',
        caption: 'Provisional gesture capture study (illustrative placeholder).',
        isPlaceholder: true,
      },
      {
        src: '/images/projects/sign-language-recognition-glove/03.jpg',
        alt: 'Illustrative translation workflow plate',
        caption: 'Provisional translation flow study (illustrative placeholder).',
        isPlaceholder: true,
      },
    ],
    liveUrl: '',
    githubUrl: '',
    statusNote: 'Provisional entry — hardware specifications, technologies, and implementation status will be updated once confirmed.',
    placeholderTone: 'slate',
  },
  {
    slug: 'anomalies-detection',
    index: '04',
    title: 'Anomalies Detection',
    altTitle: '',
    category: 'Concept / Data Systems',
    year: '',
    role: 'Project Entry',
    client: '',
    shortDescription:
      'Provisional portfolio entry centered on identifying irregular patterns in data streams. Verified methodology and implementation notes are pending confirmation.',
    introduction:
      'An archive entry reserved for anomaly detection work. Dataset details, algorithms, and evaluation outcomes remain intentionally omitted until verified.',
    overview:
      'Anomalies Detection is included as a structured case-study entry documenting work around spotting unexpected deviations from baseline behaviour.',
    objective:
      'Outline a clear, inspectable workflow for reviewing irregular events and system signals without overstating unverified metrics or deployment claims.',
    contribution: '',
    technologies: [],
    features: [],
    decisions: [],
    challenges: [],
    coverImage: '/images/projects/anomalies-detection/01.jpg',
    galleryImages: [
      {
        src: '/images/projects/anomalies-detection/01.jpg',
        alt: 'Illustrative concept plate for Anomalies Detection',
        caption: 'Archive overview plate (illustrative placeholder — details pending).',
        isPlaceholder: true,
      },
      {
        src: '/images/projects/anomalies-detection/02.jpg',
        alt: 'Illustrative signal baseline monitoring plate',
        caption: 'Signal baseline monitoring study (illustrative placeholder).',
        isPlaceholder: true,
      },
      {
        src: '/images/projects/anomalies-detection/03.jpg',
        alt: 'Illustrative pattern review plate',
        caption: 'Pattern deviation review study (illustrative placeholder).',
        isPlaceholder: true,
      },
    ],
    liveUrl: '',
    githubUrl: '',
    statusNote: 'Provisional entry — algorithms, datasets, and project links will be added once confirmed.',
    placeholderTone: 'violet',
  },
  {
    slug: 'emergency-ventilator',
    index: '05',
    title: 'Emergency Ventilator',
    altTitle: '',
    category: 'Concept / Healthcare Engineering',
    year: '',
    role: 'Project Entry',
    client: '',
    shortDescription:
      'Provisional portfolio entry exploring emergency respiratory support engineering. Verified specifications and documentation are pending confirmation.',
    introduction:
      'An archive entry reserved for an emergency ventilator engineering study. Hardware specifications, testing, and clinical claims are intentionally omitted until verified.',
    overview:
      'Emergency Ventilator is structured as a provisional case-study entry for documenting low-resource healthcare engineering exploration.',
    objective:
      'Maintain a transparent, editable record of the project concept without introducing unverified medical validation or performance claims.',
    contribution: '',
    technologies: [],
    features: [],
    decisions: [],
    challenges: [],
    coverImage: '/images/projects/emergency-ventilator/01.jpg',
    galleryImages: [
      {
        src: '/images/projects/emergency-ventilator/01.jpg',
        alt: 'Illustrative concept plate for Emergency Ventilator',
        caption: 'Archive overview plate (illustrative placeholder — details pending).',
        isPlaceholder: true,
      },
      {
        src: '/images/projects/emergency-ventilator/02.jpg',
        alt: 'Illustrative system study plate for Emergency Ventilator',
        caption: 'Provisional system study (illustrative placeholder).',
        isPlaceholder: true,
      },
      {
        src: '/images/projects/emergency-ventilator/03.jpg',
        alt: 'Illustrative hardware overview plate for Emergency Ventilator',
        caption: 'Provisional hardware overview (illustrative placeholder).',
        isPlaceholder: true,
      },
    ],
    liveUrl: '',
    githubUrl: '',
    statusNote: 'Provisional entry — hardware specifications and project details will be added once confirmed.',
    placeholderTone: 'stone',
  },
]

const SLUG_ALIASES = {
  'sign-language-glove': 'sign-language-recognition-glove',
}

export function getProjectBySlug(slug) {
  const canonical = SLUG_ALIASES[slug] ?? slug
  return PROJECTS.find((project) => project.slug === canonical) ?? null
}
