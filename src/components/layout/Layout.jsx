import Navbar from './Navbar';
import Footer from './Footer';
import CookieBanner from '../common/CookieBanner';
import MobileStickyCta from '../common/MobileStickyCta';
import { useTranslation } from 'react-i18next';

// Security headers (CSP, HSTS, X-Frame-Options, ...) are sent as real HTTP
// headers; see src/config/securityHeaders.js. Page metadata lives in <Seo>.
const Layout = ({ children }) => {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col min-h-screen w-full">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-tertiary focus:px-4 focus:py-2 focus:text-primary focus:font-semibold focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-primary"
      >
        {t('common.skipToContent', { defaultValue: 'Skip to content' })}
      </a>
      <Navbar />
      <main id="main-content" className="flex-1 w-full" tabIndex={-1}>
        {children}
      </main>
      <Footer />
      <MobileStickyCta />
      <CookieBanner />
    </div>
  );
};

export default Layout;
