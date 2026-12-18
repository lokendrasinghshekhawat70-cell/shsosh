import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, Users } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import AnimatedCounter from '../common/AnimatedCounter';
import { AboutStudioVisual } from '../visuals/TechIllustrations';
import { COMPANY_STATS } from '../../data/companyData';

export default function AboutSection() {
  return (
    <section id="about" className="relative py-24 lg:py-32 bg-[#070a15]/40 backdrop-blur-[2px] overflow-hidden">
      <div className="pointer-events-none absolute top-0 right-0 w-[460px] h-[460px] bg-blue-600/10 blur-[140px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="About Our Company"
          title="Innovation Meets"
          highlight="Technology"
          subtitle="We are a multidisciplinary collective of game architects, full-stack engineers, and creative designers building digital products that define categories."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Visual */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-3xl overflow-hidden gradient-border-card p-2 shadow-2xl">
              <div className="rounded-2xl overflow-hidden aspect-[4/3]">
                <AboutStudioVisual />
              </div>
              <div className="absolute bottom-6 left-6 right-6 glass-card rounded-2xl p-4 flex items-center justify-between">
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-cyan-300">
                    Headquarters &amp; Studio
                  </div>
                  <div className="text-sm font-semibold text-white mt-0.5">
                    Gopalpura, Near Drishti Coaching, Jaipur
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-mono bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                  Accepting Q1 Projects
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Narrative + Mission/Vision/Team */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6"
          >
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              At <span className="text-white font-semibold">Shsosh Private Lvt</span>, we bridge the gap between high-art interactive entertainment and enterprise-grade software engineering. Whether crafting a multiplayer 3D universe or a mission-critical web platform, we obsess over performance, visual craft, and measurable impact.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="glass-card rounded-2xl p-5 hover:border-cyan-400/35 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-300 mb-3">
                  <Target className="w-5 h-5" />
                </div>
                <h3 className="font-display text-lg font-semibold text-white">Our Mission</h3>
                <p className="mt-1.5 text-sm text-slate-400 leading-relaxed">
                  Empower ambitious brands and studios with immersive games, resilient software, and unforgettable digital experiences.
                </p>
              </div>

              <div className="glass-card rounded-2xl p-5 hover:border-purple-400/35 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-purple-300 mb-3">
                  <Eye className="w-5 h-5" />
                </div>
                <h3 className="font-display text-lg font-semibold text-white">Our Vision</h3>
                <p className="mt-1.5 text-sm text-slate-400 leading-relaxed">
                  To set the global benchmark for creative technology where real-time 3D, web engineering, and human-centric design converge.
                </p>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-5 flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-blue-300 shrink-0">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display text-base font-semibold text-white">
                  Creative &amp; Engineering Team
                </h3>
                <p className="mt-1 text-sm text-slate-400 leading-relaxed">
                  Our 15+ senior game developers, 3D technical artists, React/Next.js architects, and UI/UX strategists collaborate in agile pods dedicated to your product.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Animated Statistics Row */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-5">
          {COMPANY_STATS.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="gradient-border-card rounded-2xl p-6 text-center hover:-translate-y-1 transition-transform"
            >
              <div className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold gradient-text">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </div>
              <div className="mt-2 text-sm font-medium text-slate-300">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
