import React from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  Cpu,
  Palette,
  Zap,
  ShieldCheck,
  Clock,
  Headphones,
  Layers,
  Check,
  X,
} from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { COMPARISON_ROWS, WHY_CHOOSE_US } from '../../data/companyData';

const ICON_MAP = {
  Users,
  Cpu,
  Palette,
  Zap,
  ShieldCheck,
  Clock,
  Headphones,
  Layers,
};

export default function WhyChooseUsSection() {
  return (
    <section id="why-us" className="relative py-24 lg:py-32 bg-transparent overflow-hidden">
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] h-[360px] bg-indigo-600/10 blur-[150px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div>
          <SectionHeading
            badge="Why Choose Us"
            title="Built for Speed,"
            highlight="Scale & Craft"
            subtitle="Why leading startups, game publishers, and global enterprises trust Shsosh with their flagship products."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_US.map((item, idx) => {
              const Icon = ICON_MAP[item.iconName] || Zap;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className="group gradient-border-card rounded-3xl p-6 hover:-translate-y-1.5 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-purple-600/20 border border-cyan-400/30 flex items-center justify-center text-cyan-300 group-hover:scale-110 group-hover:border-cyan-400/70 transition-all">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Comparison Table: Shsosh Private Lvt vs Typical Agencies */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
          className="gradient-border-card rounded-3xl p-6 sm:p-8 lg:p-10 overflow-x-auto"
        >
          <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-cyan-300">
                Agency Comparison
              </span>
              <h3 className="mt-1 font-display text-2xl font-bold text-white">
                How Shsosh Stands Apart
              </h3>
            </div>
          </div>

          <table className="w-full min-w-[600px] text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-xs font-mono uppercase tracking-wider text-slate-400">
                <th className="py-3.5 pr-4">Capability</th>
                <th className="py-3.5 px-4 text-cyan-300">Shsosh</th>
                <th className="py-3.5 pl-4 text-slate-500">Typical Agencies</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 text-sm">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.feature} className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 pr-4 font-medium text-white">{row.feature}</td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center gap-2 text-emerald-300 font-medium">
                      <Check className="w-4 h-4 shrink-0" />
                      {row.us}
                    </span>
                  </td>
                  <td className="py-4 pl-4">
                    <span className="inline-flex items-center gap-2 text-slate-500">
                      <X className="w-4 h-4 shrink-0 text-rose-400/70" />
                      {row.others}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  );
}
