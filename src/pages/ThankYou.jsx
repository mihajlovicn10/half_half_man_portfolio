import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Seo from '../components/common/Seo';
import PageShell from '../components/layout/PageShell';

// Shown after a successful contact-form submission. A dedicated URL makes the
// conversion easy to measure (GA4 page view + generate_lead event) and keeps
// the page out of search results.
const ThankYou = () => {
  const { t } = useTranslation();

  return (
    <PageShell>
      <Seo title={t('seo.thankYou.title')} description={t('seo.thankYou.description')} noindex />
      <div className="max-w-2xl mx-auto px-6 pt-36 pb-24 text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
          <svg className="h-8 w-8 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-primary">{t('thankYou.title')}</h1>
        <p className="mt-4 text-lg text-primary/80 leading-relaxed">{t('thankYou.text')}</p>

        <div className="mt-10 rounded-2xl bg-white p-6 sm:p-8 text-left shadow-xl">
          <h2 className="text-lg font-semibold text-primary">{t('contact.form.nextSteps')}</h2>
          <ul className="mt-4 space-y-3 text-primary/80">
            <li>
              <span className="font-medium text-primary">{t('contact.form.nextStepsScheduleLabel')}</span>{' '}
              {t('contact.form.nextStepsSchedule')}
            </li>
            <li>
              <span className="font-medium text-primary">{t('contact.form.nextStepsFaqLabel')}</span>{' '}
              {t('contact.form.nextStepsFaq')}
            </li>
          </ul>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <Link
              to="/contact#schedule"
              className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark transition-colors"
            >
              {t('contact.form.scheduleButton')}
            </Link>
            <Link
              to="/faq"
              className="inline-flex items-center justify-center rounded-full border border-primary/20 bg-white px-5 py-2.5 text-sm font-semibold text-primary hover:bg-primary/5 transition-colors"
            >
              {t('contact.form.faqButton')}
            </Link>
            <Link
              to="/blog"
              className="inline-flex items-center justify-center rounded-full border border-primary/20 bg-white px-5 py-2.5 text-sm font-semibold text-primary hover:bg-primary/5 transition-colors"
            >
              {t('slider.blog.button')}
            </Link>
          </div>
        </div>

        <Link to="/" className="mt-8 inline-block text-sm font-semibold text-primary/70 hover:text-primary">
          {t('notFound.goHome')}
        </Link>
      </div>
    </PageShell>
  );
};

export default ThankYou;
