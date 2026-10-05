import { isKnownRoute } from '../src/config/routes.js';
import { securityHeaders } from '../src/config/securityHeaders.js';

// Cloudflare serves static files (including prerendered pages) directly and
// only invokes this Worker when no file matches the request. Known app routes
// that weren't prerendered get the SPA shell; everything else is a real 404
// instead of a "soft 404" that returns the home page with status 200.

const withSecurityHeaders = (response, status = response.status) => {
  const headers = new Headers(response.headers);
  for (const [name, value] of Object.entries(securityHeaders)) headers.set(name, value);
  return new Response(response.body, { status, headers });
};

const serveAsset = (env, request, path) =>
  env.ASSETS.fetch(new Request(new URL(path, request.url), { headers: request.headers }));

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);

    if (isKnownRoute(pathname)) {
      return withSecurityHeaders(await serveAsset(env, request, '/spa-shell'), 200);
    }

    return withSecurityHeaders(await serveAsset(env, request, '/404'), 404);
  },
};
