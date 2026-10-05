// Runs after `vite build`. Produces everything the Cloudflare Worker and
// crawlers rely on:
//   1. dist/spa-shell.html  untouched SPA entry, served for routes that weren't prerendered
//   2. dist/_headers        security + caching headers for static files
//   3. dist/sitemap.xml     static routes + every published Sanity post
//      dist/llms.txt        plain-text site summary for AI assistants (llmstxt.org)
//   4. dist/**/*.html       prerendered HTML per route (headless Chrome), incl. 404.html
//
// Steps 1–3 always run. Prerendering is best-effort: if Chrome can't start
// (e.g. on a build machine without its system libraries) the build still
// succeeds and the site works as a plain SPA. Set PRERENDER_STRICT=1 to fail
// the build instead.

import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { preview } from 'vite';
import { INDEXABLE_ROUTES, NOINDEX_ROUTES, PROJECT_SLUGS, SERVICES } from '../src/config/routes.js';
import enLocale from '../src/i18n/locales/en/translation.js';
import { CONTACT_EMAILS } from '../src/config/contact.js';
import { securityHeaders } from '../src/config/securityHeaders.js';
import { SITE_URL } from '../src/utils/seo.js';

const DIST = fileURLToPath(new URL('../dist', import.meta.url));
const NOT_FOUND_ROUTE = '/__prerender-not-found';
const CONCURRENCY = Number(process.env.PRERENDER_CONCURRENCY) || 1;
const STRICT = process.env.PRERENDER_STRICT === '1';

const log = (...args) => console.log('[postbuild]', ...args);
const warn = (...args) => console.warn('[postbuild] WARNING:', ...args);

const distPath = (...parts) => path.join(DIST, ...parts);

const routeToFile = (route) => {
  if (route === '/') return 'index.html';
  if (route === NOT_FOUND_ROUTE) return '404.html';
  return `${route.slice(1)}.html`;
};

const fetchBlogPosts = async () => {
  const query =
    '*[_type == "post" && defined(slug.current)] | order(publishedAt desc){ "slug": slug.current, _updatedAt, "title": coalesce(title.en, title.sr), "excerpt": coalesce(excerpt.en, excerpt.sr) }';
  const url = `https://t3tjtxfl.apicdn.sanity.io/v2024-03-19/data/query/production?query=${encodeURIComponent(query)}`;
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const { result } = await response.json();
    return (result || []).filter((post) => /^[a-z0-9-]+$/.test(post.slug));
  } catch (error) {
    warn(`could not fetch blog posts from Sanity (${error.message}); sitemap and prerender skip them`);
    return [];
  }
};

const writeHeaders = async () => {
  const lines = ['/*', ...Object.entries(securityHeaders).map(([k, v]) => `  ${k}: ${v}`), ''];
  // Vite fingerprints everything in /assets, so it can be cached forever.
  lines.push('/assets/*', '  Cache-Control: public, max-age=31536000, immutable', '');
  await writeFile(distPath('_headers'), lines.join('\n'));
};

const xmlEscape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const writeSitemap = async (posts) => {
  const entries = [
    ...INDEXABLE_ROUTES.map((route) => ({ loc: `${SITE_URL}${route === '/' ? '/' : route}` })),
    ...posts.map((post) => ({
      loc: `${SITE_URL}/blog/${post.slug}`,
      lastmod: post._updatedAt?.slice(0, 10),
    })),
  ];
  const body = entries
    .map(({ loc, lastmod }) =>
      [`  <url>`, `    <loc>${xmlEscape(loc)}</loc>`, lastmod && `    <lastmod>${lastmod}</lastmod>`, `  </url>`]
        .filter(Boolean)
        .join('\n')
    )
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
  await writeFile(distPath('sitemap.xml'), xml);
  return entries.length;
};

// Translation keys use camelCase where the URL slug is kebab-case.
const PROJECT_KEYS = { 'minivod-mobile': 'minivodMobile' };

