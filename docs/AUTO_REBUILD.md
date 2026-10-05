# Rebuild the site when a blog post is published

Blog posts live in Sanity. The build step (`scripts/postbuild.mjs`) prerenders
every post and lists it in `sitemap.xml` and `llms.txt`, but only posts that
exist at build time. A new post is reachable straight away (the Worker serves
it as a client-rendered page), yet search engines and AI crawlers only see its
full HTML after the next build.

A Cloudflare **Deploy Hook** plus a Sanity **webhook** rebuilds the site
automatically whenever a post is published, changed or deleted.

## 1. Create the Deploy Hook (Cloudflare)

1. Cloudflare dashboard → **Workers & Pages** → `himportfolio`
2. **Settings → Builds → Deploy Hooks**
3. Name: `sanity-publish`, branch: `master` → **Create**
4. Copy the URL (`https://api.cloudflare.com/client/v4/workers/builds/deploy_hooks/<id>`).
   Anyone with this URL can trigger builds, so treat it like a password.

## 2. Create the webhook (Sanity)

1. [sanity.io/manage](https://www.sanity.io/manage) → project `t3tjtxfl` → **API → Webhooks → Create webhook**
2. Fill in:
   - **Name:** `Rebuild site on post change`
   - **URL:** the Deploy Hook URL from step 1
   - **Dataset:** `production`
   - **Trigger on:** Create, Update, Delete
   - **Filter:** `_type == "post"`
   - **HTTP method:** `POST`
   - **API version:** leave the default
   - **Drafts:** off (only published changes should rebuild)
3. **Save**

## 3. Test it

Publish a small change to any post, then check **Workers & Pages → himportfolio →
Deployments**: a new build should start within a few seconds. In its log, look
for `[postbuild] prerendered N/N routes`.

Notes:

- Builds take about 2 minutes. If several posts are published within that time,
  Cloudflare reuses a build that hasn't started yet instead of queueing duplicates.
- Deploy Hooks are limited to 10 builds per minute per Worker.
