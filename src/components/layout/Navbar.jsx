import React, { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, MapPin, Mail, ArrowUpRight } from 'lucide-react';
import { LinkedinIcon } from '../common/SocialIcons';
import ShsoshLogo from '../common/ShsoshLogo';
import { COMPANY_INFO } from '../../data/companyData';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Services', to: '/services' },
  { label: 'Games', to: '/games' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      {/* Top Info Bar (Dark Cosmic Theme) */}
      <div className="hidden lg:block bg-[#04050a]/95 backdrop-blur-md text-slate-300 text-xs border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-5">
            <Link to="/about" className="hover:text-cyan-300 transition-colors font-medium">
              About Us
            </Link>
            <span className="h-3 w-px bg-white/15" />
            <Link to="/process" className="hover:text-cyan-300 transition-colors font-medium">
              Work Process
            </Link>
            <span className="h-3 w-px bg-white/15" />
            <Link to="/faq" className="hover:text-cyan-300 transition-colors font-medium">
              FAQ
            </Link>
            <span className="h-3 w-px bg-white/15" />
            <Link to="/blog" className="hover:text-cyan-300 transition-colors font-medium">
              Blog
            </Link>
            <span className="h-3 w-px bg-white/15" />
            <a
              href={COMPANY_INFO.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-cyan-300 transition-colors"
            >
              <LinkedinIcon className="w-3.5 h-3.5 text-cyan-400" />
              <span>shsosh</span>
            </a>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1.5 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <span>{COMPANY_INFO.address}</span>
            </div>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="flex items-center gap-1.5 hover:text-cyan-300 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-purple-400 shrink-0" />
              <span>{COMPANY_INFO.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Dark Glass Navigation Bar */}
      <div
        className={`transition-all duration-300 border-b border-white/10 ${
          scrolled
            ? 'glass-nav shadow-2xl shadow-black/60'
            : 'bg-[#06070c]/75 backdrop-blur-xl'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[68px] flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link to="/" className="group flex items-center focus:outline-none shrink-0">
            <ShsoshLogo size="md" />
          </Link>

          {/* Desktop Nav Links */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `relative py-1 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-cyan-300 font-semibold'
                      : 'text-slate-300 hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive && (
                      <span className="absolute left-0 right-0 -bottom-1 h-0.5 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 shadow-[0_0_10px_rgba(56,189,248,0.7)]" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 hover:from-cyan-400 hover:to-purple-500 shadow-[0_0_25px_rgba(59,130,246,0.4)] hover:shadow-[0_0_32px_rgba(6,182,212,0.55)] hover:-translate-y-0.5 transition-all duration-200"
            >
              Get a Free Quote
              <ArrowUpRight className="w-4 h-4" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden p-2.5 rounded-xl bg-slate-900/80 border border-white/10 text-slate-200 hover:text-white hover:border-cyan-400/40 transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden overflow-hidden glass-nav border-b border-white/10 shadow-2xl"
          >
            <div className="px-4 py-4 space-y-1.5">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-300 border border-cyan-500/30'
                        : 'text-slate-300 hover:bg-white/5 hover:text-white'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600"
              >
                Get a Free Quote
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
