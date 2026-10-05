import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { track } from '../../utils/events';

// Pages where a "book a call" bar would be redundant.
const HIDDEN_ON = ['/contact', '/thank-you'];

// Phones and tablets only (the desktop navbar already has a "Book a call"
// button). Appears after the first screen and hides while the footer is
// visible, so it never covers footer links.
const MobileStickyCta = () => {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const [scrolledPastFold, setScrolledPastFold] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolledPastFold(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  useEffect(() => {
    const footer = document.querySelector('footer');
    if (!footer) return undefined;
    const observer = new IntersectionObserver(([entry]) => setFooterVisible(entry.isIntersecting));
    observer.observe(footer);
    return () => observer.disconnect();
  }, [pathname]);

  if (HIDDEN_ON.includes(pathname)) return null;
  const visible = scrolledPastFold && !footerVisible;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-primary/95 px-4 py-3 backdrop-blur-md transition-transform duration-300 lg:hidden ${
        visible ? 'translate-y-0' : 'translate-y-full'
      }`}
      aria-hidden={!visible}
      inert={visible ? undefined : ''}
    >
      <Link
        to="/contact#schedule"
        onClick={() => track('click_cta', { label: 'mobile_sticky_book_call', destination: '/contact#schedule' })}
        className="block w-full rounded-full bg-tertiary py-3 text-center text-base font-semibold text-primary shadow-lg"
      >
        {t('home.hero.primaryCta')}
      </Link>
    </div>
  );
};

export default MobileStickyCta;
