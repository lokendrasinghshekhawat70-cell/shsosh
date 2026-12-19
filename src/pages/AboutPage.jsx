import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Mail, Phone, Clock, ArrowUpRight } from 'lucide-react';
import PageWrapper from '../components/common/PageWrapper';
import SectionHeading from '../components/common/SectionHeading';
import AboutSection from '../components/sections/AboutSection';
import { WhatsappIcon } from '../components/common/SocialIcons';
import { COMPANY_INFO, SERVICES } from '../data/companyData';

export default function AboutPage() {
  return (
    <PageWrapper>
      <div className="pt-28">
        <AboutSection />

        {/* Our Core Specializations (Ashtrinox Reference) */}
        <section className="py-16 bg-transparent">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              badge="Our Deep Capabilities"
              title="Our Core"
              highlight="Specializations"
              subtitle="Click any of our active divisions below to explore custom solutions for your next big idea."
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {SERVICES.map((s) => (
                <Link
                  key={s.id}
                  to={`/services#${s.slug}`}
                  className="group gradient-border-card rounded-2xl p-6 flex items-center justify-between gap-4 hover:-translate-y-1 transition-all"
                >
                  <div>
                    <h3 className="font-display text-lg font-bold text-white group-hover:text-red-400 transition-colors">
                      {s.title}
                    </h3>
                    <p className="mt-1 text-xs text-zinc-400 line-clamp-2">{s.shortDesc}</p>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-red-400 shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Company Coordinates (Ashtrinox Reference) */}
        <section className="py-16 bg-[#08080c]/45">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              badge="Connect With Us"
              title="Company"
              highlight="Coordinates"
              subtitle="Get in touch with our team or schedule an onsite visit to our corporate branch in Jaipur."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="glass-card rounded-2xl p-6 space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-red-500/15 border border-red-500/30 flex items-center justify-center text-red-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="text-xs font-mono uppercase text-zinc-400">Corporate Office</div>
                <div className="text-sm font-semibold text-white leading-relaxed">
                  {COMPANY_INFO.address}
                </div>
              </div>

              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="glass-card rounded-2xl p-6 space-y-2.5 hover:border-red-400/40 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-red-500/15 border border-red-500/30 flex items-center justify-center text-red-400">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="text-xs font-mono uppercase text-zinc-400">Support Mailbox</div>
                <div className="text-sm font-semibold text-white">{COMPANY_INFO.email}</div>
                <div className="text-xs text-zinc-400">24-hour response SLA</div>
              </a>

              <div className="glass-card rounded-2xl p-6 space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <WhatsappIcon className="w-5 h-5" />
                </div>
                <div className="text-xs font-mono uppercase text-zinc-400">WhatsApp &amp; Call</div>
                <div className="space-y-1.5 text-xs">
                  {COMPANY_INFO.contacts.map((c) => (
                    <div key={c.phone} className="flex items-center justify-between gap-2">
                      <span className="text-zinc-300 truncate">{c.name}</span>
                      <a
                        href={`tel:${c.phone.replace(/\s+/g, '')}`}
                        className="font-mono text-red-400 hover:text-white shrink-0 flex items-center gap-1"
                      >
                        <Phone className="w-3 h-3" />
                        {c.phone}
                      </a>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass-card rounded-2xl p-6 space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-purple-300">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="text-xs font-mono uppercase text-zinc-400">Operating Hours</div>
                <div className="text-sm font-semibold text-white">{COMPANY_INFO.operatingHours}</div>
                <div className="text-xs text-zinc-400">IST (UTC +5:30)</div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageWrapper>
  );
}
