import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Gamepad2, Sparkles, ArrowRight, Check } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { GAME_DEV_PROCESS, GAME_SHOWCASE_ITEMS } from '../../data/companyData';

export default function GameShowcaseSection() {
  return (
    <section id="game-showcase" className="relative py-24 lg:py-32 bg-transparent overflow-hidden">
      {/* Animated Gaming Background Elements */}
      <div className="pointer-events-none absolute inset-0 bg-cyber-grid opacity-50" />
      <div className="pointer-events-none absolute -top-20 left-1/4 w-[500px] h-[500px] bg-purple-600/15 blur-[150px] animate-float-slow" />
      <div className="pointer-events-none absolute -bottom-20 right-1/4 w-[480px] h-[480px] bg-cyan-500/15 blur-[140px] animate-float-slow" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Game Development Studio"
          title="WE CREATE GAMES"
          highlight="BEYOND IMAGINATION."
          subtitle="From stylized 2D adventures to ray-traced 3D multiplayer worlds, our game division crafts unforgettable interactive universes."
        />

        {/* 2D & 3D Interactive Showcase Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {GAME_SHOWCASE_ITEMS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              className="group gradient-border-card rounded-3xl overflow-hidden flex flex-col hover:scale-[1.015] transition-transform duration-300"
            >
              <div className="relative h-64 sm:h-72 overflow-hidden bg-slate-950">
                <img
                  src={item.mode === '3d' ? '/images/3d/game-3d-cyber.svg' : '/images/3d/game-3d-fantasy.svg'}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d1224] via-transparent to-transparent" />
                <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-950/80 border border-cyan-400/35 text-xs font-mono text-cyan-300 backdrop-blur-md">
                  <Gamepad2 className="w-3.5 h-3.5" />
                  {item.badge}
                </div>
              </div>

              <div className="p-7 flex-1 flex flex-col">
                <h3 className="font-display text-2xl font-bold text-white">{item.title}</h3>
                <p className="mt-2.5 text-slate-300 text-sm sm:text-base leading-relaxed">
                  {item.description}
                </p>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {item.highlights.map((h) => (
                    <div
                      key={h}
                      className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-slate-200"
                    >
                      <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Game Development Pipeline */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
          className="mt-14 glass-card rounded-3xl p-6 sm:p-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-purple-500/20 border border-purple-400/35 text-purple-300">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  Full-Cycle Game Production Pipeline
                </h3>
                <p className="text-xs font-mono text-slate-400">
                  Concept Art • Character Rigging • Environments • Multiplayer Launch
                </p>
              </div>
            </div>
            <Link
              to="/games"
              className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 hover:text-white transition-colors"
            >
              Explore Game Division
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-6">
            {GAME_DEV_PROCESS.map((stage) => (
              <div
                key={stage.step}
                className="rounded-2xl bg-slate-900/70 border border-white/10 p-5 hover:border-cyan-400/40 transition-colors"
              >
                <span className="font-mono text-xs font-bold text-cyan-400">PHASE {stage.step}</span>
                <h4 className="mt-1.5 font-display text-base font-semibold text-white">
                  {stage.title}
                </h4>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {stage.desc}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
