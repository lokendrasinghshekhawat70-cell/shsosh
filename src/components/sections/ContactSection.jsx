import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Phone,
  Send,
  CheckCircle2,
  Loader2,
  AlertCircle,
  FileText,
} from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { WhatsappIcon } from '../common/SocialIcons';
import { COMPANY_INFO } from '../../data/companyData';

const INTERESTED_SERVICES = [
  'Web Design & Development',
  'E-Commerce Website Design',
  'WordPress Development',
  'Game Development (2D / 3D)',
  'Android App Development',
  'Hybrid App Development',
  'iOS App Development',
  'SEO Services',
  'UI/UX & Graphic Design',
  'Digital Marketing & SMO',
  'Custom Software Development',
  'AI & Automation Solutions',
  'Lead Generation',
  'Others',
];

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  services: [],
  description: '',
};

export default function ContactSection() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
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
      next.phone = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (form.services.length === 0) {
      next.services = 'Please select at least one service.';
    }
    if (!form.description.trim() || form.description.trim().length < 10) {
      next.description = 'Please describe your requirements (at least 10 characters).';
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

  const toggleService = (service) => {
    setForm((prev) => {
      const exists = prev.services.includes(service);
      const services = exists
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service];
      return { ...prev, services };
    });
    if (errors.services) {
      setErrors((prev) => ({ ...prev, services: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitError('');
    setSubmitting(true);

    const selectedServices = form.services.join(', ');
    const payload = {
      name: form.fullName.trim(),
      email: form.email.trim(),
      phone: `+91 ${form.phone.trim()}`,
      services: selectedServices,
      message: form.description.trim(),
      _subject: `New Project Inquiry from ${form.fullName.trim()} - ${COMPANY_INFO.name}`,
    };

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${COMPANY_INFO.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        throw new Error('Email relay unavailable');
      }
    } catch {
      setSubmitError('Direct email relay was unreachable; opening WhatsApp instant chat.');
    } finally {
      setSubmitting(false);
    }

    const message = [
      `Hello ${COMPANY_INFO.name},`,
      `I would like to discuss a project:`,
      `• Name: ${payload.name}`,
      `• Email: ${payload.email}`,
      `• Phone: ${payload.phone}`,
      `• Interested Services: ${payload.services}`,
      `• Message: ${payload.message}`,
    ].join('\n');

    const url = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(message)}`;
    setWhatsappLink(url);
    setSubmitted(true);
    setForm(INITIAL_FORM);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="relative py-24 lg:py-32 bg-transparent overflow-hidden">
      <div className="pointer-events-none absolute -bottom-24 left-0 w-[480px] h-[480px] bg-cyan-500/10 blur-[150px]" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Contact Us"
          title="HAVE AN IDEA?"
          highlight="LET'S BUILD IT."
          subtitle="Share your requirements with us! It becomes a lot more amazing when we get together."
        />

        {/* Split Card Container */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
          className="gradient-border-card rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Left Panel: Contact Form */}
          <div className="lg:col-span-8 p-6 sm:p-8 lg:p-10 bg-[#0b0e1c]/80">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-16 text-center space-y-4"
              >
                <div className="mx-auto w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-display text-2xl font-bold text-white">
                  Redirecting to WhatsApp!
                </h3>
                <p className="text-slate-300 max-w-md mx-auto text-sm sm:text-base">
                  Your details have been prepared for {COMPANY_INFO.name}. If WhatsApp did not open automatically, click below.
                </p>
                <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                  {whatsappLink && (
                    <a
                      href={whatsappLink}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 transition-colors"
                    >
                      <WhatsappIcon className="w-4 h-4" />
                      Open WhatsApp Chat
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-3 rounded-xl text-sm font-semibold text-cyan-300 border border-cyan-400/40 hover:bg-cyan-500/10 transition-colors"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* Row 1: Your Name, Email, Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="fullName" className="block text-xs font-semibold text-slate-200 mb-2">
                      Your Name<span className="text-cyan-400">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      value={form.fullName}
                      onChange={handleChange}
                      placeholder="Enter Full Name"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/80 border border-white/15 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-rose-400">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs font-semibold text-slate-200 mb-2">
                      Email<span className="text-cyan-400">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Enter Email Address"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/80 border border-white/15 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-rose-400">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-xs font-semibold text-slate-200 mb-2">
                      Phone<span className="text-cyan-400">*</span>
                    </label>
                    <div className="flex items-center rounded-xl bg-slate-950/80 border border-white/15 focus-within:border-cyan-400 transition-colors overflow-hidden">
                      <span className="px-2.5 py-2.5 text-xs font-mono text-cyan-300 bg-white/5 border-r border-white/10 select-none">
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
                        placeholder="Enter Phone Number"
                        className="w-full px-3 py-2.5 bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
                      />
                    </div>
                    {errors.phone && (
                      <p className="mt-1 text-xs text-rose-400">{errors.phone}</p>
                    )}
                  </div>
                </div>

                {/* Row 2: Interested Services Checkboxes */}
                <div>
                  <div className="block text-xs font-semibold text-slate-200 mb-3">
                    Interested Services<span className="text-cyan-400">*</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-2.5">
                    {INTERESTED_SERVICES.map((service) => {
                      const checked = form.services.includes(service);
                      return (
                        <label
                          key={service}
                          className="flex items-center gap-2.5 text-xs sm:text-[13px] text-slate-300 hover:text-white cursor-pointer select-none"
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleService(service)}
                            className="h-4 w-4 rounded border-white/25 bg-slate-950 text-cyan-500 focus:ring-cyan-400 focus:ring-offset-0 accent-cyan-500"
                          />
                          <span>{service}</span>
                        </label>
                      );
                    })}
                  </div>
                  {errors.services && (
                    <p className="mt-2 text-xs text-rose-400">{errors.services}</p>
                  )}
                </div>

                {/* Row 3: Message */}
                <div>
                  <label htmlFor="description" className="block text-xs font-semibold text-slate-200 mb-2">
                    Message<span className="text-cyan-400">*</span>
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    rows={4}
                    value={form.description}
                    onChange={handleChange}
                    placeholder="Describe your requirements briefly..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-white/15 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors resize-none"
                  />
                  {errors.description && (
                    <p className="mt-1 text-xs text-rose-400">{errors.description}</p>
                  )}
                </div>

                {submitError && (
                  <div className="flex items-center gap-2.5 p-3 rounded-xl bg-amber-500/10 border border-amber-400/30 text-xs text-amber-300">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{submitError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 hover:from-cyan-400 hover:to-purple-500 shadow-[0_0_24px_rgba(56,189,248,0.35)] hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-60 disabled:pointer-events-none"
                >
                  {submitting ? (
                    <>
                      Submitting...
                      <Loader2 className="w-4 h-4 animate-spin" />
                    </>
                  ) : (
                    <>
                      Submit Details
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Right Panel: Dark Info Sidebar */}
          <div className="lg:col-span-4 p-6 sm:p-8 lg:p-9 bg-[#070914]/95 border-t lg:border-t-0 lg:border-l border-white/10 flex flex-col justify-between space-y-7">
            <div className="space-y-6">
              <div className="space-y-3">
                <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-cyan-300">
                  <FileText className="w-5 h-5" />
                </div>
                <h3 className="font-display text-lg font-bold text-white">
                  If not Forms, brief us @
                </h3>
              </div>

              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                  Corporate Office
                </div>
                <p className="mt-1 text-sm font-semibold text-slate-100 leading-relaxed">
                  {COMPANY_INFO.address}
                </p>
              </div>

              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                  Email Address
                </div>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="mt-1 inline-block text-sm font-semibold text-cyan-300 hover:text-white transition-colors"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>

              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2">
                  WhatsApp &amp; Call Lines
                </div>
                <div className="space-y-2.5">
                  {COMPANY_INFO.contacts.map((person) => (
                    <div
                      key={person.phone}
                      className="flex items-center justify-between gap-2 text-xs"
                    >
                      <div>
                        <div className="text-slate-300 font-medium">{person.name}</div>
                        <a
                          href={`tel:${person.phone.replace(/\s+/g, '')}`}
                          className="font-mono text-white font-semibold hover:text-cyan-300 transition-colors"
                        >
                          {person.phone}
                        </a>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <a
                          href={`https://wa.me/${person.raw}`}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`WhatsApp ${person.name}`}
                          className="p-1.5 rounded-lg bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 hover:bg-emerald-500/25 transition-colors"
                        >
                          <WhatsappIcon className="w-3.5 h-3.5" />
                        </a>
                        <a
                          href={`tel:${person.phone.replace(/\s+/g, '')}`}
                          aria-label={`Call ${person.name}`}
                          className="p-1.5 rounded-lg bg-cyan-500/15 border border-cyan-400/35 text-cyan-300 hover:bg-cyan-500/25 transition-colors"
                        >
                          <Phone className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                  Operating Hours
                </div>
                <p className="mt-1 text-sm font-semibold text-white">
                  {COMPANY_INFO.operatingHours}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
