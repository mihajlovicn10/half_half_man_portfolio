// Every URL the app serves. Shared by the prerender/sitemap build step and the
// Cloudflare Worker, which returns a real 404 for anything not listed here.
// Keep in sync with the <Route>s in App.jsx and the slugs in the page data.

export const PROJECT_SLUGS = [
  'minivod',
  'minivod-mobile',
  'portfolio',
  'welearngreek',
  'secureaccess',
  'bughunters',
  'webflow',
];

export const TECH_STACK_SLUGS = [
  'code-engineering',
  'nocode-solutions',
  'cybersecurity-practices',
  'optimization-maintenance',
];

// One page per service at /services/<slug>; `key` is the translation key under
// `services` and `servicePages`.
export const SERVICES = [
  { key: 'webDev', slug: 'web-mobile-development' },
  { key: 'security', slug: 'cybersecurity' },
  { key: 'tools', slug: 'tooling-automation' },
  { key: 'maintenance', slug: 'maintenance-support' },
  { key: 'performance', slug: 'performance-optimization' },
  { key: 'consulting', slug: 'technical-consulting' },
  { key: 'mentorship', slug: 'mentorship-coaching' },
];

// Indexable pages (also listed in the sitemap).
export const INDEXABLE_ROUTES = [
  '/',
  ...SERVICES.map(({ slug }) => `/services/${slug}`),
  '/projects',
  ...PROJECT_SLUGS.map((slug) => `/projects/${slug}`),
  '/tech-stack',
  ...TECH_STACK_SLUGS.map((slug) => `/tech-stack/${slug}`),
  '/blog',
  '/contact',
  '/faq',
  '/privacy-policy',
];

// Valid but noindex pages: prerendered, never in the sitemap.
export const NOINDEX_ROUTES = ['/coming-soon/app-store', '/coming-soon/google-play', '/thank-you'];

// Blog posts come from Sanity, so new posts may appear before the next build.
// Any /blog/<slug> is therefore served by the SPA, which shows a noindex
// "not found" page when the slug doesn't exist.
const BLOG_POST_PATTERN = /^\/blog\/[a-z0-9-]+$/;

export const isKnownRoute = (pathname) =>
  INDEXABLE_ROUTES.includes(pathname) ||
  NOINDEX_ROUTES.includes(pathname) ||
  BLOG_POST_PATTERN.test(pathname);
