import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, ArrowUpRight, Clock, Calendar, X, Sparkles } from 'lucide-react';
import { BLOG_CATEGORIES, BLOG_POSTS } from '../../data/companyData';

export default function BlogSection() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [activePost, setActivePost] = useState(null);

  const filteredPosts = useMemo(() => {
    return BLOG_POSTS.filter((post) => {
      const matchesCat = activeCategory === 'ALL' || post.category === activeCategory;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [query, activeCategory]);

  const featuredPost = filteredPosts.find((p) => p.featured) || filteredPosts[0] || null;
  const remainingPosts = featuredPost
    ? filteredPosts.filter((p) => p.id !== featuredPost.id)
    : [];

  return (
    <section id="blog" className="relative py-24 lg:py-32 bg-transparent overflow-hidden">
      <div className="pointer-events-none absolute top-0 left-1/3 w-[500px] h-[500px] bg-blue-600/10 blur-[150px]" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-[0.2em] text-cyan-300 bg-cyan-500/10 border border-cyan-500/25 mb-5">
            <Sparkles className="w-3.5 h-3.5" />
            Shsosh Digital Insights
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.12]">
            Discover the Future of{' '}
            <span className="gradient-text">Software &amp; Gaming</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-400 leading-relaxed max-w-2xl mx-auto">
            Stay ahead of the curve with engineering roadmaps, development strategies, and industry insights compiled by Shsosh&apos;s development experts.
          </p>
        </motion.div>

        {/* Search & Category Filter Bar */}
        <div className="gradient-border-card rounded-3xl p-4 sm:p-5 mb-10 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 shadow-xl">
          <div className="relative flex-1 max-w-md">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles..."
              aria-label="Search blog articles"
              className="w-full pl-4 pr-11 py-3 rounded-2xl bg-slate-950/80 border border-white/15 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
            />
            <Search className="w-4 h-4 text-cyan-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {BLOG_CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-mono font-semibold tracking-wider transition-all ${
                    active
                      ? 'bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 text-white shadow-[0_0_18px_rgba(56,189,248,0.35)]'
                      : 'bg-slate-900/75 border border-white/10 text-slate-300 hover:text-white hover:border-cyan-400/40'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Empty State */}
        {filteredPosts.length === 0 ? (
          <div className="glass-card rounded-3xl p-12 text-center text-slate-400">
            No articles matched &ldquo;{query}&rdquo;. Try another keyword or reset the category filter.
          </div>
        ) : (
          <div className="space-y-8">
            {/* Featured Article Card */}
            {featuredPost && (
              <motion.article
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                className="group gradient-border-card rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-2xl"
              >
                <div className="relative lg:col-span-6 h-64 lg:h-auto min-h-[270px] overflow-hidden bg-slate-950">
                  <img
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-lg text-[11px] font-mono font-bold uppercase tracking-wider bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg">
                    Featured Article
                  </span>
                </div>

                <div className="lg:col-span-6 p-7 sm:p-9 flex flex-col justify-center space-y-4">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-400">
                    <span className="px-2.5 py-1 rounded-md bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 font-semibold">
                      {featuredPost.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      {featuredPost.date}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      {featuredPost.readTime}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white group-hover:text-cyan-300 transition-colors leading-snug">
                    {featuredPost.title}
                  </h3>

                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    {featuredPost.excerpt}
                  </p>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setActivePost(featuredPost)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 hover:from-cyan-400 hover:to-purple-500 transition-all"
                    >
                      Read Article
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.article>
            )}

            {/* Remaining Articles Grid */}
            {remainingPosts.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {remainingPosts.map((post, idx) => (
                  <motion.article
                    key={post.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.4, delay: idx * 0.07 }}
                    className="group gradient-border-card rounded-3xl overflow-hidden flex flex-col hover:-translate-y-1 transition-transform"
                  >
                    <div className="relative h-44 overflow-hidden bg-slate-950">
                      <img
                        src={post.image}
                        alt={post.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-6 flex-1 flex flex-col space-y-3">
                      <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                        <span className="text-cyan-300 font-semibold">{post.category}</span>
                        <span>{post.readTime}</span>
                      </div>
                      <h3 className="font-display text-lg font-bold text-white group-hover:text-cyan-300 transition-colors leading-snug">
                        {post.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-400 leading-relaxed flex-1">
                        {post.excerpt}
                      </p>
                      <button
                        type="button"
                        onClick={() => setActivePost(post)}
                        className="pt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 hover:text-white transition-colors"
                      >
                        Read Article
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.article>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {activePost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePost(null)}
            className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl gradient-border-card shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActivePost(null)}
                aria-label="Close article"
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-slate-950/85 border border-white/15 text-slate-300 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="h-52 bg-slate-950">
                <img
                  src={activePost.image}
                  alt={activePost.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8 space-y-4">
                <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-400">
                  <span className="px-2.5 py-1 rounded-md bg-cyan-500/15 border border-cyan-400/30 text-cyan-300">
                    {activePost.category}
                  </span>
                  <span>{activePost.date}</span>
                  <span>•</span>
                  <span>{activePost.readTime}</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white leading-snug">
                  {activePost.title}
                </h3>
                <div className="space-y-3 text-sm sm:text-base text-slate-300 leading-relaxed pt-2">
                  {activePost.content.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
