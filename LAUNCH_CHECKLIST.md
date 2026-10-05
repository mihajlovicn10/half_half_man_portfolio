# Launch checklist — Half Half Man portfolio

Outside dashboards, ops, and content only. Do these **in order**. Code fixes in the working tree are separate.

**Project refs**

| Item | Value |
|------|--------|
| Sanity project | `t3tjtxfl` |
| Dataset | `production` |
| Live site | `https://half-half-man.com` |
| GitHub | `mihajlovicn10/half_half_man_portfolio` |
| Cloudflare Worker | `himportfolio` |
| Formspree | `mrbpanaa` |
| GTM | `GTM-MSWNC7DL` |
| GA4 | `G-1DX2KEDDFY` |
| Calendly embed colour (current) | `#2563eb` |
| X meta (current) | `@halfhalfman` |

---

## Phase 0 — Stop the leak (do this first)

### 0.1 Revoke the Sanity token

1. Open [sanity.io/manage](https://www.sanity.io/manage)
2. Project **`t3tjtxfl`**
3. **API → Tokens**
4. Find any token that was ever in the repo / live site (often named like “Viewer”, “Read”, or untitled)
5. **Revoke / delete** it
6. Do **not** create a new browser token for the public site — the blog should use **public dataset + CORS**, not a shipped token

> The token was committed historically and the live site can still ship it until you deploy fixes.

### 0.2 Confirm `.env.production` is gone locally

Nothing should read this file anymore. If it still exists on disk:

```bash
rm -f .env.production
```

Ensure it stays out of git (deleted / ignored). Do not commit secrets.

### 0.3 Commit + deploy the security / SEO fixes

Until this ships, the **live** site can still expose the old token / AdSense leftovers.

1. Review changes (`git status` / `git diff`)
2. Commit only source fixes (not secrets; avoid unrelated `dist/` churn unless that is how you deploy)
3. Push to `master`
4. Wait for Cloudflare build to go green
5. Hard-refresh the live site and confirm the blog still loads

### 0.4 GitHub history (if the repo is public)

Once the token is revoked, old history cannot be abused — scrubbing is still good hygiene.

1. Check repo visibility: GitHub → repo → **Settings → General → Danger Zone**
2. If **public**, consider:
   - Install `git-filter-repo`
   - Remove `.env.production` and any hard-coded token strings from history
   - Force-push (only if you are sure no one else depends on the branch)
3. If **private**, revoke + redeploy is usually enough; history cleanup is optional

---

## Phase 1 — Sanity dashboard

### 1.1 CORS

1. [sanity.io/manage](https://www.sanity.io/manage) → project `t3tjtxfl`
2. **API → CORS origins**
3. **Allow:**
   - `https://half-half-man.com` (credentials as needed by Studio / client)
   - `http://localhost:5173` (Vite local)
   - `http://localhost:3333` only if you still run Studio locally
4. **Remove** any unknown origins

### 1.2 Dataset

1. **API → Datasets**
2. Keep **`production`** as **public read**
3. Confirm Studio can still edit; frontend blog can still list / read posts without a token

---

## Phase 2 — Cloudflare dashboard

Project: **`himportfolio`** (already Git-connected)

### 2.1 HTTPS + SSL

1. Cloudflare → zone for `half-half-man.com`
2. **SSL/TLS → Overview**
   - Mode: **Full (strict)**
3. **SSL/TLS → Edge Certificates**
   - **Always Use HTTPS:** On
   - **HSTS:** Enable (include subdomains if you use them; preload only if you understand the commitment)

> HSTS in HTML / meta does nothing useful here — Cloudflare Edge Certificates is the real switch.

### 2.2 www → apex redirect

1. **Rules → Redirect Rules** (or Bulk Redirects)
2. Create rule:
   - If hostname equals `www.half-half-man.com`
   - Then static redirect to `https://half-half-man.com$request_uri` (or equivalent)
   - Status: **301**
3. Your `_redirects` file relies on this platform rule existing

### 2.3 AI crawlers / bots

1. Check **AI Crawl Control** / managed robots / “Block AI bots”
2. If you want AI answer visibility, **allow**:
   - `GPTBot`
   - `ClaudeBot`
   - `PerplexityBot`
   - `Google-Extended`
3. **Security → Bots / Bot Fight Mode**
   - Ensure Googlebot / Bingbot are not blocked
4. After launch, check **Security → Events** for false positives

### 2.4 Deploy pipeline (verify only)

In Workers & Pages → `himportfolio` → Settings → Build:

| Setting | Expected |
|---------|----------|
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Production branch | `master` |
| Root directory | `/` if `package.json` is at repo root; `frontend` if GitHub root is the monorepo parent |

---

## Phase 3 — Google

### 3.1 Search Console

1. [search.google.com/search-console](https://search.google.com/search-console)
2. Add property: **Domain** `half-half-man.com` (DNS verification via Cloudflare TXT is best)
3. Submit sitemap: `https://half-half-man.com/sitemap.xml`
4. **URL Inspection** → request indexing for:
   - `/`
   - `/projects`
   - `/blog`
   - `/contact`
   - `/tech-stack`
   - key project URLs (`/projects/minivod`, `/projects/minivod-mobile`, etc.)

### 3.2 Google Tag Manager (`GTM-MSWNC7DL`)

1. Open GTM container **GTM-MSWNC7DL**
2. Check tags for a **GA4 Configuration / GA4 Event** tag
3. Choose **one** analytics path:
   - **A)** Keep GTM GA4 → remove `react-ga4` from the site (ask for a code change)
   - **B)** Keep site `react-ga4` (`G-1DX2KEDDFY`) → delete GA4 tags from GTM
4. Publish the GTM container after the change

Otherwise every page view can count twice.

### 3.3 Google Analytics (`G-1DX2KEDDFY`)

1. GA4 Admin → **Data Settings → Data Retention** → **14 months**
2. **Data Filters / Internal traffic**: add your home / office IP as internal, then filter it
3. **Events**: mark as key events:
   - `generate_lead` (if you send it)
   - contact form submit event (whatever name you use after consent)
4. **Product links → Search Console**: link the property

### 3.4 AdSense

1. AdSense → Sites → remove `half-half-man.com` if listed
2. Repo: there is currently **no `ads.txt`** — do not add one unless you reinstate ads
3. After deploy, confirm live HTML has no AdSense scripts

---

## Phase 4 — Bing (also feeds ChatGPT search)

1. [Bing Webmaster Tools](https://www.bing.com/webmasters)
2. **Import from Google Search Console**
3. Submit sitemap: `https://half-half-man.com/sitemap.xml`
4. Enable **IndexNow** if offered
5. Spot-check crawl / index status after a few days

---

## Phase 5 — Formspree (`mrbpanaa`)

1. [formspree.io](https://formspree.io) → form **`mrbpanaa`**
2. **Domain restriction:** allow only `half-half-man.com` (and optionally `localhost` for testing)
3. Turn **spam filtering** on
4. Confirm notification email is an inbox you actually read
5. After production deploy: send a real test from `/contact` and verify delivery

---

## Phase 6 — Calendly

1. Open your **30-minute** event type
2. Check:
   - Availability / timezone
   - Buffer before / after
   - Intake questions
   - Confirmation email text
3. Branding: set colour to match the site (embed is currently **`#2563eb`** — change in Calendly brand settings or ask for a code update to the primary brand colour)
4. Book a test slot with yourself and cancel it

---

## Phase 7 — Brand + social

### 7.1 X / Twitter handle

Site still has:

```html
<meta name="twitter:site" content="@halfhalfman" />
```

Either:

- Claim / use `@halfhalfman`, or
- Ask for a code change to remove / update that meta

### 7.2 Profile backlinks (same brand everywhere)

On each profile, set website to `https://half-half-man.com` and align name / logo / one-liner:

| Platform | Action |
|----------|--------|
| LinkedIn company | Website, specialties, location filled |
| Instagram | Website + bio |
| Facebook | Website + about |
| GitHub | Website + bio |

### 7.3 Optional

Google Business Profile if you want local service visibility.

---

## Phase 8 — Content only you can supply

Collect and hand over when ready (code wiring can follow):

1. **Testimonials:** 2–3 more with name, role, company, written permission
2. **Case-study metrics:** real numbers per project (users, speed, revenue, time saved)
3. **Service pricing:** “from €X” per service
4. **Privacy Policy review:** read live `/privacy-policy` after ads removal; confirm it only mentions what you actually use (GA4 after consent, Formspree, Calendly, cookies)

---

## Suggested order for one focused afternoon

| Order | Task | Done when |
|-------|------|-----------|
| 1 | Revoke Sanity token | Token gone from manage |
| 2 | Commit + push + Cloudflare green deploy | Live site updated |
| 3 | Sanity CORS + public dataset | Blog loads without token |
| 4 | Cloudflare HTTPS / HSTS / www → apex | `www` 301s to apex over HTTPS |
| 5 | Formspree domain + spam + test | Test email arrives |
| 6 | Calendly event + colour check | Test booking works |
| 7 | GTM vs react-ga4 — pick one | No double pageviews |
| 8 | GA4 retention + filters + key events | Settings saved |
| 9 | Search Console + sitemap | Sitemap accepted |
| 10 | Bing import + sitemap | Site visible in Bing |
| 11 | AdSense remove site | Site not in AdSense |
| 12 | Social backlinks + X handle decision | Profiles consistent |
| 13 | Content pack (testimonials / metrics / prices / privacy) | Ready for next code pass |

---

## Code follow-ups (ask when ready)

- Commit / deploy pending security + SEO fixes
- Remove `@halfhalfman` if you do not claim it
- Remove `react-ga4` if GTM owns GA4
- Update Calendly embed colour
- Wire new testimonials / pricing / metrics into pages

---

**Start with Phase 0.1 (revoke token) before anything else.**
