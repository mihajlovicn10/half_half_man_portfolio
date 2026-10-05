import { Suspense, lazy, useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Layout from './components/layout/Layout';
import { NotFound, routes } from './routes';
import { initGA, trackPageView } from './utils/analytics';
import { onConsentChange } from './utils/consent';
import ErrorBoundary from './components/common/ErrorBoundary';
import PageLoader from './components/common/PageLoader';
import './App.css'

// Appears after 10 seconds, so its code can arrive after the page.
const Chatbot = lazy(() => import('./components/Chatbot'));

// Scroll to the #hash target (e.g. /#services, /contact#schedule) or to the
// top on every navigation. Arriving from another page jumps instantly once the
// target has rendered (its chunk may still be loading); same-page section
// links scroll smoothly.
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  const previousPathname = useRef(pathname);

  useEffect(() => {
    const isNewPage = previousPathname.current !== pathname;
    previousPathname.current = pathname;

    if (!hash) {
      window.scrollTo(0, 0);
      return undefined;
    }
    if (isNewPage) window.scrollTo(0, 0);

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let attempts = 0;
    let timer;
    const scrollToTarget = () => {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target) {
        target.scrollIntoView({ behavior: isNewPage || reduceMotion ? 'auto' : 'smooth' });
      } else if (attempts++ < 20) {
        timer = setTimeout(scrollToTarget, 100);
      }
    };
    timer = setTimeout(scrollToTarget, isNewPage ? 150 : 0);
    return () => clearTimeout(timer);
  }, [pathname, hash]);

  return null;
};

const AnalyticsTracker = () => {
  const location = useLocation();
  const pagePath = location.pathname + location.search;

  useEffect(() => {
    // Only actually sends if user consented (see utils/analytics + consent).
    initGA();
    trackPageView(pagePath);
  }, [pagePath]);

  // First visit: consent happens after mount — send pageview once analytics is granted.
  useEffect(() => {
    return onConsentChange((consent) => {
      if (!consent?.analytics) return;
      initGA();
      trackPageView(pagePath);
    });
  }, [pagePath]);

  return null;
};

const App = () => {
  return (
    <HelmetProvider>
      <Router>
        <ScrollToTop />
        <AnalyticsTracker />
        <ErrorBoundary>
          <div className="relative min-h-screen">
            <Layout>
              {/* Only shown when navigating to a page whose chunk hasn't
                  loaded yet; the first page is preloaded in main.jsx. */}
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  {routes.map(({ path, Page }) => (
                    <Route key={path} path={path} element={<Page />} />
                  ))}
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </Layout>
            <Suspense fallback={null}>
              <Chatbot />
            </Suspense>
          </div>
        </ErrorBoundary>
      </Router>
    </HelmetProvider>
  );
};

export default App;
