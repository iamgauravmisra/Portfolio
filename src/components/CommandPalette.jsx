import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Code2,
  Compass,
  Copy,
  FileDown,
  FolderGit2,
  Moon,
  Search,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import {
  navigationItems,
  personalInfo,
  projectsData,
  technicalSkills,
} from '../data/portfolioData';
import { scrollToSectionById } from '../utils/scrollNavigation';

/**
 * Keyboard-accessible Ctrl+K / Cmd+K Command Palette matching the Light/Dark editorial theme.
 */
export default function CommandPalette({
  isOpen,
  onClose,
  theme,
  onToggleTheme,
  onSelectSkillFilter,
  onJumpToProject,
  onOpenAssistant,
}) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef(null);

  const allSkills = useMemo(
    () => [
      ...(technicalSkills.languages || []),
      ...(technicalSkills.webAndMobile || []),
      ...(technicalSkills.aiDataAutomation || []),
      ...(technicalSkills.databasesAndTools || []),
    ],
    []
  );

  const commands = useMemo(() => {
    const items = [];

    items.push({
      id: 'action-ai',
      group: 'Quick Actions',
      label: 'Ask Portfolio AI Assistant',
      subtitle: 'Query projects, Dream Filler experience, and tech stack',
      icon: Sparkles,
      run: () => {
        onClose();
        onOpenAssistant();
      },
    });

    items.push({
      id: 'action-theme',
      group: 'Quick Actions',
      label: theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode',
      subtitle: 'Toggle editorial surface palette',
      icon: theme === 'dark' ? Sun : Moon,
      run: (event) => {
        onToggleTheme(event);
        onClose();
      },
    });

    items.push({
      id: 'action-copy-email',
      group: 'Quick Actions',
      label: copiedEmail ? 'Copied Email Address!' : `Copy Email (${personalInfo.email})`,
      subtitle: 'Copy contact email to clipboard',
      icon: Copy,
      run: () => {
        navigator.clipboard?.writeText(personalInfo.email);
        setCopiedEmail(true);
        setTimeout(() => {
          setCopiedEmail(false);
          onClose();
        }, 650);
      },
    });

    items.push({
      id: 'action-resume',
      group: 'Quick Actions',
      label: 'Open Resume PDF',
      subtitle: 'Opens Gaurav Mishra Resume in a new tab',
      icon: FileDown,
      run: () => {
        window.open(personalInfo.resumeUrl, '_blank', 'noopener,noreferrer');
        onClose();
      },
    });

    projectsData.forEach((project, idx) => {
      items.push({
        id: `project-${project.id}`,
        group: 'Projects',
        label: `${String(idx + 1).padStart(2, '0')} · ${project.title}`,
        subtitle: project.stackSummary,
        icon: FolderGit2,
        run: () => {
          onClose();
          if (typeof onJumpToProject === 'function') {
            onJumpToProject(project.id);
          } else {
            window.location.hash = `#project-${project.id}`;
          }
        },
      });
    });

    navigationItems.forEach((nav) => {
      const targetId = nav.href.replace(/^#/, '');
      items.push({
        id: `nav-${targetId}`,
        group: 'Sections',
        label: `Jump to ${nav.name}`,
        subtitle: nav.href,
        icon: Compass,
        run: () => {
          onClose();
          scrollToSectionById(targetId);
        },
      });
    });

    allSkills.forEach((skill) => {
      const hasProjects = projectsData.some((p) =>
        (p.skillTags || p.technologies || []).includes(skill.name)
      );
      items.push({
        id: `skill-${skill.name}`,
        group: 'Skills',
        label: skill.name,
        subtitle: hasProjects
          ? `${skill.type} · Filter matching projects`
          : `${skill.type} · View in Skills`,
        icon: Code2,
        run: () => {
          onClose();
          if (hasProjects) {
            onSelectSkillFilter(skill.name);
          } else {
            scrollToSectionById('skills');
          }
        },
      });
    });

    return items;
  }, [
    allSkills,
    copiedEmail,
    onClose,
    onJumpToProject,
    onOpenAssistant,
    onSelectSkillFilter,
    onToggleTheme,
    theme,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands.slice(0, 12);
    return commands.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (filtered.length > 0 ? (prev + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === 'Enter' && filtered[activeIndex]) {
      e.preventDefault();
      filtered[activeIndex].run(e);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Developer Command Palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] bg-black/50 backdrop-blur-xs flex items-start justify-center pt-[12vh] px-4"
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={handleKeyDown}
            className="w-full max-w-xl rounded-2xl border-2 border-black dark:border-zinc-700 bg-white dark:bg-zinc-950 text-black dark:text-zinc-50 shadow-[6px_6px_0_#000] dark:shadow-[6px_6px_0_#3f3f46] overflow-hidden font-sora"
          >
            {/* Search Input Header */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-black/15 dark:border-zinc-800">
              <Search size={17} className="text-[#71717A] dark:text-zinc-400 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects, skills (ChromaDB, LangGraph), or actions..."
                className="flex-1 min-w-0 bg-transparent text-sm text-black dark:text-zinc-50 placeholder:text-[#71717A] dark:placeholder:text-zinc-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="p-1 rounded border border-black/20 dark:border-zinc-700 text-[#71717A] dark:text-zinc-400 hover:text-black dark:hover:text-white cursor-pointer"
              >
                <X size={14} />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              {filtered.length > 0 ? (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={(e) => item.run(e)}
                      className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-black dark:bg-zinc-100 text-white dark:text-black'
                          : 'text-black dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-900'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 ${
                            isActive
                              ? 'border-white/25 dark:border-black/20 bg-white/10 dark:bg-black/10'
                              : 'border-black/15 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900'
                          }`}
                        >
                          <Icon size={15} />
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs sm:text-sm font-semibold truncate">{item.label}</p>
                          <p
                            className={`text-[11px] truncate ${
                              isActive
                                ? 'text-zinc-300 dark:text-zinc-600'
                                : 'text-[#71717A] dark:text-zinc-400'
                            }`}
                          >
                            {item.subtitle}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`text-[10px] font-mono uppercase tracking-wider shrink-0 flex items-center gap-1 ${
                          isActive
                            ? 'text-[#4ADE80] dark:text-[#16A34A]'
                            : 'text-[#A1A1AA] dark:text-zinc-500'
                        }`}
                      >
                        {item.group}
                        <ArrowRight size={11} />
                      </span>
                    </button>
                  );
                })
              ) : (
                <p className="text-xs text-center text-[#71717A] dark:text-zinc-400 py-8">
                  No matching sections, projects, or skills found.
                </p>
              )}
            </div>

            {/* Keyboard Hint Footer */}
            <div className="px-4 py-2 border-t border-black/10 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/70 flex items-center justify-between text-[11px] text-[#71717A] dark:text-zinc-400">
              <span>↑↓ Navigate · Enter Select</span>
              <span className="font-mono">ESC to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
