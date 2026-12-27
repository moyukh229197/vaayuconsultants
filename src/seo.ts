import { COMPANY } from './data/consultancyData';

export const origin = `https://${COMPANY.domain}`;
export const pages = {
  '/': {
    title: 'Rail & Civil Engineering Consultants in Hyderabad | Vaayu',
    description: 'Vaayu Rail and Civil Engineering Consultants plans and designs railways, bridges, highways, buildings and water infrastructure from Hyderabad, India.',
    image: 'rail-viaduct',
  },
  '/about': {
    title: 'About Vaayu Rail and Civil Engineering Consultants',
    description: 'Meet Tharaka Devi Vara Prasad Doppasani, Vaayu’s proprietor and principal consultant, and explore his structural engineering and railway design experience.',
    image: 'sector-highway',
  },
  '/services': {
    title: 'Engineering Design & Consulting Services | Vaayu Consultants',
    description: 'Explore Vaayu’s feasibility studies, surveys, detailed design and independent engineering reviews for railways, civil works, buildings and water projects.',
    image: 'bim-digital',
  },
  '/sectors': {
    title: 'Rail, Roads, Bridges, Buildings & Water | Vaayu Consultants',
    description: 'See how Vaayu supports railway infrastructure, bridges, highway corridors, architecture, structural design, drainage and water resource projects.',
    image: 'sector-bridges',
  },
  '/projects': {
    title: 'Amaravati Road Network & Utility Design | Vaayu Consultants',
    description: 'Explore the proposed utility design scope for 36 km of roads in Amaravati Capital City, Andhra Pradesh, including water, sewerage, drainage, power and telecom.',
    image: 'bim-digital',
  },
  '/careers': {
    title: 'Civil Engineering Careers in Hyderabad | Vaayu Consultants',
    description: 'Introduce yourself to Vaayu Consultants for future opportunities in railway, bridge and highway engineering. Share your experience and CV with the Hyderabad team.',
    image: 'sector-railway',
  },
  '/contact': {
    title: 'Contact Vaayu Consultants | Kukatpally, Hyderabad',
    description: 'Contact Vaayu Rail and Civil Engineering Consultants in Kukatpally, Hyderabad. Call +91 7672010608 or send your project details for an engineering consultation.',
    image: 'sector-railway',
  },
};

export function pageMetadata(path: string) {
  const route = Object.hasOwn(pages, path) ? path as keyof typeof pages : '/';
  const { title, description, image } = pages[route];
  const url = origin + route;
  return {
    title, description, url,
    openGraph: {
      'og:title': title,
      'og:description': description,
      'og:url': url,
      'og:image': `${origin}/images/${image}.webp`,
    },
  };
}
