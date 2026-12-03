import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';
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
    <div className="w-full rounded-2xl overflow-hidden aspect-[4/3] border border-white/20 bg-zinc-900">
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

export default function Projects() {
  const { getProjectData, loading, setReaction, addComment, toggleCommentLike } =
    useProjectInteractions();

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
      className="bg-black w-full py-12 lg:py-20 px-5 lg:px-16 xl:px-24 text-white overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto">
        {/* Centered Reference Heading */}
        <motion.h2
          className="text-2xl lg:text-4xl text-center text-white"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          My <span className="font-extrabold">Projects</span>
        </motion.h2>

        {/* Alternating Showcase Rows */}
        <div className="mt-10 lg:mt-16 space-y-14 lg:space-y-20">
          {projectsData.map((project, index) => {
            const numberLabel = String(index + 1).padStart(2, '0');
            const isEven = index % 2 === 0;

            return (
              <motion.article
                key={project.id}
                id={`project-${project.id}`}
                className="scroll-mt-24 border border-white/15 rounded-2xl p-5 sm:p-7 lg:p-8 bg-black"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  type: 'spring',
                  stiffness: 80,
                  damping: 14,
                  delay: (index % 2) * 0.12,
                }}
                viewport={{ once: true, amount: 0.1 }}
              >
                <div
                  className={`flex justify-between items-center flex-col gap-8 lg:gap-12 ${
                    isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Thumbnail Column */}
                  <div className="lg:w-[46%] w-full">
                    <ProjectThumbnail src={project.image} alt={project.title} />
                  </div>

                  {/* Content Column */}
                  <div className="lg:w-[54%] w-full space-y-4 lg:space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="font-extrabold text-white text-3xl lg:text-5xl tabular-nums">
                        {numberLabel}
                      </span>
                      <span className="text-xs px-3 py-1 rounded-full border border-white/25 text-[#D4D4D8]">
                        {project.category}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-bold text-white text-xl lg:text-3xl leading-snug">
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#A1A1AA] mt-1">
                        {project.subtitle}
                      </p>
                    </div>

                    {/* Metrics */}
                    <div className="grid grid-cols-3 gap-2.5">
                      {project.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="p-2.5 sm:p-3 rounded border border-white/20 bg-white/[0.03] text-center"
                        >
                          <span className="block text-xs sm:text-sm font-bold text-white tabular-nums">
                            {m.value}
                          </span>
                          <span className="block text-[10px] sm:text-[11px] text-[#A1A1AA] mt-0.5">
                            {m.label}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Highlights */}
                    <ul className="space-y-2 text-xs sm:text-sm/6 text-[#D4D4D8] font-light">
                      {project.highlights.map((bullet, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="text-white font-bold mt-0.5 shrink-0">—</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded text-xs border border-white/20 text-[#D4D4D8]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Live & GitHub Links */}
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 rounded border-2 border-white bg-white text-black hover:bg-black hover:text-white transition-colors duration-200 text-xs font-semibold"
                        >
                          <span>Live Demo</span>
                          <ExternalLink size={14} />
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 rounded border-2 border-white/60 text-white hover:border-white hover:bg-white hover:text-black transition-colors duration-200 text-xs font-semibold"
                        >
                          <Github size={14} />
                          <span>GitHub Repository</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {/* Preserved LinkedIn-style Reactions, Comments & Share */}
                <div className="mt-6 rounded-xl bg-white text-[#1c1d20] overflow-hidden">
                  <Suspense
                    fallback={
                      <div className="border-t border-black/10 bg-slate-50/40 px-6 sm:px-8 py-3 text-xs text-slate-400">
                        Loading interactions...
                      </div>
                    }
                  >
                    <ProjectInteractions
                      projectId={project.id}
                      shareUrl={project.liveUrl || project.githubUrl}
                      data={getProjectData(project.id)}
                      loading={loading}
                      onSetReaction={setReaction}
                      onAddComment={addComment}
                      onToggleCommentLike={toggleCommentLike}
                    />
                  </Suspense>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
