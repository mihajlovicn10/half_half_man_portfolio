import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import LoadingSpinner from './LoadingSpinner';

// Suspense fallback while a page's code loads. Most loads finish within a few
// hundred milliseconds (pages are preloaded in the background), so the spinner
// only appears after a short delay to avoid a flash on fast connections.
const PageLoader = () => {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center" role="status" aria-live="polite">
      {visible && (
        <div className="flex flex-col items-center gap-3">
          <LoadingSpinner size="large" color="primary" />
          <span className="text-sm text-primary/70">{t('common.loading')}</span>
        </div>
      )}
    </div>
  );
};

export default PageLoader;
