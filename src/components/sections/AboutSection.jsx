import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, Users, Award, Zap, HeartHandshake, Globe2, Gem } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import AnimatedCounter from '../common/AnimatedCounter';
import {
  ABOUT_PILLARS,
  CAPABILITY_METRICS,
  COMPANY_INFO,
  COMPANY_STATS,
} from '../../data/companyData';

const PILLAR_ICONS = [Target, Zap, HeartHandshake, Globe2, Gem];

export default function AboutSection() {
  return (
    <section id="about" className="relative py-24 lg:py-32 bg-[#08080c]/45 backdrop-blur-[2px] overflow-hidden">
      <div className="pointer-events-none absolute top-0 right-0 w-[460px] h-[460px] bg-red-600/10 blur-[150px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Top Header & Studio Overview */}
        <div>
          <SectionHeading
            badge="About Our Company"
            title="Turning Ideas Into Powerful"
            highlight="Digital Solutions"
            subtitle="Shsosh is a premier game, web, and mobile software agency in Jaipur, India—engineering high-performance digital products for global brands."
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
                <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-slate-950">
                  <img
                    src="/images/3d/about-3d-studio.svg"
                    alt="Shsosh 3D Development & Gaming Studio"
                    loading="lazy"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="absolute bottom-6 left-6 right-6 glass-card rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-red-400">
                      Headquarters &amp; Studio
                    </div>
                    <div className="text-sm font-semibold text-white mt-0.5">
                      Gopalpura, Near Drishti Coaching, Jaipur
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-mono bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                    Accepting Projects
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Right Narrative + Mission/Vision/Leadership */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6 space-y-6"
            >
              <p className="text-zinc-300 text-base sm:text-lg leading-relaxed">
                At <span className="text-white font-semibold">{COMPANY_INFO.legalName}</span>, we bridge high-art interactive entertainment and enterprise-grade software engineering. Led by{' '}
                <span className="text-white font-medium">Abhishek Soni</span>,{' '}
                <span className="text-white font-medium">Lokendra Singh Shekhawat</span>, and{' '}
                <span className="text-white font-medium">Praveen Sharma</span>, our Jaipur studio delivers scalable games, websites, and apps worldwide.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="glass-card rounded-2xl p-5 hover:border-cyan-400/35 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-300 mb-3">
                    <Eye className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">Our Vision</h3>
                  <p className="mt-1.5 text-sm text-zinc-400 leading-relaxed">
                    To set the global benchmark for creative technology where real-time 3D, web engineering, and UX converge.
                  </p>
                </div>

                <div className="glass-card rounded-2xl p-5 hover:border-blue-400/35 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-blue-300 mb-3">
                    <Target className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">Our Mission</h3>
                  <p className="mt-1.5 text-sm text-zinc-400 leading-relaxed">
                    Bringing you lasting success and growth through immersive games, resilient software, and modern design.
                  </p>
                </div>

                <div className="glass-card rounded-2xl p-5 hover:border-purple-400/35 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-purple-300 mb-3">
                    <Zap className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">Our Approach</h3>
                  <p className="mt-1.5 text-sm text-zinc-400 leading-relaxed">
                    Agile two-week sprints, transparent milestone demos, and continuous performance &amp; security audits.
                  </p>
                </div>

                <div className="glass-card rounded-2xl p-5 hover:border-cyan-400/35 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-300 mb-3">
                    <Users className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">Our Expertise</h3>
                  <p className="mt-1.5 text-sm text-zinc-400 leading-relaxed">
                    15+ senior Unity/Unreal developers, React &amp; Next.js architects, AI engineers, and UI/UX strategists.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Corporate Compass: Mission Quote + Capability Progress Bars (Ashtrinox Reference) */}
        <div className="gradient-border-card rounded-3xl p-7 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-[0.2em] text-cyan-300 bg-cyan-500/10 border border-cyan-500/25">
                <Award className="w-3.5 h-3.5" />
                Our Corporate Compass
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                Our Mission &amp; Purpose
              </h3>
              <blockquote className="text-lg sm:text-xl font-display text-zinc-200 border-l-2 border-cyan-400 pl-4 italic">
                &ldquo;We Are On A Mission For Bringing You Lasting Success and Growth.&rdquo;
              </blockquote>
              <p className="text-xs font-mono text-zinc-500">
                * Metrics audited from project deliveries, client retention, and recurring partnerships.
              </p>
            </div>

            <div className="lg:col-span-7 space-y-5">
              {CAPABILITY_METRICS.map((metric, idx) => (
                <div key={metric.label} className="space-y-2">
                  <div className="flex items-center justify-between text-sm font-medium">
                    <span className="text-zinc-200">{metric.label}</span>
                    <span className="font-mono text-cyan-300 font-semibold">{metric.percent}%</span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-zinc-900/90 border border-white/10 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${metric.percent}%` }}
                      viewport={{ once: true, margin: '-40px' }}
                      transition={{ duration: 1, delay: idx * 0.1, ease: 'easeOut' }}
                      className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 shadow-[0_0_14px_rgba(56,189,248,0.5)]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Why Us Pillars */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-red-400">
              Why Us?
            </span>
            <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white">
              Built on Quality, Speed &amp; Trust
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {ABOUT_PILLARS.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="glass-card rounded-2xl p-5 hover:border-red-400/40 hover:-translate-y-1 transition-all"
                >
                  <div className="w-9 h-9 rounded-xl bg-red-500/15 border border-red-500/30 flex items-center justify-center text-red-400 mb-3">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-red-300">
                    {pillar.badge}
                  </div>
                  <h4 className="mt-1 font-display text-base font-bold text-white">
                    {pillar.title}
                  </h4>
                  <p className="mt-1.5 text-xs text-zinc-400 leading-relaxed">{pillar.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Animated Statistics Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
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
              <div className="mt-2 text-sm font-medium text-zinc-300">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
