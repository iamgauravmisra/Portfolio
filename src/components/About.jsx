import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, GraduationCap } from 'lucide-react';
import { personalInfo, education } from '../data/portfolioData';
import AboutIllustration from './AboutIllustration';

export default function About() {
  const scrollToContact = (e) => {
    e.preventDefault();
    const el = document.getElementById('contact');
    if (el) {
      window.scrollTo({
        top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - 90),
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="about"
      className="bg-white dark:bg-zinc-950 px-5 lg:px-16 xl:px-24 py-12 lg:py-20 overflow-x-clip transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center flex-col lg:flex-row gap-10 lg:gap-14">
        {/* Left: Crisp Vector Illustration (No Personal Photo) */}
        <motion.div
          className="lg:w-[46%] w-full min-w-0 max-w-md lg:max-w-none"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ type: 'spring', stiffness: 80, damping: 14 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <AboutIllustration className="w-full h-auto" />
        </motion.div>

        {/* Right: About Me Narrative, Stats & Education */}
        <motion.div
          className="lg:w-[54%] w-full min-w-0"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ type: 'spring', stiffness: 80, damping: 14, delay: 0.15 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <h2 className="text-2xl lg:text-4xl text-black dark:text-white mt-2 lg:mt-0">
            About <span className="font-extrabold">Me</span>
          </h2>

          <div className="text-[#71717A] dark:text-zinc-400 text-sm/6 lg:text-base mt-5 lg:mt-8 space-y-4">
            {personalInfo.summary.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {/* Genuine Resume Highlights Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
            {personalInfo.stats.map((stat) => (
              <div
                key={stat.label}
                className="min-w-0 p-3.5 rounded border-2 border-black dark:border-zinc-700 bg-white dark:bg-zinc-900 text-black dark:text-zinc-50 shadow-[3px_3px_0_#000] dark:shadow-[3px_3px_0_#3f3f46] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_#000] dark:hover:shadow-[5px_5px_0_#fafafa] transition-all duration-200 flex flex-col justify-center"
              >
                <span className="text-sm sm:text-base font-extrabold tabular-nums leading-snug break-words">
                  {stat.value}
                </span>
                <span className="text-[11px] text-[#71717A] dark:text-zinc-400 mt-1 font-medium break-words">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          {/* Education Summary Box */}
          <div className="p-5 rounded border-2 border-black dark:border-zinc-700 bg-white dark:bg-zinc-900 shadow-[4px_4px_0_#000] dark:shadow-[4px_4px_0_#3f3f46] mt-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-start sm:items-center gap-3 min-w-0">
                <span className="w-9 h-9 rounded bg-black dark:bg-zinc-100 text-white dark:text-black flex items-center justify-center shrink-0">
                  <GraduationCap size={18} />
                </span>
                <div className="min-w-0">
                  <h3 className="text-sm sm:text-base font-bold text-black dark:text-white break-words">
                    {education.institution}
                  </h3>
                  <p className="text-xs text-[#71717A] dark:text-zinc-400 break-words">{education.degree}</p>
                </div>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded border border-black dark:border-zinc-600 text-black dark:text-zinc-200 self-start sm:self-center">
                {education.period}
              </span>
            </div>
          </div>

          {/* Offset-Shadow Action Link */}
          <div className="mt-7 flex flex-wrap items-center gap-6">
            <motion.a
              href="#contact"
              onClick={scrollToContact}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="relative inline-block px-5 py-2.5 font-medium group"
            >
              <span className="absolute inset-0 w-full h-full transition duration-200 ease-out transform translate-x-1 translate-y-1 bg-black dark:bg-zinc-100 group-hover:translate-x-0 group-hover:translate-y-0" />
              <span className="absolute inset-0 w-full h-full bg-white dark:bg-zinc-950 border-2 border-black dark:border-zinc-100 transition-colors duration-200 group-hover:bg-black dark:group-hover:bg-zinc-100" />
              <span className="relative text-black dark:text-white group-hover:text-white dark:group-hover:text-black flex items-center gap-2 text-sm font-semibold transition-colors duration-200">
                <span>Let&apos;s Connect</span>
                <ArrowUpRight size={16} />
              </span>
            </motion.a>

            <div className="text-xs text-[#71717A] dark:text-zinc-400 space-y-0.5">
              <span className="block font-semibold text-black dark:text-white">{personalInfo.phone}</span>
              <span className="block">{personalInfo.email}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
