export const COMPANY = {
  name: 'Vaayu Rail and Civil Engineering Consultants',
  domain: 'vaayuconsultants.com',
  brochure: '/vaayu-consultants-brochure.pdf',
  founder: 'Tharaka Devi Vara Prasad Doppasani',
  founderLinkedIn: 'https://www.linkedin.com/in/tharak-yadav-doppasani-223961150/',
  address: 'PL No 632, Vasanth Nagar, Kukatpally, Hyderabad, Telangana – 500085, India',
  phone: '+91 7672010608',
  email: 'Vaayurailcivilenggconsultants@gmail.com',
  profile: '/vaayu-company-profile.pdf',
};

export const AMARAVATI = {
  location: 'Amaravati Capital City, Andhra Pradesh',
  title: 'Integrated infrastructure and utility design',
  summary: 'The project spans approximately 36 km of roads and adjoining utility corridors. The proposed work brings together planning, engineering and detailed design so that pipes, cables and drainage systems fit within the road cross-section.',
  scope: [
    'Water supply network design',
    'Underground sewerage network design',
    'Stormwater drainage system design',
    'Roadside utility corridor planning',
    'Electrical distribution network design',
    'Street lighting system design',
    'Telecom and optical fibre cable (OFC) duct network design',
    'Utility crossings and chambers',
    'Road cross-sections and utility coordination',
    'Bill of quantities (BOQ), detailed cost estimates and technical specifications',
    'Construction drawings and good for construction (GFC) drawings',
    'Multidisciplinary design coordination and clash detection',
  ],
};

export const DESIGN_SERVICES = [
  {
    id: 'buildings',
    title: 'Building Design',
    subtitle: 'Architecture & structures',
    heading: 'Architecture & Building Design',
    summary: 'We develop floor plans, elevations and structural layouts for residential and commercial buildings.',
    scope: [
      'Compare site layouts, entrances and circulation routes',
      'Prepare architectural floor plans, elevations and sections',
      'Coordinate foundations, columns and beams with building services',
    ],
    start: 'Share the plot dimensions, intended use, number of floors and any site survey or sketches you have.',
    sector: {
      name: 'Buildings',
      image: '/images/sector-buildings.webp',
      imageAlt: 'An illuminated glass building with a diagonal structural frame beside a reflecting pool',
      description: 'We turn your plot dimensions and space requirements into floor plans and elevations. We then align columns, beams and service routes with the layout of each floor.',
    },
  },
  {
    id: 'water',
    title: 'Water Resources',
    subtitle: 'Hydraulic structures',
    heading: 'Water Resources & Hydraulic Structures',
    summary: 'We plan stormwater drainage, water storage and structures that carry water through or across a site.',
    scope: [
      'Assess catchment areas, runoff and existing drainage routes',
      'Design stormwater drains, open channels and culverts',
      'Prepare layouts and structural drawings for water tanks and rainwater harvesting systems',
    ],
    start: 'Share the site location, available ground levels, existing drains and any flooding or water storage concerns.',
    sector: {
      name: 'Water Resources',
      image: '/images/sector-water.webp',
      imageAlt: 'A mountain reservoir and a concrete dam with water flowing down a spillway',
      description: 'We study how rainfall moves across a site to identify where water collects. That guides the layout of drains, channels, culverts and rainwater storage systems.',
    },
  },
];

interface Service {
  id: string;
  title: string;
  heading?: string;
  subtitle: string;
  summary: string;
  scope: string[];
  start: string;
}

