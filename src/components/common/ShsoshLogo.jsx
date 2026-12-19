import React from 'react';

export default function ShsoshLogo({ size = 'md' }) {
  const imgSize = size === 'lg' ? 'h-12 w-12' : 'h-9 w-9';
  const textSize = size === 'lg' ? 'text-xs' : 'text-[11px]';

  return (
    <div className="inline-flex flex-col items-center justify-center leading-none select-none">
      <img
        src="/shsosh-mark.png"
        alt="Shsosh Logo"
        className={`${imgSize} object-contain mix-blend-screen drop-shadow-[0_0_12px_rgba(56,189,248,0.35)]`}
      />
      <span
        className={`mt-1 font-display ${textSize} font-extrabold tracking-[0.16em] uppercase text-white`}
      >
        SHSOSH
      </span>
    </div>
  );
}
