import { createElement } from 'react';

const RELOAD_FLAG = 'hhm_chunk_reload';

// Like React.lazy, but the chunk can be fetched *before* the first render via
// preload(). main.jsx preloads the current route so React renders the page
// straight over the prerendered HTML without a Suspense fallback flash.
export const lazyPage = (loader) => {
  let Component = null;
  let error = null;
  let promise = null;

  const preload = () => {
    promise ??= loader().then(
      (module) => {
        Component = module.default;
        sessionStorage.removeItem(RELOAD_FLAG);
      },
      (loadError) => {
        // After a deploy, old chunk hashes no longer exist. Reload once to pick
        // up the new build instead of showing the error boundary.
        if (!sessionStorage.getItem(RELOAD_FLAG)) {
          sessionStorage.setItem(RELOAD_FLAG, '1');
          window.location.reload();
        }
        error = loadError;
      }
    );
    return promise;
  };

  const LazyPage = (props) => {
    if (error) throw error;
    if (!Component) throw preload(); // Suspense protocol: re-render once loaded
    return createElement(Component, props);
  };
  LazyPage.preload = preload;
  return LazyPage;
};
