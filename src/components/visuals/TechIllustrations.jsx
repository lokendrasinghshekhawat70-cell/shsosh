import React from 'react';

export function ServiceIllustration({ type }) {
  switch (type) {
    case 'game':
      return (
        <svg viewBox="0 0 400 220" className="w-full h-full object-cover" fill="none">
          <defs>
            <linearGradient id="sgBg" x1="0" y1="0" x2="400" y2="220" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#070c1e" />
              <stop offset="100%" stopColor="#160d2e" />
            </linearGradient>
            <linearGradient id="sgGlow" x1="80" y1="40" x2="320" y2="180" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#06b6d4" />
              <stop offset="50%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>
          </defs>
          <rect width="400" height="220" fill="url(#sgBg)" />
          <g opacity="0.22" stroke="#38bdf8" strokeWidth="0.7">
            <path d="M0 160 L400 160 M0 180 L400 180 M0 200 L400 200" />
            <path d="M80 140 L20 220 M160 140 L130 220 M240 140 L270 220 M320 140 L380 220" />
          </g>
          <circle cx="200" cy="105" r="72" fill="url(#sgGlow)" opacity="0.14" />
          {/* 3D Isometric Controller Silhouette */}
          <g transform="translate(115, 58)">
            <path
              d="M36 22 C16 22, 4 44, 6 70 C8 90, 22 96, 34 84 L48 70 H122 L136 84 C148 96, 162 90, 164 70 C166 44, 154 22, 134 22 Z"
              fill="rgba(15,23,42,0.88)"
              stroke="url(#sgGlow)"
              strokeWidth="2.5"
            />
            <circle cx="48" cy="48" r="10" stroke="#38bdf8" strokeWidth="2" fill="rgba(56,189,248,0.12)" />
            <path d="M48 41V55M41 48H55" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="122" cy="42" r="3.5" fill="#38bdf8" />
            <circle cx="131" cy="49" r="3.5" fill="#a855f7" />
            <circle cx="122" cy="56" r="3.5" fill="#06b6d4" />
            <circle cx="113" cy="49" r="3.5" fill="#6366f1" />
            <rect x="74" y="42" width="22" height="8" rx="4" fill="#1e293b" stroke="#6366f1" strokeWidth="1.2" />
          </g>
          {/* Floating 3D Cube */}
          <g transform="translate(310, 32)" opacity="0.85">
            <polygon points="20,0 40,11 40,33 20,44 0,33 0,11" fill="rgba(168,85,247,0.15)" stroke="#c084fc" strokeWidth="1.5" />
            <path d="M20 0V22M20 22L40 11M20 22L0 11" stroke="#c084fc" strokeWidth="1.2" />
          </g>
          <circle cx="62" cy="46" r="4" fill="#06b6d4" opacity="0.8" />
          <circle cx="348" cy="154" r="3" fill="#a855f7" opacity="0.8" />
        </svg>
      );

    case 'web':
      return (
        <svg viewBox="0 0 400 220" className="w-full h-full object-cover" fill="none">
          <defs>
            <linearGradient id="swBg" x1="0" y1="0" x2="400" y2="220" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#060c1f" />
              <stop offset="100%" stopColor="#0c1b33" />
            </linearGradient>
            <linearGradient id="swAccent" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>
          <rect width="400" height="220" fill="url(#swBg)" />
          <circle cx="290" cy="70" r="85" fill="#06b6d4" opacity="0.1" />
          {/* Back Window */}
          <rect x="115" y="28" width="220" height="140" rx="12" fill="rgba(15,23,42,0.7)" stroke="rgba(139,92,246,0.45)" strokeWidth="1.5" />
          {/* Front Glass Browser */}
          <rect x="65" y="48" width="235" height="145" rx="12" fill="rgba(10,15,32,0.92)" stroke="url(#swAccent)" strokeWidth="2" />
          <line x1="65" y1="74" x2="300" y2="74" stroke="rgba(255,255,255,0.1)" />
          <circle cx="82" cy="61" r="3.5" fill="#f43f5e" />
          <circle cx="94" cy="61" r="3.5" fill="#f59e0b" />
          <circle cx="106" cy="61" r="3.5" fill="#10b981" />
          {/* Code / UI blocks */}
          <rect x="82" y="90" width="90" height="12" rx="4" fill="url(#swAccent)" opacity="0.85" />
          <rect x="82" y="110" width="130" height="7" rx="3.5" fill="#334155" />
          <rect x="82" y="124" width="105" height="7" rx="3.5" fill="#334155" />
          <rect x="82" y="144" width="60" height="24" rx="6" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" strokeWidth="1.2" />
          <rect x="154" y="144" width="60" height="24" rx="6" fill="rgba(139,92,246,0.18)" stroke="#8b5cf6" strokeWidth="1.2" />
          {/* Floating Code Badge */}
          <g transform="translate(262, 108)">
            <rect width="74" height="44" rx="10" fill="rgba(15,23,42,0.95)" stroke="#06b6d4" strokeWidth="1.5" />
            <text x="15" y="28" fill="#38bdf8" fontSize="16" fontFamily="monospace" fontWeight="bold">&lt;/&gt;</text>
          </g>
        </svg>
      );

    case 'mobile':
      return (
        <svg viewBox="0 0 400 220" className="w-full h-full object-cover" fill="none">
          <defs>
            <linearGradient id="smBg" x1="0" y1="0" x2="400" y2="220" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#080b1c" />
              <stop offset="100%" stopColor="#14102b" />
            </linearGradient>
            <linearGradient id="smGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>
          <rect width="400" height="220" fill="url(#smBg)" />
          <circle cx="200" cy="110" r="80" fill="#6366f1" opacity="0.14" />
          {/* Back Phone */}
          <rect x="208" y="34" width="84" height="156" rx="16" transform="rotate(8 208 34)" fill="rgba(15,23,42,0.8)" stroke="rgba(168,85,247,0.5)" strokeWidth="1.8" />
          {/* Front Phone */}
          <rect x="132" y="24" width="92" height="172" rx="18" fill="rgba(9,14,28,0.95)" stroke="url(#smGrad)" strokeWidth="2.2" />
          <rect x="162" y="32" width="32" height="5" rx="2.5" fill="#1e293b" />
          <rect x="145" y="50" width="66" height="44" rx="10" fill="url(#smGrad)" opacity="0.22" stroke="#38bdf8" strokeWidth="1" />
          <circle cx="164" cy="72" r="10" fill="#06b6d4" opacity="0.8" />
          <rect x="145" y="106" width="66" height="10" rx="4" fill="#1e293b" />
          <rect x="145" y="124" width="48" height="8" rx="4" fill="#334155" />
          <rect x="145" y="144" width="30" height="32" rx="8" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" strokeWidth="1" />
          <rect x="181" y="144" width="30" height="32" rx="8" fill="rgba(139,92,246,0.2)" stroke="#a855f7" strokeWidth="1" />
        </svg>
      );

    case 'uiux':
      return (
        <svg viewBox="0 0 400 220" className="w-full h-full object-cover" fill="none">
          <rect width="400" height="220" fill="#070a18" />
          <circle cx="130" cy="95" r="70" fill="#ec4899" opacity="0.09" />
          <circle cx="270" cy="120" r="75" fill="#06b6d4" opacity="0.11" />
          {/* Layered Wireframe Cards */}
          <rect x="74" y="42" width="160" height="110" rx="14" fill="rgba(15,23,42,0.78)" stroke="#38bdf8" strokeWidth="1.6" />
          <rect x="155" y="68" width="170" height="112" rx="14" fill="rgba(12,17,36,0.9)" stroke="#a855f7" strokeWidth="1.8" />
          {/* Bezier Curve & Nodes */}
          <path d="M95 135 C135 55, 220 175, 295 85" stroke="#06b6d4" strokeWidth="2.5" fill="none" />
          <circle cx="95" cy="135" r="5" fill="#38bdf8" />
          <circle cx="295" cy="85" r="5" fill="#c084fc" />
          <rect x="172" y="84" width="52" height="52" rx="10" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" strokeWidth="1.2" />
          <circle cx="268" cy="134" r="18" fill="rgba(168,85,247,0.22)" stroke="#c084fc" strokeWidth="1.5" />
        </svg>
      );

    case 'software':
      return (
        <svg viewBox="0 0 400 220" className="w-full h-full object-cover" fill="none">
          <rect width="400" height="220" fill="#060a17" />
          <circle cx="200" cy="110" r="85" fill="#3b82f6" opacity="0.12" />
          {/* Neural / System Connections */}
          <path d="M95 110 L175 65 M95 110 L175 155 M225 65 L305 110 M225 155 L305 110 M175 65 L175 155 M225 65 L225 155" stroke="#38bdf8" strokeWidth="1.5" opacity="0.45" />
          {/* Central Cube */}
          <g transform="translate(160, 62)">
            <polygon points="40,0 80,22 80,68 40,90 0,68 0,22" fill="rgba(15,23,42,0.9)" stroke="#38bdf8" strokeWidth="2.2" />
            <path d="M40 0V45M40 45L80 22M40 45L0 22" stroke="#8b5cf6" strokeWidth="1.8" />
          </g>
          <circle cx="95" cy="110" r="14" fill="rgba(15,23,42,0.95)" stroke="#06b6d4" strokeWidth="2" />
          <circle cx="305" cy="110" r="14" fill="rgba(15,23,42,0.95)" stroke="#a855f7" strokeWidth="2" />
          <circle cx="95" cy="110" r="5" fill="#06b6d4" />
          <circle cx="305" cy="110" r="5" fill="#a855f7" />
        </svg>
      );

    case 'marketing':
      return (
        <svg viewBox="0 0 400 220" className="w-full h-full object-cover" fill="none">
          <rect width="400" height="220" fill="#070b1a" />
          <circle cx="200" cy="110" r="78" fill="#06b6d4" opacity="0.1" />
          {/* Analytics Bars */}
          <rect x="85" y="130" width="26" height="50" rx="6" fill="rgba(59,130,246,0.35)" stroke="#3b82f6" strokeWidth="1.5" />
          <rect x="128" y="106" width="26" height="74" rx="6" fill="rgba(6,182,212,0.35)" stroke="#06b6d4" strokeWidth="1.5" />
          <rect x="171" y="82" width="26" height="98" rx="6" fill="rgba(99,102,241,0.4)" stroke="#6366f1" strokeWidth="1.5" />
          <rect x="214" y="54" width="26" height="126" rx="6" fill="rgba(168,85,247,0.45)" stroke="#a855f7" strokeWidth="1.5" />
          {/* Trend Line */}
          <path d="M85 122 L140 94 L185 72 L245 38 L295 48" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
          <circle cx="295" cy="48" r="7" fill="#06b6d4" />
          {/* Orbit Ring */}
          <ellipse cx="275" cy="126" rx="52" ry="20" transform="rotate(-18 275 126)" stroke="#c084fc" strokeWidth="1.4" opacity="0.7" />
        </svg>
      );

    case 'ecommerce':
      return (
        <svg viewBox="0 0 400 220" className="w-full h-full object-cover" fill="none">
          <rect width="400" height="220" fill="#060a18" />
          <circle cx="200" cy="110" r="82" fill="#3b82f6" opacity="0.12" />
          <rect x="85" y="34" width="230" height="152" rx="14" fill="rgba(13,18,36,0.92)" stroke="#38bdf8" strokeWidth="1.8" />
          <rect x="104" y="54" width="84" height="86" rx="10" fill="rgba(56,189,248,0.14)" stroke="#06b6d4" strokeWidth="1.2" />
          <rect x="202" y="54" width="94" height="12" rx="4" fill="#38bdf8" opacity="0.85" />
          <rect x="202" y="76" width="76" height="8" rx="4" fill="#334155" />
          <rect x="202" y="94" width="60" height="8" rx="4" fill="#334155" />
          <rect x="202" y="114" width="94" height="26" rx="8" fill="rgba(139,92,246,0.28)" stroke="#a855f7" strokeWidth="1.2" />
          <rect x="104" y="152" width="192" height="18" rx="6" fill="rgba(255,255,255,0.05)" />
        </svg>
      );

    case 'seo':
      return (
        <svg viewBox="0 0 400 220" className="w-full h-full object-cover" fill="none">
          <rect width="400" height="220" fill="#060b18" />
          <circle cx="215" cy="105" r="78" fill="#10b981" opacity="0.1" />
          <rect x="75" y="42" width="190" height="136" rx="14" fill="rgba(13,18,36,0.92)" stroke="#38bdf8" strokeWidth="1.6" />
          <rect x="94" y="62" width="130" height="14" rx="5" fill="rgba(16,185,129,0.25)" stroke="#10b981" strokeWidth="1" />
          <rect x="94" y="88" width="150" height="8" rx="4" fill="#334155" />
          <rect x="94" y="106" width="125" height="8" rx="4" fill="#334155" />
          <path d="M94 152 L134 134 L168 140 L214 114 L244 120" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="282" cy="108" r="34" fill="rgba(10,15,32,0.9)" stroke="#06b6d4" strokeWidth="3" />
          <path d="M306 132 L334 160" stroke="#06b6d4" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );

    case 'ai':
    default:
      return (
        <svg viewBox="0 0 400 220" className="w-full h-full object-cover" fill="none">
          <rect width="400" height="220" fill="#070a19" />
          <circle cx="200" cy="110" r="85" fill="#8b5cf6" opacity="0.14" />
          <path d="M100 110 L165 65 M100 110 L165 155 M235 65 L300 110 M235 155 L300 110 M165 65 L235 65 M165 155 L235 155" stroke="#38bdf8" strokeWidth="1.5" opacity="0.5" />
          <circle cx="200" cy="110" r="36" fill="rgba(15,23,42,0.95)" stroke="#a855f7" strokeWidth="2.2" />
          <circle cx="200" cy="110" r="16" fill="rgba(6,182,212,0.28)" stroke="#06b6d4" strokeWidth="1.8" />
          <circle cx="100" cy="110" r="10" fill="#06b6d4" />
          <circle cx="300" cy="110" r="10" fill="#a855f7" />
          <circle cx="165" cy="65" r="7" fill="#38bdf8" />
          <circle cx="235" cy="65" r="7" fill="#c084fc" />
          <circle cx="165" cy="155" r="7" fill="#38bdf8" />
          <circle cx="235" cy="155" r="7" fill="#c084fc" />
        </svg>
      );
  }
}

