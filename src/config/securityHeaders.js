// Security headers for every HTML/asset response. Written to dist/_headers at
// build time (static assets) and applied by the Worker (SPA fallback and 404s).
// <meta http-equiv> cannot set HSTS, X-Frame-Options or frame-ancestors, so
// these must stay real HTTP headers.

const csp = {
  'default-src': ["'self'"],
  'script-src': [
    "'self'",
    'https://www.googletagmanager.com',
    'https://assets.calendly.com',
  ],
  'style-src': ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com', 'https://assets.calendly.com'],
  'img-src': [
    "'self'",
    'data:',
    'https://cdn.sanity.io',
    'https://www.google-analytics.com',
    'https://*.google-analytics.com',
    'https://www.googletagmanager.com',
  ],
  'media-src': ["'self'"],
  'font-src': ["'self'", 'data:', 'https://fonts.gstatic.com'],
  'connect-src': [
    "'self'",
    'https://formspree.io',
    'https://*.api.sanity.io',
    'https://*.apicdn.sanity.io',
    'https://www.google-analytics.com',
    'https://*.google-analytics.com',
    'https://*.analytics.google.com',
    'https://www.googletagmanager.com',
  ],
  'frame-src': ['https://calendly.com', 'https://*.calendly.com'],
  'object-src': ["'none'"],
  'base-uri': ["'self'"],
  'form-action': ["'self'", 'https://formspree.io'],
  'frame-ancestors': ["'none'"],
  'upgrade-insecure-requests': [],
};

export const securityHeaders = {
  'Content-Security-Policy': Object.entries(csp)
    .map(([directive, sources]) => [directive, ...sources].join(' '))
    .join('; '),
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
  'Cross-Origin-Opener-Policy': 'same-origin',
};
