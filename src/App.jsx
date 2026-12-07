import React, { useState, useEffect } from 'react';
import { flushSync } from 'react-dom';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Experience from './components/Experience';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CommandPalette from './components/CommandPalette';
import PortfolioAssistant from './components/PortfolioAssistant';
import { runRippleTransition } from './utils/viewTransition';
import { scrollToSectionById } from './utils/scrollNavigation';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedSkillFilter, setSelectedSkillFilter] = useState(null);
  const [commandOpen, setCommandOpen] = useState(false);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [theme, setTheme] = useState(() =>
    typeof document !== 'undefined' && document.documentElement.classList.contains('dark')
      ? 'dark'
      : 'light'
  );

  useEffect(() => {
    const handleGlobalKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  const handleSelectSkillFilter = (skillName) => {
    setSelectedSkillFilter(skillName);
    setTimeout(() => scrollToSectionById('work'), 60);
  };

  const handleJumpToProject = (projectId) => {
    setSelectedSkillFilter(null);
    setTimeout(() => {
      window.location.hash = `#project-${projectId}`;
    }, 40);
  };

  const toggleTheme = (event) => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    const isDark = nextTheme === 'dark';

    const applyUpdate = () => {
      document.documentElement.classList.toggle('dark', isDark);
      try {
        localStorage.setItem('portfolio_theme', nextTheme);
      } catch {
        // Ignore storage errors in private mode
      }
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) {
        meta.setAttribute('content', isDark ? '#09090b' : '#ffffff');
      }
      flushSync(() => {
        setTheme(nextTheme);
      });
    };

    runRippleTransition(event, applyUpdate, applyUpdate);
  };

  useEffect(() => {
    const sectionIds = ['home', 'skills', 'experience', 'about', 'work', 'contact'];

    const handleScroll = () => {
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (atBottom) {
        setActiveSection('contact');
        return;
      }

      const scrollPosition = window.scrollY + 180;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i];
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (scrollPosition >= top) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-white dark:bg-zinc-950 text-black dark:text-zinc-50 font-sora flex flex-col selection:bg-black selection:text-white dark:selection:bg-white dark:selection:text-black transition-colors duration-200">
        <Navbar
          activeSection={activeSection}
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenCommandPalette={() => setCommandOpen(true)}
        />
        <main className="flex-1">
          <Hero />
          <Skills onSelectSkill={handleSelectSkillFilter} />
          <Experience />
          <About />
          <Projects
            selectedSkillFilter={selectedSkillFilter}
            onClearSkillFilter={() => setSelectedSkillFilter(null)}
          />
          <Contact />
        </main>
        <Footer />

        <CommandPalette
          isOpen={commandOpen}
          onClose={() => setCommandOpen(false)}
          theme={theme}
          onToggleTheme={toggleTheme}
          onSelectSkillFilter={handleSelectSkillFilter}
          onJumpToProject={handleJumpToProject}
          onOpenAssistant={() => setAssistantOpen(true)}
        />
        <PortfolioAssistant
          isOpen={assistantOpen}
          onToggleOpen={() => setAssistantOpen((prev) => !prev)}
          onJumpToProject={handleJumpToProject}
        />
      </div>
    </MotionConfig>
  );
}
