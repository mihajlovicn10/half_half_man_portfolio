// schema.org JSON-LD builders. Every entity references one Half Half Man
// organization by a stable @id, so search and AI engines can connect the
// site, its services, articles and FAQ into a single entity.

import { COUNTRY_CODE, PRIMARY_EMAIL } from '../config/contact';

const BASE_URL = 'https://half-half-man.com';
export const ORGANIZATION_ID = `${BASE_URL}/#organization`;
export const WEBSITE_ID = `${BASE_URL}/#website`;
export const LOGO_URL = `${BASE_URL}/images/logo-512.png`;

export const SOCIAL_PROFILES = [
  'https://github.com/mihajlovicn10',
  'https://www.facebook.com/profile.php?id=61591582768040',
  'https://www.instagram.com/half_half_man/',
  'https://www.linkedin.com/company/half-half-man/',
];

const toAbsoluteUrl = (urlOrPath) => {
  if (!urlOrPath) return undefined;
  try {
    return new URL(urlOrPath, BASE_URL).toString();
  } catch {
    return undefined;
  }
};

const organizationRef = { '@id': ORGANIZATION_ID };

export const buildBreadcrumbList = (items = []) => {
  const itemListElement = items
    .filter((it) => it?.name && it?.url)
    .map((it, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: it.name,
      item: toAbsoluteUrl(it.url),
    }));

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement,
  };
};

export const buildWebSite = ({ description } = {}) => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: `${BASE_URL}/`,
  name: 'Half Half Man',
  ...(description ? { description } : {}),
  inLanguage: 'en',
  publisher: organizationRef,
});

// The business itself: a web development and security studio serving clients
// remotely, worldwide.
export const buildProfessionalService = ({ description, services = [] } = {}) => ({
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': ORGANIZATION_ID,
  name: 'Half Half Man',
  url: `${BASE_URL}/`,
  logo: { '@type': 'ImageObject', url: LOGO_URL, width: 512, height: 512 },
  image: `${BASE_URL}/images/og-image.jpg`,
  ...(description ? { description } : {}),
  areaServed: 'Worldwide',
  knowsAbout: [
    'Web development',
    'Mobile app development',
    'React',
    'React Native',
    'Django',
    'Web application security',
    'Penetration testing',
    'Performance optimization',
  ],
  sameAs: SOCIAL_PROFILES,
  email: PRIMARY_EMAIL,
  address: { '@type': 'PostalAddress', addressCountry: COUNTRY_CODE },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    email: PRIMARY_EMAIL,
    url: `${BASE_URL}/contact`,
    availableLanguage: ['English', 'Greek', 'Serbian'],
  },
  ...(services.length
    ? {
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Services',
          itemListElement: services.map((service) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: service.name,
              ...(service.description ? { description: service.description } : {}),
              provider: organizationRef,
            },
          })),
        },
      }
    : {}),
});

export const buildService = ({ name, description, url } = {}) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  ...(name ? { name, serviceType: name } : {}),
  ...(description ? { description } : {}),
  ...(url ? { url: toAbsoluteUrl(url) } : {}),
  provider: organizationRef,
  areaServed: 'Worldwide',
});

export const buildFaqPage = (items = []) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items
    .filter((item) => item?.question && item?.answer)
    .map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
});

export const buildBlogPosting = ({
  headline,
  description,
  imageUrl,
  datePublished,
  dateModified,
  authorName = 'Half Half Man',
  url,
} = {}) => ({
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  ...(headline ? { headline } : {}),
  ...(description ? { description } : {}),
  ...(imageUrl ? { image: toAbsoluteUrl(imageUrl) } : {}),
  ...(datePublished ? { datePublished } : {}),
  ...(dateModified || datePublished ? { dateModified: dateModified || datePublished } : {}),
  ...(url ? { mainEntityOfPage: { '@type': 'WebPage', '@id': toAbsoluteUrl(url) } } : {}),
  inLanguage: 'en',
  author: {
    '@type': 'Person',
    name: authorName,
    url: `${BASE_URL}/#about`,
  },
  publisher: organizationRef,
  isPartOf: { '@id': WEBSITE_ID },
});

export const buildCreativeWork = ({
  name,
  description,
  imageUrl,
  url,
} = {}) => ({
  '@context': 'https://schema.org',
  '@type': 'CreativeWork',
  ...(name ? { name } : {}),
  ...(description ? { description } : {}),
  ...(imageUrl ? { image: toAbsoluteUrl(imageUrl) } : {}),
  ...(url ? { url: toAbsoluteUrl(url) } : {}),
  creator: organizationRef,
});
