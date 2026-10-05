export const SITE_URL = 'https://half-half-man.com';
export const SITE_NAME = 'Half Half Man';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/og-image.jpg`;

// Canonical URLs are always https, apex domain, lowercase, no trailing slash
// (except root), and never carry query strings or hash fragments.
export const generateCanonicalUrl = (pathname = '/') => {
  let cleanPath = pathname.split('?')[0].split('#')[0];
  if (!cleanPath.startsWith('/')) cleanPath = `/${cleanPath}`;
  if (cleanPath !== '/' && cleanPath.endsWith('/')) cleanPath = cleanPath.slice(0, -1);
  return `${SITE_URL}${cleanPath.toLowerCase()}`;
};

export const toAbsoluteUrl = (urlOrPath) => {
  if (!urlOrPath) return undefined;
  try {
    return new URL(urlOrPath, SITE_URL).toString();
  } catch {
    return undefined;
  }
};
