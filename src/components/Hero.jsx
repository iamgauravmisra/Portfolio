import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Mail } from 'lucide-react';
import { GitHubLogo, LinkedInLogo, XLogo } from './BrandIcons';
import { personalInfo } from '../data/portfolioData';
import HeroIllustration from './HeroIllustration';

const SPECIALIZATIONS = [
  { primary: 'Fullstack', outline: 'Developer' },
  { primary: 'GenAI & RAG', outline: 'Engineer' },
  { primary: 'Multi-Agent', outline: 'Systems' },
];

function usePrefersReducedMotion() {
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reducedMotion;
}

function TypewriterName({ text, speed = 70 }) {
  const reducedMotion = usePrefersReducedMotion();
  const [displayText, setDisplayText] = useState(() =>
    reducedMotion ? text : ''
  );
  const [done, setDone] = useState(() => reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setDisplayText(text);
      setDone(true);
      return undefined;
    }

    let index = 0;
    let timerId = null;
    setDone(false);

    const step = () => {
      index += 1;
      setDisplayText(text.slice(0, index));
      if (index >= text.length) {
        setDone(true);
      } else {
        timerId = window.setTimeout(step, speed);
      }
    };

    timerId = window.setTimeout(step, 200);
    return () => {
      if (timerId !== null) window.clearTimeout(timerId);
    };
  }, [text, speed, reducedMotion]);

  return (
    <span className="font-semibold">
      {displayText}
      {!reducedMotion && !done && (
        <span
          aria-hidden="true"
          className="inline-block w-[2px] h-[0.9em] bg-black dark:bg-white align-middle ml-1 animate-pulse"
        />
      )}
    </span>
  );
}

function RotatingSpecialization({
  items = SPECIALIZATIONS,
  typeSpeed = 75,
  deleteSpeed = 42,
  pauseMs = 2000,
}) {
  const reducedMotion = usePrefersReducedMotion();
  const [itemIndex, setItemIndex] = useState(0);
  const [charCount, setCharCount] = useState(() =>
    reducedMotion ? `${items[0].primary} ${items[0].outline}`.length : `${items[0].primary} ${items[0].outline}`.length
  );

  useEffect(() => {
    const fullZero = `${items[0].primary} ${items[0].outline}`;
    if (reducedMotion) {
      setItemIndex(0);
      setCharCount(fullZero.length);
      return undefined;
    }

    let currentIdx = 0;
    let count = fullZero.length;
    let deleting = true;
    let timerId = null;

    const step = () => {
      const current = items[currentIdx];
      const fullText = `${current.primary} ${current.outline}`;

      if (!deleting) {
        count += 1;
        setCharCount(count);
        if (count >= fullText.length) {
          deleting = true;
          timerId = window.setTimeout(step, pauseMs);
        } else {
          timerId = window.setTimeout(step, typeSpeed);
        }
      } else {
        count -= 1;
        setCharCount(Math.max(0, count));
        if (count <= 0) {
          deleting = false;
          currentIdx = (currentIdx + 1) % items.length;
          setItemIndex(currentIdx);
          timerId = window.setTimeout(step, 280);
        } else {
          timerId = window.setTimeout(step, deleteSpeed);
        }
      }
    };

    timerId = window.setTimeout(step, pauseMs);
    return () => {
      if (timerId !== null) window.clearTimeout(timerId);
    };
  }, [items, typeSpeed, deleteSpeed, pauseMs, reducedMotion]);

  const active = items[itemIndex];
  const primarySlice = active.primary.slice(0, Math.min(charCount, active.primary.length));
  const outlineChars = Math.max(0, charCount - active.primary.length - 1);
  const hasSpace = charCount > active.primary.length;
  const outlineSlice = hasSpace ? active.outline.slice(0, outlineChars) : '';

  return (
    <span className="inline-flex items-baseline flex-wrap sm:flex-nowrap min-h-[1.2em]">
      <span className="font-extrabold">{primarySlice}</span>
      {hasSpace && (
        <>
          <span>&nbsp;</span>
          <span className="text-stroke-editorial font-extrabold">
            {outlineSlice}
          </span>
        </>
      )}
      {!reducedMotion && (
        <span
          aria-hidden="true"
          className="inline-block w-[2.5px] h-[0.85em] bg-black dark:bg-white self-center ml-1 animate-pulse"
        />
      )}
    </span>
  );
}

const headlineContainer = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      staggerChildren: 0.2,
      ease: 'easeInOut',
    },
  },
};

const headlineLine = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

