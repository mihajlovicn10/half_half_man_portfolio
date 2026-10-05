import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Seo from '../components/common/Seo';
import Collapsible from '../components/common/Collapsible';
import PageShell from '../components/layout/PageShell';
import NotFound from './NotFound';
import { getServiceByKey, getServiceBySlug } from '../data/services';
import { PROJECT_CARDS } from '../data/projectCards';
import { buildBreadcrumbList, buildFaqPage, buildService } from '../utils/structuredData';
import { track } from '../utils/events';

const CheckIcon = () => (
  <svg className="mt-0.5 h-5 w-5 shrink-0 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

const ServiceDetail = () => {
  const { slug } = useParams();
  const { t, i18n } = useTranslation();
  const [openFaq, setOpenFaq] = useState(null);
  const service = getServiceBySlug(slug);

  if (!service) {
    return <NotFound />;
  }

  const content = (field) => t(`servicePages.${service.key}.${field}`, { returnObjects: true });
  const title = t(`services.${service.key}.title`);
  const intro = content('intro');
  const deliverables = content('deliverables');
  const goodFor = content('goodFor');
  const faq = content('faq');
  // A service can define its own process (mentorship); others share the default.
  const process = t(
    i18n.exists(`servicePages.${service.key}.process`) ? `servicePages.${service.key}.process` : 'servicePages.common.process',
    { returnObjects: true }
  );
  const topics = i18n.exists(`servicePages.${service.key}.topics`) ? content('topics') : [];
  const seeAlso = service.seeAlso && getServiceByKey(service.seeAlso);
  // Mentorship speaks to learners, so it can override the business-oriented closing.
  const hasOwnClosing = i18n.exists(`servicePages.${service.key}.closingTitle`);
  const closingTitle = hasOwnClosing ? content('closingTitle') : t('home.closing.title');
  const closingText = hasOwnClosing ? content('closingText') : t('home.closing.subtitle');
  const path = `/services/${service.slug}`;

  return (
    <PageShell>
      <Seo
        title={title}
        description={intro}
        path={path}
        jsonLd={[
          buildService({ name: title, description: intro, url: path }),
          buildFaqPage(faq),
          buildBreadcrumbList([
            { name: 'Home', url: '/' },
            { name: t('nav.services'), url: '/#services' },
            { name: title, url: path },
          ]),
        ]}
      />

      {/* Intro */}
      <section className="max-w-4xl mx-auto px-6 pt-28 sm:pt-36 lg:pt-44 pb-12 text-center">
        <Link to="/#services" className="text-sm font-semibold text-primary/70 hover:text-primary">
          {t('servicePages.common.allServices')}
        </Link>
        <div className="mx-auto mt-6 mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
          <svg className="h-7 w-7 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={service.icon} />
          </svg>
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-primary mb-5">{title}</h1>
        <p className="text-lg sm:text-xl text-primary/80 leading-relaxed">{intro}</p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/contact#schedule"
            onClick={() => track('click_cta', { label: 'service_book_call', service: service.slug })}
            className="inline-flex items-center rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-white shadow-lg transition-colors duration-300 hover:bg-primary-dark"
          >
            {t('home.hero.primaryCta')}
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center rounded-full border border-primary/20 bg-white px-7 py-3.5 text-base font-semibold text-primary transition-colors duration-300 hover:bg-primary/5"
          >
            {t('home.closing.secondaryCta')}
          </Link>
        </div>
      </section>

      {/* What you get + good fit */}
      <section className="max-w-6xl mx-auto px-6 pb-16 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-2xl border border-primary/10 bg-white p-8 shadow-lg">
          <h2 className="text-2xl font-bold text-primary mb-6">{t('servicePages.common.whatYouGet')}</h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {deliverables.map((item) => (
              <li key={item} className="flex gap-3 text-primary/80 leading-relaxed">
                <CheckIcon />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl bg-primary p-8 text-white shadow-lg">
          <h2 className="text-2xl font-bold mb-6">{t('servicePages.common.goodFitFor')}</h2>
          <ul className="space-y-4">
            {goodFor.map((item) => (
              <li key={item} className="flex gap-3 leading-relaxed text-white/90">
                <svg className="mt-0.5 h-5 w-5 shrink-0 text-teal-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {seeAlso && (
        <section className="max-w-6xl mx-auto px-6 pb-16">
          <Link
            to={`/services/${seeAlso.slug}`}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-primary/15 bg-white/70 px-6 py-5 text-primary transition-colors duration-300 hover:bg-white"
          >
            <span>{content('seeAlso')}</span>
            <span className="font-semibold whitespace-nowrap">{t(`services.${seeAlso.key}.title`)} →</span>
          </Link>
        </section>
      )}

      {/* How it works */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <h2 className="text-3xl font-bold text-primary text-center mb-10">{t('servicePages.common.howItWorks')}</h2>
        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((step, index) => (
            <li key={step.title} className="rounded-2xl border border-primary/10 bg-white p-6 shadow-md">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                {index + 1}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-primary">{step.title}</h3>
              <p className="mt-2 text-[15px] text-primary/75 leading-relaxed">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {topics.length > 0 && (
        <section className="max-w-6xl mx-auto px-6 pb-16">
          <h2 className="text-3xl font-bold text-primary text-center mb-10">{t('servicePages.common.topics')}</h2>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {topics.map((topic) => (
              <li key={topic.title} className="rounded-2xl border border-primary/10 bg-white p-6 shadow-md">
                <h3 className="text-lg font-semibold text-primary">{topic.title}</h3>
                <p className="mt-2 text-[15px] text-primary/75 leading-relaxed">{topic.text}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Related work */}
      {service.relatedProjects.length > 0 && (
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <h2 className="text-3xl font-bold text-primary text-center mb-10">{t('servicePages.common.relatedWork')}</h2>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {service.relatedProjects.map((projectSlug) => {
            const card = PROJECT_CARDS[projectSlug];
            return (
              <li key={projectSlug}>
                <Link
                  to={`/projects/${projectSlug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-lg transition-shadow duration-300 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <div className="aspect-video overflow-hidden bg-primary/5">
                    <img
                      src={card.thumbnail}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      width="640"
                      height="360"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-lg font-semibold text-primary mb-2">{t(`projects.items.${card.key}.title`)}</h3>
                    <p className="flex-1 text-[15px] leading-relaxed text-primary/80">{t(`projects.items.${card.key}.summary`)}</p>
                    <span className="mt-4 text-sm font-semibold text-primary">{t('home.featured.readCaseStudy')} →</span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
      )}

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-6 pb-20">
        <h2 className="text-3xl font-bold text-primary text-center mb-10">{t('servicePages.common.faqTitle')}</h2>
        <div className="space-y-4">
          {faq.map((item, index) => (
            <div key={item.question} className="rounded-2xl bg-white shadow-md overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                className="flex w-full items-center justify-between gap-4 rounded-none bg-white px-6 py-5 text-left hover:bg-tertiary/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset"
                aria-expanded={openFaq === index}
                aria-controls={`service-faq-${index}`}
                id={`service-faq-question-${index}`}
              >
                <span className="font-semibold text-primary">{item.question}</span>
                <svg
                  className={`h-5 w-5 shrink-0 text-primary transition-transform duration-300 ${openFaq === index ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <Collapsible
                isOpen={openFaq === index}
                id={`service-faq-${index}`}
                labelledBy={`service-faq-question-${index}`}
              >
                <p className="px-6 pb-6 text-primary/80 leading-relaxed">{item.answer}</p>
              </Collapsible>
            </div>
          ))}
        </div>
      </section>

      {/* Closing call to action */}
      <section className="w-full bg-gradient-to-br from-[#235d74] to-[#1e2c3a] py-16 text-center text-white">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-4">{closingTitle}</h2>
          <p className="text-lg text-white/85 mb-8">{closingText}</p>
          <Link
            to="/contact#schedule"
            onClick={() => track('click_cta', { label: 'service_closing_book_call', service: service.slug })}
            className="inline-flex items-center rounded-full bg-white px-7 py-3.5 text-base font-semibold text-primary shadow-lg transition-colors duration-300 hover:bg-tertiary"
          >
            {t('home.hero.primaryCta')}
          </Link>
        </div>
      </section>
    </PageShell>
  );
};

export default ServiceDetail;
