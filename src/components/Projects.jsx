import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { GitHubLogo } from './BrandIcons';
import { projectsData } from '../data/portfolioData';
import { useProjectInteractions } from '../hooks/useProjectInteractions';

const ProjectInteractions = lazy(() => import('./interactions/ProjectInteractions'));

function ProjectThumbnail({ src, alt }) {
  const imgRef = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (imgRef.current && imgRef.current.complete) {
      setLoaded(true);
    }
  }, []);

  return (
    <div className="w-full rounded-2xl overflow-hidden aspect-[4/3] border-2 border-black bg-zinc-100">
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
  );
}

function StickyProjectCard({
  project,
  index,
  total,
  isCompactViewport,
  interactionData,
  interactionsLoading,
  onSetReaction,
  onAddComment,
  onToggleCommentLike,
}) {
  const cardRef = useRef(null);
  const articleRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [stickyTop, setStickyTop] = useState(() =>
    isCompactViewport ? 72 + index * 10 : 88 + index * 20
  );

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
        className="origin-top mx-auto w-full border-2 border-black rounded-[30px] sm:rounded-[40px] lg:rounded-[50px] p-5 sm:p-7 lg:p-8 bg-white text-black shadow-[0_-10px_32px_rgba(0,0,0,0.08)]"
      >
        {/* Top Header Row: Nandita-style Giant Numeral + Title + Action Pills */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 sm:gap-6 pb-5 border-b border-black/10">
          <div className="flex flex-row items-start gap-3 sm:gap-5 lg:gap-8 min-w-0 flex-1">
            <div
              className={`shrink-0 font-['Kanit',sans-serif] font-black leading-none select-none ${
                index % 2 === 1 ? 'text-white' : 'text-black'
              }`}
              style={{
                fontSize: 'clamp(2.5rem, 10vw, 140px)',
                ...(index % 2 === 1
                  ? { WebkitTextStroke: '2px #000000', paintOrder: 'stroke fill' }
                  : {}),
              }}
            >
              {numberLabel}
            </div>

            <div className="flex flex-col gap-1 sm:gap-2 pt-1 sm:pt-2 lg:pt-3 min-w-0 flex-1">
              <span className="font-light uppercase tracking-widest text-black/60 text-[11px] sm:text-xs lg:text-sm">
                {project.category}
              </span>
              <h3 className="font-bold uppercase text-black leading-tight text-lg sm:text-2xl lg:text-3xl break-words">
                {project.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#71717A] font-normal">
                {project.subtitle}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0 pt-1 sm:pt-2 lg:pt-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-full border-2 border-black bg-black text-white px-5 py-2 text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-colors duration-200 hover:bg-white hover:text-black"
              >
                <span>Live Demo</span>
                <ExternalLink size={13} />
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-full border-2 border-black bg-white text-black px-5 py-2 text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-colors duration-200 hover:bg-black hover:text-white"
              >
                <GitHubLogo size={14} />
                <span>GitHub</span>
              </a>
            )}
          </div>
        </div>

        {/* Body Row: Alternating Thumbnail + Project Details */}
        <div
          className={`mt-5 lg:mt-6 flex justify-between items-center flex-col gap-6 lg:gap-10 ${
            isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
          }`}
        >
          {/* Thumbnail Column */}
          <div className="lg:w-[44%] w-full min-w-0">
            <ProjectThumbnail src={project.image} alt={project.title} />
          </div>

          {/* Details Column */}
          <div className="lg:w-[56%] w-full min-w-0 space-y-4">
            {/* Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="min-w-0 p-2.5 sm:p-3 rounded-lg border border-black/15 bg-zinc-50 text-center"
                >
                  <span className="block text-xs sm:text-sm font-bold text-black tabular-nums break-words">
                    {m.value}
                  </span>
                  <span className="block text-[10px] sm:text-[11px] text-[#71717A] mt-0.5 break-words">
                    {m.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Highlights */}
            <ul className="space-y-2 text-xs sm:text-sm/6 text-[#52525B]">
              {project.highlights.map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-2.5 min-w-0">
                  <span className="text-black font-bold mt-0.5 shrink-0">—</span>
                  <span className="min-w-0 break-words">{bullet}</span>
                </li>
              ))}
            </ul>

            {/* Technologies */}
            <div className="flex flex-wrap gap-2 pt-0.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded text-xs border border-black/20 bg-zinc-50 text-black font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Preserved LinkedIn-style Reactions, Comments & Share */}
        <div className="mt-5 border-t border-black/10 pt-3">
          <Suspense
            fallback={
              <div className="px-2 py-2 text-xs text-[#71717A]">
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

export default function Projects() {
  const { getProjectData, loading, setReaction, addComment, toggleCommentLike } =
    useProjectInteractions();
  const [isCompactViewport, setIsCompactViewport] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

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
      const target = document.getElementById(hash.slice(1));
      if (target) {
        setTimeout(() => {
          window.scrollTo({
            top: Math.max(0, target.getBoundingClientRect().top + window.scrollY - 100),
            behavior: 'smooth',
          });
        }, 120);
      }
    };

    scrollToHashProject();
    window.addEventListener('hashchange', scrollToHashProject);
    return () => window.removeEventListener('hashchange', scrollToHashProject);
  }, []);

  return (
    <section
      id="work"
      className="bg-white w-full pt-12 pb-16 lg:pt-20 lg:pb-28 px-5 lg:px-16 xl:px-24 text-black border-t border-black/10 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto">
        {/* Centered Reference Heading */}
        <motion.h2
          className="text-2xl lg:text-4xl text-center text-black"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          My <span className="font-extrabold">Projects</span>
        </motion.h2>

        {/* Sticky Stacking Cards Container */}
        <div className="mt-10 lg:mt-16 space-y-12 sm:space-y-16 lg:space-y-24">
          {projectsData.map((project, index) => (
            <StickyProjectCard
              key={project.id}
              project={project}
              index={index}
              total={projectsData.length}
              isCompactViewport={isCompactViewport}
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
