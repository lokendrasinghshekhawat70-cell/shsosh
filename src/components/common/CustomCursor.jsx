import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [enabled] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(pointer: fine)').matches &&
    window.innerWidth >= 1024
  );
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 380, mass: 0.4 };
  const ringX = useSpring(cursorX, springConfig);
  const ringY = useSpring(cursorY, springConfig);

  useEffect(() => {
    if (!enabled) return;

    document.documentElement.classList.add('custom-cursor-enabled');

    const move = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const handleOver = (e) => {
      const target = e.target.closest('a, button, input, select, textarea, [data-cursor="pointer"]');
      setHovered(Boolean(target));
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', move);
    window.addEventListener('mouseover', handleOver);
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      document.documentElement.classList.remove('custom-cursor-enabled');
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseover', handleOver);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled, cursorX, cursorY, visible]);

  if (!enabled || !visible) return null;

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ x: ringX, y: ringY }}
        animate={{
          scale: hovered ? 1.65 : 1,
          borderColor: hovered ? 'rgba(6, 182, 212, 0.9)' : 'rgba(139, 92, 246, 0.55)',
          backgroundColor: hovered ? 'rgba(56, 189, 248, 0.1)' : 'transparent',
        }}
        transition={{ duration: 0.18 }}
        className="pointer-events-none fixed top-0 left-0 z-[9999] -translate-x-1/2 -translate-y-1/2 h-9 w-9 rounded-full border-[1.5px] shadow-[0_0_16px_rgba(56,189,248,0.25)]"
      />
      <motion.div
        aria-hidden="true"
        style={{ x: cursorX, y: cursorY }}
        animate={{ scale: hovered ? 0.5 : 1 }}
        className="pointer-events-none fixed top-0 left-0 z-[9999] -translate-x-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#38bdf8]"
      />
    </>
  );
}
