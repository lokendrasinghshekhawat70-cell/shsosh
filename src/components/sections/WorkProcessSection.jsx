import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeading from '../common/SectionHeading';
import { WORK_PROCESS } from '../../data/companyData';

gsap.registerPlugin(ScrollTrigger);

export default function WorkProcessSection() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.process-line-fill', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 1.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 75%',
          once: true,
        },
      });

      gsap.from('.process-step-card', {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 75%',
          once: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="process" className="relative py-24 lg:py-32 bg-[#070a15]/40 backdrop-blur-[2px] overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Our Work Process"
          title="From Idea to"
          highlight="Global Launch"
          subtitle="A proven, transparent six-stage engineering and design workflow that turns ambitious concepts into ship-ready products."
        />

        <div className="relative">
          {/* Desktop Connecting Line */}
          <div className="hidden lg:block absolute top-11 left-8 right-8 h-0.5 bg-white/10">
            <div className="process-line-fill h-full w-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 shadow-[0_0_14px_rgba(56,189,248,0.6)]" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6">
            {WORK_PROCESS.map((item) => (
              <div
                key={item.num}
                className="process-step-card relative flex flex-col items-start lg:items-center lg:text-center"
              >
                {/* Node Circle */}
                <div className="relative z-10 flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-2xl bg-slate-950 border border-cyan-400/45 shadow-[0_0_25px_rgba(56,189,248,0.2)] mb-5">
                  <span className="font-display text-xl sm:text-2xl font-bold gradient-text">
                    {item.num}
                  </span>
                </div>

                <div className="glass-card rounded-2xl p-5 w-full flex-1 hover:border-cyan-400/40 transition-colors">
                  <h3 className="font-display text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
