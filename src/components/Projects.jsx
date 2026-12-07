import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, ExternalLink, X } from 'lucide-react';
import { GitHubLogo } from './BrandIcons';
import { projectsData } from '../data/portfolioData';
import { useProjectInteractions } from '../hooks/useProjectInteractions';
import ProjectInteractiveTabs from './ProjectInteractiveTabs';

const ProjectInteractions = lazy(() => import('./interactions/ProjectInteractions'));

function ProjectThumbnail({ src, alt, liveUrl }) {
  const imgRef = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (imgRef.current && imgRef.current.complete) {
      setLoaded(true);
    }
  }, []);

  let liveHost = '';
  if (liveUrl) {
    try {
      liveHost = new URL(liveUrl).hostname.replace(/^www\./, '');
    } catch {
      liveHost = '';
    }
  }

  return (
    <div className="w-full rounded-xl sm:rounded-2xl overflow-hidden border-2 border-black dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-800 shadow-[3px_3px_0_#000] dark:shadow-[3px_3px_0_#3f3f46]">
      <div className="flex items-center justify-between gap-2 px-3 py-1.5 sm:px-3.5 sm:py-2 bg-zinc-50 dark:bg-zinc-950 border-b border-black/15 dark:border-zinc-800">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-black/20 dark:bg-white/25" />
          <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-black/20 dark:bg-white/25" />
          <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#22C55E]" />
        </div>
        {liveHost && (
          <span className="text-[10px] font-mono text-[#71717A] dark:text-zinc-400 truncate">
            {liveHost}
          </span>
        )}
      </div>
      <div className="w-full overflow-hidden aspect-[16/9] bg-zinc-100 dark:bg-zinc-800">
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          className={`w-full h-full object-cover hover:scale-105 transition-all duration-500 ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>
    </div>
  );
}

function StickyProjectCard({
  project,
  index,
  total,
  isCompactViewport,
  registerCardRef,
  interactionData,
  interactionsLoading,
  onSetReaction,
  onAddComment,
  onToggleCommentLike,
}) {
  const cardRef = useRef(null);
  const articleRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [stickyTop, setStickyTop] = useState(() =>
    isCompactViewport ? 72 + index * 10 : 88 + index * 20
  );

  useEffect(() => {
    if (registerCardRef) {
      registerCardRef(index, cardRef.current);
      return () => registerCardRef(index, null);
    }
    return undefined;
  }, [index, registerCardRef]);

  // Measure natural card height so taller cards scroll fully down to their
  // bottom edge before sticking and letting the next card stack over them.
  useEffect(() => {
    const articleEl = articleRef.current;
    if (!articleEl) return undefined;

    const updateStickyTop = () => {
      const desiredTop = isCompactViewport ? 72 + index * 10 : 88 + index * 20;
      const bottomBuffer = isCompactViewport ? 14 : 24;
      const cardHeight = articleEl.offsetHeight;
      const minTopToRevealBottom = window.innerHeight - cardHeight - bottomBuffer;
      setStickyTop(Math.min(desiredTop, minTopToRevealBottom));
    };

    updateStickyTop();
    const observer = new ResizeObserver(updateStickyTop);
    observer.observe(articleEl);
    window.addEventListener('resize', updateStickyTop, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateStickyTop);
    };
  }, [index, isCompactViewport]);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'start start'],
  });

  const targetScale = 1 - (total - 1 - index) * 0.03;
  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    [1, prefersReducedMotion ? 1 : targetScale]
  );

  const numberLabel = String(index + 1).padStart(2, '0');
  const isEven = index % 2 === 0;

  return (
    <div
      ref={cardRef}
      id={`project-${project.id}`}
      className="sticky w-full scroll-mt-24"
      style={{
        top: `${stickyTop}px`,
        zIndex: index + 1,
      }}
    >
      <motion.article
        ref={articleRef}
        style={{ scale }}
        className="origin-top mx-auto w-full border-2 border-black dark:border-zinc-700 rounded-2xl sm:rounded-[36px] lg:rounded-[44px] p-4 sm:p-6 lg:p-8 bg-white dark:bg-zinc-900 text-black dark:text-zinc-50 shadow-[0_-10px_32px_rgba(0,0,0,0.08)] dark:shadow-[0_-10px_32px_rgba(0,0,0,0.45)] transition-colors duration-200"
      >
        {/* Top Header Row: Nandita-style Numeral + Title + Action Pills */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-6 pb-3.5 sm:pb-5 border-b border-black/10 dark:border-zinc-800">
          <div className="flex flex-row items-center gap-3 sm:gap-5 lg:gap-7 min-w-0 flex-1">
            <div
              className={`shrink-0 font-['Kanit',sans-serif] font-black leading-none select-none ${
                index % 2 === 1 ? 'text-stroke-numeral' : 'text-black dark:text-white'
              }`}
              style={{
                fontSize: 'clamp(2.1rem, 8vw, 112px)',
              }}
            >
              {numberLabel}
            </div>

            <div className="flex flex-col gap-0.5 sm:gap-1 min-w-0 flex-1">
              <span className="font-light uppercase tracking-widest text-black/60 dark:text-zinc-400 text-[10px] sm:text-xs">
                {project.category}
              </span>
              <h3 className="font-bold uppercase text-black dark:text-white leading-tight text-base sm:text-2xl lg:text-3xl break-words">
                {project.title}
              </h3>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 shrink-0">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-full border-2 border-black dark:border-zinc-100 bg-black dark:bg-zinc-100 text-white dark:text-black px-3.5 py-1.5 sm:px-5 sm:py-2 text-[11px] sm:text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-colors duration-200 hover:bg-white hover:text-black dark:hover:bg-zinc-900 dark:hover:text-white"
              >
                <span>Live Demo</span>
                <ExternalLink size={12} />
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-full border-2 border-black dark:border-zinc-600 bg-white dark:bg-zinc-950 text-black dark:text-zinc-100 px-3.5 py-1.5 sm:px-5 sm:py-2 text-[11px] sm:text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-colors duration-200 hover:bg-black hover:text-white dark:hover:bg-zinc-100 dark:hover:text-black dark:hover:border-zinc-100"
              >
                <GitHubLogo size={13} />
                <span>GitHub</span>
              </a>
            )}
          </div>
        </div>

        {/* Body Row: Unified Compact Layout for Both Mobile and PC */}
        <div
          className={`mt-3.5 sm:mt-6 flex justify-between items-start flex-col gap-4 sm:gap-6 lg:gap-8 ${
            isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
          }`}
        >
          {/* Thumbnail Column */}
          <div className="lg:w-[44%] w-full min-w-0">
            <ProjectThumbnail src={project.image} alt={project.title} liveUrl={project.liveUrl} />
          </div>

          {/* Details Column */}
          <div className="lg:w-[56%] w-full min-w-0 space-y-3 sm:space-y-4">
            <p className="text-xs sm:text-sm text-[#71717A] dark:text-zinc-400 font-normal">
              {project.subtitle}
            </p>

            {/* Compact 3-Column Metrics */}
            <div className="grid grid-cols-3 gap-1.5 sm:gap-2.5">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="min-w-0 p-2 sm:p-2.5 rounded-lg border border-black/15 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-center"
                >
                  <span className="block text-[11px] sm:text-xs lg:text-sm font-bold text-black dark:text-white tabular-nums break-words">
                    {m.value}
                  </span>
                  <span className="block text-[9px] sm:text-[11px] text-[#71717A] dark:text-zinc-400 mt-0.5 break-words">
                    {m.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Tech Tags + Collapsible Description Toggle (Unified Mobile & PC) */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 pt-0.5">
              <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                {(detailsOpen ? project.technologies : project.technologies.slice(0, 3)).map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-0.5 sm:py-1 rounded text-[11px] sm:text-xs border border-black/20 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-black dark:text-zinc-200 font-medium whitespace-nowrap"
                  >
                    {tech}
                  </span>
                ))}
                {!detailsOpen && project.technologies.length > 3 && (
                  <span className="text-[11px] sm:text-xs text-[#71717A] dark:text-zinc-400 font-medium">
                    +{project.technologies.length - 3}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => setDetailsOpen((prev) => !prev)}
                aria-expanded={detailsOpen}
                className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-black/30 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-black dark:text-zinc-100 text-xs font-semibold hover:bg-black hover:text-white hover:border-black dark:hover:bg-zinc-100 dark:hover:text-black dark:hover:border-zinc-100 transition-colors cursor-pointer"
              >
                <span>{detailsOpen ? 'Hide description' : 'Description'}</span>
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-200 ${detailsOpen ? 'rotate-180' : ''}`}
                />
              </button>
            </div>

            {/* Collapsible Interactive Overview / Architecture / Live Preview */}
            {detailsOpen && <ProjectInteractiveTabs project={project} />}
          </div>
        </div>

        {/* Preserved LinkedIn-style Reactions, Comments & Share */}
        <div className="mt-3.5 sm:mt-5 border-t border-black/10 dark:border-zinc-800 pt-2.5 sm:pt-3">
          <Suspense
            fallback={
              <div className="px-2 py-2 text-xs text-[#71717A] dark:text-zinc-400">
                Loading interactions...
              </div>
            }
          >
            <ProjectInteractions
              projectId={project.id}
              shareUrl={project.liveUrl || project.githubUrl}
              data={interactionData}
              loading={interactionsLoading}
              onSetReaction={onSetReaction}
              onAddComment={onAddComment}
              onToggleCommentLike={onToggleCommentLike}
            />
          </Suspense>
        </div>
      </motion.article>
    </div>
  );
}

