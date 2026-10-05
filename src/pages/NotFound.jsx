import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Seo from '../components/common/Seo';
import PageShell from '../components/layout/PageShell';

const NotFound = () => {
  const { t } = useTranslation();

  return (
    <PageShell>
      <Seo title={t('seo.notFound.title')} description={t('seo.notFound.description')} noindex />
      <div className="max-w-3xl mx-auto px-6 pt-40 pb-16 text-center">
        <p className="text-primary/80 font-medium">404</p>
        <h1 className="mt-3 text-4xl sm:text-5xl font-bold text-primary">
          {t('notFound.title')}
        </h1>
        <p className="mt-4 text-primary/80">
          {t('notFound.description')}
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary text-tertiary px-5 py-2.5 text-sm font-medium hover:bg-primary/90"
          >
            {t('notFound.goHome')}
          </Link>
          <Link
            to="/projects"
            className="inline-flex items-center justify-center rounded-md border border-primary/20 bg-white/60 text-primary px-5 py-2.5 text-sm font-medium hover:bg-white"
          >
            {t('notFound.viewProjects')}
          </Link>
          <Link
            to="/blog"
            className="inline-flex items-center justify-center rounded-md border border-primary/20 bg-white/60 text-primary px-5 py-2.5 text-sm font-medium hover:bg-white"
          >
            {t('slider.blog.button')}
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center rounded-md border border-primary/20 bg-white/60 text-primary px-5 py-2.5 text-sm font-medium hover:bg-white"
          >
            {t('nav.contact')}
          </Link>
        </div>
      </div>
    </PageShell>
  );
};

export default NotFound;

