const CONSENT_STORAGE_KEY = 'hhm_cookie_consent_v1';

const defaultConsent = {
  decided: false,
  necessary: true,
  analytics: false,
  updatedAt: null,
};

export const getConsent = () => {
  if (typeof window === 'undefined') return { ...defaultConsent };
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return { ...defaultConsent };
    const parsed = JSON.parse(raw);
    // Drop legacy AdSense `ads` flag from older consent payloads.
    const { ads: _legacyAds, ...rest } = parsed;
    return { ...defaultConsent, ...rest, necessary: true };
  } catch {
    return { ...defaultConsent };
  }
};

export const setConsent = (next) => {
  if (typeof window === 'undefined') return;
  const normalized = {
    ...defaultConsent,
    ...next,
    necessary: true,
    decided: true,
    updatedAt: Date.now(),
  };

  window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(normalized));
  window.dispatchEvent(new CustomEvent('hhm:consent-changed', { detail: normalized }));
};

export const onConsentChange = (handler) => {
  if (typeof window === 'undefined') return () => {};

  const onCustom = (e) => handler(e?.detail || getConsent());
  const onStorage = (e) => {
    if (e.key === CONSENT_STORAGE_KEY) handler(getConsent());
  };

  window.addEventListener('hhm:consent-changed', onCustom);
  window.addEventListener('storage', onStorage);

  return () => {
    window.removeEventListener('hhm:consent-changed', onCustom);
    window.removeEventListener('storage', onStorage);
  };
};

export const hasAnalyticsConsent = () => getConsent().analytics === true;

// Reopens the cookie banner (e.g. from the footer) so visitors can change or
// withdraw consent as easily as they gave it.
const OPEN_SETTINGS_EVENT = 'hhm:open-consent-settings';

export const openConsentSettings = () => {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(OPEN_SETTINGS_EVENT));
};

export const onOpenConsentSettings = (handler) => {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener(OPEN_SETTINGS_EVENT, handler);
  return () => window.removeEventListener(OPEN_SETTINGS_EVENT, handler);
};