export function PortfolioPreview({ category, index = 0 }) {
  const palettes = [
    ['#06b6d4', '#6366f1'],
    ['#8b5cf6', '#ec4899'],
    ['#3b82f6', '#06b6d4'],
    ['#10b981', '#3b82f6'],
  ];
  const [c1, c2] = palettes[index % palettes.length];

  return (
    <svg viewBox="0 0 480 300" className="w-full h-full object-cover" fill="none">
      <defs>
        <linearGradient id={`pGrad-${index}`} x1="0" y1="0" x2="480" y2="300" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#070b18" />
          <stop offset="100%" stopColor="#121833" />
        </linearGradient>
        <linearGradient id={`pAccent-${index}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={c1} />
          <stop offset="100%" stopColor={c2} />
        </linearGradient>
      </defs>
      <rect width="480" height="300" fill={`url(#pGrad-${index})`} />
      <circle cx="380" cy="70" r="110" fill={c1} opacity="0.12" />
      <circle cx="100" cy="240" r="95" fill={c2} opacity="0.12" />

      {category === 'Games' && (
        <g>
          <path d="M0 230 L120 170 L230 205 L350 140 L480 210 L480 300 L0 300 Z" fill="rgba(15,23,42,0.85)" stroke={c1} strokeWidth="1.5" opacity="0.7" />
          <circle cx="240" cy="125" r="56" fill={`url(#pAccent-${index})`} opacity="0.2" />
          <polygon points="240,64 288,112 240,160 192,112" fill="rgba(10,15,32,0.85)" stroke={`url(#pAccent-${index})`} strokeWidth="2.5" />
          <circle cx="240" cy="112" r="14" fill={c1} opacity="0.9" />
        </g>
      )}

      {category === 'Websites' && (
        <g>
          <rect x="64" y="46" width="352" height="208" rx="14" fill="rgba(10,14,28,0.92)" stroke={`url(#pAccent-${index})`} strokeWidth="2" />
          <line x1="64" y1="78" x2="416" y2="78" stroke="rgba(255,255,255,0.08)" />
          <rect x="86" y="98" width="145" height="16" rx="5" fill={`url(#pAccent-${index})`} opacity="0.85" />
          <rect x="86" y="124" width="180" height="9" rx="4" fill="#334155" />
          <rect x="86" y="142" width="140" height="9" rx="4" fill="#334155" />
          <rect x="285" y="98" width="110" height="132" rx="10" fill="rgba(56,189,248,0.09)" stroke={c1} strokeWidth="1.2" />
          <rect x="86" y="175" width="90" height="32" rx="8" fill={c1} opacity="0.28" stroke={c1} strokeWidth="1.2" />
        </g>
      )}

      {category === 'Mobile Apps' && (
        <g>
          <rect x="180" y="28" width="120" height="244" rx="22" fill="rgba(9,13,28,0.96)" stroke={`url(#pAccent-${index})`} strokeWidth="2.5" />
          <rect x="218" y="38" width="44" height="6" rx="3" fill="#1e293b" />
          <rect x="196" y="60" width="88" height="64" rx="12" fill={`url(#pAccent-${index})`} opacity="0.25" stroke={c1} strokeWidth="1.2" />
          <rect x="196" y="138" width="88" height="12" rx="4" fill="#1e293b" />
          <rect x="196" y="160" width="60" height="10" rx="4" fill="#334155" />
          <rect x="196" y="186" width="40" height="58" rx="10" fill="rgba(255,255,255,0.04)" stroke={c2} strokeWidth="1.2" />
          <rect x="244" y="186" width="40" height="58" rx="10" fill="rgba(255,255,255,0.04)" stroke={c1} strokeWidth="1.2" />
        </g>
      )}

      {category === 'UI/UX' && (
        <g>
          <rect x="68" y="54" width="210" height="150" rx="14" fill="rgba(15,23,42,0.84)" stroke={c1} strokeWidth="1.8" />
          <rect x="198" y="92" width="214" height="154" rx="14" fill="rgba(10,15,32,0.95)" stroke={c2} strokeWidth="2" />
          <circle cx="248" cy="144" r="24" fill={c1} opacity="0.25" stroke={c1} strokeWidth="1.5" />
          <rect x="288" y="124" width="96" height="14" rx="5" fill={`url(#pAccent-${index})`} opacity="0.8" />
          <rect x="288" y="148" width="76" height="10" rx="4" fill="#334155" />
          <path d="M90 170 Q150 95 248 144" stroke={c1} strokeWidth="2" strokeDasharray="5 5" />
        </g>
      )}
    </svg>
  );
}

export function AboutStudioVisual() {
  return (
    <svg viewBox="0 0 600 440" className="w-full h-full object-cover" fill="none">
      <defs>
        <linearGradient id="abBg" x1="0" y1="0" x2="600" y2="440" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#060a16" />
          <stop offset="100%" stopColor="#12142b" />
        </linearGradient>
        <linearGradient id="abNeon" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="50%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#c084fc" />
        </linearGradient>
      </defs>
      <rect width="600" height="440" fill="url(#abBg)" />
      {/* Ambient glows */}
      <circle cx="170" cy="140" r="140" fill="#06b6d4" opacity="0.1" />
      <circle cx="440" cy="280" r="150" fill="#8b5cf6" opacity="0.12" />
      {/* Studio Architectural Desk & Dual Ultrawide Monitors */}
      <rect x="65" y="325" width="470" height="16" rx="8" fill="#0f172a" stroke="rgba(255,255,255,0.12)" />
      {/* Left Monitor */}
      <rect x="92" y="128" width="195" height="142" rx="12" fill="#090e20" stroke="#38bdf8" strokeWidth="2" />
      <rect x="108" y="146" width="80" height="10" rx="4" fill="#38bdf8" opacity="0.7" />
      <rect x="108" y="166" width="120" height="7" rx="3" fill="#334155" />
      <rect x="108" y="182" width="95" height="7" rx="3" fill="#334155" />
      <path d="M110 240 L145 205 L182 225 L235 178 L268 195" stroke="#06b6d4" strokeWidth="2.5" strokeLinecap="round" />
      {/* Right Monitor - 3D Viewport */}
      <rect x="308" y="110" width="208" height="160" rx="12" fill="#090e20" stroke="#a855f7" strokeWidth="2" />
      <polygon points="412,140 462,168 462,216 412,244 362,216 362,168" fill="rgba(168,85,247,0.12)" stroke="url(#abNeon)" strokeWidth="2" />
      <path d="M412 140V192M412 192L462 168M412 192L362 168" stroke="#38bdf8" strokeWidth="1.5" />
      {/* Monitor Stands */}
      <rect x="180" y="270" width="18" height="55" fill="#1e293b" />
      <rect x="403" y="270" width="18" height="55" fill="#1e293b" />
      {/* Floating HUD Badge */}
      <rect x="215" y="54" width="170" height="40" rx="10" fill="rgba(15,23,42,0.9)" stroke="url(#abNeon)" strokeWidth="1.5" />
      <circle cx="238" cy="74" r="6" fill="#10b981" />
      <rect x="254" y="69" width="108" height="10" rx="4" fill="#e2e8f0" opacity="0.8" />
    </svg>
  );
}

export function GameShowcaseVisual({ mode = '3d' }) {
  if (mode === '2d') {
    return (
      <svg viewBox="0 0 600 360" className="w-full h-full object-cover" fill="none">
        <defs>
          <linearGradient id="g2dBg" x1="0" y1="0" x2="0" y2="360" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#09071a" />
            <stop offset="100%" stopColor="#140c30" />
          </linearGradient>
        </defs>
        <rect width="600" height="360" fill="url(#g2dBg)" />
        {/* Bioluminescent Moon / Portal */}
        <circle cx="430" cy="115" r="64" fill="#06b6d4" opacity="0.18" />
        <circle cx="430" cy="115" r="42" fill="#38bdf8" opacity="0.28" stroke="#38bdf8" strokeWidth="1.5" />
        {/* Layered 2D Parallax Cliffs */}
        <path d="M0 245 L110 190 L215 235 L330 165 L460 220 L600 175 L600 360 L0 360 Z" fill="#0d132b" />
        <path d="M0 285 L160 240 L290 275 L420 230 L600 265 L600 360 L0 360 Z" fill="#060a18" />
        {/* Floating Monoliths */}
        <polygon points="150,95 174,110 168,185 142,175" fill="rgba(168,85,247,0.22)" stroke="#c084fc" strokeWidth="1.8" />
        <polygon points="240,120 258,132 252,188 232,180" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" strokeWidth="1.8" />
        {/* Glowing Explorer Silhouette */}
        <circle cx="290" cy="242" r="10" fill="#38bdf8" />
        <path d="M276 274 L290 252 L304 274 Z" fill="#c084fc" />
        {/* Fireflies */}
        <circle cx="110" cy="150" r="3" fill="#38bdf8" />
        <circle cx="340" cy="130" r="2.5" fill="#c084fc" />
        <circle cx="510" cy="200" r="3" fill="#06b6d4" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 600 360" className="w-full h-full object-cover" fill="none">
      <defs>
        <linearGradient id="g3dBg" x1="0" y1="0" x2="600" y2="360" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#050816" />
          <stop offset="100%" stopColor="#160b2e" />
        </linearGradient>
        <linearGradient id="g3dBeam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="600" height="360" fill="url(#g3dBg)" />
      {/* Cyber Metropolis Skyline */}
      <rect x="40" y="130" width="48" height="230" fill="#0b1124" stroke="rgba(56,189,248,0.25)" />
      <rect x="102" y="88" width="64" height="272" fill="#0e152e" stroke="rgba(139,92,246,0.3)" />
      <rect x="182" y="145" width="54" height="215" fill="#0a0f22" />
      <rect x="370" y="95" width="72" height="265" fill="#0d142c" stroke="rgba(6,182,212,0.3)" />
      <rect x="458" y="135" width="62" height="225" fill="#0b1124" stroke="rgba(168,85,247,0.25)" />
      {/* Neon Light Beams */}
      <polygon points="260,0 340,0 390,360 210,360" fill="url(#g3dBeam)" />
      {/* Perspective Cyber Floor */}
      <path d="M0 280 L600 280 M0 315 L600 315 M120 260 L20 360 M240 260 L200 360 M360 260 L400 360 M480 260 L580 360" stroke="#38bdf8" strokeOpacity="0.22" />
      {/* Cyber Character / Mech Hologram */}
      <g transform="translate(260, 145)">
        <polygon points="40,0 64,22 56,88 24,88 16,22" fill="rgba(15,23,42,0.92)" stroke="#38bdf8" strokeWidth="2" />
        <rect x="28" y="14" width="24" height="7" rx="3" fill="#06b6d4" />
        <path d="M16 34 L0 64 M64 34 L80 64" stroke="#a855f7" strokeWidth="3" strokeLinecap="round" />
      </g>
    </svg>
  );
}
