import { SERVICES } from '../config/routes';

// Presentation data for the service cards (home page) and service pages.
// Copy lives in the translation files under `services.<key>` (title, short
// description) and `servicePages.<key>` (page content).
const DETAILS = {
  webDev: {
    icon: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4',
    relatedProjects: ['minivod', 'minivod-mobile', 'welearngreek'],
  },
  security: {
    icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
    relatedProjects: ['secureaccess', 'bughunters', 'portfolio'],
  },
  tools: {
    icon: 'M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z',
    relatedProjects: ['bughunters', 'webflow', 'minivod-mobile'],
  },
  maintenance: {
    icon: 'M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99',
    relatedProjects: ['minivod', 'portfolio', 'welearngreek'],
  },
  performance: {
    icon: 'M13 10V3L4 14h7v7l9-11h-7z',
    relatedProjects: ['portfolio', 'webflow', 'minivod'],
  },
  consulting: {
    icon: 'M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5',
    relatedProjects: ['minivod', 'welearngreek', 'secureaccess'],
    seeAlso: 'mentorship',
  },
  // For individuals rather than businesses: shown in its own band on the home
  // page instead of the service grid, and its page lists topics instead of
  // related projects.
  mentorship: {
    icon: 'M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222',
    relatedProjects: [],
    standalone: true,
  },
};

export const services = SERVICES.map((service) => ({ ...service, ...DETAILS[service.key] }));

export const getServiceBySlug = (slug) => services.find((service) => service.slug === slug);

export const getServiceByKey = (key) => services.find((service) => service.key === key);
