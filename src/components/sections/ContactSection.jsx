import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon, DribbbleIcon, WhatsappIcon } from '../common/SocialIcons';
import SectionHeading from '../common/SectionHeading';
import { COMPANY_INFO, SERVICES } from '../../data/companyData';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  service: '',
  budget: '',
  description: '',
};

export default function ContactSection() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [whatsappLink, setWhatsappLink] = useState('');

  const validate = () => {
    const next = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!/^[6-9]\d{9}$/.test(form.phone.trim())) {
      next.phone = 'Enter a valid 10-digit Indian mobile number (starting with 6-9).';
    }
    if (!form.service) {
      next.service = 'Please select a service.';
    }
    if (!form.budget) {
      next.budget = 'Please choose an estimated budget.';
    }
    if (!form.description.trim() || form.description.trim().length < 15) {
      next.description = 'Please describe your project (at least 15 characters).';
    }
    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const nextValue =
      name === 'phone' ? value.replace(/\D/g, '').slice(0, 10) : value;
    setForm((prev) => ({ ...prev, [name]: nextValue }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const message = [
      `Hello ${COMPANY_INFO.legalName},`,
      `I would like to discuss a project:`,
      `• Name: ${form.fullName.trim()}`,
      `• Email: ${form.email.trim()}`,
      `• Phone: +91 ${form.phone.trim()}`,
      `• Service: ${form.service}`,
      `• Budget: ${form.budget}`,
      `• Details: ${form.description.trim()}`,
    ].join('\n');

    const url = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(message)}`;
    setWhatsappLink(url);
    setErrors({});
    setSubmitted(true);
    setForm(INITIAL_FORM);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="relative py-24 lg:py-32 bg-transparent overflow-hidden">
      <div className="pointer-events-none absolute -bottom-24 left-0 w-[480px] h-[480px] bg-cyan-500/10 blur-[150px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Start Your Project"
          title="HAVE AN IDEA?"
          highlight="LET'S BUILD IT."
          subtitle="Tell us about your game, website, mobile app, or enterprise platform. Our solution architects respond within 24 hours."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Contact Details */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="gradient-border-card rounded-3xl p-7 sm:p-8 space-y-6">
              <div>
                <h3 className="font-display text-2xl font-bold text-white">Direct Channels</h3>
                <p className="mt-2 text-sm text-slate-400">
                  Prefer direct outreach? Connect with our studio leads across our global hubs.
                </p>
              </div>

              <div className="space-y-4">
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="flex items-start gap-4 p-4 rounded-2xl bg-slate-900/70 border border-white/10 hover:border-cyan-400/40 transition-colors"
                >
                  <div className="p-2.5 rounded-xl bg-cyan-500/15 text-cyan-300">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-mono uppercase text-slate-400">Email Us</div>
                    <div className="text-sm font-semibold text-white mt-0.5">{COMPANY_INFO.email}</div>
                  </div>
                </a>

                <div className="space-y-3">
                  {COMPANY_INFO.contacts.map((person) => (
                    <div
                      key={person.phone}
                      className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-slate-900/70 border border-white/10 hover:border-purple-400/40 transition-colors"
                    >
                      <div className="flex items-start gap-3">
                        <div className="p-2.5 rounded-xl bg-purple-500/15 text-purple-300 shrink-0">
                          <Phone className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="text-xs font-mono uppercase text-slate-400">
                            {person.name}
                          </div>
                          <a
                            href={`tel:${person.phone.replace(/\s+/g, '')}`}
                            className="text-sm font-semibold text-white hover:text-cyan-300 transition-colors"
                          >
                            {person.phone}
                          </a>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <a
                          href={`https://wa.me/${person.raw}`}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`WhatsApp ${person.name}`}
                          className="p-2 rounded-lg bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 hover:bg-emerald-500/25 transition-colors"
                        >
                          <WhatsappIcon className="w-4 h-4" />
                        </a>
                        <a
                          href={`tel:${person.phone.replace(/\s+/g, '')}`}
                          aria-label={`Call ${person.name}`}
                          className="p-2 rounded-lg bg-cyan-500/15 border border-cyan-400/35 text-cyan-300 hover:bg-cyan-500/25 transition-colors"
                        >
                          <Phone className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-900/70 border border-white/10">
                  <div className="p-2.5 rounded-xl bg-blue-500/15 text-blue-300">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-mono uppercase text-slate-400">Office Location</div>
                    <div className="text-sm font-semibold text-white mt-0.5">{COMPANY_INFO.address}</div>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <div className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                  Connect With Us
                </div>
                <div className="flex items-center gap-3">
                  {[
                    { icon: GithubIcon, href: COMPANY_INFO.socials.github, label: 'GitHub' },
                    { icon: LinkedinIcon, href: COMPANY_INFO.socials.linkedin, label: 'LinkedIn' },
                    { icon: TwitterIcon, href: COMPANY_INFO.socials.twitter, label: 'Twitter' },
                    { icon: DribbbleIcon, href: COMPANY_INFO.socials.dribbble, label: 'Dribbble' },
                  ].map((s) => {
                    const Icon = s.icon;
                    return (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={s.label}
                        className="p-3 rounded-xl bg-slate-900/80 border border-white/10 text-slate-300 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors"
                      >
                        <Icon className="w-4 h-4" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <div className="gradient-border-card rounded-3xl p-7 sm:p-9">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center space-y-4"
                >
                  <div className="mx-auto w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    Redirecting to WhatsApp!
                  </h3>
                  <p className="text-slate-300 max-w-md mx-auto text-sm sm:text-base">
                    Your inquiry details have been prepared for {COMPANY_INFO.legalName}. If WhatsApp did not open automatically, click below.
                  </p>
                  <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                    {whatsappLink && (
                      <a
                        href={whatsappLink}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 transition-colors"
                      >
                        <WhatsappIcon className="w-4 h-4" />
                        Open WhatsApp Chat
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-6 py-3 rounded-full text-sm font-semibold text-cyan-300 border border-cyan-400/40 hover:bg-cyan-500/10 transition-colors"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="fullName" className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2">
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        value={form.fullName}
                        onChange={handleChange}
                        placeholder="Alex Mercer"
                        className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs text-rose-400">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2">
                        Email Address *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="alex@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    <div>
                      <label htmlFor="phone" className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2">
                        Phone Number (India +91) *
                      </label>
                      <div className="flex items-center rounded-xl bg-slate-950/80 border border-white/15 focus-within:border-cyan-400 transition-colors overflow-hidden">
                        <span className="px-3 py-3 text-sm font-mono text-cyan-300 bg-white/5 border-r border-white/10 select-none">
                          +91
                        </span>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          inputMode="numeric"
                          maxLength={10}
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="9876543210"
                          className="w-full px-3 py-3 bg-transparent text-white placeholder-slate-500 focus:outline-none"
                        />
                      </div>
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-rose-400">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="service" className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2">
                        Select Service *
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={form.service}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-white/15 text-white focus:outline-none focus:border-cyan-400 transition-colors"
                      >
                        <option value="">Choose service...</option>
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p className="mt-1.5 text-xs text-rose-400">{errors.service}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="budget" className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2">
                        Project Budget *
                      </label>
                      <select
                        id="budget"
                        name="budget"
                        value={form.budget}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-white/15 text-white focus:outline-none focus:border-cyan-400 transition-colors"
                      >
                        <option value="">Select range...</option>
                        <option value="$5k - $15k">$5,000 – $15,000</option>
                        <option value="$15k - $35k">$15,000 – $35,000</option>
                        <option value="$35k - $75k">$35,000 – $75,000</option>
                        <option value="$75k+">$75,000+</option>
                      </select>
                      {errors.budget && (
                        <p className="mt-1.5 text-xs text-rose-400">{errors.budget}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="description" className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2">
                      Project Description *
                    </label>
                    <textarea
                      id="description"
                      name="description"
                      rows={4}
                      value={form.description}
                      onChange={handleChange}
                      placeholder="Tell us about your vision, target platforms, timeline, and key goals..."
                      className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors resize-none"
                    />
                    {errors.description && (
                      <p className="mt-1.5 text-xs text-rose-400">{errors.description}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 hover:from-cyan-400 hover:to-purple-500 shadow-[0_0_28px_rgba(56,189,248,0.35)] hover:shadow-[0_0_38px_rgba(139,92,246,0.5)] hover:-translate-y-0.5 transition-all duration-200"
                  >
                    Submit Inquiry
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
