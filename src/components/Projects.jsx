import React, { useEffect } from 'react';
import { Github, Play, ExternalLink } from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import ProjectInteractions from './interactions/ProjectInteractions';
import { useProjectInteractions } from '../hooks/useProjectInteractions';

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
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
      }
    };

    scrollToHashProject();
    window.addEventListener('hashchange', scrollToHashProject);
    return () => window.removeEventListener('hashchange', scrollToHashProject);
  }, []);
  return (
    <section id="work" className="py-20 sm:py-28 bg-[#f8f9fa] relative border-t border-black/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">

        {/* Section Header */}
        <div className="flex items-center justify-between pb-6 mb-10 border-b border-black/10">
          <span className="text-xl uppercase   tracking-widest text-slate-900">
            Selected Work & Implementations
          </span>
          <span className="text-xl   font-semibold ">
            Directly from Resume
          </span>
        </div>

        {/* Projects Cards — All Fully Expanded */}
        <div className="space-y-10">
          {projectsData.map((project) => (
            <div
              key={project.id}
              id={`project-${project.id}`}
              className="scroll-mt-12 rounded-3xl border border-black/10 bg-white shadow-md hover:shadow-xl hover:border-black/20 transition-all duration-300 overflow-hidden"
            >
              {/* Header Row */}
              <div className="p-6 sm:p-8 border-b border-black/5 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">

                    {/* {project.featured && ( */}
                    {/* <span className="text-[11px]   text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1 font-semibold"> */}
                    {/* <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> */}
                    {/* Featured Application */}
                    {/* </span> */}

                  </div>
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1c1d20] tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-500 font-light mt-1">
                    {project.subtitle}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-xs text-slate-600 bg-slate-100 px-3.5 py-1.5 rounded-full border border-slate-200">
                    {project.stackSummary}
                  </span>
                </div>
              </div>

              {/* Detailed Content (Clean Expanded View) */}
              <div className="p-6 sm:p-8">
                <div className="grid lg:grid-cols-12 gap-8 items-start">

                  {/* Left: Bullets & Metrics */}
                  <div className="lg:col-span-8 space-y-6">

                    {/* Metrics Badges */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {project.metrics.map((m, i) => (
                        <div key={i} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-center flex flex-col justify-center">
                          <span className="block text-sm sm:text-base font-bold text-[#1c1d20]   tabular-nums">{m.value}</span>
                          <span className="block text-[11px] text-slate-500 mt-0.5">{m.label}</span>
                        </div>
                      ))}
                    </div>

                    {/* Resume Bullet Points with Clean Hanging Indent */}
                    <div className="space-y-3">
                      <h4 className="text-xl uppercase tracking-wider text-slate-900 font-semibold">
                        Key Architectural Highlights (From Resume)
                      </h4>
                      <ul className="space-y-2.5">
                        {project.highlights.map((bullet, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-sm text-[#575b63] leading-relaxed">
                            <span className="text-black mt-0.5 shrink-0 font-bold">▪</span>
                            <span className="flex-1">{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies Tags */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md text-xs bg-slate-100 text-slate-700 border border-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold hover:bg-[#334bd3] text-black shadow-sm transition-all"
                        >
                          <Play size={13} fill="currentColor" />
                          <span>Live Application</span>
                          <ExternalLink size={12} />
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold hover:bg-[#334bd3] text-black shadow-sm transition-all"
                        >
                          <Github size={14} />
                          <span>GitHub Repository</span>
                        </a>
                      )}
                    </div>

                  </div>

                  {/* Right: Mockup / Screenshot */}
                  <div className="lg:col-span-4 rounded-2xl overflow-hidden aspect-[4/3] border border-black/10 shadow-md bg-black">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>

                </div>
              </div>

              {/* LinkedIn-style Reactions, Comments & Share Interactions */}
              <ProjectInteractions
                projectId={project.id}
                shareUrl={project.liveUrl || project.githubUrl}
                data={getProjectData(project.id)}
                loading={loading}
                onSetReaction={setReaction}
                onAddComment={addComment}
                onToggleCommentLike={toggleCommentLike}
              />

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
