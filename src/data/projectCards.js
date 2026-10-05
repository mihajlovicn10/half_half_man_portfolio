import minivodThumb from '../assets/images/Projects/List/minivod_home.webp';
import minivodMobileThumb from '../assets/images/Projects/List/minivod_mobile_home.webp';
import portfolioThumb from '../assets/images/Projects/List/portfolio_screenshot.webp';
import welearngreekThumb from '../assets/images/Projects/List/wlg_home.webp';
import secureAccessThumb from '../assets/images/Projects/List/saf_login.webp';
import bughuntersThumb from '../assets/images/Projects/List/bht_home.webp';
import webflowThumb from '../assets/images/Projects/List/webflow_home.webp';

// Card data per project slug. `key` is the translation key under
// `projects.items` (title, summary).
export const PROJECT_CARDS = {
  minivod: { key: 'minivod', thumbnail: minivodThumb },
  'minivod-mobile': { key: 'minivodMobile', thumbnail: minivodMobileThumb },
  portfolio: { key: 'portfolio', thumbnail: portfolioThumb },
  welearngreek: { key: 'welearngreek', thumbnail: welearngreekThumb },
  secureaccess: { key: 'secureaccess', thumbnail: secureAccessThumb },
  bughunters: { key: 'bughunters', thumbnail: bughuntersThumb },
  webflow: { key: 'webflow', thumbnail: webflowThumb },
};
