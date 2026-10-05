import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { client, postsQuery, sanityImageUrl } from '../utils/sanityClient';
import Seo from '../components/common/Seo';
import { buildBreadcrumbList } from '../utils/structuredData';
import PageShell from '../components/layout/PageShell';

const Blog = () => {
  const { t, i18n } = useTranslation();

  const seo = (
    <Seo
      title={t('seo.blog.title')}
      description={t('seo.blog.description')}
      path="/blog"
      jsonLd={buildBreadcrumbList([
        { name: 'Home', url: '/' },
        { name: 'Blog', url: '/blog' },
      ])}
    />
  );

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Add timeout to prevent hanging requests
        const timeoutPromise = new Promise((_, reject) => 
          setTimeout(() => reject(new Error('Request timeout')), 10000)
        );
        
        const fetchPromise = client.fetch(postsQuery(i18n.language));
        const data = await Promise.race([fetchPromise, timeoutPromise]);
        
        if (!data) {
          throw new Error('No data received from Sanity');
        }
        setPosts(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error('Error fetching blog posts:', err);
        setError(err.message === 'Request timeout' ? 
          'Blog posts are taking longer than expected to load. Please try again.' : 
          t('blog.error.fetchError'));
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [t, i18n.language, retryCount]);

  if (loading) {
    return (
      <PageShell>
        {seo}
        <div className="max-w-6xl mx-auto px-4 pt-28 sm:pt-36 lg:pt-48 pb-16" role="status" aria-live="polite">
          <span className="sr-only">{t('blog.loading')}</span>
          {/* Skeleton matching the post cards, so the layout doesn't jump when posts arrive. */}
          <div className="mx-auto mb-12 h-10 w-64 max-w-full animate-pulse rounded-lg bg-primary/10" />
          <div className="space-y-6" aria-hidden="true">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex flex-col sm:flex-row gap-4 rounded-2xl border border-[#e2e8f0] bg-[#f8fafc]/80 p-8 shadow-xl">
                <div className="flex-1 space-y-3">
                  <div className="h-6 w-3/4 animate-pulse rounded bg-primary/10" />
                  <div className="h-4 w-full animate-pulse rounded bg-primary/10" />
                  <div className="h-4 w-5/6 animate-pulse rounded bg-primary/10" />
                  <div className="h-3 w-32 animate-pulse rounded bg-primary/10" />
                </div>
                <div className="h-48 w-full sm:h-32 sm:w-32 animate-pulse rounded-xl bg-primary/10" />
              </div>
            ))}
          </div>
        </div>
      </PageShell>
    );
  }

  if (error) {
    return (
      <PageShell>
        {seo}
        <div className="max-w-6xl mx-auto px-4 pt-28 sm:pt-36 lg:pt-48">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h2 className="text-2xl font-bold text-red-600">{t('blog.error.title')}</h2>
            <p className="mt-2 text-[17px] text-primary/80">{error}</p>
            <button 
              onClick={() => setRetryCount(prev => prev + 1)}
              className="mt-4 px-6 py-3 bg-primary text-white rounded-full font-semibold hover:bg-primary-dark transition-colors duration-300"
            >
              {t('blog.error.tryAgain')}
            </button>
          </motion.div>
        </div>
      </PageShell>
    );
  }

  return (
    <>
      {seo}
      <PageShell>
        <section className="w-full py-16">
          <div className="max-w-6xl mx-auto px-4 pt-28 sm:pt-36 lg:pt-48">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl font-bold text-center text-primary mb-12"
            >
              {t('blog.title')}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[17px] text-center text-primary/80 mb-12"
            >
              {t('blog.meta.description')}
            </motion.p>
            <div className="space-y-6">
              {posts.length > 0 ? (
                posts.map((post, index) => (
                  <motion.div 
                    key={post._id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Link to={`/blog/${post.slug}`}>
                      <motion.div 
                        whileHover={{ scale: 1.02 }}
                        transition={{ type: "spring", stiffness: 300 }}
                        className="bg-[#f8fafc]/80 backdrop-blur-sm shadow-xl rounded-2xl p-8 border border-[#e2e8f0] transition-all duration-300 hover:bg-[#f1f5f9]/90"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                          <div className="flex-grow min-w-0">
                            <h3 className="text-xl sm:text-2xl font-semibold text-primary">{post.title}</h3>
                            {post.abstract && (
                              <p className="mt-2 text-primary/90 text-base italic">{post.abstract}</p>
                            )}
                            {post.excerpt && (
                              <p className="mt-2 text-primary/80 text-base">{post.excerpt}</p>
                            )}
                            {post.publishedAt && (
                              <p className="mt-2 text-sm text-primary/60">
                                {new Date(post.publishedAt).toLocaleDateString(i18n.language, {
                                  year: 'numeric',
                                  month: 'long',
                                  day: 'numeric'
                                })}
                              </p>
                            )}
                          </div>
                          {post.mainImage && (
                            <motion.div 
                              whileHover={{ scale: 1.05 }}
                              transition={{ type: "spring", stiffness: 300 }}
                              className="sm:ml-6 flex-shrink-0 w-full sm:w-auto"
                            >
                              <img 
                                src={sanityImageUrl(post.mainImage, { width: 640, height: 384, fit: 'crop' })}
                                loading="lazy"
                                decoding="async"
                                alt={`${t('blog.featuredImageAlt')} ${post.title}`}
                                className="w-full sm:w-32 h-48 sm:h-32 object-cover rounded-xl shadow-md"
                              />
                            </motion.div>
                          )}
                        </div>
                      </motion.div>
                    </Link>
                  </motion.div>
                ))
              ) : (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center"
                >
                  <h2 className="text-2xl font-semibold text-primary mb-4">Coming Soon: Developer Blog</h2>
                  <p className="text-[17px] text-primary/80 mb-6">
                    We're preparing exciting content about web development, cybersecurity, and programming. 
                    Check back soon for in-depth articles and tutorials.
                  </p>
                  
                  {/* Fallback content for SEO */}
                  <div className="text-left max-w-4xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="bg-white/50 p-6 rounded-lg border">
                        <h3 className="text-xl font-semibold text-primary mb-3">Web Development</h3>
                        <p className="text-primary/70 mb-3">
                          Learn about modern web development practices, React best practices, and JavaScript frameworks.
                        </p>
                        <ul className="text-sm text-primary/60 space-y-1">
                          <li>• React & Next.js Development</li>
                          <li>• JavaScript ES6+ Features</li>
                          <li>• CSS & Tailwind CSS</li>
                          <li>• API Development & Integration</li>
                        </ul>
                      </div>
                      
                      <div className="bg-white/50 p-6 rounded-lg border">
                        <h3 className="text-xl font-semibold text-primary mb-3">Cybersecurity</h3>
                        <p className="text-primary/70 mb-3">
                          Discover security best practices, vulnerability assessment, and penetration testing techniques.
                        </p>
                        <ul className="text-sm text-primary/60 space-y-1">
                          <li>• Web Application Security</li>
                          <li>• Penetration Testing</li>
                          <li>• Security Auditing</li>
                          <li>• Vulnerability Management</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </section>
      </PageShell>
    </>
  );
};

export default Blog;
    
