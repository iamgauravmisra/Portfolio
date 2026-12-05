import React from 'react';
import { motion } from 'framer-motion';
import { Award, Briefcase, GraduationCap } from 'lucide-react';
import { achievements, professionalExperience, education } from '../data/portfolioData';

export default function Experience() {
  return (
    <section
      id="experience"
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
      </div>
    </section>
  );
}
