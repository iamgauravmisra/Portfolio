import React from 'react';

/**
 * Original colored editorial vector illustration for the About Me section
 * (featuring parrot green accents, no personal photograph).
 */
export default function AboutIllustration({ className = '' }) {
  return (
    <svg
      width="560"
      height="520"
      viewBox="0 0 560 520"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Colored editorial illustration representing full-stack engineering and AI systems"
      className={className}
    >
      {/* Outer Frame Card */}
      <rect
        x="48"
        y="44"
        width="444"
        height="422"
        rx="24"
        fill="var(--illu-surface, #FFFFFF)"
        stroke="var(--illu-ink, #000000)"
        strokeWidth="3"
      />
      {/* Offset Editorial Shadow Accent */}
      <path
        d="M84 466H492C505.255 466 516 455.255 516 442V84"
        stroke="var(--illu-ink, #000000)"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Top Window Bar */}
      <path
        d="M48 68C48 54.7452 58.7452 44 72 44H468C481.255 44 492 54.7452 492 68V96H48V68Z"
        fill="var(--illu-bar, #F4F4F5)"
      />
      <line x1="48" y1="96" x2="492" y2="96" stroke="var(--illu-ink, #000000)" strokeWidth="2.6" />
      <circle cx="82" cy="70" r="6" fill="#EF4444" stroke="var(--illu-ink, #000000)" strokeWidth="1.8" />
      <circle cx="104" cy="70" r="6" fill="#FACC15" stroke="var(--illu-ink, #000000)" strokeWidth="1.8" />
      <circle cx="126" cy="70" r="6" fill="#22C55E" stroke="var(--illu-ink, #000000)" strokeWidth="1.8" />
      <rect x="330" y="61" width="132" height="18" rx="9" fill="#DCFCE7" stroke="var(--illu-ink, #000000)" strokeWidth="2.2" />

      {/* Subtle Mint Circular Backdrop */}
      <circle
        cx="270"
        cy="278"
        r="122"
        fill="var(--illu-mint, #F0FDF4)"
        stroke="#16A34A"
        strokeWidth="2.2"
        strokeDasharray="7 7"
        strokeOpacity="0.4"
      />

      {/* Shoulders / Parrot Green Hoodie */}
      <path
        d="M174 464C178 394 214 358 270 358C326 358 362 394 366 464"
        fill="#4ADE80"
        stroke="#000000"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* White Inner Collar */}
      <path
        d="M236 358L270 392L304 358"
        fill="#FFFFFF"
        stroke="#000000"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />

      {/* Neck & Head */}
      <rect
        x="248"
        y="318"
        width="44"
        height="46"
        rx="14"
        fill="#FAD6B8"
        stroke="#000000"
        strokeWidth="2.8"
      />
      <circle
        cx="270"
        cy="264"
        r="62"
        fill="#FAD6B8"
        stroke="#000000"
        strokeWidth="3"
      />
      {/* Hair */}
      <path
        d="M208 258C208 214 238 188 274 188C314 188 338 216 334 258C326 238 308 224 276 224C244 224 222 238 208 258Z"
        fill="#18181B"
        stroke="#000000"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Glasses */}
      <rect x="228" y="252" width="34" height="22" rx="6" fill="#EFF6FF" stroke="#000000" strokeWidth="2.6" />
      <rect x="278" y="252" width="34" height="22" rx="6" fill="#EFF6FF" stroke="#000000" strokeWidth="2.6" />
      <line x1="262" y1="262" x2="278" y2="262" stroke="#000000" strokeWidth="2.6" />
      <circle cx="245" cy="263" r="3" fill="#000000" />
      <circle cx="295" cy="263" r="3" fill="#000000" />
      {/* Confident Smile */}
      <path
        d="M254 294C263 302 277 302 286 294"
        stroke="#000000"
        strokeWidth="2.6"
        strokeLinecap="round"
      />

      {/* Left Floating Terminal Badge */}
      <g>
        <rect
          x="74"
          y="148"
          width="112"
          height="74"
          rx="12"
          fill="#18181B"
          stroke="#000000"
          strokeWidth="2.6"
        />
        <path
          d="M96 176L110 186L96 196"
          stroke="#4ADE80"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line x1="120" y1="196" x2="162" y2="196" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="96" y1="164" x2="164" y2="164" stroke="#4ADE80" strokeWidth="2.4" strokeOpacity="0.6" strokeLinecap="round" />
      </g>

      {/* Right Floating Vector / Database Stack Card */}
      <g>
        <rect
          x="358"
          y="158"
          width="108"
          height="84"
          rx="12"
          fill="var(--illu-surface, #FFFFFF)"
          stroke="var(--illu-ink, #000000)"
          strokeWidth="2.6"
        />
        <path d="M384 182V216C384 221 396.5 225 412 225C427.5 225 440 221 440 216V182" fill="#DCFCE7" stroke="var(--illu-ink, #000000)" strokeWidth="2.4" />
        <ellipse cx="412" cy="182" rx="28" ry="9" fill="#4ADE80" stroke="var(--illu-ink, #000000)" strokeWidth="2.4" />
        <path d="M384 199C384 204 396.5 208 412 208C427.5 208 440 204 440 199" stroke="var(--illu-ink, #000000)" strokeWidth="2.2" />
      </g>

      {/* Subtle Plus / Sparkle Accents */}
      <path d="M114 334V352M105 343H123" stroke="#22C55E" strokeWidth="3" strokeLinecap="round" />
      <circle cx="428" cy="336" r="7" fill="#22C55E" stroke="#000000" strokeWidth="2.2" />
    </svg>
  );
}
