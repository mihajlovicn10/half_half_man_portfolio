// True while scripts/postbuild.mjs renders pages to static HTML. Use it to keep
// visitor-specific UI (cookie banner, chatbot) out of the saved markup.
export const isPrerendering = () =>
  typeof window !== 'undefined' && window.__PRERENDER__ === true;
