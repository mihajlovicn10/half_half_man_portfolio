import { matchPath } from 'react-router-dom';
import { lazyPage } from './utils/lazyPage';

// Each page is its own chunk. Keep in sync with src/config/routes.js (the list
// of URLs the prerender step and the Worker know about).
export const NotFound = lazyPage(() => import('./pages/NotFound'));

export const routes = [
  { path: '/', Page: lazyPage(() => import('./pages/Home')) },
  { path: '/services/:slug', Page: lazyPage(() => import('./pages/ServiceDetail')) },
  { path: '/tech-stack', Page: lazyPage(() => import('./pages/TechStack')) },
  { path: '/tech-stack/:category', Page: lazyPage(() => import('./pages/TechStackDetail')) },
  { path: '/projects', Page: lazyPage(() => import('./pages/Projects')) },
  { path: '/projects/:slug', Page: lazyPage(() => import('./pages/ProjectDetail')) },
  { path: '/coming-soon/:platform', Page: lazyPage(() => import('./pages/ComingSoon')) },
  { path: '/blog', Page: lazyPage(() => import('./pages/Blog')) },
  { path: '/blog/:slug', Page: lazyPage(() => import('./pages/BlogPost')) },
  { path: '/contact', Page: lazyPage(() => import('./pages/Contact')) },
  { path: '/faq', Page: lazyPage(() => import('./pages/Faq')) },
  { path: '/thank-you', Page: lazyPage(() => import('./pages/ThankYou')) },
  { path: '/privacy-policy', Page: lazyPage(() => import('./pages/PrivacyPolicy')) },
];

export const preloadRoute = (pathname) => {
  const route = routes.find(({ path }) => matchPath(path, pathname));
  return (route?.Page ?? NotFound).preload();
};

// Fetch the remaining pages once the browser is idle, so later navigation is
// instant without delaying the first page.
export const preloadAllRoutesWhenIdle = () => {
  const schedule = window.requestIdleCallback ?? ((callback) => setTimeout(callback, 2000));
  schedule(() => {
    routes.forEach(({ Page }) => Page.preload());
    NotFound.preload();
  });
};
