import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../common/SectionHeading';
import { TECHNOLOGIES } from '../../data/companyData';

export default function TechnologiesSection() {
  return (
    <section id="technologies" className="relative py-24 lg:py-32 bg-[#070a15]/40 backdrop-blur-[2px] overflow-hidden">
      <div className="pointer-events-none absolute -top-24 right-1/3 w-[480px] h-[480px] bg-blue-600/10 blur-[150px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Technologies We Use"
          title="Modern Tech Stack"
          highlight="Built to Scale"
          subtitle="We engineer with industry-leading frameworks, cloud databases, cross-platform mobile SDKs, and AAA game engines."
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {TECHNOLOGIES.map((tech, idx) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              whileHover={{ y: -6, scale: 1.03 }}
              className="group gradient-border-card rounded-2xl p-4 flex flex-col items-center text-center transition-all"
            >
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${tech.color} flex items-center justify-center text-slate-950 font-display font-bold text-sm shadow-lg group-hover:scale-110 transition-transform`}
              >
                {tech.code}
              </div>
              <div className="mt-3 font-display text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">
                {tech.name}
              </div>
              <div className="mt-0.5 text-[11px] font-mono text-slate-400">{tech.category}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
