import React from 'react';
import { ArrowUp } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { BrandMark, GitHubLogo, LinkedInLogo, XLogo } from './BrandIcons';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-black border-t border-transparent dark:border-zinc-800/80 px-5 lg:px-16 xl:px-24 py-5 lg:py-7 text-white font-sora">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Left: Inverted Brand Mark */}
        <button
          type="button"
          onClick={scrollToTop}
          className="flex items-center gap-2.5 cursor-pointer focus:outline-none"
          aria-label="Scroll back to top"
        >
          <BrandMark inverted className="h-7 w-7 shrink-0" />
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
            <GitHubLogo size={19} />
          </a>
          <a
            href={personalInfo.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
            className="hover:text-white transition-colors"
          >
            <LinkedInLogo size={19} />
          </a>
          <a
            href={personalInfo.socials.twitter}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X"
            title="X"
            className="hover:text-white transition-colors"
          >
            <XLogo size={19} />
          </a>
        </div>

        {/* Right: Back to Top & Attribution */}
        <div className="flex items-center gap-4 text-xs text-[#D4D4D8]">
          {/* <span>&copy; {new Date().getFullYear()} {personalInfo.name}</span> */}
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-white/30 text-white hover:bg-white hover:text-black transition-colors cursor-pointer font-medium"
          >
            <span>Top</span>
            <ArrowUp size={20} />
          </button>
        </div>
      </div>
    </footer>
  );
}
