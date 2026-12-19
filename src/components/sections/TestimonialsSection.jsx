import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { TESTIMONIALS } from '../../data/companyData';

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () => setIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const nextSlide = () => setIndex((prev) => (prev + 1) % TESTIMONIALS.length);

  const active = TESTIMONIALS[index];

  return (
    <section id="testimonials" className="relative py-24 lg:py-32 bg-[#070a15]/40 backdrop-blur-[2px] overflow-hidden">
      <div className="pointer-events-none absolute top-0 left-1/3 w-[480px] h-[480px] bg-purple-600/10 blur-[150px]" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Client Testimonials"
          title="Trusted by"
          highlight="Visionary Teams"
          subtitle="Hear from the founders, CTOs, and creative directors we partner with around the world."
        />

        <div className="relative gradient-border-card rounded-3xl p-7 sm:p-12 shadow-2xl">
          <Quote className="absolute top-7 right-8 w-12 h-12 text-cyan-400/15" />

          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.35 }}
              className="space-y-6"
            >
              {/* Star Rating */}
              <div className="flex items-center gap-1.5">
                {Array.from({ length: active.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>

              <blockquote className="font-display text-xl sm:text-2xl lg:text-[1.65rem] text-slate-100 leading-relaxed font-medium">
                &ldquo;{active.review}&rdquo;
              </blockquote>

              <div className="pt-4 flex items-center gap-4">
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${active.gradient} text-white font-display font-bold text-lg shadow-lg`}
                >
                  {active.initials}
                </div>
                <div>
                  <div className="font-display text-lg font-bold text-white">{active.name}</div>
                  <div className="text-sm text-cyan-300">
                    {active.role} &bull; <span className="text-slate-400">{active.company}</span>
                  </div>
                  {active.projectType && (
                    <div className="mt-0.5 text-xs font-mono text-purple-300">
                      Project: {active.projectType}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`View testimonial ${i + 1}`}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    i === index ? 'w-8 bg-gradient-to-r from-cyan-400 to-purple-500' : 'w-2.5 bg-slate-700 hover:bg-slate-500'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous testimonial"
                className="p-2.5 rounded-xl bg-slate-900/90 border border-white/10 text-slate-300 hover:text-white hover:border-cyan-400/50 transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next testimonial"
                className="p-2.5 rounded-xl bg-slate-900/90 border border-white/10 text-slate-300 hover:text-white hover:border-cyan-400/50 transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
