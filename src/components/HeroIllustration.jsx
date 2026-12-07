import React from 'react';

/**
 * Original colored editorial vector illustration for the Hero section
 * (795x596 aspect ratio, grounded on 3px baseline, featuring parrot green accents).
 */
export default function HeroIllustration({ className = '' }) {
  return (
    <svg
      width="795"
      height="596"
      viewBox="0 0 795 596"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Colored editorial illustration of a software developer working on a laptop with code and AI architecture panels"
      className={className}
    >
      {/* Soft Mint Circular Backdrop */}
      <circle
        cx="412"
        cy="288"
        r="212"
        fill="var(--illu-mint, #F0FDF4)"
        stroke="#16A34A"
        strokeWidth="2"
        strokeDasharray="8 8"
        strokeOpacity="0.4"
      />

      {/* Left Floating Code Editor Window */}
      <g>
        <rect
          x="74"
          y="108"
          width="216"
          height="146"
          rx="12"
          fill="var(--illu-surface, #FFFFFF)"
          stroke="var(--illu-ink, #000000)"
          strokeWidth="2.8"
        />
        <path
          d="M74 120C74 113.373 79.3726 108 86 108H278C284.627 108 290 113.373 290 120V138H74V120Z"
          fill="var(--illu-bar, #F4F4F5)"
        />
        <line x1="74" y1="138" x2="290" y2="138" stroke="var(--illu-ink, #000000)" strokeWidth="2.4" />
        <circle cx="94" cy="123" r="4.5" fill="#EF4444" stroke="var(--illu-ink, #000000)" strokeWidth="1.5" />
        <circle cx="110" cy="123" r="4.5" fill="#FACC15" stroke="var(--illu-ink, #000000)" strokeWidth="1.5" />
        <circle cx="126" cy="123" r="4.5" fill="#22C55E" stroke="var(--illu-ink, #000000)" strokeWidth="1.5" />
        {/* Code lines */}
        <path d="M96 164L109 174L96 184" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="120" y1="174" x2="210" y2="174" stroke="var(--illu-ink, #18181B)" strokeWidth="3.2" strokeLinecap="round" />
        <line x1="96" y1="200" x2="172" y2="200" stroke="#22C55E" strokeWidth="3" strokeLinecap="round" />
        <line x1="184" y1="200" x2="246" y2="200" stroke="#A1A1AA" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="96" y1="222" x2="230" y2="222" stroke="var(--illu-ink, #18181B)" strokeWidth="2.8" strokeLinecap="round" />
      </g>

      {/* Right Floating AI / Node Graph Card */}
      <g>
        <rect
          x="546"
          y="78"
          width="178"
          height="126"
          rx="12"
          fill="var(--illu-surface, #FFFFFF)"
          stroke="var(--illu-ink, #000000)"
          strokeWidth="2.8"
        />
        <line x1="582" y1="118" x2="634" y2="142" stroke="var(--illu-ink, #000000)" strokeWidth="2.2" />
        <line x1="582" y1="166" x2="634" y2="142" stroke="var(--illu-ink, #000000)" strokeWidth="2.2" />
        <line x1="634" y1="142" x2="688" y2="118" stroke="var(--illu-ink, #000000)" strokeWidth="2.2" />
        <line x1="634" y1="142" x2="688" y2="166" stroke="var(--illu-ink, #000000)" strokeWidth="2.2" />
        <circle cx="582" cy="118" r="9" fill="#DCFCE7" stroke="var(--illu-ink, #000000)" strokeWidth="2.6" />
        <circle cx="582" cy="166" r="9" fill="#DCFCE7" stroke="var(--illu-ink, #000000)" strokeWidth="2.6" />
        <circle cx="634" cy="142" r="13" fill="#22C55E" stroke="var(--illu-ink, #000000)" strokeWidth="2.4" />
        <circle cx="634" cy="142" r="4.5" fill="#FFFFFF" />
        <circle cx="688" cy="118" r="9" fill="#E0F2FE" stroke="var(--illu-ink, #000000)" strokeWidth="2.6" />
        <circle cx="688" cy="166" r="9" fill="#E0F2FE" stroke="var(--illu-ink, #000000)" strokeWidth="2.6" />
      </g>

      {/* Minimal Sparkles & Geometric Accents */}
      <path
        d="M342 74V94M332 84H352"
        stroke="#22C55E"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M724 274V290M716 282H732"
        stroke="#16A34A"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <circle cx="148" cy="310" r="6.5" fill="#4ADE80" stroke="#000000" strokeWidth="2.4" />
      <circle cx="672" cy="340" r="7" fill="#22C55E" stroke="#000000" strokeWidth="2.2" />

      {/* Chair Backrest behind Developer */}
      <path
        d="M476 266C476 244 494 226 516 226H564C586 226 604 244 604 266V454H476V266Z"
        fill="#27272A"
        stroke="#000000"
        strokeWidth="2.8"
      />
      <rect x="526" y="454" width="24" height="96" fill="#52525B" stroke="#000000" strokeWidth="2.8" />
      <path
        d="M466 593L498 550H578L610 593"
        stroke="var(--illu-ink, #000000)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Developer Legs & Trousers */}
      <path
        d="M446 436L318 456C290 462 276 488 282 518L298 593H356L348 518L478 492L544 492C568 492 584 472 578 448L556 422L446 436Z"
        fill="#1E293B"
        stroke="#000000"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      {/* Sneakers */}
      <path
        d="M294 593C294 576 310 568 332 568H360C374 568 384 579 384 593H294Z"
        fill="#FFFFFF"
        stroke="#000000"
        strokeWidth="2.8"
      />
      <path d="M296 586H382" stroke="#22C55E" strokeWidth="3" />
      <path
        d="M402 593C402 576 418 568 440 568H468C482 568 492 579 492 593H402Z"
        fill="#FFFFFF"
        stroke="#000000"
        strokeWidth="2.8"
      />
      <path d="M404 586H490" stroke="#22C55E" strokeWidth="3" />

      {/* Developer Torso (Parrot Green Hoodie) */}
      <path
        d="M422 254C446 236 486 232 522 246C554 258 576 292 580 342L588 432C588 444 578 452 566 452H428C414 452 404 440 406 426L422 254Z"
        fill="#4ADE80"
        stroke="#000000"
        strokeWidth="2.9"
        strokeLinejoin="round"
      />
      {/* Hoodie Collar & Fold Detail */}
      <path
        d="M454 242C462 262 490 270 516 258"
        stroke="#000000"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M466 322C466 322 468 390 462 450"
        stroke="#15803D"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeOpacity="0.6"
      />

      {/* Developer Head, Hair & Glasses */}
      {/* Neck */}
      <path
        d="M466 212V244C466 254 504 254 504 244V212"
        fill="#FAD6B8"
        stroke="#000000"
        strokeWidth="2.8"
      />
      {/* Head */}
      <path
        d="M438 164C438 130 464 106 496 106C528 106 550 130 550 166C550 202 524 228 492 228C458 228 438 200 438 164Z"
        fill="#FAD6B8"
        stroke="#000000"
        strokeWidth="2.9"
      />
      {/* Hair Silhouette */}
      <path
        d="M436 164C432 132 454 96 494 94C532 92 562 118 558 156C556 172 548 184 538 190C538 168 532 146 512 138C490 128 462 140 436 164Z"
        fill="#18181B"
        stroke="#000000"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Minimalist Glasses */}
      <rect
        x="444"
        y="156"
        width="24"
        height="16"
        rx="4"
        fill="#EFF6FF"
        stroke="#000000"
        strokeWidth="2.4"
      />
      <rect
        x="476"
        y="156"
        width="24"
        height="16"
        rx="4"
        fill="#EFF6FF"
        stroke="#000000"
        strokeWidth="2.4"
      />
      <line x1="468" y1="163" x2="476" y2="163" stroke="#000000" strokeWidth="2.4" />
      <line x1="500" y1="163" x2="532" y2="158" stroke="#000000" strokeWidth="2.4" />
      {/* Subtle Smile */}
      <path
        d="M460 194C468 201 482 201 490 194"
        stroke="#000000"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Desk Surface & Legs */}
      <rect
        x="120"
        y="404"
        width="318"
        height="18"
        rx="6"
        fill="#F3E5D0"
        stroke="#000000"
        strokeWidth="2.9"
      />
      <line x1="156" y1="422" x2="156" y2="593" stroke="var(--illu-ink, #000000)" strokeWidth="3" />
      <line x1="402" y1="422" x2="402" y2="593" stroke="var(--illu-ink, #000000)" strokeWidth="3" />

      {/* Open Laptop on Desk */}
      {/* Laptop Screen */}
      <path
        d="M214 294C214 287 220 282 227 282H343C350 282 356 287 356 294L340 392H230L214 294Z"
        fill="#18181B"
        stroke="#000000"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      {/* Laptop Back Emblem */}
      <circle cx="285" cy="336" r="10" fill="#4ADE80" />
      {/* Laptop Base */}
      <path
        d="M222 392H374C380 392 384 396 384 404H212C212 396 216 392 222 392Z"
        fill="#E4E4E7"
        stroke="#000000"
        strokeWidth="2.8"
      />

      {/* Developer Arms (Parrot Green Sleeves) & Hands Typing */}
      <path
        d="M438 294C404 316 380 350 364 384L324 390C314 392 310 402 320 404H382C396 404 408 394 418 378L452 332"
        fill="#4ADE80"
        stroke="#000000"
        strokeWidth="2.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M524 294C520 338 492 376 440 390L396 394C386 395 384 404 394 404H448C486 404 522 382 544 338"
        fill="#22C55E"
        stroke="#000000"
        strokeWidth="2.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Minimal Coffee Mug on Desk */}
      <rect
        x="156"
        y="366"
        width="30"
        height="38"
        rx="5"
        fill="#FACC15"
        stroke="#000000"
        strokeWidth="2.6"
      />
      <path
        d="M156 376H148C143 376 140 380 140 385C140 390 143 394 148 394H156"
        stroke="#000000"
        strokeWidth="2.4"
      />
      <path
        d="M166 356C166 348 172 346 172 340M176 356C176 348 182 346 182 340"
        stroke="#A1A1AA"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Minimalist Plant Pot on Floor (Parrot Green Leaves + Terracotta Pot) */}
      <path
        d="M652 536H708L698 593H662L652 536Z"
        fill="#E07A5F"
        stroke="#000000"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path
        d="M680 536V470M680 510C660 506 648 490 650 472C666 474 678 488 680 510ZM680 496C700 492 712 476 710 458C694 460 682 474 680 496Z"
        fill="#4ADE80"
        stroke="#000000"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Ground Baseline */}
      <rect x="0" y="593" width="795" height="3" fill="var(--illu-ink, #000000)" />
    </svg>
  );
}
