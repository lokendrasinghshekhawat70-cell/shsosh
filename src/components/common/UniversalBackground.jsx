import React, { useEffect, useRef } from 'react';

export default function UniversalBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const starCount = Math.min(110, Math.floor((width * height) / 14000));
    const stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.6 + 0.3,
      alpha: Math.random() * 0.75 + 0.2,
      twinkleSpeed: Math.random() * 0.018 + 0.004,
      twinkleDir: Math.random() > 0.5 ? 1 : -1,
      driftY: Math.random() * 0.12 + 0.02,
      color:
        Math.random() > 0.82
          ? '103, 232, 249' // cyan
          : Math.random() > 0.65
          ? '192, 132, 252' // purple
          : '226, 232, 240', // starlight white
    }));

    let shootingStar = null;
    let nextShootFrame = 180;
    let frame = 0;

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const render = () => {
      if (document.hidden) {
        animId = requestAnimationFrame(render);
        return;
      }
      frame += 1;
      ctx.clearRect(0, 0, width, height);

      // Draw twinkling stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.alpha += s.twinkleSpeed * s.twinkleDir;
        if (s.alpha >= 0.95) {
          s.alpha = 0.95;
          s.twinkleDir = -1;
        } else if (s.alpha <= 0.15) {
          s.alpha = 0.15;
          s.twinkleDir = 1;
        }

        s.y -= s.driftY;
        if (s.y < -4) {
          s.y = height + 4;
          s.x = Math.random() * width;
        }

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.color}, ${s.alpha})`;
        ctx.fill();
      }

      // Occasional shooting star
      if (!shootingStar && frame >= nextShootFrame) {
        shootingStar = {
          x: Math.random() * width * 0.8 + width * 0.1,
          y: Math.random() * height * 0.35,
          vx: -7 - Math.random() * 4,
          vy: 3.5 + Math.random() * 2.5,
          len: 90,
          life: 1,
        };
        nextShootFrame = frame + 260 + Math.floor(Math.random() * 280);
      }

      if (shootingStar) {
        const grad = ctx.createLinearGradient(
          shootingStar.x,
          shootingStar.y,
          shootingStar.x - shootingStar.vx * 8,
          shootingStar.y - shootingStar.vy * 8
        );
        grad.addColorStop(0, `rgba(103, 232, 249, ${shootingStar.life})`);
        grad.addColorStop(1, 'rgba(139, 92, 246, 0)');

        ctx.beginPath();
        ctx.moveTo(shootingStar.x, shootingStar.y);
        ctx.lineTo(
          shootingStar.x - shootingStar.vx * 8,
          shootingStar.y - shootingStar.vy * 8
        );
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.stroke();

        shootingStar.x += shootingStar.vx;
        shootingStar.y += shootingStar.vy;
        shootingStar.life -= 0.028;

        if (shootingStar.life <= 0) {
          shootingStar = null;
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

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[radial-gradient(ellipse_at_top,_#0b1430_0%,_#06070c_54%,_#020308_100%)]"
    >
      {/* Deep Cosmic Nebula Clouds */}
      <div className="absolute -top-40 -left-32 w-[620px] h-[620px] rounded-full bg-blue-600/16 blur-[170px] animate-float-slow" />
      <div className="absolute top-1/3 -right-32 w-[560px] h-[560px] rounded-full bg-cyan-500/14 blur-[160px] animate-float-slow" />
      <div className="absolute -bottom-40 left-1/4 w-[650px] h-[650px] rounded-full bg-violet-600/16 blur-[170px] animate-float-slow" />

      {/* Faint Celestial Orbital Rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full border border-cyan-400/[0.04]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1300px] h-[1300px] rounded-full border border-purple-400/[0.04]" />

      {/* Animated Starfield Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-90" />
    </div>
  );
}
