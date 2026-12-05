import React, { useState, useEffect } from 'react';
import { flushSync } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { navigationItems, personalInfo } from '../data/portfolioData';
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
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-8 w-8 shrink-0"
      >
        <rect
          x="1.5"
          y="1.5"
          width="29"
          height="29"
          rx="6"
          fill="#000000"
          stroke="#000000"
          strokeWidth="2"
        />
        <path
          d="M11 11.5L7.5 16L11 20.5"
          stroke="#FFFFFF"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M21 11.5L24.5 16L21 20.5"
          stroke="#FFFFFF"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M17.5 10L14.5 22"
          stroke="#FFFFFF"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      </svg>
      <span className="text-2xl font-bold tracking-tight text-black">
        Gaurav
      </span>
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
      <span className="absolute inset-0 w-full h-full transition duration-200 ease-out transform translate-x-1 translate-y-1 bg-black group-hover:translate-x-0 group-hover:translate-y-0" />
      <span className="absolute inset-0 w-full h-full bg-white border-2 border-black transition-colors duration-200 group-hover:bg-black" />
      <span className="relative text-black group-hover:text-white flex items-center gap-x-2.5 text-sm font-semibold transition-colors duration-200">
        <span>Resume</span>
        <Download size={16} strokeWidth={2.2} />
      </span>
    </motion.a>
  );
}

export default function Navbar({ activeSection }) {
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
      className={`fixed xl:px-24 lg:px-16 px-5 top-0 left-0 w-full z-50 bg-white py-4 lg:py-5 transition-shadow duration-300 font-sora ${
        hasShadow ? 'shadow-md' : 'shadow-none'
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Left: Brand Logo */}
        <BrandLogo onClick={(e) => scrollToSection(e, 'home')} />

        {/* Center: Desktop Nav Links */}
        <ul className="hidden lg:flex items-center gap-x-7 font-semibold text-black text-base">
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
                  className={`transition-all duration-300 h-[2px] bg-black flex ${
                    isActive ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </motion.li>
            );
          })}
        </ul>

        {/* Right: Offset-Shadow Resume Button (Desktop) */}
        <ResumeButton className="hidden lg:inline-block" />

        {/* Mobile Menu Trigger */}
        <motion.button
          type="button"
          className="lg:hidden text-black p-1 cursor-pointer"
          onClick={() => setIsOpen((prev) => !prev)}
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.92 }}
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </motion.button>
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
            className="lg:hidden fixed top-0 right-0 h-full w-full bg-white shadow z-50"
          >
            <button
              type="button"
              className="absolute top-5 right-5 text-black p-2 cursor-pointer"
              onClick={() => setIsOpen(false)}
              aria-label="Close navigation menu"
            >
              <X size={26} />
            </button>

            <ul className="flex flex-col items-start ml-10 sm:ml-16 mt-24 h-full gap-y-6 font-semibold text-lg text-black">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <motion.li
                    key={link.id}
                    className={`pb-1 border-b-2 ${
                      isActive ? 'border-black font-bold' : 'border-black/15'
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