const writeLlmsTxt = async (posts) => {
  const en = enLocale.translation;
  const oneLine = (text = '') => text.replace(/\s+/g, ' ').trim();
  const services = SERVICES.map(({ key, slug }) => {
    const title = en.services?.[key]?.title;
    const intro = en.servicePages?.[key]?.intro;
    return title && `- [${title}](${SITE_URL}/services/${slug}): ${oneLine(intro)}`;
  }).filter(Boolean);
  const projects = PROJECT_SLUGS.map((slug) => {
    const item = en.projects?.items?.[PROJECT_KEYS[slug] || slug];
    return item && `- [${item.title}](${SITE_URL}/projects/${slug}): ${oneLine(item.summary)}`;
  }).filter(Boolean);
  const articles = posts
    .filter((post) => post.title)
    .map((post) => `- [${oneLine(post.title)}](${SITE_URL}/blog/${post.slug})${post.excerpt ? `: ${oneLine(post.excerpt)}` : ''}`);
  const faq = (en.faq?.items || []).map((item) => `- ${oneLine(item.question)} ${oneLine(item.answer)}`);

  const text = [
    '# Half Half Man',
    '',
    `> ${en.seo.home.description}`,
    '',
    'Half Half Man is a web development and cybersecurity studio working with founders, small businesses and tech teams worldwide, remotely. It designs, builds and secures websites, web apps and mobile apps (React, React Native, Django), and runs security reviews and penetration tests.',
    '',
    `To start a project, book a free 30-minute call or send a message: ${SITE_URL}/contact`,
    `Email: ${CONTACT_EMAILS.join(', ')}. Based in Greece, working with clients worldwide.`,
    '',
    '## Services',
    ...services,
    '',
    '## Case studies',
    ...projects,
    ...(articles.length ? ['', '## Articles', ...articles] : []),
    '',
    '## Key pages',
    `- [Projects](${SITE_URL}/projects): all case studies`,
    `- [Tech stack](${SITE_URL}/tech-stack): technologies and practices used`,
    `- [Blog](${SITE_URL}/blog): writing on engineering, security and shipping products`,
    `- [FAQ](${SITE_URL}/faq): process, timelines and support`,
    `- [Contact](${SITE_URL}/contact): book a call or send a message`,
    ...(faq.length ? ['', '## FAQ', ...faq] : []),
    '',
  ].join('\n');
  await writeFile(distPath('llms.txt'), text);
};

const autoScroll = () =>
  new Promise((resolve) => {
    // Scroll through the page so every whileInView animation runs and the
    // saved HTML has its final, visible state.
    let y = 0;
    const step = () => {
      y += 500;
      window.scrollTo(0, y);
      if (y < document.body.scrollHeight) setTimeout(step, 60);
      else {
        window.scrollTo(0, 0);
        resolve();
      }
    };
    step();
  });

const BLOCKED_REQUEST = /google-analytics\.com|googletagmanager\.com|calendly\.com/;
const SANITY_REQUEST = /^https:\/\/[a-z0-9]+\.api(?:cdn)?\.sanity\.io\//;
const CORS_HEADERS = {
  'access-control-allow-origin': '*',
  'access-control-allow-headers': '*',
  'access-control-allow-methods': 'GET, POST, OPTIONS',
};

// The preview server's localhost origin isn't in Sanity's CORS allow-list, so
// the browser would fail (and the Sanity client would silently retry). Fetch
// those requests from Node instead and hand the response to the page.
const proxySanityRequest = async (request) => {
  if (request.method() === 'OPTIONS') {
    return request.respond({ status: 204, headers: CORS_HEADERS });
  }
  const response = await fetch(request.url(), {
    method: request.method(),
    body: request.postData(),
    headers: { 'content-type': request.headers()['content-type'] || 'application/json' },
    signal: AbortSignal.timeout(15000),
  });
  return request.respond({
    status: response.status,
    headers: { ...CORS_HEADERS, 'content-type': response.headers.get('content-type') || 'application/json' },
    body: Buffer.from(await response.arrayBuffer()),
  });
};

