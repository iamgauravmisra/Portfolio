import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Briefcase, ExternalLink, GitBranch, GraduationCap } from 'lucide-react';
import { GitHubLogo } from './BrandIcons';
import { achievements, professionalExperience, education, personalInfo } from '../data/portfolioData';

export default function Experience() {
  const [githubData, setGithubData] = useState(null);

  useEffect(() => {
    let active = true;
    fetch('/api/github')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data) setGithubData(data);
      })
      .catch(() => {
        // Silent fallback if API unavailable offline
      });
    return () => {
      active = false;
    };
  }, []);
  return (
    <section
      id="experience"
      className="bg-black w-full py-12 lg:py-20 px-5 lg:px-16 xl:px-24 text-white border-y border-transparent dark:border-zinc-800/80 overflow-x-clip"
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
          My <span className="font-extrabold">Experience</span>
        </motion.h2>

        {/* Practical Experience Cards */}
        <div className="mt-8 lg:mt-14 space-y-6">
          {professionalExperience.map((exp, idx) => (
            <motion.div
              key={`${exp.organization}-${exp.role}`}
              className="bg-black p-6 lg:p-8 border border-[#D4D4D8]/60 rounded-md hover:bg-[#27272A] transition-all duration-300"
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{
                type: 'spring',
                stiffness: 100,
                damping: 14,
                delay: idx * 0.15,
              }}
              viewport={{ once: true, amount: 0.15 }}
            >
              <div className="flex justify-between flex-col items-start lg:flex-row lg:items-center gap-3 min-w-0">
                <div className="flex items-start sm:items-center gap-3 sm:gap-4 min-w-0 w-full lg:w-auto">
                  <div className="w-10 h-10 rounded border border-white/30 bg-white text-black flex items-center justify-center shrink-0">
                    <Briefcase size={20} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-white text-lg lg:text-xl break-words">
                      {exp.role} at {exp.organization}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#A1A1AA] mt-0.5 break-words">
                      {exp.location} · {exp.type}
                    </p>
                  </div>
                </div>
                {exp.period.toLowerCase().includes('present') ? (
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#4ADE80]/40 bg-[#4ADE80]/10 text-[#4ADE80] font-semibold text-xs sm:text-sm shrink-0">
                    <span className="relative flex h-2 w-2" aria-hidden="true">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4ADE80] opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-[#22C55E]" />
                    </span>
                    <span>{exp.period}</span>
                  </span>
                ) : (
                  <span className="text-[#D4D4D8] font-semibold text-sm lg:text-base shrink-0">
                    {exp.period}
                  </span>
                )}
              </div>

              <p className="text-[#D4D4D8] mt-5 text-sm/6 lg:text-base font-light">
                {exp.description}
              </p>

              <ul className="mt-4 space-y-2 text-xs sm:text-sm text-[#D4D4D8]/90 font-light">
                {exp.contributions.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="text-white font-bold mt-0.5 shrink-0">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-white/15">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded text-xs border border-white/25 text-[#D4D4D8]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Achievements & Academic Background */}
        <div className="grid lg:grid-cols-12 gap-6 mt-8 lg:mt-10 items-stretch">
          {/* Achievements (7 cols) */}
          <div className="lg:col-span-7 min-w-0 grid sm:grid-cols-2 gap-6">
            {achievements.map((item, idx) => (
              <motion.div
                key={item.title}
                className="min-w-0 bg-black p-5 sm:p-6 border border-[#D4D4D8]/60 rounded-md hover:bg-[#27272A] transition-all duration-300 flex flex-col justify-between"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.12 }}
                viewport={{ once: true, amount: 0.15 }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="w-9 h-9 rounded border border-white/30 bg-white text-black flex items-center justify-center shrink-0">
                      <Award size={18} />
                    </span>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded border border-white/30 text-[#D4D4D8]">
                      {item.highlight}
                    </span>
                  </div>
                  <h3 className="font-semibold text-white text-lg mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm/6 text-[#D4D4D8] font-light">
                    {item.description}
                  </p>
                </div>
                <p className="text-xs text-[#A1A1AA] mt-4 pt-3 border-t border-white/15">
                  {item.tag}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Education Card (5 cols) */}
          <motion.div
            className="lg:col-span-5 min-w-0 bg-black p-5 sm:p-6 border border-[#D4D4D8]/60 rounded-md hover:bg-[#27272A] transition-all duration-300 flex flex-col justify-between"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ type: 'spring', stiffness: 100, damping: 14, delay: 0.15 }}
            viewport={{ once: true, amount: 0.15 }}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="w-9 h-9 rounded border border-white/30 bg-white text-black flex items-center justify-center shrink-0">
                  <GraduationCap size={18} />
                </span>
                <span className="text-xs font-semibold px-2.5 py-1 rounded border border-white/30 text-[#D4D4D8]">
                  {education.period}
                </span>
              </div>

              <h3 className="font-semibold text-white text-lg leading-snug">
                {education.degree}
              </h3>
              <p className="text-sm text-[#D4D4D8] mt-1">
                {education.institution}
              </p>
              <p className="text-xs text-[#A1A1AA] mt-0.5">
                {education.location}
              </p>

              <div className="mt-4 pt-3 border-t border-white/15">
                <p className="text-[11px] uppercase tracking-wider text-[#A1A1AA] mb-2">
                  Core Relevant Coursework
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {education.coursework.map((course) => (
                    <span
                      key={course}
                      className="text-xs px-2 py-0.5 rounded border border-white/20 text-[#D4D4D8]"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {education.schooling && (
              <div className="mt-4 pt-3 border-t border-white/15 space-y-2">
                <p className="text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                  Secondary &amp; Higher Secondary
                </p>
                {education.schooling.map((item) => (
                  <div
                    key={item.title}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-0.5 sm:gap-2 text-xs text-[#D4D4D8] min-w-0"
                  >
                    <span className="min-w-0 break-words">
                      {item.title} — {item.school}
                    </span>
                    <span className="text-[#A1A1AA] shrink-0">{item.status}</span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </div>

        {/* Live GitHub & Coding Activity Pulse */}
        <motion.div
          className="mt-6 bg-black p-5 sm:p-6 border border-[#D4D4D8]/60 rounded-md"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.15 }}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/15">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded border border-white/30 bg-white text-black flex items-center justify-center shrink-0">
                <GitHubLogo size={18} />
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-white text-base sm:text-lg">
                    GitHub Engineering Activity
                  </h3>
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-mono px-2 py-0.5 rounded-full border border-[#4ADE80]/40 bg-[#4ADE80]/10 text-[#4ADE80]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" />
                    {githubData?.source === 'live' ? 'Live GitHub Feed' : 'Verified Repos'}
                  </span>
                </div>
                <p className="text-xs text-[#A1A1AA]">
                  {githubData
                    ? `@${githubData.username} · ${githubData.publicRepos} Public Repositories`
                    : '@iamgauravmisra · Open Source & Production Builds'}
                </p>
              </div>
            </div>

            <a
              href={githubData?.profileUrl || personalInfo.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 self-start sm:self-center px-3.5 py-1.5 rounded border border-white/30 text-xs font-semibold text-white hover:bg-white hover:text-black transition-colors"
            >
              <span>View GitHub</span>
              <ExternalLink size={12} />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-4">
            {(githubData?.repos || [
              { name: 'Multi-Agents', language: 'Python', url: 'https://github.com/iamgauravmisra/Multi-Agents', description: 'Stateful multi-agent orchestration pipeline' },
              { name: 'PDF-RAG-Assistant-', language: 'Python', url: 'https://github.com/iamgauravmisra/PDF-RAG-Assistant-', description: 'Document Q&A with ChromaDB vector search' },
              { name: 'Chess-MinorProject', language: 'JavaScript', url: 'https://github.com/iamgauravmisra/Chess-MinorProject', description: 'Live two-player online chess platform' },
              { name: 'Heart_Disease_Predictor', language: 'Python', url: 'https://github.com/iamgauravmisra/Heart_Disease_Predictor', description: 'Scikit-Learn clinical risk predictor' },
            ]).map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-3.5 rounded border border-white/15 bg-zinc-950/70 hover:bg-[#27272A] hover:border-white/40 transition-all flex flex-col justify-between gap-2 min-w-0"
              >
                <div className="min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-white truncate">
                      <GitBranch size={12} className="text-[#4ADE80] shrink-0" />
                      <span className="truncate">{repo.name}</span>
                    </span>
                    <ExternalLink size={11} className="text-[#A1A1AA] group-hover:text-white shrink-0" />
                  </div>
                  <p className="text-[11px] text-[#A1A1AA] mt-1.5 line-clamp-2">
                    {repo.description}
                  </p>
                </div>
                <span className="text-[10px] font-mono text-[#D4D4D8] pt-1 border-t border-white/10">
                  {repo.language || 'Code'}
                </span>
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
