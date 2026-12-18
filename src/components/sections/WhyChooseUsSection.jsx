import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Users, Cpu, ShieldCheck, Clock, Headphones } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { WHY_CHOOSE_US } from '../../data/companyData';

const ICON_MAP = {
  Sparkles,
  Users,
  Cpu,
  ShieldCheck,
  Clock,
  Headphones,
};

export default function WhyChooseUsSection() {
  return (
    <section id="why-us" className="relative py-24 lg:py-32 bg-transparent overflow-hidden">
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] h-[360px] bg-indigo-600/10 blur-[150px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Why Choose Us"
          title="Built for Speed,"
          highlight="Scale & Craft"
          subtitle="Why leading startups, game publishers, and global enterprises trust Shsosh Private Lvt with their flagship products."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_US.map((item, idx) => {
            const Icon = ICON_MAP[item.iconName] || Sparkles;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="group gradient-border-card rounded-3xl p-7 hover:-translate-y-1.5 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-purple-600/20 border border-cyan-400/30 flex items-center justify-center text-cyan-300 group-hover:scale-110 group-hover:border-cyan-400/70 transition-all">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
