import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Layout from './components/layout/Layout';
import { NotFound, routes } from './routes';
import { initGA, trackPageView } from './utils/analytics';
import { onConsentChange } from './utils/consent';
import ErrorBoundary from './components/common/ErrorBoundary';
import './App.css'

// Appears after 10 seconds, so its code can arrive after the page.
const Chatbot = lazy(() => import('./components/Chatbot'));

// ScrollToTop component to handle scroll behavior
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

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
              <Suspense fallback={<div className="min-h-screen" />}>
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
