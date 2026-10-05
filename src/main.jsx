import React from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import './i18n/i18n.js'
import { initGtagConsentDefaults } from './utils/analytics.js'

initGtagConsentDefaults()

// Prerendered pages (scripts/postbuild.mjs) ship full HTML for crawlers and
// first paint. We deliberately render fresh instead of hydrating: animations,
// randomised hero effects and the visitor's language/motion preferences make
// the first client render differ from the saved markup, so hydration would
// fail and fall back to a full client render anyway (React errors #418/#423).
createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