export default function Projects({ selectedSkillFilter = null, onClearSkillFilter }) {
  const { getProjectData, loading, setReaction, addComment, toggleCommentLike } =
    useProjectInteractions();
  const cardsContainerRef = useRef(null);
  const cardRefs = useRef([]);
  const [isCompactViewport, setIsCompactViewport] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  const visibleProjects = selectedSkillFilter
    ? projectsData.filter((project) =>
        [...(project.skillTags || []), ...(project.technologies || [])].includes(
          selectedSkillFilter
        )
      )
    : projectsData;

  const registerCardRef = (index, el) => {
    cardRefs.current[index] = el;
  };

  const scrollToProjectIndex = (index) => {
    const container = cardsContainerRef.current;
    if (!container) return;
    const containerTop = container.getBoundingClientRect().top + window.scrollY;
    const rowGap = parseFloat(window.getComputedStyle(container).rowGap) || 0;
    let offset = 0;
    for (let i = 0; i < index; i += 1) {
      const cardEl = cardRefs.current[i];
      if (cardEl) {
        offset += cardEl.offsetHeight + rowGap;
      }
    }
    window.scrollTo({
      top: Math.max(0, containerTop + offset - 96),
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsCompactViewport(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const scrollToHashProject = () => {
      const hash = window.location.hash;
      if (!hash.startsWith('#project-')) return;
      const targetId = hash.slice('#project-'.length);
      const targetIdx = projectsData.findIndex((p) => p.id === targetId);
      if (targetIdx >= 0) {
        setTimeout(() => scrollToProjectIndex(targetIdx), 120);
      }
    };

    scrollToHashProject();
    window.addEventListener('hashchange', scrollToHashProject);
    return () => window.removeEventListener('hashchange', scrollToHashProject);
  }, []);

  return (
    <section
      id="work"
      className="bg-white dark:bg-zinc-950 w-full pt-12 pb-16 lg:pt-20 lg:pb-28 px-5 lg:px-16 xl:px-24 text-black dark:text-zinc-50 border-t border-black/10 dark:border-zinc-800 overflow-x-clip transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto">
        {/* Centered Reference Heading */}
        <motion.h2
          className="text-2xl lg:text-4xl text-center text-black dark:text-white"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          My <span className="font-extrabold">Projects</span>
        </motion.h2>

        {/* Quick-Jump Index Pills (Single scrollable row on mobile, wrapped on tablet+) */}
        <div className="flex flex-nowrap md:flex-wrap justify-start md:justify-center gap-2 sm:gap-2.5 mt-6 lg:mt-9 overflow-x-auto pb-1.5 md:pb-0">
          {visibleProjects.map((project, idx) => (
            <button
              key={project.id}
              type="button"
              onClick={() => scrollToProjectIndex(idx)}
              className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 md:px-3.5 rounded-full border border-black/25 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 hover:bg-black hover:text-white hover:border-black dark:hover:bg-zinc-100 dark:hover:text-black dark:hover:border-zinc-100 text-xs font-semibold text-black dark:text-zinc-100 transition-colors duration-200 cursor-pointer whitespace-nowrap"
            >
              <span className="font-mono text-[11px] opacity-65">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span>{project.title}</span>
            </button>
          ))}
        </div>

        {/* Active Skill Filter Pill (from clicking a Skill card or Ctrl+K) */}
        {selectedSkillFilter && (
          <div className="mt-4 flex justify-center">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border-2 border-black dark:border-zinc-200 bg-zinc-50 dark:bg-zinc-900 text-xs font-semibold text-black dark:text-zinc-100">
              <span>
                Filtered by skill:{' '}
                <strong className="text-[#16A34A] dark:text-[#4ADE80]">
                  {selectedSkillFilter}
                </strong>{' '}
                ({visibleProjects.length} {visibleProjects.length === 1 ? 'project' : 'projects'})
              </span>
              {typeof onClearSkillFilter === 'function' && (
                <button
                  type="button"
                  onClick={onClearSkillFilter}
                  aria-label="Clear skill filter"
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-black dark:bg-zinc-100 text-white dark:text-black text-[11px] hover:opacity-80 cursor-pointer"
                >
                  <X size={11} />
                  <span>Show all</span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* Sticky Stacking Cards Container */}
        <div
          ref={cardsContainerRef}
          className="mt-6 lg:mt-14 flex flex-col gap-6 sm:gap-14 lg:gap-24"
        >
          {visibleProjects.map((project, index) => (
            <StickyProjectCard
              key={project.id}
              project={project}
              index={index}
              total={visibleProjects.length}
              isCompactViewport={isCompactViewport}
              registerCardRef={registerCardRef}
              interactionData={getProjectData(project.id)}
              interactionsLoading={loading}
              onSetReaction={setReaction}
              onAddComment={addComment}
              onToggleCommentLike={toggleCommentLike}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
