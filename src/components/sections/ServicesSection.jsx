import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Gamepad2,
  Globe,
  Smartphone,
  Palette,
  Cpu,
  TrendingUp,
  ShoppingBag,
  Search,
  Bot,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { ServiceIllustration } from '../visuals/TechIllustrations';
import { SERVICES } from '../../data/companyData';

const ICON_MAP = {
  Gamepad2,
  Globe,
  Smartphone,
  Palette,
  Cpu,
  TrendingUp,
  ShoppingBag,
  Search,
  Bot,
};

export default function ServicesSection() {
  return (
    <section id="services" className="relative py-24 lg:py-32 bg-transparent overflow-hidden">
      <div className="pointer-events-none absolute top-1/3 left-0 w-[420px] h-[420px] bg-purple-600/10 blur-[140px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Our Services"
          title="End-to-End Digital"
          highlight="Capabilities"
          subtitle="From AAA-grade game engines to high-velocity web platforms, mobile apps, and growth strategies—engineered under one roof."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {SERVICES.map((service, idx) => {
            const Icon = ICON_MAP[service.iconName] || Cpu;
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                className="group gradient-border-card rounded-3xl overflow-hidden flex flex-col hover:scale-[1.02] transition-all duration-300 shadow-xl hover:shadow-[0_20px_50px_rgba(56,189,248,0.14)]"
              >
                {/* Illustration Header */}
                <div className="relative h-44 overflow-hidden bg-slate-950">
                  <div className="w-full h-full group-hover:scale-105 transition-transform duration-500">
                    <ServiceIllustration type={service.illustration} />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d1224] via-transparent to-transparent" />
                  <div
                    className={`absolute top-4 left-4 p-2.5 rounded-xl bg-gradient-to-br ${service.accent} text-white shadow-lg`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                {/* Body */}
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-display text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">
                    {service.shortDesc}
                  </p>

                  <ul className="mt-5 space-y-2 flex-1">
                    {service.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2.5 text-sm text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-4 border-t border-white/10">
                    <Link
                      to={`/services#${service.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 hover:text-white transition-colors group/btn"
                    >
                      Explore More
                      <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
