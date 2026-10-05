import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import portfolioThumb from '../assets/images/Projects/List/portfolio_screenshot.webp';
import welearngreekThumb from '../assets/images/Projects/List/wlg_home.webp';
import secureAccessThumb from '../assets/images/Projects/List/saf_login.webp';
import bughuntersThumb from '../assets/images/Projects/List/bht_home.webp';
import webflowThumb from '../assets/images/Projects/List/webflow_home.webp';
import minivodThumb from '../assets/images/Projects/List/minivod_home.webp';
import minivodMobileThumb from '../assets/images/Projects/List/minivod_mobile_home.webp';
import Seo from '../components/common/Seo';
import { buildBreadcrumbList } from '../utils/structuredData';
import PageShell from '../components/layout/PageShell';
import { sortProjectsNewestFirst } from '../data/projectSortOrder';

const Projects = () => {
  const { t } = useTranslation();

  const [query, setQuery] = useState('');
  const [selectedTech, setSelectedTech] = useState(() => new Set());
  const [selectedTypes, setSelectedTypes] = useState(() => new Set());

  const projects = sortProjectsNewestFirst([
    {
      title: t('projects.items.minivod.title'),
      slug: "minivod",
      summary: t('projects.items.minivod.summary'),
      thumbnail: minivodThumb,
      tech: ['React', 'TypeScript', 'Django', 'PostgreSQL', 'Stripe', 'Lovable'],
      types: ['OTT', 'SaaS'],
    },
    {
      title: t('projects.items.minivodMobile.title'),
      slug: "minivod-mobile",
      summary: t('projects.items.minivodMobile.summary'),
      thumbnail: minivodMobileThumb,
      tech: ['React Native', 'TypeScript', 'Django', 'IAP', 'iOS', 'Android'],
      types: ['OTT', 'Mobile'],
    },
    {
      title: t('projects.items.portfolio.title'),
      slug: "portfolio",
      summary: t('projects.items.portfolio.summary'),
      thumbnail: portfolioThumb,
      tech: ['React', 'Vite', 'Tailwind', 'Framer Motion', 'Sanity', 'SEO', 'Security'],
      types: ['Portfolio'],
    },
    {
      title: t('projects.items.welearngreek.title'),
      slug: "welearngreek",
      summary: t('projects.items.welearngreek.summary'),
      thumbnail: welearngreekThumb,
      tech: ['React', 'Vite', 'Django', 'PostgreSQL', 'REST API', 'JWT'],
      types: ['Edu', 'SaaS'],
    },
    {
      title: t('projects.items.secureaccess.title'),
      slug: "secureaccess",
      summary: t('projects.items.secureaccess.summary'),
      thumbnail: secureAccessThumb,
      tech: ['Django', 'OAuth', 'Python', 'Railway'],
      types: ['Security tool'],
    }, 
    {
      title: t('projects.items.bughunters.title'),
      slug: "bughunters",
      summary: t('projects.items.bughunters.summary'),
      thumbnail: bughuntersThumb,
      tech: ['Python', 'Django', 'Requests', 'Nmap', 'Railway'],
      types: ['Security tool'],
    }, 
    {
      title: t('projects.items.webflow.title'),
      slug: "webflow",
      summary: t('projects.items.webflow.summary'),
      thumbnail: webflowThumb,
      tech: ['Webflow', 'Netlify', 'Design'],
      types: ['Marketing site'],
    }
  ]);

  const normalize = (s) => (s || '').toString().toLowerCase().trim();

  const allTech = Array.from(
    new Set(projects.flatMap((p) => (Array.isArray(p.tech) ? p.tech : [])).map(normalize))
  )
    .filter(Boolean)
    .sort()
    .map((k) => {
      // keep original casing from first match
      const first = projects.flatMap((p) => p.tech || []).find((x) => normalize(x) === k);
      return first || k;
    });

  const allTypes = Array.from(
    new Set(projects.flatMap((p) => (Array.isArray(p.types) ? p.types : [])).map(normalize))
  )
    .filter(Boolean)
    .sort()
    .map((k) => {
      const first = projects.flatMap((p) => p.types || []).find((x) => normalize(x) === k);
      return first || k;
    });

  const filteredProjects = projects.filter((p) => {
    const q = normalize(query);
    const inText = !q || normalize(p.title).includes(q) || normalize(p.summary).includes(q);
    if (!inText) return false;

    const pTech = new Set((p.tech || []).map(normalize));
    const pTypes = new Set((p.types || []).map(normalize));

    const techOk =
      selectedTech.size === 0 || Array.from(selectedTech).some((tKey) => pTech.has(tKey));
    const typeOk =
      selectedTypes.size === 0 || Array.from(selectedTypes).some((tKey) => pTypes.has(tKey));

    return techOk && typeOk;
  });

  const toggleSetValue = (setState, value) => {
    const key = normalize(value);
    setState((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const clearAll = () => {
    setQuery('');
    setSelectedTech(new Set());
    setSelectedTypes(new Set());
  };

  return (
    <>
      <Seo
        title={t('seo.projects.title')}
        description={t('seo.projects.description')}
        path="/projects"
        jsonLd={buildBreadcrumbList([
          { name: 'Home', url: '/' },
          { name: 'Projects', url: '/projects' },
        ])}
      />
      <PageShell>
        <section className="w-full py-16">
          <div className="max-w-6xl mx-auto px-4 pt-28 sm:pt-36 lg:pt-48">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl font-bold text-center text-primary mb-4"
            >
              {t('projects.title')}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-xl text-center text-primary/70 mb-12"
            >
              {t('projects.subtitle')}
            </motion.p>

            {/* Filters */}
            <div className="mb-10 bg-white/70 backdrop-blur-sm border border-primary/10 rounded-2xl p-5">
              <div className="flex flex-col gap-4">
                <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
                  <div className="flex-1">
                    <label className="sr-only" htmlFor="project-search">
                      {t('projects.list.searchLabel')}
                    </label>
                    <input
                      id="project-search"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder={t('projects.list.searchPlaceholder')}
                      className="w-full rounded-xl border border-primary/10 bg-white px-4 py-2.5 text-sm text-primary placeholder:text-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                  <div className="flex items-center gap-3 justify-between sm:justify-end">
                    <div className="text-sm text-primary/70">
                      {filteredProjects.length} / {projects.length}
                    </div>
                    <button
                      type="button"
                      className="text-sm font-semibold text-primary hover:underline"
                      onClick={clearAll}
                      disabled={query === '' && selectedTech.size === 0 && selectedTypes.size === 0}
                    >
                      {t('projects.list.clearAll')}
                    </button>
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <div>
                    <div className="text-xs font-semibold text-primary/70 mb-2">{t('projects.list.filters.technology')}</div>
                    <div className="flex flex-wrap gap-2">
                      {allTech.map((tech) => {
                        const active = selectedTech.has(normalize(tech));
                        return (
                          <button
                            key={tech}
                            type="button"
                            onClick={() => toggleSetValue(setSelectedTech, tech)}
                            className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                              active
                                ? 'bg-primary text-white border-primary'
                                : 'bg-white text-primary border-primary/15 hover:bg-primary/5'
                            }`}
                            aria-pressed={active}
                          >
                            {tech}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <div className="text-xs font-semibold text-primary/70 mb-2">{t('projects.list.filters.projectType')}</div>
                    <div className="flex flex-wrap gap-2">
                      {allTypes.map((type) => {
                        const active = selectedTypes.has(normalize(type));
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => toggleSetValue(setSelectedTypes, type)}
                            className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                              active
                                ? 'bg-primary text-white border-primary'
                                : 'bg-white text-primary border-primary/15 hover:bg-primary/5'
                            }`}
                            aria-pressed={active}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project, index) => (
                <motion.li
                  key={project.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: (index % 3) * 0.05 }}
                >
                  <Link
                    to={`/projects/${project.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white shadow-lg transition-shadow duration-300 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <div className="aspect-video overflow-hidden bg-primary/5">
                      <img
                        src={project.thumbnail}
                        loading="lazy"
                        decoding="async"
                        width="640"
                        height="360"
                        alt=""
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <div className="mb-3 flex flex-wrap gap-2">
                        {(project.types || []).map((type) => (
                          <span key={type} className="px-2.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
                            {type}
                          </span>
                        ))}
                      </div>
                      <h2 className="text-xl font-semibold text-primary mb-2">{project.title}</h2>
                      <p className="flex-1 text-[15px] leading-relaxed text-primary/80">{project.summary}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {(project.tech || []).slice(0, 4).map((tech) => (
                          <span key={tech} className="px-2.5 py-1 rounded-full bg-white text-primary/80 text-xs font-medium border border-primary/10">
                            {tech}
                          </span>
                        ))}
                      </div>
                      <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                        {t('projects.viewDetails')}
                        <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </span>
                    </div>
                  </Link>
                </motion.li>
              ))}
            </ul>
            {filteredProjects.length === 0 && (
              <p className="py-12 text-center text-primary/70">
                {t('projects.list.noResults', { defaultValue: 'No projects match these filters.' })}
              </p>
            )}
          </div>
        </section>
      </PageShell>
    </>
  );
};

export default Projects;
