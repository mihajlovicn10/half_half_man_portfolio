import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import heroVideo from '../assets/videos/hero.mp4';
import heroVideoWebm from '../assets/videos/hero.webm';
import heroPoster from '../assets/images/hero_poster.svg';
import giotaPhoto from '../assets/images/testimonials/giota_gatsi.webp';
import rastkoPhoto from '../assets/images/testimonials/rastko_vicic.webp';
import servicesBackground from '../assets/images/services_background.webp';
import { motion, useScroll, useTransform } from 'framer-motion';
import profileImg from '../assets/images/about/profile_img.webp';
import Seo from '../components/common/Seo';
import { buildProfessionalService, buildWebSite } from '../utils/structuredData';
import minivodThumb from '../assets/images/Projects/List/minivod_home.webp';
import minivodMobileThumb from '../assets/images/Projects/List/minivod_mobile_home.webp';
import welearngreekThumb from '../assets/images/Projects/List/wlg_home.webp';
import { useSectionView } from '../hooks/useSectionView';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { track } from '../utils/events';
import PageShell from '../components/layout/PageShell';
import { getServiceByKey, services } from '../data/services';

// Testimonial text wraps some lines mid-sentence; a line break only starts a
// new paragraph when the previous line ends a sentence.
const toParagraphs = (text) =>
  text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .reduce((paragraphs, line) => {
      const last = paragraphs[paragraphs.length - 1];
      if (last && !/[.!?…"”]$/.test(last)) paragraphs[paragraphs.length - 1] = `${last} ${line}`;
      else paragraphs.push(line);
      return paragraphs;
    }, []);

const Home = () => {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const heroRef = useRef(null); 
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // Lazy-load hero video when hero section enters viewport. It's decorative
  // (under a dark overlay), so skip it on small screens, data-saver
  // connections and for visitors who prefer reduced motion; the poster stays.
  useEffect(() => {
    if (!heroRef.current || shouldLoadVideo || prefersReducedMotion) return;
    if (!window.matchMedia('(min-width: 768px)').matches) return;
    if (navigator.connection?.saveData) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          setShouldLoadVideo(true);
          observer.disconnect();
        }
      },
      {
        root: null,
        threshold: 0.2,
      }
    );

    observer.observe(heroRef.current);

    return () => {
      observer.disconnect();
    };
  }, [shouldLoadVideo, prefersReducedMotion]);

  const testimonials = [

    {
      key: 'giota',
      photo: giotaPhoto
    }, 
    {
      key: 'rastko',
      photo: rastkoPhoto
    }
  ];

  const mentorship = getServiceByKey('mentorship');

  const featuredProjects = [
    { slug: 'minivod', key: 'minivod', thumbnail: minivodThumb },
    { slug: 'minivod-mobile', key: 'minivodMobile', thumbnail: minivodMobileThumb },
    { slug: 'welearngreek', key: 'welearngreek', thumbnail: welearngreekThumb },
  ];

  // Analytics: section views (once per session)
  useSectionView('about');
  useSectionView('services');
  useSectionView('testimonials');

  return (
    <PageShell variant="home">
      <Seo
        title={t('seo.home.title')}
        description={t('seo.home.description')}
        path="/"
        jsonLd={[
          buildWebSite({ description: t('seo.home.description') }),
          buildProfessionalService({
            description: t('seo.home.description'),
            services: services.map(({ key }) => ({
              name: t(`services.${key}.title`),
              description: t(`services.${key}.description`),
            })),
          }),
        ]}
      />
      {/* Dark, clipped backdrop: the parallax hero fades into dark, not white. */}
      <div className="bg-slate-950 overflow-hidden">
      <motion.div 
        ref={heroRef}
        style={{ 
          ...(prefersReducedMotion ? {} : { y, opacity }),
          backgroundImage: `url(${heroPoster})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
        // Note: the page wrapper uses `-mt-20` to offset the fixed navbar.
        // Add 5rem to the hero height so the overlay/hero covers the full
        // visible viewport and doesn't reveal the next section at the bottom.
        className="relative w-full h-[calc(100vh+5rem)] overflow-hidden"
      >
        {shouldLoadVideo && (
          <video
            className="absolute top-0 left-0 w-full h-full object-cover"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            poster={heroPoster}
          >
            <source src={heroVideoWebm} type="video/webm" />
            <source src={heroVideo} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        )}
        
        {/* Single overlay with matrix effect */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/50">
          {!prefersReducedMotion && (
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute text-white/10 font-mono text-sm"
                initial={{ 
                  x: Math.random() * window.innerWidth,
                  y: Math.random() * window.innerHeight,
                  opacity: 0
                }}
                animate={{ 
                  y: [null, -window.innerHeight],
                  opacity: [0, 1, 0]
                }}
                transition={{
                  duration: Math.random() * 10 + 10,
                  repeat: Infinity,
                  delay: Math.random() * 5
                }}
              >
                {`<code>${Math.random().toString(36).substring(2, 8)}</code>`}
              </motion.div>
            ))}
          </div>
          )}
        </div>
        
        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="text-center text-white px-4 pt-16 max-w-4xl mx-auto">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-mono mb-4 drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
              {t('slider.ideas.title')}
            </h1>
            <p className="text-base sm:text-lg md:text-xl mb-8 text-white/90">
              {t('slider.ideas.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                to="/contact#schedule"
                onClick={() => track('click_cta', { label: 'hero_book_call', destination: '/contact#schedule' })}
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-white shadow-lg transition-colors duration-300 hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {t('home.hero.primaryCta', { defaultValue: 'Book a free 30-min call' })}
                <svg className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
              <Link
                to="/projects"
                onClick={() => track('click_cta', { label: 'hero_see_work', destination: '/projects' })}
                className="inline-flex items-center rounded-full border border-white/40 bg-white/10 px-7 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition-colors duration-300 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {t('home.hero.secondaryCta', { defaultValue: 'See the work' })}
              </Link>
            </div>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-16 sm:bottom-12 left-1/2 transform -translate-x-1/2 z-10"
        >
          <div className="flex flex-col items-center">
            <span className="text-white/70 text-sm mb-2">{t('common.scrollToExplore')}</span>
            {prefersReducedMotion ? (
              <svg className="w-6 h-6 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            ) : (
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <svg className="w-6 h-6 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </motion.div>
            )}
          </div>
        </motion.div>
      </motion.div>
      </div>


      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        id="about" 
        className="w-full bg-gradient-to-br from-[#235d74] to-[#1e2c3a] py-24"
      >
        <div className="container mx-auto max-w-5xl px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col items-center mb-16"
          >
            <motion.img 
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
              src={profileImg}
              loading="lazy"
              decoding="async"
              width="96"
              height="96"
              alt={t('about.profileAlt', { defaultValue: 'Half Half Man profile photo' })}
              className="w-24 h-24 mb-6 rounded-full object-cover shadow-lg ring-2 ring-teal-300/20" 
            />
            <h2 className="text-4xl font-bold text-white mb-4 text-center">
              {t('about.title')}
            </h2>
            <p className="text-xl text-teal-300/80 text-center max-w-2xl">
              {t('about.subtitle')}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              {
                key: 'code',
                icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              },
              {
                key: 'athlete',
                icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              },
              {
                key: 'design',
                icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
              },
              {
                key: 'security',
                icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              },
              {
                key: 'communication',
                icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              },
              {
                key: 'brand',
                icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              }
            ].map((block, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                className="flex flex-col items-center text-center"
              >
                <motion.div 
                  whileHover={{ scale: 1.05, boxShadow: "0 10px 20px rgba(0,0,0,0.2)" }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="w-12 h-12 rounded-lg bg-teal-300/10 flex items-center justify-center group-hover:bg-teal-300/20 transition-colors duration-300 mb-4"
                >
                  <svg 
                    className="w-6 h-6 text-teal-300 group-hover:text-teal-200 transition-colors duration-300" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    {block.icon}
                  </svg>
                </motion.div>
                <div className="relative">
                  <motion.div
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="text-center"
                  >
                    <h3 className="text-2xl font-semibold text-teal-300 mb-2">
                      {t(`about.blocks.${block.key}.title`)}
                    </h3>
                    <p className="text-white/90">
                      {t(`about.blocks.${block.key}.description`)}
                    </p>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileHover={{ opacity: 1, scale: 1 }}
                    className="absolute -inset-4 rounded-xl border border-teal-300/10 pointer-events-none"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      
      <section
        id="services"
        className="relative w-full bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${servicesBackground})` }}
      >
        
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60 backdrop-blur-sm z-0"></div>

       
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-24">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4 text-tertiary">{t('services.title')}</h2>
            <p className="text-lg text-tertiary/80 max-w-2xl mx-auto">
              {t('services.subtitle')}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.filter((service) => !service.standalone).map((service, index) => (
              <motion.div
                key={service.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.5,
                  delay: 0.2 + index * 0.1,
                  ease: "easeOut"
                }}
              >
                <Link
                  to={`/services/${service.slug}`}
                  className="group flex h-full flex-col bg-white/10 backdrop-blur-md rounded-2xl p-6 sm:p-8 hover:scale-[1.02] hover:bg-white/15 transition-all duration-300 ease-in-out border border-white/10 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
                >
                  <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center mb-4 mx-auto">
                    <svg className="w-6 h-6 text-tertiary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={service.icon} />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {t(`services.${service.key}.title`)}
                  </h3>
                  <p className="flex-1 text-sm text-gray-300 leading-relaxed">
                    {t(`services.${service.key}.description`)}
                  </p>
                  <span className="mt-4 text-sm font-semibold text-teal-200 group-hover:text-white">
                    {t('servicePages.common.learnMore')} →
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Mentorship is for individuals, not businesses: its own band, not a card. */}
          <Link
            to={`/services/${mentorship.slug}`}
            className="group mt-8 flex flex-col md:flex-row md:items-center gap-5 rounded-2xl border border-teal-300/30 bg-white/10 p-6 sm:p-8 backdrop-blur-md transition-colors duration-300 hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white/10">
              <svg className="h-6 w-6 text-tertiary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mentorship.icon} />
              </svg>
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-lg font-semibold text-white">{t('home.mentorship.title')}</h3>
              <p className="mt-1 text-sm text-gray-300 leading-relaxed">{t('home.mentorship.text')}</p>
            </div>
            <span className="text-center text-sm font-semibold text-teal-200 group-hover:text-white whitespace-nowrap">
              {t('home.mentorship.cta')} →
            </span>
          </Link>
        </div>
      </section>

  

      {/* Featured work */}
      <section id="featured-work" className="w-full bg-tertiary py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-primary mb-4">
              {t('slider.projects.title')}
            </h2>
            <p className="text-lg text-primary/80 max-w-2xl mx-auto">
              {t('slider.projects.subtitle')}
            </p>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <li key={project.slug}>
                <Link
                  to={`/projects/${project.slug}`}
                  onClick={() => track('click_featured_project', { slug: project.slug })}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-lg transition-shadow duration-300 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <div className="aspect-video overflow-hidden bg-primary/5">
                    <img
                      src={project.thumbnail}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      width="640"
                      height="360"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-xl font-semibold text-primary mb-2">
                      {t(`projects.items.${project.key}.title`)}
                    </h3>
                    <p className="text-primary/80 text-[15px] leading-relaxed flex-1">
                      {t(`projects.items.${project.key}.summary`)}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                      {t('home.featured.readCaseStudy', { defaultValue: 'Read the case study' })}
                      <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10 text-center">
            <Link
              to="/projects"
              className="inline-flex items-center rounded-full border border-primary/20 bg-white px-6 py-3 text-sm font-semibold text-primary transition-colors duration-300 hover:bg-primary/5"
            >
              {t('slider.projects.button')}
            </Link>
          </div>
        </div>
      </section>

      <section id="testimonials" className="w-full py-16 bg-gradient-to-b from-white to-[#e2f0fa]">
        <div className="max-w-6xl mx-auto px-4">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-center text-primary mb-12"
          >
            {t('testimonials.title')}
          </motion.h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            {testimonials.map((item, index) => (
              <motion.figure
                key={item.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative bg-white shadow-xl rounded-2xl px-8 pb-8 pt-14 border border-[#e2e8f0]"
              >
                <span className="absolute left-6 top-2 text-7xl leading-none text-primary/10 font-serif" aria-hidden="true">&ldquo;</span>
                <blockquote className="relative space-y-4 text-[17px] text-primary/80 leading-relaxed">
                  {toParagraphs(t(`testimonials.items.${item.key}.feedback`)).map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-4 border-t border-primary/10 pt-6">
                  <img
                    src={item.photo}
                    loading="lazy"
                    decoding="async"
                    width="64"
                    height="64"
                    alt=""
                    className="w-16 h-16 rounded-full object-cover shadow-md ring-2 ring-primary/20 shrink-0"
                  />
                  <div>
                    <p className="text-lg font-semibold text-primary">
                      {t(`testimonials.items.${item.key}.name`)}
                    </p>
                    <p className="text-sm text-primary/70">
                      {t(`testimonials.items.${item.key}.company`)}
                    </p>
                  </div>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* Closing call to action */}
      <section className="w-full bg-gradient-to-br from-[#235d74] to-[#1e2c3a] py-20 text-center text-white">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            {t('home.closing.title', { defaultValue: 'Have a project in mind?' })}
          </h2>
          <p className="text-lg text-white/85 mb-8">
            {t('home.closing.subtitle', { defaultValue: 'Tell Half Half Man what you are building. A free 30-minute call is enough to scope it, spot the risks and agree on next steps.' })}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/contact#schedule"
              onClick={() => track('click_cta', { label: 'closing_book_call', destination: '/contact#schedule' })}
              className="inline-flex items-center rounded-full bg-white px-7 py-3.5 text-base font-semibold text-primary shadow-lg transition-colors duration-300 hover:bg-tertiary"
            >
              {t('home.hero.primaryCta', { defaultValue: 'Book a free 30-min call' })}
            </Link>
            <Link
              to="/contact"
              onClick={() => track('click_cta', { label: 'closing_send_message', destination: '/contact' })}
              className="inline-flex items-center rounded-full border border-white/40 px-7 py-3.5 text-base font-semibold text-white transition-colors duration-300 hover:bg-white/10"
            >
              {t('home.closing.secondaryCta', { defaultValue: 'Send a message' })}
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
};

export default Home;

