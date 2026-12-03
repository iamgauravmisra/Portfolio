import React from 'react';

/**
 * Original minimalist black-and-white editorial vector illustration
 * for the About Me section (no personal photograph).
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
      aria-label="Minimal black-and-white editorial illustration representing full-stack engineering and AI systems"
      className={className}
    >
      {/* Outer Frame Card */}
      <rect
        x="48"
        y="44"
        width="444"
        height="422"
        rx="24"
        fill="#FFFFFF"
        stroke="#000000"
        strokeWidth="3"
      />
      {/* Offset Editorial Shadow Accent */}
      <path
        d="M84 466H492C505.255 466 516 455.255 516 442V84"
        stroke="#000000"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Top Window Bar */}
      <line x1="48" y1="96" x2="492" y2="96" stroke="#000000" strokeWidth="2.6" />
      <circle cx="82" cy="70" r="6" fill="#000000" />
      <circle cx="104" cy="70" r="6" fill="#FFFFFF" stroke="#000000" strokeWidth="2.4" />
      <circle cx="126" cy="70" r="6" fill="#FFFFFF" stroke="#000000" strokeWidth="2.4" />
      <rect x="330" y="61" width="132" height="18" rx="9" fill="#FFFFFF" stroke="#000000" strokeWidth="2.2" />

      {/* Developer Character Bust / Thinking Pose inside Workspace */}
      {/* Subtle circular backdrop */}
      <circle
        cx="270"
        cy="278"
        r="122"
        fill="#FFFFFF"
        stroke="#000000"
        strokeWidth="2.2"
        strokeDasharray="7 7"
        strokeOpacity="0.28"
      />

      {/* Shoulders / Hoodie */}
      <path
        d="M174 464C178 394 214 358 270 358C326 358 362 394 366 464"
        fill="#000000"
        stroke="#000000"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* White Collar / Inner Shirt */}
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
        fill="#FFFFFF"
        stroke="#000000"
        strokeWidth="2.8"
      />
      <circle
        cx="270"
        cy="264"
        r="62"
        fill="#FFFFFF"
        stroke="#000000"
        strokeWidth="3"
      />
      {/* Hair */}
      <path
        d="M208 258C208 214 238 188 274 188C314 188 338 216 334 258C326 238 308 224 276 224C244 224 222 238 208 258Z"
        fill="#000000"
        stroke="#000000"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Glasses */}
      <rect x="228" y="252" width="34" height="22" rx="6" fill="#FFFFFF" stroke="#000000" strokeWidth="2.6" />
      <rect x="278" y="252" width="34" height="22" rx="6" fill="#FFFFFF" stroke="#000000" strokeWidth="2.6" />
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
          fill="#FFFFFF"
          stroke="#000000"
          strokeWidth="2.6"
        />
        <path
          d="M96 176L110 186L96 196"
          stroke="#000000"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line x1="120" y1="196" x2="162" y2="196" stroke="#000000" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="96" y1="164" x2="164" y2="164" stroke="#000000" strokeWidth="2.2" strokeOpacity="0.3" strokeLinecap="round" />
      </g>

      {/* Right Floating Vector / Database Stack Card */}
      <g>
        <rect
          x="358"
          y="158"
          width="108"
          height="84"
          rx="12"
          fill="#FFFFFF"
          stroke="#000000"
          strokeWidth="2.6"
        />
        <ellipse cx="412" cy="182" rx="28" ry="9" fill="#FFFFFF" stroke="#000000" strokeWidth="2.4" />
        <path d="M384 182V216C384 221 396.5 225 412 225C427.5 225 440 221 440 216V182" stroke="#000000" strokeWidth="2.4" />
        <path d="M384 199C384 204 396.5 208 412 208C427.5 208 440 204 440 199" stroke="#000000" strokeWidth="2.2" />
      </g>

      {/* Subtle Plus / Sparkle Accents */}
      <path d="M114 334V352M105 343H123" stroke="#000000" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="428" cy="336" r="7" fill="#000000" />
    </svg>
  );
}
