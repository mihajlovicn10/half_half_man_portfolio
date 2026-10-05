import PropTypes from 'prop-types';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  generateCanonicalUrl,
  toAbsoluteUrl,
} from '../../utils/seo';

const MAX_DESCRIPTION_LENGTH = 160;
// Google shows roughly 60 characters of a title; past that, skip the suffix.
const MAX_TITLE_LENGTH = 60;

const truncate = (text) => {
  if (!text || text.length <= MAX_DESCRIPTION_LENGTH) return text;
  const cut = text.slice(0, MAX_DESCRIPTION_LENGTH - 1);
  return `${cut.slice(0, cut.lastIndexOf(' '))}…`;
};

// The single source of <head> metadata. Render exactly one <Seo> per page.
// Helmet lets the most deeply nested instance win, so nothing in a parent
// component can override a page's tags.
const Seo = ({
  title,
  description: rawDescription,
  path,
  image = DEFAULT_OG_IMAGE,
  imageAlt = SITE_NAME,
  type = 'website',
  noindex = false,
  publishedTime,
  modifiedTime,
  jsonLd,
}) => {
  const { pathname } = useLocation();
  const { i18n } = useTranslation();

  const description = truncate(rawDescription);
  const suffixed = `${title} | ${SITE_NAME}`;
  const fullTitle = !title
    ? SITE_NAME
    : title.includes(SITE_NAME) || suffixed.length > MAX_TITLE_LENGTH
      ? title
      : suffixed;
  const canonicalUrl = generateCanonicalUrl(path ?? pathname);
  const imageUrl = toAbsoluteUrl(image);
  const structuredData = (Array.isArray(jsonLd) ? jsonLd : [jsonLd]).filter(Boolean);

  return (
    <Helmet>
      <html lang={i18n.resolvedLanguage || 'en'} />
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
      <meta name="robots" content={noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'} />
      {!noindex && <link rel="canonical" href={canonicalUrl} />}

      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      {description && <meta property="og:description" content={description} />}
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={imageUrl} />
      {imageAlt && <meta property="og:image:alt" content={imageAlt} />}
      {type === 'article' && publishedTime && (
        <meta property="article:published_time" content={publishedTime} />
      )}
      {type === 'article' && modifiedTime && (
        <meta property="article:modified_time" content={modifiedTime} />
      )}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      {description && <meta name="twitter:description" content={description} />}
      <meta name="twitter:image" content={imageUrl} />

      {structuredData.map((data, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(data)}
        </script>
      ))}
    </Helmet>
  );
};

Seo.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  path: PropTypes.string,
  image: PropTypes.string,
  imageAlt: PropTypes.string,
  type: PropTypes.oneOf(['website', 'article']),
  noindex: PropTypes.bool,
  publishedTime: PropTypes.string,
  modifiedTime: PropTypes.string,
  jsonLd: PropTypes.oneOfType([PropTypes.object, PropTypes.arrayOf(PropTypes.object)]),
};

export default Seo;
