import { createClient } from "@sanity/client";

// Public, read-only client. Never pass a token here: anything in the
// browser bundle is public. The "production" dataset must be public-read.
export const client = createClient({
    projectId: 't3tjtxfl',
    dataset: 'production',
    apiVersion: '2024-03-19',
    useCdn: true,
});

// Blog list: only the fields the list renders (no bodies or comments).
export const postsQuery = (lang = 'en') => `*[_type == "post"] | order(publishedAt desc) {
    _id,
    "title": coalesce(title.${lang}, title.rs, title.sr, title.en),
    "slug": slug.current,
    publishedAt,
    "excerpt": coalesce(excerpt.${lang}, excerpt.rs, excerpt.sr, excerpt.en),
    "abstract": coalesce(abstract.${lang}, abstract.rs, abstract.sr, abstract.en),
    "mainImage": mainImage.asset->url
}`;

// Sanity's image CDN resizes and converts on the fly. Always request images at
// the size they're displayed instead of the original upload.
// https://www.sanity.io/docs/image-urls
export const sanityImageUrl = (url, { width, height, fit = 'max' } = {}) => {
    if (!url) return undefined;
    const params = new URLSearchParams({ auto: 'format', fit, q: '80' });
    if (width) params.set('w', String(width));
    if (height) params.set('h', String(height));
    return `${url}${url.includes('?') ? '&' : '?'}${params}`;
};
