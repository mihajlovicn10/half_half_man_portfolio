# Technical SEO / AEO — Triaged Task List

> Source: codebase audit of `hhm_portfolio/frontend`, 2026-07-06. Sorted most → least urgent. Hand this directly to Cursor.

---

## P0 — Blocker

### 1. Site is pure CSR — invisible to non-JS crawlers
`react-snap` is configured in `package.json` (`include: ["/", "/blog", "/blog/**"]`) but never invoked — `build` script is just `vite build`, no `postbuild` hook. Confirmed `dist/index.html` is an empty `<div id="root"></div>` shell. Confirmed live: fetching `half-half-man.com/blog` without JS execution returns generic default meta only — no title, no content, no JSON-LD.

**Impact:** GPTBot, ClaudeBot, PerplexityBot, OAI-SearchBot do not execute JS. They currently see nothing. This is the actual blocker for the AEO goal, and it degrades Google too (slower two-pass indexing vs. static HTML).

**Fix — pick one:**
- (Recommended) Bot-triggered prerendering via Cloudflare Worker: detect crawler user-agents, serve a prerendered snapshot; keep CSR for real users. Fits current Cloudflare Pages hosting, decouples from build-time route enumeration, scales with dynamic Sanity content.
- Wire up existing `react-snap` as a `postbuild` step. Cheaper, already half-configured, but it's a stale Puppeteer-based tool — test carefully against dynamic Sanity-driven blog/project slugs (async data loading, timeouts).
- Full SSR/SSG migration (Next.js/Remix-style). Most robust, most work.

**Files:** `package.json` (scripts), `vite.config.js`, Cloudflare Pages / Workers config.

---

## P1 — High

### 2. www / apex duplicate content, no real redirect
Both `half-half-man.com` and `www.half-half-man.com` return `200` with identical content. Canonical tag points to apex, but there's no HTTP-level 301 enforcing it. `_redirects` comment claims this is handled at the Cloudflare dashboard level ("Always Use HTTPS" + redirect rule) — live behavior says it isn't, or is misconfigured.

**Fix:** Check Cloudflare Pages dashboard → Redirect Rules; add explicit www → apex 301. Verify with `curl -I https://www.half-half-man.com`.

### 3. No FAQPage schema on `/faq`
Good Q&A content already exists in `src/pages/Faq.jsx`; no structured data attached. FAQPage JSON-LD is one of the most reliably lifted schema types by Google AI Overviews and ChatGPT.

**Fix:** Follow the existing pattern in `src/utils/structuredData.js` (see `buildBlogPosting`/`buildBreadcrumbList` for style) — add a `buildFAQPage` builder and wire it into `Faq.jsx`.

### 4. Sanity API token exposed in client bundle
`.env.production` has `VITE_SANITY_TOKEN` hardcoded. Vite bundles all `VITE_`-prefixed vars into the shipped JS — this token is extractable by anyone from the public bundle.

**Fix:** Check the token's permission scope in the Sanity dashboard. If it has write access, restrict to read-only or move any write operations to a server-side function. Rotate the token regardless once scope is confirmed.

---

## P2 — Medium

### 5. Remove dead `.htaccess`
`public/.htaccess` is an Apache config; site is hosted on Cloudflare Pages, which never reads it. Currently harmless but misleading — will confuse the next person (or agent) who edits redirects and doesn't realize it's inert.

**Fix:** Delete, or clearly mark as legacy/unused at the top if kept for reference.

### 6. Consolidate head-tag management
Both `react-helmet-async` (`<Helmet>` for `<title>`, CSP headers, JSON-LD) and a custom `useSEO` hook (manual `document.head` manipulation for canonical, hreflang, OG, Twitter, robots) are managing `<head>` in parallel. Works today, but it's two systems doing one job — will get more fragile once prerendering/SSR is added (Helmet needs proper server-side extraction to be useful for SSR).

**Fix:** Pick one mechanism once the P0 rendering fix is decided; migrate the other's responsibilities over.

---

## P3 — Low

### 7. Carry-over content gaps from prior `WEBSITE-AUDIT.md`
Still open per that audit: Italian translations (48 missing keys), MiniVOD missing from Projects page, homepage hero copy (`slider.ideas`), About/Services/Testimonials as standalone routes. Not re-verified in this pass — treat `WEBSITE-AUDIT.md` as still authoritative for these.

### 8. Broken alt reference
`Projects.jsx` references `projects.items.ecommerce.thumbnail.alt`, which doesn't exist in any locale including EN. Fix when touching Projects content.

### 9. Dead i18n key cleanup
~39 unreferenced EN keys (`blog.comments.*`, `blog.share.*`, `about.meta.*`, etc.) bloating the bundle. Hygiene only, no user-facing impact. Grep each key before removing — the heuristic in `WEBSITE-AUDIT.md` has known false positives (e.g. `slider.*`, `chatbot.*` are live despite looking dead).