const socialLinks = [
  {
    name: 'GitHub',
    href: personalInfo.socials.github,
    icon: GitHubLogo,
    external: true,
  },
  {
    name: 'LinkedIn',
    href: personalInfo.socials.linkedin,
    icon: LinkedInLogo,
    external: true,
  },
  {
    name: 'X',
    href: personalInfo.socials.twitter,
    icon: XLogo,
    external: true,
  },
  {
    name: 'Email',
    href: personalInfo.socials.email,
    icon: Mail,
    external: false,
  },
];

export default function Hero() {
  const scrollToTarget = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - 90),
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="home"
      className="relative z-20 bg-white dark:bg-zinc-950 pt-20 font-sora border-b border-black/10 dark:border-zinc-800 overflow-x-clip transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center py-10 lg:py-16 px-5 lg:px-16 xl:px-24 lg:flex-row flex-col-reverse gap-10 lg:gap-8 min-h-[calc(100vh-5rem)]">
        {/* Left: Typographic Hero Content */}
        <motion.div
          className="lg:w-[48%] w-full"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: 'easeInOut' }}
        >
          <motion.div
            className="text-2xl sm:text-3xl lg:text-[2.15rem] xl:text-[2.75rem] flex flex-col mt-4 lg:mt-0 gap-2 lg:gap-4 text-black dark:text-zinc-50 leading-tight"
            initial="hidden"
            animate="visible"
            variants={headlineContainer}
          >
            <motion.h1 variants={headlineLine} className="lg:whitespace-nowrap">
              Hello, <TypewriterName text={`I am ${personalInfo.name}`} />
            </motion.h1>

            <motion.h2 variants={headlineLine} className="lg:whitespace-nowrap">
              <RotatingSpecialization />
            </motion.h2>

            <motion.h2 variants={headlineLine}>
              Based In <span className="font-extrabold">India.</span>
            </motion.h2>
          </motion.div>

          <motion.p
            className="text-[#71717A] dark:text-zinc-400 text-sm lg:text-base mt-5 leading-relaxed"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            Passionate about full-stack engineering with React, React Native,
            Node.js, Python, and SQL. Focused on Generative AI, LLMs, RAG
            pipelines, Fine-Tuning, and AI Engineering to build scalable,
            production-ready software.
          </motion.p>

          <motion.div
            className="flex flex-wrap items-center gap-4 mt-7 lg:mt-9"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.8 }}
          >
            <motion.a
              href="#work"
              onClick={(e) => scrollToTarget(e, 'work')}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="relative inline-block px-5 py-2.5 font-medium group"
            >
              <span className="absolute inset-0 w-full h-full transition duration-200 ease-out transform translate-x-1 translate-y-1 bg-black dark:bg-zinc-100 group-hover:translate-x-0 group-hover:translate-y-0" />
              <span className="absolute inset-0 w-full h-full bg-white dark:bg-zinc-950 border-2 border-black dark:border-zinc-100 transition-colors duration-200 group-hover:bg-black dark:group-hover:bg-zinc-100" />
              <span className="relative text-black dark:text-white group-hover:text-white dark:group-hover:text-black flex items-center gap-2 text-sm font-semibold transition-colors duration-200">
                <span>View Projects</span>
                <ArrowUpRight size={16} strokeWidth={2.2} />
              </span>
            </motion.a>

            <a
              href="#contact"
              onClick={(e) => scrollToTarget(e, 'contact')}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded border-2 border-black dark:border-zinc-100 bg-black dark:bg-zinc-100 text-white dark:text-black text-sm font-semibold hover:bg-white hover:text-black dark:hover:bg-zinc-950 dark:hover:text-white transition-colors duration-200"
            >
              <span>Contact Me</span>
            </a>
          </motion.div>

          <motion.div
            className="flex items-center gap-x-4 sm:gap-x-5 mt-6 lg:mt-8"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1 }}
          >
            {socialLinks.map((item) => {
              const Icon = item.icon;
              return (
                <motion.a
                  key={item.name}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  aria-label={item.name}
                  title={item.name}
                  className="bg-white dark:bg-zinc-900 text-black dark:text-zinc-100 p-2.5 lg:p-3 rounded border-2 border-black dark:border-zinc-700 hover:bg-black hover:text-white dark:hover:bg-zinc-100 dark:hover:text-black dark:hover:border-zinc-100 transition-colors duration-200"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Icon className="w-4 h-4 lg:w-5 lg:h-5" strokeWidth={2} />
                </motion.a>
              );
            })}
          </motion.div>
        </motion.div>

        {/* Right: Minimalist Black-and-White Developer Illustration */}
        <motion.div
          className="lg:w-[52%] w-full max-w-xl lg:max-w-none"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: 'easeInOut' }}
        >
          <HeroIllustration className="w-full h-auto" />
        </motion.div>
      </div>
    </section>
  );
}
