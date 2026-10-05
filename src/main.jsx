import React from 'react'
import { createRoot } from 'react-dom/client'
import './fonts.js'
import './index.css'
import App from './App.jsx'
import './i18n/i18n.js'
import { initGtagConsentDefaults } from './utils/analytics.js'
import { preloadAllRoutesWhenIdle, preloadRoute } from './routes.js'

initGtagConsentDefaults()

// Prerendered pages (scripts/postbuild.mjs) ship full HTML for crawlers and
// first paint. We deliberately render fresh instead of hydrating: animations,
// randomised hero effects and the visitor's language/motion preferences make
// the first client render differ from the saved markup, so hydration would
// fail and fall back to a full client render anyway (React errors #418/#423).
//
// Load the current page's chunk first, so React replaces the prerendered HTML
// with the real page directly rather than with an empty Suspense fallback.
preloadRoute(window.location.pathname).finally(() => {
  createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  )
  preloadAllRoutesWhenIdle()
})
