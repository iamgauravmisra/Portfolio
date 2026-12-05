import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import { GitHubLogo, LinkedInLogo, XLogo } from './BrandIcons';
import { personalInfo } from '../data/portfolioData';
import HeroIllustration from './HeroIllustration';

function TypewriterName({ text, speed = 85, pauseMs = 1400 }) {
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [displayText, setDisplayText] = useState(() =>
    reducedMotion ? text : ''
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => {
      setReducedMotion(mq.matches);
      if (mq.matches) setDisplayText(text);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [text]);

  useEffect(() => {
    if (reducedMotion) {
      setDisplayText(text);
      return undefined;
    }

    let index = 0;
    let deleting = false;
    let timerId = null;

    const step = () => {
      if (!deleting) {
        index += 1;
        setDisplayText(text.slice(0, index));
        if (index >= text.length) {
          deleting = true;
          timerId = window.setTimeout(step, pauseMs);
        } else {
          timerId = window.setTimeout(step, speed);
        }
      } else {
        index -= 1;
        setDisplayText(text.slice(0, Math.max(0, index)));
        if (index <= 0) {
          deleting = false;
          timerId = window.setTimeout(step, 350);
        } else {
          timerId = window.setTimeout(step, Math.max(40, speed * 0.6));
        }
      }
    };

    timerId = window.setTimeout(step, 250);
    return () => {
      if (timerId !== null) window.clearTimeout(timerId);
    };
  }, [text, speed, pauseMs, reducedMotion]);

  return (
    <span className="font-semibold">
      {displayText}
      {!reducedMotion && (
        <span
          aria-hidden="true"
          className="inline-block w-[2px] h-[0.9em] bg-black align-middle ml-1 animate-pulse"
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
  return (
    <section
      id="home"
      className="relative z-20 bg-white pt-20 font-sora border-b border-black/10 overflow-x-clip"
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
            className="text-2xl sm:text-3xl lg:text-[2.15rem] xl:text-[2.75rem] flex flex-col mt-4 lg:mt-0 gap-2 lg:gap-4 text-black leading-tight"
            initial="hidden"
            animate="visible"
            variants={headlineContainer}
          >
            <motion.h1 variants={headlineLine} className="lg:whitespace-nowrap">
              Hello, <TypewriterName text={`I am ${personalInfo.name}`} />
            </motion.h1>

            <motion.h2 variants={headlineLine}>
              <span className="font-extrabold">Fullstack</span>{' '}
              <span
                className="text-white font-extrabold"
                style={{ WebkitTextStroke: '1.25px #000000', paintOrder: 'stroke fill' }}
              >
                Developer
              </span>
            </motion.h2>

            <motion.h2 variants={headlineLine}>
              Based In <span className="font-extrabold">India.</span>
            </motion.h2>
          </motion.div>

          <motion.p
            className="text-[#71717A] text-sm lg:text-base mt-5 leading-relaxed"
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
            className="flex items-center gap-x-5 mt-10 lg:mt-14"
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
                  className="bg-white text-black p-2.5 lg:p-3 rounded border-2 border-black"
                  whileHover={{
                    scale: 1.1,
                    backgroundColor: '#000000',
                    color: '#ffffff',
                  }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ duration: 0.2 }}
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
