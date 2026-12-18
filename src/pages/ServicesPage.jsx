import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import PageWrapper from '../components/common/PageWrapper';
import SectionHeading from '../components/common/SectionHeading';
import WorkProcessSection from '../components/sections/WorkProcessSection';
import { ServiceIllustration } from '../components/visuals/TechIllustrations';
import { SERVICES } from '../data/companyData';

export default function ServicesPage() {
  return (
    <PageWrapper>
      <section className="pt-32 pb-20 bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Full-Spectrum Capabilities"
            title="Engineering & Creative"
            highlight="Services"
            subtitle="Explore each of our six specialized practices—built to take your game, web platform, or enterprise software from vision to market leadership."
          />

          <div className="space-y-10">
            {SERVICES.map((service, idx) => (
              <motion.div
                key={service.id}
                id={service.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="scroll-mt-28 gradient-border-card rounded-3xl p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-5 rounded-2xl overflow-hidden bg-slate-950 aspect-[16/10] border border-white/10">
                  <ServiceIllustration type={service.illustration} />
                </div>

                <div className="lg:col-span-7 space-y-5">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    {service.title}
                  </h2>
                  <p className="text-slate-300 leading-relaxed">{service.shortDesc}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {service.features.map((feat) => (
                      <div key={feat} className="flex items-center gap-2.5 text-sm text-slate-200">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {service.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-lg text-xs font-mono bg-white/5 border border-white/10 text-cyan-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="pt-2">
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 hover:from-cyan-400 hover:to-purple-500 transition-all"
                    >
                      Request a Proposal
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <WorkProcessSection />
    </PageWrapper>
  );
}
