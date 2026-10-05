import { hasAnalyticsConsent } from './consent';

const ensureGtag = () => {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) {
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
  }
};

/** EU/EEA: GA4 will not send hits until Consent Mode grants analytics_storage. */
export const initGtagConsentDefaults = () => {
  ensureGtag();
  if (initGtagConsentDefaults._done) return;
  initGtagConsentDefaults._done = true;
  window.gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    wait_for_update: 500,
  });
};
initGtagConsentDefaults._done = false;

const grantAnalyticsStorage = () => {
  ensureGtag();
  window.gtag('consent', 'update', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
};

// Visitor withdrew consent (via "Cookie settings"): stop GA4 storage for the
// rest of the session. trackPageView/trackEvent already stop sending hits.
export const revokeAnalyticsConsent = () => {
  if (!initGtagConsentDefaults._done) return;
  window.gtag('consent', 'update', { analytics_storage: 'denied' });
};

// react-ga4 is only downloaded once a visitor consents to analytics.
let reactGAPromise = null;
export const loadReactGA = () =>
  (reactGAPromise ??= import('react-ga4').then(({ default: ReactGA }) => {
    ReactGA.initialize('G-1DX2KEDDFY');
    return ReactGA;
  }));

// Initialize GA4 with your measurement ID
export const initGA = () => {
  if (!hasAnalyticsConsent()) return;
  initGtagConsentDefaults();
  grantAnalyticsStorage();
  loadReactGA();
};

// Track page views
export const trackPageView = (path) => {
  if (!hasAnalyticsConsent()) return;
  initGA();
  loadReactGA().then((ReactGA) => ReactGA.send({ hitType: "pageview", page: path }));
};

// Track custom events
export const trackEvent = (category, action, label, value) => {
  if (!hasAnalyticsConsent()) return;
  initGA();
  loadReactGA().then((ReactGA) =>
    ReactGA.event({
      category,
      action,
      label,
      ...(typeof value !== 'undefined' ? { value } : {}),
    })
  );
};