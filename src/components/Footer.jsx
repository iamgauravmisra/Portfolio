import React from 'react';
import { ArrowUp, Github, Linkedin, Twitter } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#f1f3f5] border-t border-black/10 py-10 text-[#1c1d20]">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-xs    text-slate-500">
        
        {/* Version info */}
        

        {/* Socials */}
        <div className="flex items-center gap-6">
          <a
            href={personalInfo.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
            className="hover:text-[#1c1d20] transition-colors"
          >
            <Github size={17} strokeWidth={1.8} />
          </a>
          <a
            href={personalInfo.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
            className="hover:text-[#1c1d20] transition-colors"
          >
            <Linkedin size={17} strokeWidth={1.8} />
          </a>
          <a
            href={personalInfo.socials.twitter}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter"
            title="Twitter"
            className="hover:text-[#1c1d20] transition-colors"
          >
            <Twitter size={17} strokeWidth={1.8} />
          </a>
        </div>

        {/* Scroll back to top */}
        <button
          type="button"
          onClick={scrollToTop}
          className="flex items-center gap-2 hover:text-[#1c1d20] transition-colors group"
        >
          <span>Back to top</span>
          <div className="w-7 h-7 rounded-full bg-white border border-black/10 flex items-center justify-center group-hover:bg-[#455ce9] group-hover:border-transparent group-hover:text-white transition-all shadow-sm">
            <ArrowUp size={13} />
          </div>
        </button>

      </div>
    </footer>
  );
}
