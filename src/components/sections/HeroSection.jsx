import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Code2, Gamepad2, Laptop, Sparkles, Cpu } from 'lucide-react';

export default function HeroSection() {
  const canvasRef = useRef(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  // Interactive Particle Field
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particleCount = Math.min(55, Math.floor(width / 26));
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 1.8 + 0.8,
    }));

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(56, 189, 248, 0.55)';
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(99, 102, 241, ${0.18 * (1 - dist / 130)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(render);
    };

    render();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setMouse({ x: nx, y: ny });
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-transparent"
    >
      {/* Animated Particle Canvas */}
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 opacity-75" />

      {/* Cyber Grid & Animated Gradient Orbs */}
      <div className="pointer-events-none absolute inset-0 bg-cyber-grid opacity-60" />
      <div
        className="pointer-events-none absolute -top-28 -left-24 w-[520px] h-[520px] rounded-full bg-cyan-500/15 blur-[130px] animate-float-slow"
        style={{ transform: `translate(${mouse.x * -30}px, ${mouse.y * -30}px)` }}
      />
      <div
        className="pointer-events-none absolute -bottom-32 -right-24 w-[580px] h-[580px] rounded-full bg-purple-600/20 blur-[140px] animate-float-slow"
        style={{ transform: `translate(${mouse.x * 35}px, ${mouse.y * 35}px)` }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-7 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-slate-900/80 border border-cyan-400/30 backdrop-blur-md"
            >
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span className="text-xs font-mono uppercase tracking-[0.22em] text-cyan-200">
                International Game &amp; Software Agency
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl md:text-6xl xl:text-[4rem] font-bold tracking-tight text-white leading-[1.06]"
            >
              WE BUILD{' '}
              <span className="gradient-text">DIGITAL EXPERIENCES</span>{' '}
              THAT INSPIRE.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2 }}
              className="text-lg sm:text-xl text-slate-300/90 leading-relaxed max-w-2xl"
            >
              From immersive games to powerful websites, we transform creative ideas into extraordinary digital products.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <Link
                to="/services"
                className="group inline-flex items-center gap-2.5 px-7 py-4 rounded-full text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 hover:from-cyan-400 hover:to-purple-500 shadow-[0_0_30px_rgba(56,189,248,0.4)] hover:shadow-[0_0_40px_rgba(139,92,246,0.55)] hover:-translate-y-0.5 transition-all duration-200"
              >
                Explore Our Services
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full text-sm sm:text-base font-semibold text-slate-100 bg-slate-900/70 border border-white/15 hover:border-cyan-400/50 hover:bg-slate-800/80 backdrop-blur-md hover:-translate-y-0.5 transition-all duration-200"
              >
                Let&apos;s Discuss Your Project
              </Link>
            </motion.div>

            {/* Tech Capabilities Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="pt-6 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs font-mono uppercase tracking-widest text-slate-400"
            >
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400" /> Unreal Engine 5 &amp; Unity
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-500" /> React &amp; Next.js
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-purple-500" /> iOS &amp; Android Apps
              </span>
            </motion.div>
          </div>

          {/* Right Interactive 3D Floating Tech Stage */}
          <div className="lg:col-span-5 relative h-[380px] sm:h-[460px] flex items-center justify-center perspective-[1200px]">
            <motion.div
              animate={{
                rotateY: mouse.x * 16,
                rotateX: mouse.y * -16,
              }}
              transition={{ type: 'spring', stiffness: 140, damping: 18 }}
              className="relative w-full max-w-[430px] h-full flex items-center justify-center"
            >
              {/* Glowing Core Sphere */}
              <div className="absolute w-64 h-64 rounded-full bg-gradient-to-tr from-cyan-500/25 via-blue-600/20 to-purple-600/30 blur-2xl animate-pulse" />

              {/* Center Holographic Core Card */}
              <motion.div
                animate={{ y: [-8, 8, -8] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative z-20 w-72 sm:w-80 rounded-3xl gradient-border-card p-6 shadow-2xl"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
                    <span className="font-mono text-xs text-cyan-300">ENGINE_CORE // 60FPS</span>
                  </div>
                  <Cpu className="w-5 h-5 text-purple-400" />
                </div>

                {/* 3D Isometric Wireframe Cube SVG */}
                <div className="my-4 flex justify-center">
                  <svg viewBox="0 0 180 140" className="w-44 h-32" fill="none">
                    <defs>
                      <linearGradient id="heroCube" x1="0" y1="0" x2="180" y2="140" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#38bdf8" />
                        <stop offset="100%" stopColor="#a855f7" />
                      </linearGradient>
                    </defs>
                    <polygon
                      points="90,12 145,42 145,98 90,128 35,98 35,42"
                      fill="rgba(56,189,248,0.08)"
                      stroke="url(#heroCube)"
                      strokeWidth="2.2"
                    />
                    <path d="M90 12V70M90 70L145 42M90 70L35 42" stroke="#38bdf8" strokeWidth="1.6" />
                    <circle cx="90" cy="70" r="10" fill="#06b6d4" opacity="0.85" />
                  </svg>
                </div>

                <div className="grid grid-cols-2 gap-2.5 text-xs font-mono">
                  <div className="rounded-xl bg-white/5 border border-white/10 p-2.5">
                    <div className="text-slate-400">GAMES</div>
                    <div className="text-cyan-300 font-semibold mt-0.5">2D / 3D / MP</div>
                  </div>
                  <div className="rounded-xl bg-white/5 border border-white/10 p-2.5">
                    <div className="text-slate-400">WEB &amp; APP</div>
                    <div className="text-purple-300 font-semibold mt-0.5">Next.js / Native</div>
                  </div>
                </div>
              </motion.div>

              {/* Floating Game Controller Element */}
              <motion.div
                animate={{ y: [-12, 10, -12], rotate: [-4, 4, -4] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-2 -left-2 sm:left-0 z-30 glass-card rounded-2xl px-4 py-3 flex items-center gap-3 border border-cyan-400/35 shadow-[0_10px_30px_rgba(6,182,212,0.25)]"
              >
                <div className="p-2 rounded-xl bg-cyan-500/20 text-cyan-300">
                  <Gamepad2 className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-white">Game Studio</div>
                  <div className="text-[11px] font-mono text-cyan-300">Unity • UE5</div>
                </div>
              </motion.div>

              {/* Floating Laptop / Web Element */}
              <motion.div
                animate={{ y: [10, -10, 10], rotate: [3, -3, 3] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                className="absolute -bottom-2 -right-2 sm:right-0 z-30 glass-card rounded-2xl px-4 py-3 flex items-center gap-3 border border-purple-400/35 shadow-[0_10px_30px_rgba(139,92,246,0.25)]"
              >
                <div className="p-2 rounded-xl bg-purple-500/20 text-purple-300">
                  <Laptop className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-white">Web &amp; Mobile</div>
                  <div className="text-[11px] font-mono text-purple-300">99.9% Uptime</div>
                </div>
              </motion.div>

              {/* Floating Code Symbol Pill */}
              <motion.div
                animate={{ y: [-6, 12, -6] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
                className="absolute top-12 -right-3 sm:-right-4 z-10 glass-card rounded-xl px-3.5 py-2 flex items-center gap-2 border border-blue-400/30"
              >
                <Code2 className="w-4 h-4 text-blue-400" />
                <span className="font-mono text-xs text-slate-200">&lt;Build /&gt;</span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