const renderRoute = async (browser, origin, route) => {
  const page = await browser.newPage();
  try {
    await page.evaluateOnNewDocument(() => {
      window.__PRERENDER__ = true;
    });
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    await page.setViewport({ width: 1280, height: 900 });
    page.on('pageerror', (error) => warn(`${route}: page error: ${error.message}`));
    await page.setRequestInterception(true);
    page.on('request', (request) => {
      if (SANITY_REQUEST.test(request.url())) {
        proxySanityRequest(request).catch(() => request.abort());
      } else if (request.resourceType() === 'media' || BLOCKED_REQUEST.test(request.url())) {
        request.abort();
      } else {
        request.continue();
      }
    });

    await page.goto(`${origin}${route}`, { waitUntil: 'networkidle0', timeout: 45000 });
    // Every page renders <Seo> once its data is ready; Helmet marks its tags
    // with data-rh. Loading states (e.g. a blog post being fetched) have none.
    await page.waitForSelector('meta[name="robots"][data-rh]', { timeout: 20000 });
    await page.evaluate(autoScroll);
    await new Promise((resolve) => setTimeout(resolve, 1200));

    const html = (await page.content()).replaceAll(origin, SITE_URL);
    const isNoindex = /<meta[^>]+name="robots"[^>]+content="noindex/.test(html);
    const expectNoindex = route === NOT_FOUND_ROUTE || NOINDEX_ROUTES.includes(route);
    if (isNoindex !== expectNoindex) {
      throw new Error(isNoindex ? 'rendered a noindex page (not found?)' : 'expected a noindex page');
    }
    return html;
  } finally {
    await page.close();
  }
};

const prerender = async (routes) => {
  const { default: puppeteer } = await import('puppeteer');
  const server = await preview({
    logLevel: 'warn',
    preview: { port: 4179, strictPort: false, open: false },
  });
  const origin = server.resolvedUrls.local[0].replace(/\/$/, '');
  const browser = await puppeteer.launch({
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      // Pages render in parallel tabs; without these Chrome throttles
      // requestAnimationFrame in background tabs, which stalls Helmet's head
      // updates and framer-motion animations.
      '--disable-background-timer-throttling',
      '--disable-backgrounding-occluded-windows',
      '--disable-renderer-backgrounding',
    ],
  });

  const results = new Map();
  const failures = [];
  try {
    const queue = [...routes];
    const worker = async () => {
      while (queue.length) {
        const route = queue.shift();
        try {
          results.set(route, await renderRoute(browser, origin, route));
        } catch (error) {
          failures.push(route);
          warn(`prerender failed for ${route}: ${error.message}`);
        }
      }
    };
    await Promise.all(Array.from({ length: CONCURRENCY }, worker));
  } finally {
    await browser.close();
    await server.close();
  }

  // Write only after crawling: the preview server must keep serving the
  // original SPA entry while pages render.
  for (const [route, html] of results) {
    const file = distPath(routeToFile(route));
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, html);
  }
  return { rendered: results.size, failures };
};

const main = async () => {
  // The SPA entry, before index.html is overwritten by the prerendered home page.
  await copyFile(distPath('index.html'), distPath('spa-shell.html'));
  // Fallback 404 page (the SPA renders NotFound for unknown paths); replaced
  // by a prerendered version below when Chrome is available.
  await copyFile(distPath('index.html'), distPath('404.html'));
  await writeHeaders();

  const posts = await fetchBlogPosts();
  const sitemapCount = await writeSitemap(posts);
  await writeLlmsTxt(posts);
  log(`wrote _headers, spa-shell.html, 404.html, llms.txt and sitemap.xml (${sitemapCount} URLs)`);

  const routes = [
    ...INDEXABLE_ROUTES,
    ...NOINDEX_ROUTES,
    ...posts.map((post) => `/blog/${post.slug}`),
    NOT_FOUND_ROUTE,
  ];

  try {
    const { rendered, failures } = await prerender(routes);
    log(`prerendered ${rendered}/${routes.length} routes`);
    if (failures.length && STRICT) throw new Error(`failed routes: ${failures.join(', ')}`);
  } catch (error) {
    if (STRICT) throw error;
    warn(`prerendering skipped (${error.message}). The site will work as a client-rendered SPA.`);
  }

  // Sanity check: the shell must still be the bare SPA entry.
  const shell = await readFile(distPath('spa-shell.html'), 'utf8');
  if (!shell.includes('<div id="root"></div>')) throw new Error('spa-shell.html is not the SPA entry');
};

main().catch((error) => {
  console.error('[postbuild] FAILED:', error);
  process.exit(1);
});
