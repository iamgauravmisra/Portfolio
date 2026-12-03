import React from 'react';
import { ArrowUp, Github, Linkedin, Twitter } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-black px-5 lg:px-16 xl:px-24 py-5 lg:py-7 text-white font-sora">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Left: Inverted Brand Mark */}
        <button
          type="button"
          onClick={scrollToTop}
          className="flex items-center gap-2.5 cursor-pointer focus:outline-none"
          aria-label="Scroll back to top"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="h-7 w-7 shrink-0"
          >
            <rect
              x="1.5"
              y="1.5"
              width="29"
              height="29"
              rx="6"
              fill="#FFFFFF"
              stroke="#FFFFFF"
              strokeWidth="2"
            />
            <path
              d="M11 11.5L7.5 16L11 20.5"
              stroke="#000000"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M21 11.5L24.5 16L21 20.5"
              stroke="#000000"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M17.5 10L14.5 22"
              stroke="#000000"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
          </svg>
          <span className="text-base lg:text-lg font-bold tracking-tight text-white">
            {personalInfo.name}
          </span>
        </button>

        {/* Center: Socials */}
        <div className="flex items-center gap-5 text-[#D4D4D8]">
          <a
            href={personalInfo.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
            className="hover:text-white transition-colors"
          >
            <Github size={17} strokeWidth={1.8} />
          </a>
          <a
            href={personalInfo.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
            className="hover:text-white transition-colors"
          >
            <Linkedin size={17} strokeWidth={1.8} />
          </a>
          <a
            href={personalInfo.socials.twitter}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter"
            title="Twitter"
            className="hover:text-white transition-colors"
          >
            <Twitter size={17} strokeWidth={1.8} />
          </a>
        </div>

        {/* Right: Back to Top & Attribution */}
        <div className="flex items-center gap-4 text-xs text-[#D4D4D8]">
          <span>&copy; {new Date().getFullYear()} {personalInfo.name}</span>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-white/30 text-white hover:bg-white hover:text-black transition-colors cursor-pointer font-medium"
          >
            <span>Top</span>
            <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
}
