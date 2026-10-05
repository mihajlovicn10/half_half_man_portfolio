import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import resourcesToBackend from 'i18next-resources-to-backend';

// English is the default and the only language in the main bundle. The others
// are separate chunks, downloaded only when a visitor switches to them
// (changeLanguage waits for the download before switching, so no text flashes).
import en from './locales/en/translation.js';

i18n
  .use(
    resourcesToBackend((language, namespace) =>
      import(`./locales/${language}/translation.js`).then((module) => module.default[namespace])
    )
  )
  .use(initReactI18next)
  .init({
    lng: 'en', // Force English as default language
    fallbackLng: 'en',
    debug: process.env.NODE_ENV === 'development',

    interpolation: {
      escapeValue: false,
    },

    supportedLngs: ['en', 'it', 'es', 'de', 'fr', 'el', 'sr'],

    resources: { en },
    // Use the bundled English resources and load the rest through the backend.
    partialBundledLanguages: true,

    react: {
      // Translations are always present before a language becomes active, so
      // there's nothing to suspend on (and suspending would blank the page).
      useSuspense: false,
      bindI18n: 'languageChanged loaded',
      bindStore: 'added removed',
      nsMode: 'default'
    }
  });

// Handle language change
i18n.on('languageChanged', (lng) => {
  document.documentElement.lang = lng;
  document.documentElement.dir = i18n.dir(lng);
});

export default i18n;
