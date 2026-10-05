import { createClient } from "@sanity/client";

// Public, read-only client. Never pass a token here: anything in the
// browser bundle is public. The "production" dataset must be public-read.
export const client = createClient({
    projectId: 't3tjtxfl',
    dataset: 'production',
    apiVersion: '2024-03-19',
    useCdn: true,
});

// Updated query with language support
export const postsQuery = (lang = 'en') => `*[_type == "post"] | order(publishedAt desc) {
    _id,
    "title": coalesce(title.${lang}, title.rs, title.sr, title.en),
    "slug": slug.current,
    publishedAt,
    "excerpt": coalesce(excerpt.${lang}, excerpt.rs, excerpt.sr, excerpt.en),
    "abstract": coalesce(abstract.${lang}, abstract.rs, abstract.sr, abstract.en),
    "mainImage": mainImage.asset->url,
    "body": coalesce(body.${lang}, body.rs, body.sr, body.en),
    "comments": *[_type == "comment" && post._ref == ^._id] | order(createdAt desc) {
        _id,
        name,
        message,
        createdAt
    }
}`;
