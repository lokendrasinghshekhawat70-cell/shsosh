import React from 'react';
import { Link } from 'react-router-dom';
import { Hexagon, Mail, Phone, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon, DribbbleIcon, YoutubeIcon } from '../common/SocialIcons';
import { COMPANY_INFO, SERVICES } from '../../data/companyData';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {

  return (
    <footer className="relative border-t border-white/10 bg-[#04060c]/75 backdrop-blur-md pt-16 pb-10 overflow-hidden">
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[700px] h-[200px] bg-gradient-to-r from-cyan-500/10 via-blue-600/10 to-purple-600/10 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-600/20 border border-cyan-400/35">
                <Hexagon className="h-5 w-5 text-cyan-400" />
              </div>
              <span className="font-display text-xl font-bold text-white">
                {COMPANY_INFO.name}
                <span className="text-cyan-400">.</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              {COMPANY_INFO.description}
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              {[
                { icon: GithubIcon, href: COMPANY_INFO.socials.github, label: 'GitHub' },
                { icon: LinkedinIcon, href: COMPANY_INFO.socials.linkedin, label: 'LinkedIn' },
                { icon: TwitterIcon, href: COMPANY_INFO.socials.twitter, label: 'Twitter' },
                { icon: DribbbleIcon, href: COMPANY_INFO.socials.dribbble, label: 'Dribbble' },
                { icon: YoutubeIcon, href: COMPANY_INFO.socials.youtube, label: 'YouTube' },
              ].map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="p-2.5 rounded-lg bg-slate-900/90 border border-white/10 text-slate-400 hover:text-cyan-300 hover:border-cyan-400/40 hover:-translate-y-0.5 transition-all"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Quick Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'Our Services', to: '/services' },
                { label: 'Portfolio', to: '/portfolio' },
                { label: 'Game Showcase', to: '/games' },
                { label: 'Contact Us', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="hover:text-cyan-300 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Our Services
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.slug}`}
                    className="hover:text-cyan-300 transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Contact Info
            </h3>
            <ul className="space-y-3.5 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-white transition-colors">
                  {COMPANY_INFO.email}
                </a>
              </li>
              {COMPANY_INFO.contacts.map((person) => (
                <li key={person.phone} className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
                  <div>
                    <div className="text-xs text-slate-500">{person.name}</div>
                    <a
                      href={`tel:${person.phone.replace(/\s+/g, '')}`}
                      className="hover:text-white transition-colors font-medium text-slate-300"
                    >
                      {person.phone}
                    </a>
                  </div>
                </li>
              ))}
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                <span>{COMPANY_INFO.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            &copy; {CURRENT_YEAR} {COMPANY_INFO.legalName}. All rights reserved.
          </p>
          <p className="font-mono text-slate-500">
            Crafted with React, Tailwind CSS, Framer Motion &amp; GSAP
          </p>
        </div>
      </div>
    </footer>
  );
}