export const SERVICES: Service[] = [
  {
    id: 'railway',
    title: 'Railway Engineering',
    subtitle: 'Railway infrastructure',
    summary: 'We help plan railway alignments and design the civil works around tracks and crossings.',
    scope: [
      'Compare route options against site constraints',
      'Develop track alignment plans and longitudinal sections',
      'Coordinate railway layouts with roads, bridges and drainage',
    ],
    start: 'Share the proposed route, available survey information and any existing railway plans.',
  },
  {
    id: 'civil',
    title: 'Civil Engineering',
    subtitle: 'Bridges and highways',
    summary: 'We design bridges, approaches and highway layouts around terrain, existing structures and access needs.',
    scope: [
      'Develop road layouts, levels and typical cross-sections',
      'Prepare bridge layouts and structural design drawings',
      'Coordinate approaches, drainage and connections to existing roads',
    ],
    start: 'Tell us where the site is, what needs to cross it and which drawings or surveys are available.',
  },
  ...DESIGN_SERVICES,
  {
    id: 'planning',
    title: 'Design & Planning',
    subtitle: 'Surveys and detailed designs',
    summary: 'We use survey data to compare design options and prepare detailed project reports (DPRs), drawings and models.',
    scope: [
      'Identify survey requirements and review available site data',
      'Document design options, assumptions and indicative quantities in a DPR',
      'Coordinate drawings using building information modelling (BIM)',
    ],
    start: 'Share your project brief, site plans and the decision the report or model needs to support.',
  },
  {
    id: 'advisory',
    title: 'Project Consultancy',
    subtitle: 'Technical advisory',
    summary: 'We provide technical advice and independent engineering reviews to help clients resolve design questions.',
    scope: [
      'Review drawings and calculations against the project brief',
      'Record technical observations and questions for the design team',
      'Evaluate revisions and identify items that need further review',
    ],
    start: 'Send a short description of the design question, the current project stage and the review deadline.',
  },
];

export const SECTORS = [
  {
    id: 'railways',
    name: 'Railways',
    heading: 'Railway infrastructure',
    image: '/images/sector-railway.webp',
    imageAlt: 'Passenger train on an elevated urban railway',
    description: 'A railway alignment has to work with the terrain, existing tracks and the roads it crosses. We help clients assess these constraints before they commit to a route.',
    capabilities: [
      'Railway alignment and profile planning',
      'Civil design for railway crossings and approaches',
      'Survey inputs, drawings and detailed project reports',
    ],
  },
  {
    id: 'bridges',
    name: 'Bridges',
    heading: 'Bridges and crossings',
    image: '/images/sector-bridges.webp',
    imageAlt: 'Bridge spanning a wooded river valley',
    description: 'The best location for a crossing depends on what passes above and below it. We consider the required clearances, approach levels and site conditions together.',
    capabilities: [
      'Bridge layout and span options',
      'Structural design and detailing for bridges and rail overbridges',
      'Independent review of drawings and calculations',
    ],
  },
  {
    id: 'highways',
    name: 'Highways',
    heading: 'Roads and highways',
    image: '/images/sector-highway.webp',
    imageAlt: 'A divided highway curving across rolling countryside',
    description: 'A road design needs to account for local access, drainage and changing ground levels. We compare route options and develop the selected layout in detail.',
    capabilities: [
      'Road alignment and junction planning',
      'Longitudinal profiles and cross-sections',
      'Detailed project reports and technical design reviews',
    ],
  },
  ...DESIGN_SERVICES.map(({ id, heading, sector, scope }) => ({
    ...sector,
    id,
    heading,
    capabilities: scope,
  })),
];

export const COMMITMENTS = [
  {
    title: 'Direct involvement',
    detail: 'You can discuss the brief and key design decisions directly with the engineer reviewing your project.',
  },
  {
    title: 'Personalised attention',
    detail: 'We tailor the scope to your site, budget and the decision you need to make.',
  },
  {
    title: 'Technical integrity',
    detail: 'We document assumptions, check the applicable standards and flag gaps in the available data.',
  },
  {
    title: 'Transparent communication',
    detail: 'We agree on drawings, reports and timelines up front and explain the impact of changes.',
  },
  {
    title: 'Long-term partnerships',
    detail: 'We aim to stay involved as designs evolve and new questions arise on site.',
  },
];
