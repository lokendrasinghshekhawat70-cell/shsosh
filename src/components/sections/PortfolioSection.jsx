import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X, Layers, Sparkles } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { PORTFOLIO_CATEGORIES, PORTFOLIO_PROJECTS } from '../../data/companyData';

export default function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState('All Projects');
  const [selectedProject, setSelectedProject] = useState(null);

  const filtered =
    activeCategory === 'All Projects'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="portfolio" className="relative py-24 lg:py-32 bg-[#070a15]/40 backdrop-blur-[2px] overflow-hidden">
      <div className="pointer-events-none absolute bottom-0 right-1/4 w-[480px] h-[480px] bg-cyan-500/10 blur-[140px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Our Portfolio"
          title="Selected Works &"
          highlight="Case Studies"
          subtitle="Explore our latest shipped games, enterprise web platforms, mobile applications, and design systems."
        />

        {/* Category Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {PORTFOLIO_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`relative px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  active
                    ? 'text-white shadow-[0_0_25px_rgba(56,189,248,0.3)]'
                    : 'text-slate-300 bg-slate-900/70 border border-white/10 hover:border-cyan-400/40 hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="portfolioFilterPill"
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 -z-0"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.35 }}
                className="group gradient-border-card rounded-3xl overflow-hidden flex flex-col hover:-translate-y-1.5 transition-transform duration-300"
              >
                <div className="relative h-56 overflow-hidden bg-slate-950">
                  <img
                    src={project.image}
                    alt={`${project.name} preview`}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d1224] via-transparent to-transparent" />
                  <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <button
                      type="button"
                      onClick={() => setSelectedProject({ ...project, index: idx })}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-cyan-500 to-purple-600 shadow-lg"
                    >
                      View Project
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-mono bg-slate-950/80 border border-cyan-400/35 text-cyan-300 backdrop-blur-md">
                    {project.category}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <div className="text-xs font-mono text-slate-400">{project.subtitle}</div>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {project.name}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-400 leading-relaxed flex-1">
                    {project.description}
                  </p>

                  <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between">
                    <span className="text-xs font-mono text-purple-300">{project.metrics}</span>
                    <button
                      type="button"
                      onClick={() => setSelectedProject({ ...project, index: idx })}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 hover:text-white transition-colors"
                    >
                      View Project
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-3xl gradient-border-card overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-slate-950/80 border border-white/15 text-slate-300 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="h-56 sm:h-64 bg-slate-950">
                <img
                  src={selectedProject.image}
                  alt={`${selectedProject.name} showcase`}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-3 py-1 rounded-full text-xs font-mono bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                    {selectedProject.category}
                  </span>
                  <span className="text-xs font-mono text-slate-400">
                    Client: {selectedProject.client} • {selectedProject.year}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    {selectedProject.name}
                  </h3>
                  <p className="mt-2 text-slate-300 leading-relaxed">
                    {selectedProject.description}
                  </p>
                </div>

                <div className="glass-card rounded-2xl p-4 flex items-center gap-3">
                  <Sparkles className="w-5 h-5 text-cyan-400 shrink-0" />
                  <div>
                    <div className="text-xs font-mono uppercase text-slate-400">Key Outcome</div>
                    <div className="text-sm font-semibold text-white">{selectedProject.metrics}</div>
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-400 mb-2.5">
                    <Layers className="w-4 h-4 text-purple-400" />
                    Technology Stack
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 rounded-lg text-xs font-mono bg-white/5 border border-white/10 text-slate-200"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <Link
                    to="/contact"
                    onClick={() => setSelectedProject(null)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 hover:from-cyan-400 hover:to-purple-500 transition-all"
                  >
                    Build Something Similar
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
