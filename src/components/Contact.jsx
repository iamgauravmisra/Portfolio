import React, { useState, useEffect } from 'react';
import { Copy, Check } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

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
        hour12: true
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
    <section id="contact" className="relative bg-[#f1f3f5] pt-12 pb-20 sm:pb-28 text-[#1c1d20] overflow-hidden border-t border-black/10">
      
      {/* Curved Divider at Top */}
      <div className="rounded-div-wrap mb-12 sm:mb-16">
        <div className="rounded-div rounded-div-light-contrast" />
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-12 relative z-10">
        
        {/* Giant Headline */}
        <div className="pb-12 sm:pb-16 border-b border-black/10">
          <div className="flex items-center gap-4 sm:gap-6 mb-6">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border border-black/15 bg-white shrink-0 shadow-md">
              <img
                src={personalInfo.avatarUrl}
                alt={personalInfo.name}
                className="w-full h-full object-cover object-top filter grayscale contrast-110"
                onError={(e) => {
                  e.target.src = personalInfo.avatarFallback;
                }}
              />
            </div>
            <span className="text-xl sm:text-2xl font-light text-slate-600">
              Let's work
            </span>
          </div>

          <h2 className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-tight text-[#1c1d20] leading-none">
            together
          </h2>
        </div>

        {/* Contact Info Grid */}
        <div className="grid lg:grid-cols-12 gap-10 pt-12">
          
          {/* Left Details */}
          <div className="lg:col-span-5 space-y-8">
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              I'm actively seeking full-stack software development roles. Whether you have an open position, an engineering project, or simply want to connect, feel free to reach out.
            </p>

            {/* Quick Contact Chips */}
            <div className="space-y-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="w-full flex items-center justify-between p-4 rounded-2xl bg-white border border-black/10 hover:border-black/25 text-left text-xs  transition-colors shadow-sm group"
              >
                <span className=" text-slate-900">{personalInfo.email}</span>
                <span className="flex items-center gap-1.5 text-slate-500 group-hover:text-[#455ce9]">
                  {copiedEmail ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                  <span>{copiedEmail ? "Copied" : "Copy"}</span>
                </span>
              </button>

              <button
                type="button"
                onClick={handleCopyPhone}
                className="w-full flex items-center justify-between p-4 rounded-2xl bg-white border border-black/10 hover:border-black/25 text-left text-xs transition-colors shadow-sm group"
              >
                <span className="font-semibold text-slate-800">{personalInfo.phone}</span>
                <span className="flex items-center gap-1.5 text-slate-500 group-hover:text-[#455ce9]">
                  {copiedPhone ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                  <span>{copiedPhone ? "Copied" : "Copy"}</span>
                </span>
              </button>
            </div>

            {/* Live IST clock */}
            <div className="p-4 rounded-2xl bg-white/70 border border-black/5 text-xs text-slate-900 flex items-center justify-between">
              <span>Satna, MP (IST Timezone)</span>
              <span className="font-bold text-[#1c1d20] tabular-nums">{time}</span>
            </div>
          </div>

          {/* Right Direct Compose Form */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="p-6 sm:p-8 rounded-3xl bg-white border border-black/10 shadow-sm space-y-4">
              <div>
                <label className="block text-xs text-slate-500 uppercase tracking-wider mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="John Doe"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-sm text-[#1c1d20] focus:outline-none focus:border-[#455ce9] transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-500 uppercase tracking-wider mb-1.5">
                  Your Email
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="john@example.com"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-sm text-[#1c1d20] focus:outline-none focus:border-[#455ce9] transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-500 uppercase tracking-wider mb-1.5">
                  Message
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Hi Gaurav, I'd like to discuss an opportunity..."
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-sm text-[#1c1d20] focus:outline-none focus:border-[#455ce9] transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full py-3.5 rounded-xl bg-[#455ce9] hover:bg-[#334bd3] disabled:opacity-60 text-white font-medium text-sm transition-colors shadow-sm"
              >
                {status === 'submitting' ? 'Sending Message...' : 'Send Message via Email'}
              </button>

              {status === 'sent' && (
                <p className="text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3">
                  Message sent! Thanks for reaching out — your inquiry has been saved and I&apos;ve been notified.
                </p>
              )}

              {status === 'error' && errorMessage && (
                <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                  {errorMessage}
                </p>
              )}
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
