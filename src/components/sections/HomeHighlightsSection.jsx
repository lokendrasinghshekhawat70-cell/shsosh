import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Settings,
  Globe,
  TrendingUp,
  Rocket,
  Plane,
  GraduationCap,
  Calendar,
  Utensils,
  HeartPulse,
  Share2,
  Trophy,
  Landmark,
  Briefcase,
  Building2,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { COMPANY_INFO } from '../../data/companyData';

const DREAM_CARDS = [
  {
    icon: Settings,
    title: 'All Sizes Business',
    desc: 'Every business and industry receives a tailored engineering & growth approach.',
  },
  {
    icon: Globe,
    title: 'Keep You in the Loop',
    desc: 'Transparent sprint demos so you always know how your product is performing.',
  },
  {
    icon: TrendingUp,
    title: 'Significant ROI',
    desc: 'Conversion-focused builds engineered to generate qualified leads ready to scale.',
  },
  {
    icon: Rocket,
    title: 'Awesome Results',
    desc: 'Proven 60FPS games and 95+ Lighthouse web platforms delivered on time.',
  },
];

const DOMAINS = [
  { icon: Plane, label: 'Tours & Travels' },
  { icon: GraduationCap, label: 'Education & E-learning' },
  { icon: Calendar, label: 'Events' },
  { icon: Utensils, label: 'Restaurant' },
  { icon: HeartPulse, label: 'Healthcare' },
  { icon: Share2, label: 'Social Networking' },
  { icon: Trophy, label: 'Sports' },
  { icon: Landmark, label: 'Banking' },
  { icon: Briefcase, label: 'Job & Career' },
  { icon: Building2, label: 'Enterprises' },
];

export function GameDreamsSection() {
  return (
    <section className="relative py-20 lg:py-28 bg-[#070a15]/45 backdrop-blur-[2px] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Part 1: Turn Your Game Dreams into Reality */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            className="lg:col-span-5 space-y-5"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono uppercase tracking-[0.2em] text-cyan-300 bg-cyan-500/10 border border-cyan-500/25">
              Connect With Us
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
              Turn Your Game Dreams{' '}
              <span className="gradient-text">into Reality. Let&apos;s Talk</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              At <span className="text-white font-semibold">{COMPANY_INFO.name}</span>, we are creators of enchanting digital experiences—building 2D &amp; 3D games, web platforms, and mobile apps for iOS, Android, Windows, PC, and Web.
            </p>
            <p className="text-sm text-slate-400">
              Got a project idea? Send us your requirements and let&apos;s bring your vision to life.
            </p>
            <div className="pt-1">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 hover:from-cyan-400 hover:to-purple-500 shadow-[0_0_24px_rgba(56,189,248,0.35)] transition-all"
              >
                Hire Developer
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {DREAM_CARDS.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="gradient-border-card rounded-2xl p-6 hover:-translate-y-1 transition-transform"
                >
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center text-cyan-300 mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">{card.title}</h3>
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed">{card.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Part 2: Experienced Developers In Jaipur, India */}
        <div className="gradient-border-card rounded-3xl p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white leading-snug">
              {COMPANY_INFO.name} &ndash;{' '}
              <span className="gradient-text">Experienced Game &amp; Web Developers</span> in Jaipur, India
            </h3>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Looking for an expert game, website, or mobile app development company in Jaipur? {COMPANY_INFO.name} engineers state-of-the-art interactive applications backed by robust APIs, secure architectures, and fluid 60FPS performance.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 hover:text-white transition-colors"
            >
              Learn More About Our Studio
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-white/10 bg-slate-950 aspect-[16/10]">
            <img
              src="/images/3d/about-3d-studio.svg"
              alt="Shsosh Jaipur Development Studio"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function DomainsSection() {
  return (
    <section className="relative py-20 lg:py-28 bg-transparent overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Industries We Work In"
          title="Providing Service in"
          highlight="All Domains"
          subtitle="A business isn't built by products alone—it's built by people. Serve your customers well, and they'll build your success."
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {DOMAINS.map((domain, idx) => {
            const Icon = domain.icon;
            return (
              <motion.div
                key={domain.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="group gradient-border-card rounded-2xl p-6 flex flex-col items-center text-center hover:-translate-y-1 transition-all"
              >
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-600/20 border border-cyan-400/30 flex items-center justify-center text-cyan-300 group-hover:scale-110 transition-transform">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="mt-3.5 font-display text-sm font-semibold text-white">
                  {domain.label}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function SupportCtaSection() {
  const [email, setEmail] = useState('');

  const handleQuickStart = (e) => {
    e.preventDefault();
    const msg = email.trim()
      ? `Hello ${COMPANY_INFO.name}, I'd like to collaborate. My email is ${email.trim()}.`
      : `Hello ${COMPANY_INFO.name}, I'd like to start a collaboration.`;
    window.open(
      `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(msg)}`,
      '_blank',
      'noopener,noreferrer'
    );
    setEmail('');
  };

  return (
    <section className="relative py-20 lg:py-28 bg-[#070a15]/45 backdrop-blur-[2px] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-cyan-300">
              • Our Commitment To You •
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
              Providing Exceptional Customer{' '}
              <span className="gradient-text">Service and Support</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              We also offer website maintenance, mobile game updates, cloud hosting, web app scaling, and digital marketing so your product stays fast, secure, and visible.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                '24/7 Dedicated Live Chat',
                'Robust Security Audits',
                'Weekly Code Updates',
                'High-Speed Cloud Sync',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2.5 text-sm text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 rounded-3xl overflow-hidden gradient-border-card p-2">
            <div className="rounded-2xl overflow-hidden aspect-[16/10] bg-slate-950">
              <img
                src="/images/3d/hero-3d-scene.svg"
                alt="24/7 Engineering Support"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Grow Your Business Banner */}
        <div className="gradient-border-card rounded-3xl p-7 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="max-w-xl space-y-2">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Grow Your Business with <span className="gradient-text">{COMPANY_INFO.name}</span>
            </h3>
            <p className="text-sm text-slate-300">
              Our expert team is ready to build high-performance gaming apps and websites. Enter your email below to start a quick collaboration on WhatsApp.
            </p>
          </div>

          <form
            onSubmit={handleQuickStart}
            className="w-full lg:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter Email"
              aria-label="Enter email to collaborate"
              className="w-full sm:w-64 px-4 py-3.5 rounded-full bg-slate-950/85 border border-white/15 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
            />
            <button
              type="submit"
              className="px-7 py-3.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 hover:from-cyan-400 hover:to-purple-500 shadow-[0_0_24px_rgba(56,189,248,0.35)] transition-all shrink-0"
            >
              Start Now
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
