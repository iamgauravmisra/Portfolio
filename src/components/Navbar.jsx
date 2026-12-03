import React, { useState, useEffect } from 'react';
import { flushSync } from 'react-dom';
import { X } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { runRippleTransition } from '../utils/viewTransition';

export default function Navbar({ activeSection }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showFixedNav, setShowFixedNav] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 150) {
        setShowFixedNav(true);
      } else {
        setShowFixedNav(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleScrollTo = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;

    runRippleTransition(
      e,
      () => {
        if (isMenuOpen) {
          document.body.style.overflow = '';
        }
        const prevScrollBehavior = document.documentElement.style.scrollBehavior;
        document.documentElement.style.scrollBehavior = 'auto';
        el.scrollIntoView({ behavior: 'instant' });
        document.documentElement.style.scrollBehavior = prevScrollBehavior;

        const nextShowFixedNav = window.scrollY > 150;
        if (isMenuOpen || showFixedNav !== nextShowFixedNav) {
          flushSync(() => {
            setIsMenuOpen(false);
            setShowFixedNav(nextShowFixedNav);
          });
        }
      },
      () => {
        setIsMenuOpen(false);
        // Small timeout to allow overlay unmount before smooth scroll
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        }, 50);
      }
    );
  };

  const handleToggleMenu = (e) => {
    runRippleTransition(
      e,
      () => {
        flushSync(() => {
          setIsMenuOpen((prev) => !prev);
        });
      },
      () => {
        setIsMenuOpen((prev) => !prev);
      }
    );
  };

  const navLinks = [
    { name: 'Work', id: 'work' },
    { name: 'About', id: 'about' },
    { name: 'Skills', id: 'skills' },
    { name: 'Experience', id: 'experience' },
    { name: 'Contact', id: 'contact' }
  ];

  return (
    <>
      {/* Top Main Navigation Bar */}
      <header className="absolute top-0 left-0 right-0 z-30 px-6 sm:px-12 py-8 flex items-center justify-center pointer-events-auto">

        {/* Center: Clean Text Navigation Links (Desktop) */}
        <nav aria-label="Desktop Nav" className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleScrollTo(e, link.id)}
                className={`relative text-sm sm:text-base font-medium transition-colors group py-1 ${isActive ? 'text-[#1c1d20]' : 'text-slate-600 hover:text-[#1c1d20]'
                  }`}
              >
                <span>{link.name}</span>
                <span
                  className={`absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#1c1d20] transition-opacity ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                    }`}
                />
              </a>
            );
          })}
        </nav>
      </header>

      {/* Floating Magnetic Hamburger Button
          - Always visible and active on mobile (< md)
          - On desktop (>= md), appears when scrolled or when menu is open */}
      <div
        className={`fixed top-5 right-5 sm:top-8 sm:right-10 z-[60] transition-[opacity,transform] duration-300 ease-out ${showFixedNav || isMenuOpen
            ? 'opacity-100 scale-100 pointer-events-auto'
            : 'opacity-100 scale-100 pointer-events-auto md:opacity-0 md:scale-75 md:pointer-events-none'
          }`}
      >
        <button
          type="button"
          onClick={handleToggleMenu}
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full bg-white hover:bg-[#455ce9] border border-black/10 text-[#1c1d20] hover:text-white flex flex-col items-center justify-center gap-1.5 shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#455ce9]"
        >
          {isMenuOpen ? (
            <X size={24} className="transition-transform duration-200" />
          ) : (
            <>
              <span className="w-5 sm:w-6 h-0.5 bg-[#1c1d20] group-hover:bg-white rounded-full transition-all duration-300" />
              <span className="w-5 sm:w-6 h-0.5 bg-[#1c1d20] group-hover:bg-white rounded-full transition-all duration-300" />
            </>
          )}
        </button>
      </div>

      {/* Full-Screen Overlay Navigation Menu */}
      {isMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Navigation Menu"
          className="fixed inset-0 z-50 bg-[#f8f9fa] flex flex-col justify-between p-6 sm:p-12 md:p-16 overflow-y-auto"
        >
          {/* Header row in overlay */}
          <div className="flex justify-between items-center border-b border-black/10 pb-6 pr-16 sm:pr-20">
            <span className="text-xs uppercase   text-slate-500 tracking-widest">
              Navigation
            </span>
          </div>

          {/* Nav links */}
          <nav className="flex flex-col gap-4 sm:gap-6 my-auto py-8">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => handleScrollTo(e, link.id)}
                  className={`text-3xl sm:text-5xl md:text-6xl font-bold transition-all duration-300 flex items-center justify-between group py-1 ${isActive
                      ? 'text-[#1c1d20] translate-x-2'
                      : 'text-slate-600 hover:text-[#1c1d20] hover:translate-x-2'
                    }`}
                >
                  <span>{link.name}</span>
                  <span
                    className={`w-2.5 h-2.5 rounded-full bg-[#455ce9] transition-opacity ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                      }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Socials & Email footer in overlay */}
          <div className="border-t border-black/10 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs   text-slate-500">
            <div className="flex items-center gap-6">
              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#1c1d20] transition-colors"
              >
                GitHub
              </a>
              <a
                href={personalInfo.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#1c1d20] transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={personalInfo.socials.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#1c1d20] transition-colors"
              >
                Twitter
              </a>
            </div>
            <a
              href={`mailto:${personalInfo.email}`}
              className="text-[#1c1d20] font-semibold hover:text-[#455ce9] transition-colors"
            >
              {personalInfo.email}
            </a>
          </div>

        </div>
      )}
    </>
  );
}
