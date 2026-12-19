import React from 'react';
import { motion } from 'framer-motion';

export default function Preloader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.55, ease: 'easeInOut' } }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#05070e]"
    >
      <div className="relative flex items-center justify-center">
        {/* Center Brand Logo */}
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="relative flex items-center justify-center px-5 py-3 rounded-2xl bg-slate-900/90 border border-cyan-500/30 shadow-[0_0_30px_rgba(56,189,248,0.35)]"
        >
          <img
            src="/shsosh-logo.png"
            alt="Shsosh"
            className="h-10 w-auto object-contain"
          />
        </motion.div>
      </div>
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="mt-5 font-mono text-xs tracking-[0.35em] text-cyan-300/80 uppercase"
      >
        Initializing Shsosh
      </motion.p>
    </motion.div>
  );
}
