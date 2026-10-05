import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import TechStack from './pages/TechStack';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Contact from './pages/Contact';
import Faq from './pages/Faq';
import PrivacyPolicy from './pages/PrivacyPolicy';
import { initGA, trackPageView } from './utils/analytics';
import { onConsentChange } from './utils/consent';
import TechStackDetail from './pages/TechStackDetail';
import NotFound from './pages/NotFound';
import ComingSoon from './pages/ComingSoon';
import Chatbot from './components/Chatbot';
import ErrorBoundary from './components/common/ErrorBoundary';
import './App.css'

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
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/tech-stack" element={<TechStack />} />
                <Route path="/tech-stack/:category" element={<TechStackDetail />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/projects/:slug" element={<ProjectDetail />} />
                <Route path="/coming-soon/:platform" element={<ComingSoon />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/:slug" element={<BlogPost />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/faq" element={<Faq />} />
                <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Layout>
            <Chatbot />
          </div>
        </ErrorBoundary>
      </Router>
    </HelmetProvider>
  );
};

export default App;
