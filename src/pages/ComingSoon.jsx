import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useSEO } from '../hooks/useSEO';
import PageShell from '../components/layout/PageShell';

const ComingSoon = () => {
  const { platform } = useParams();
  const { t } = useTranslation();

  const isAppStore = platform === 'app-store';
  const isGooglePlay = platform === 'google-play';

  const kickerKey = isAppStore
    ? 'comingSoon.appStoreKicker'
    : isGooglePlay
      ? 'comingSoon.googlePlayKicker'
      : 'comingSoon.defaultKicker';

  useSEO({
    title: `${t('comingSoon.title')} | Half Half Man`,
    description: t(kickerKey),
    noindex: true,
    nofollow: true,
    type: 'website',
    image: 'https://half-half-man.com/images/og-image.jpg',
  });

  return (
    <PageShell className="flex items-center justify-center">
      <div className="max-w-2xl mx-auto px-6 pt-28 sm:pt-36 lg:pt-40 pb-24 text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-mono tracking-tight text-primary">
          {t('comingSoon.title')}
        </h1>
        <p className="mt-6 text-lg sm:text-xl text-primary/80 leading-relaxed">
          {t(kickerKey)}
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/projects/minivod-mobile"
            className="inline-flex items-center justify-center rounded-full bg-primary text-white px-6 py-3 text-sm font-semibold hover:bg-primary-dark transition-colors duration-300"
          >
            {t('comingSoon.backToProject')}
          </Link>
          <Link
            to="/projects"
            className="inline-flex items-center justify-center rounded-full border border-primary/20 bg-white/60 text-primary px-6 py-3 text-sm font-semibold hover:bg-white transition-colors duration-300"
          >
            {t('comingSoon.backToProjects')}
          </Link>
        </div>
      </div>
    </PageShell>
  );
};

export default ComingSoon;
