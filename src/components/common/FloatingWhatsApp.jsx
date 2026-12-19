import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ArrowUpRight } from 'lucide-react';
import { WhatsappIcon } from './SocialIcons';
import { COMPANY_INFO } from '../../data/companyData';

export default function FloatingWhatsApp() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.92 }}
            transition={{ duration: 0.22 }}
            className="w-72 sm:w-80 rounded-3xl gradient-border-card p-5 shadow-2xl border border-emerald-400/25"
          >
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400">
                  <WhatsappIcon className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-display text-sm font-bold text-white">
                    Chat on WhatsApp
                  </div>
                  <div className="text-[11px] font-mono text-emerald-300">
                    {COMPANY_INFO.name} • Online
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close WhatsApp popup"
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="mt-3 text-xs text-slate-300 leading-relaxed">
              Choose a team lead to start an instant WhatsApp conversation about your project:
            </p>

            <div className="mt-3 space-y-2">
              {COMPANY_INFO.contacts.map((person) => (
                <a
                  key={person.raw}
                  href={`https://wa.me/${person.raw}?text=${encodeURIComponent(
                    `Hello ${person.name} (${COMPANY_INFO.name}), I would like to discuss a project.`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between gap-2 p-3 rounded-xl bg-slate-900/80 border border-white/10 hover:border-emerald-400/50 hover:bg-emerald-500/10 transition-all group"
                >
                  <div>
                    <div className="text-xs font-semibold text-white group-hover:text-emerald-300 transition-colors">
                      {person.name}
                    </div>
                    <div className="text-[11px] font-mono text-slate-400">{person.phone}</div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-emerald-400 shrink-0" />
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center gap-3">
        {!open && (
          <span className="hidden sm:inline-block px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-white/15 text-xs font-medium text-slate-200 shadow-lg backdrop-blur-md">
            Chat with us!
          </span>
        )}
        <motion.button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          aria-label="Toggle WhatsApp chat popup"
          aria-expanded={open}
          className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-[0_10px_30px_rgba(37,211,102,0.5)] hover:shadow-[0_12px_36px_rgba(37,211,102,0.7)] transition-all"
        >
          {!open && (
            <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-25 pointer-events-none" />
          )}
          {open ? <X className="w-6 h-6" /> : <WhatsappIcon className="w-7 h-7" />}
        </motion.button>
      </div>
    </div>
  );
}
