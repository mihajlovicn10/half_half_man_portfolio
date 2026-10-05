// Self-hosted fonts (no requests to Google: faster, and no visitor data sent to
// a third party, which matters under the GDPR). Each file only declares
// @font-face rules with unicode-range, so browsers download a subset only when
// the page actually uses those characters.
//
// Poppins is the brand font but has no Greek or Cyrillic glyphs, so Manrope
// fills in for those scripts (see the font stack in tailwind.config.js).
import '@fontsource/poppins/latin-300.css';
import '@fontsource/poppins/latin-ext-300.css';
import '@fontsource/poppins/latin-400.css';
import '@fontsource/poppins/latin-ext-400.css';
import '@fontsource/poppins/latin-500.css';
import '@fontsource/poppins/latin-ext-500.css';
import '@fontsource/poppins/latin-600.css';
import '@fontsource/poppins/latin-ext-600.css';
import '@fontsource/poppins/latin-700.css';
import '@fontsource/poppins/latin-ext-700.css';

import '@fontsource/manrope/greek-400.css';
import '@fontsource/manrope/greek-500.css';
import '@fontsource/manrope/greek-600.css';
import '@fontsource/manrope/greek-700.css';
import '@fontsource/manrope/cyrillic-400.css';
import '@fontsource/manrope/cyrillic-500.css';
import '@fontsource/manrope/cyrillic-600.css';
import '@fontsource/manrope/cyrillic-700.css';
