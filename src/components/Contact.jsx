import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, Mail, Phone } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { GitHubLogo, LinkedInLogo, XLogo } from './BrandIcons';

const socialLinks = [
  { name: 'GitHub', href: personalInfo.socials.github, icon: GitHubLogo, external: true },
  { name: 'LinkedIn', href: personalInfo.socials.linkedin, icon: LinkedInLogo, external: true },
  { name: 'X', href: personalInfo.socials.twitter, icon: XLogo, external: true },
  { name: 'Email', href: personalInfo.socials.email, icon: Mail, external: false },
];

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [time, setTime] = useState('');

  // Live IST Clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      setTime(new Intl.DateTimeFormat('en-US', options).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(personalInfo.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      message: formData.message.trim(),
    };
    if (!payload.name || !payload.email || !payload.message) return;

    setStatus('submitting');
    setErrorMessage('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const text = await res.text();
      const data = text ? JSON.parse(text) : {};

      if (!res.ok) {
        throw new Error(data.error || 'Could not send message. Please try again.');
      }

      setFormData({ name: '', email: '', message: '' });
      setStatus('sent');
    } catch (err) {
      setErrorMessage(err.message || 'Something went wrong while sending your message.');
      setStatus('error');
    }
  };

  return (
    <section
      id="contact"
      className="bg-white dark:bg-zinc-950 py-12 lg:py-20 px-5 lg:px-16 xl:px-24 text-black dark:text-zinc-50 border-t border-black/10 dark:border-zinc-800 overflow-x-clip transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto">
        {/* Centered Reference Heading */}
        <motion.h2
          initial={{ y: -30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-2xl lg:text-4xl text-center text-black dark:text-white"
        >
          Contact <span className="font-extrabold">Me</span>
        </motion.h2>

        <div className="flex justify-between items-start mt-10 lg:mt-16 flex-col lg:flex-row gap-12">
          {/* Left: Reference-Styled Contact Form & Social Squares */}
          <motion.div
            initial={{ x: -40, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, amount: 0.15 }}
            className="lg:w-[44%] w-full min-w-0"
          >
            <form onSubmit={handleSubmit} className="w-full space-y-4">
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Your name"
                aria-label="Your name"
                className="border-2 px-5 py-3 border-black dark:border-zinc-700 rounded placeholder:text-[#71717A] dark:placeholder:text-zinc-500 text-sm w-full bg-white dark:bg-zinc-900 text-black dark:text-zinc-50 focus:outline-none focus:ring-2 focus:ring-black/15 dark:focus:ring-white/15"
              />

              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="Email"
                aria-label="Your email"
                className="border-2 px-5 py-3 border-black dark:border-zinc-700 rounded placeholder:text-[#71717A] dark:placeholder:text-zinc-500 text-sm w-full bg-white dark:bg-zinc-900 text-black dark:text-zinc-50 focus:outline-none focus:ring-2 focus:ring-black/15 dark:focus:ring-white/15"
              />

              <textarea
                required
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="How can I help?*"
                aria-label="Message"
                className="resize-none border-2 px-5 py-3 h-36 border-black dark:border-zinc-700 placeholder:text-[#71717A] dark:placeholder:text-zinc-500 rounded text-sm w-full bg-white dark:bg-zinc-900 text-black dark:text-zinc-50 focus:outline-none focus:ring-2 focus:ring-black/15 dark:focus:ring-white/15"
              />

              <div className="flex justify-between gap-3 lg:gap-4 flex-col sm:flex-row pt-1">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  type="submit"
                  disabled={status === 'submitting'}
                  className="bg-black dark:bg-zinc-100 justify-center sm:flex-1 hover:shadow-lg text-white dark:text-black px-5 py-3 rounded flex items-center gap-x-3 font-medium text-sm disabled:opacity-60 cursor-pointer transition-all"
                >
                  {status === 'submitting' ? 'Sending...' : 'Get In Touch'}
                </motion.button>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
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
                        <Icon className="w-4 h-4 lg:w-5 lg:h-5" />
                      </motion.a>
                    );
                  })}
                </div>
              </div>

              {status === 'sent' && (
                <p className="text-xs text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 rounded px-4 py-3">
                  Message sent! Thanks for reaching out — your inquiry has been saved and I&apos;ve been notified.
                </p>
              )}

              {status === 'error' && (
                <p className="text-xs text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 rounded px-4 py-3">
                  {errorMessage}
                </p>
              )}
            </form>
          </motion.div>

          {/* Right: Editorial Talk Section & Authentic Contact Details */}
          <motion.div
            initial={{ x: 40, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, amount: 0.15 }}
            className="lg:w-[50%] w-full min-w-0"
          >
            <div className="font-extrabold text-2xl sm:text-3xl lg:text-5xl space-y-1 lg:space-y-3 text-black dark:text-white">
              <h3>
                Let&apos;s{' '}
                <span className="text-stroke-editorial">
                  talk
                </span>{' '}
                for
              </h3>
              <h3>Something special</h3>
            </div>

            <p className="text-[#71717A] dark:text-zinc-400 text-sm/6 lg:text-base mt-4 lg:mt-6 leading-relaxed">
              I&apos;m actively seeking full-stack software development roles. Whether you
              have an open position, an engineering project, or simply want to connect,
              feel free to reach out.
            </p>

            <div className="font-semibold text-sm sm:text-base lg:text-lg flex flex-col mt-6 gap-3 lg:gap-4">
              {/* Email Row */}
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <motion.a
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-2.5 group text-black dark:text-zinc-100 min-w-0"
                  href={`mailto:${personalInfo.email}`}
                >
                  <span className="border-2 transition-all border-transparent group-hover:border-black dark:group-hover:border-white rounded-full p-1.5 shrink-0">
                    <Mail className="w-4 h-4 lg:w-5 lg:h-5" />
                  </span>
                  <span className="break-all sm:break-normal">{personalInfo.email}</span>
                </motion.a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded border border-black/25 dark:border-zinc-700 hover:border-black dark:hover:border-white text-[#71717A] dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors cursor-pointer"
                >
                  {copiedEmail ? <Check size={13} className="text-emerald-600 dark:text-emerald-400" /> : <Copy size={13} />}
                  <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              {/* Phone Row */}
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <motion.a
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-2.5 group text-black dark:text-zinc-100"
                  href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
                >
                  <span className="border-2 transition-all border-transparent group-hover:border-black dark:group-hover:border-white rounded-full p-1.5">
                    <Phone className="w-4 h-4 lg:w-5 lg:h-5" />
                  </span>
                  <span>{personalInfo.phone}</span>
                </motion.a>

                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded border border-black/25 dark:border-zinc-700 hover:border-black dark:hover:border-white text-[#71717A] dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors cursor-pointer"
                >
                  {copiedPhone ? <Check size={13} className="text-emerald-600 dark:text-emerald-400" /> : <Copy size={13} />}
                  <span>{copiedPhone ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            {/* Live IST Clock */}
            <div className="mt-6 p-3.5 rounded border-2 border-black dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs text-black dark:text-zinc-50 flex flex-wrap items-center justify-between gap-2">
              <span className="text-[#71717A] dark:text-zinc-400 font-medium">
                {personalInfo.location} (IST)
              </span>
              <span className="font-bold tabular-nums">{time}</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
