import React, { useState, useEffect } from 'react';
import { flushSync } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { navigationItems, personalInfo } from '../data/portfolioData';
import { BrandMark } from './BrandIcons';
import { runRippleTransition } from '../utils/viewTransition';

function BrandLogo({ onClick }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      aria-label="Go to top"
      className="flex items-center gap-2.5 cursor-pointer focus:outline-none"
    >
      <BrandMark className="h-8 w-8 shrink-0" />
      <span className="text-2xl font-bold tracking-tight text-black dark:text-white">
        Gaurav
      </span>
    </motion.button>
  );
}

function ThemeToggleButton({ theme, onToggle, className = '' }) {
  const isDark = theme === 'dark';
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.94 }}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Light mode' : 'Dark mode'}
      className={`inline-flex items-center justify-center p-2 rounded border-2 border-black dark:border-zinc-700 bg-white dark:bg-zinc-900 text-black dark:text-zinc-100 hover:bg-black hover:text-white dark:hover:bg-zinc-100 dark:hover:text-black transition-colors duration-200 cursor-pointer ${className}`}
    >
      {isDark ? <Sun size={17} strokeWidth={2.2} /> : <Moon size={17} strokeWidth={2.2} />}
    </motion.button>
  );
}

function ResumeButton({ className = '', onClick }) {
  return (
    <motion.a
      href={personalInfo.resumeUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      className={`relative inline-block px-4 py-2 font-medium group ${className}`}
    >
      <span className="absolute inset-0 w-full h-full transition duration-200 ease-out transform translate-x-1 translate-y-1 bg-black dark:bg-zinc-100 group-hover:translate-x-0 group-hover:translate-y-0" />
      <span className="absolute inset-0 w-full h-full bg-white dark:bg-zinc-950 border-2 border-black dark:border-zinc-100 transition-colors duration-200 group-hover:bg-black dark:group-hover:bg-zinc-100" />
      <span className="relative text-black dark:text-white group-hover:text-white dark:group-hover:text-black flex items-center gap-x-2.5 text-sm font-semibold transition-colors duration-200">
        <span>Resume</span>
        <Download size={16} strokeWidth={2.2} />
      </span>
    </motion.a>
  );
}

function CommandTriggerButton({ onClick, compact = false }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      aria-label="Open command palette (Ctrl+K)"
      title="Search & Jump (Ctrl+K)"
      className="inline-flex items-center gap-2 px-2.5 py-2 rounded border-2 border-black dark:border-zinc-700 bg-white dark:bg-zinc-900 text-black dark:text-zinc-100 hover:bg-black hover:text-white dark:hover:bg-zinc-100 dark:hover:text-black transition-colors duration-200 cursor-pointer"
    >
      <Search size={16} strokeWidth={2.2} />
      {!compact && (
        <span className="hidden xl:inline-flex items-center px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-[10px] font-mono text-[#71717A] dark:text-zinc-400">
          Ctrl+K
        </span>
      )}
    </motion.button>
  );
}

export default function Navbar({
  activeSection,
  theme,
  onToggleTheme,
  onOpenCommandPalette,
}) {
  const [hasShadow, setHasShadow] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setHasShadow(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const scrollToSection = (e, id) => {
    if (e && typeof e.preventDefault === 'function') {
      e.preventDefault();
    }
    const el = document.getElementById(id);
    if (!el && id !== 'home') return;

    const headerOffset = 90;
    const getTargetY = () => {
      if (id === 'home') return 0;
      return Math.max(0, el.getBoundingClientRect().top + window.scrollY - headerOffset);
    };

    runRippleTransition(
      e,
      () => {
        if (isOpen) {
          document.body.style.overflow = '';
        }
        const targetY = getTargetY();
        const prevScrollBehavior = document.documentElement.style.scrollBehavior;
        document.documentElement.style.scrollBehavior = 'auto';
        window.scrollTo({ top: targetY, behavior: 'instant' });
        document.documentElement.style.scrollBehavior = prevScrollBehavior;

        if (isOpen) {
          flushSync(() => {
            setIsOpen(false);
          });
        }
        window.dispatchEvent(new CustomEvent('portfolio:reveal-in-view'));
      },
      () => {
        const targetY = getTargetY();
        setIsOpen(false);
        setTimeout(() => {
          window.scrollTo({ top: targetY, behavior: 'smooth' });
        }, 50);
      }
    );
  };

  const navLinks = navigationItems.map((item) => ({
    name: item.name,
    id: item.href.replace(/^#/, ''),
  }));

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      aria-label="Primary Navigation"
      className={`fixed xl:px-24 lg:px-16 px-5 top-0 left-0 w-full z-50 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-sm border-b border-transparent dark:border-zinc-800/70 py-4 lg:py-5 transition-all duration-300 font-sora ${
        hasShadow ? 'shadow-md dark:shadow-[0_4px_20px_rgba(0,0,0,0.45)]' : 'shadow-none'
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Left: Brand Logo */}
        <BrandLogo onClick={(e) => scrollToSection(e, 'home')} />

        {/* Center: Desktop Nav Links */}
        <ul className="hidden lg:flex items-center gap-x-7 font-semibold text-black dark:text-zinc-100 text-base">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <motion.li
                key={link.id}
                className="group"
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.2 }}
              >
                <a
                  href={`#${link.id}`}
                  onClick={(e) => scrollToSection(e, link.id)}
                  className="cursor-pointer block py-1"
                >
                  {link.name}
                </a>
                <span
                  className={`transition-all duration-300 h-[2px] bg-black dark:bg-white flex ${
                    isActive ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </motion.li>
            );
          })}
        </ul>

        {/* Right: Search + Theme Toggle + Offset-Shadow Resume Button (Desktop) */}
        <div className="hidden lg:flex items-center gap-2.5">
          <CommandTriggerButton onClick={onOpenCommandPalette} />
          <ThemeToggleButton theme={theme} onToggle={onToggleTheme} />
          <ResumeButton />
        </div>

        {/* Mobile Actions: Quick Search + Theme Toggle + Menu Trigger */}
        <div className="flex lg:hidden items-center gap-2">
          <CommandTriggerButton onClick={onOpenCommandPalette} compact />
          <ThemeToggleButton theme={theme} onToggle={onToggleTheme} />
          <motion.button
            type="button"
            className="text-black dark:text-zinc-100 p-1 cursor-pointer"
            onClick={() => setIsOpen((prev) => !prev)}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.92 }}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Full-Screen Slide-Down Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="lg:hidden fixed top-0 right-0 h-full w-full bg-white dark:bg-zinc-950 shadow z-50"
          >
            <button
              type="button"
              className="absolute top-5 right-5 text-black dark:text-zinc-100 p-2 cursor-pointer"
              onClick={() => setIsOpen(false)}
              aria-label="Close navigation menu"
            >
              <X size={26} />
            </button>

            <ul className="flex flex-col items-start ml-10 sm:ml-16 mt-24 h-full gap-y-6 font-semibold text-lg text-black dark:text-zinc-100">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <motion.li
                    key={link.id}
                    className={`pb-1 border-b-2 ${
                      isActive
                        ? 'border-black dark:border-white font-bold'
                        : 'border-black/15 dark:border-zinc-700'
                    }`}
                    whileHover={{ scale: 1.06 }}
                  >
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => scrollToSection(e, link.id)}
                      className="block py-1"
                    >
                      {link.name}
                    </a>
                  </motion.li>
                );
              })}
              <li className="pt-2">
                <ResumeButton onClick={() => setIsOpen(false)} />
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
