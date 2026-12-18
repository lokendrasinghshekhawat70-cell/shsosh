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
        {/* Outer Glowing Ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
          className="h-24 w-24 rounded-full border-2 border-transparent border-t-cyan-400 border-r-purple-500"
        />
        {/* Inner Hex Logo */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="absolute flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-900/90 border border-cyan-500/30 shadow-[0_0_30px_rgba(56,189,248,0.35)]"
        >
          <span className="font-display text-2xl font-bold gradient-text">SP</span>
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
