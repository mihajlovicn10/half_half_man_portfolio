# Half Half Man — Portfolio

Production site for **Half Half Man**: freelance web development, cybersecurity, and digital craft.

**Live:** [https://half-half-man.com](https://half-half-man.com)

---

## Stack

| Layer | Choice |
|-------|--------|
| UI | React 18, Vite 6, Tailwind CSS, Framer Motion |
| CMS | Sanity (`production` dataset, public reads — no browser token) |
| i18n | i18next — EN, DE, FR, ES, IT, EL, SR |
| Analytics | GA4 (`react-ga4`) after cookie consent + Consent Mode |
| Contact | Formspree → `contact@half-half-man.com`; Calendly booking |
| Hosting | Cloudflare Workers & Pages (`himportfolio`) via Wrangler |
| SEO | Build-time prerender, `sitemap.xml`, `llms.txt`, JSON-LD, real HTTP security headers |

Fonts are self-hosted (`@fontsource` Poppins + Manrope for Greek/Cyrillic). No Google Fonts, AdSense, or GTM on the site.

---

## What’s in production

- **Home** — conversion-focused hero, services, featured work, testimonials, CTA
- **Services** — dedicated pages (`/services/:slug`) plus Mentorship & Coaching
- **Projects** — case studies (including MiniVod web & mobile)
- **Blog** — Sanity-backed posts, prerendered at build time
- **Contact** — Formspree form, Calendly embed, thank-you page (`/thank-you`, noindex)
- **FAQ / Privacy** — GDPR-oriented privacy policy (controller, providers, rights)
- **Consent** — cookie banner; analytics only after Accept
- **Mobile** — sticky “Book a call” CTA; responsive layout
- **Social** — Facebook, Instagram, LinkedIn, GitHub (no X/Twitter profile)

---

## Project structure

```
src/
├── assets/           # Images, logo, icons (WebP where possible)
├── components/       # Layout, CookieBanner, Chatbot, shared UI
├── config/           # Contact emails, routes list, security headers
├── hooks/
├── i18n/locales/     # 7 language packs
├── pages/            # Home, Services, Projects, Blog, Contact, …
├── routes.js         # Lazy-loaded route table (code-split per page)
└── utils/            # analytics, consent, Sanity, SEO, structured data
worker/               # Cloudflare Worker (SPA shell vs real 404)
scripts/
├── postbuild.mjs     # Prerender routes, sitemap, llms.txt, headers
└── optimize-image.mjs
docs/
└── AUTO_REBUILD.md   # Sanity webhook → Cloudflare Deploy Hook
wrangler.jsonc
```

---

## Local development

**Requirements:** Node.js 18+

```bash
git clone https://github.com/mihajlovicn10/half_half_man_portfolio.git
cd half_half_man_portfolio   # or frontend/ if you use a monorepo layout
npm install
npm run dev
```

Useful scripts:

| Command | Purpose |
|---------|---------|
| `npm run dev` | Vite dev server |
| `npm run build` | Production build + prerender / sitemap / headers |
| `npm run preview` | Preview the `dist/` build |
| `npm run deploy` | Build and deploy with Wrangler |
| `npx wrangler dev --port 8787` | Local Worker + assets (see `.claude/launch.json`) |

No `.env.production` with Sanity tokens is required for the public site. Blog content uses the public Sanity dataset and CORS.

---

## Deploy

1. Push to `master` (Cloudflare build: `npm run build`, deploy: `npx wrangler deploy`)
2. Or run `npm run deploy` with Wrangler credentials

Optional: when a Sanity blog post is published, a Deploy Hook can rebuild the site so prerender + sitemap stay current — see [docs/AUTO_REBUILD.md](docs/AUTO_REBUILD.md).

---

## Commits

Conventional Commits:

| Type | Purpose |
|------|---------|
| `feat:` | New features |
| `fix:` | Bug fixes |
| `docs:` | Documentation |
| `style:` | UI / CSS only |
| `refactor:` | Refactors |
| `chore:` | Tooling / ops |

---

## Roadmap (post-launch)

- [ ] More testimonials / case-study metrics / service pricing (content)
- [ ] Digital products / courses (if pursued)
- [ ] Google Business Profile (optional local visibility)

---

## Author

**Half Half Man** — Synthesis of Code and Water.

- Site: [half-half-man.com](https://half-half-man.com)
- Email: [contact@half-half-man.com](mailto:contact@half-half-man.com)
