import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Send, Sparkles, X } from 'lucide-react';
import { scrollToSectionById } from '../utils/scrollNavigation';

const SUGGESTED_PROMPTS = [
  'Dream Filler internship?',
  'Explain Multi-Agent System',
  'How does PDF RAG work?',
  'How to contact Gaurav?',
];

/**
 * Portfolio AI Assistant drawer powered by server-side `/api/ask` RAG retrieval & LLM chat.
 */
export default function PortfolioAssistant({ isOpen, onToggleOpen, onJumpToProject }) {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [providerLabel, setProviderLabel] = useState('RAG Assistant');
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: "Hi! Ask me anything about Gaurav's internship, LangGraph/RAG systems, tech stack, or projects.",
      citations: [{ label: 'Browse Projects', targetType: 'section', targetValue: 'work' }],
    },
  ]);
  const listRef = useRef(null);

  useEffect(() => {
    if (isOpen && listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, loading, isOpen]);

  const handleCitationClick = (citation) => {
    if (!citation) return;
    if (citation.targetType === 'project') {
      if (typeof onJumpToProject === 'function') {
        onJumpToProject(citation.targetValue);
      } else {
        window.location.hash = `#project-${citation.targetValue}`;
      }
      return;
    }
    scrollToSectionById(citation.targetValue);
  };

  const submitQuery = async (text) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const historySnapshot = messages.slice(-6).map((m) => ({
      role: m.role,
      text: m.text,
    }));

    setMessages((prev) => [...prev, { role: 'user', text: trimmed }]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: trimmed, history: historySnapshot }),
      });

      const raw = await res.text();
      const data = raw ? JSON.parse(raw) : {};

      if (!res.ok) {
        throw new Error(data.error || 'Could not reach the assistant endpoint.');
      }

      if (data.provider) {
        setProviderLabel(data.mode === 'rag-llm' ? data.provider : 'Grounded RAG');
      }

      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: data.answer || 'No response returned.',
          citations: Array.isArray(data.citations) ? data.citations : [],
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: err.message || 'Assistant is currently unavailable. Please try again shortly.',
          citations: [{ label: 'Contact Gaurav', targetType: 'section', targetValue: 'contact' }],
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 font-sora">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="mb-3 w-[calc(100vw-2rem)] sm:w-[380px] rounded-2xl border-2 border-black dark:border-zinc-700 bg-white dark:bg-zinc-950 text-black dark:text-zinc-50 shadow-[5px_5px_0_#000] dark:shadow-[5px_5px_0_#3f3f46] overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-black dark:bg-zinc-900 text-white border-b border-black/10 dark:border-zinc-800">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-2.5 h-2.5 rounded-full bg-[#4ADE80] shrink-0" />
                <div className="min-w-0">
                  <span className="block text-xs font-bold tracking-wide truncate">
                    Ask Gaurav&apos;s Portfolio
                  </span>
                  <span className="block text-[10px] font-mono text-zinc-400 truncate">
                    {providerLabel}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={onToggleOpen}
                aria-label="Close assistant"
                className="text-zinc-300 hover:text-white cursor-pointer shrink-0"
              >
                <X size={16} />
              </button>
            </div>

            {/* Messages */}
            <div
              ref={listRef}
              className="p-3.5 space-y-3 max-h-72 overflow-y-auto bg-white dark:bg-zinc-950"
            >
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-xl px-3 py-2 text-xs leading-relaxed whitespace-pre-wrap ${
                      msg.role === 'user'
                        ? 'bg-black dark:bg-zinc-100 text-white dark:text-black font-medium'
                        : 'bg-zinc-100 dark:bg-zinc-900 text-black dark:text-zinc-100 border border-black/10 dark:border-zinc-800'
                    }`}
                  >
                    {msg.text}
                  </div>
                  {msg.citations && msg.citations.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-1.5">
                      {msg.citations.map((cit) => (
                        <button
                          key={cit.label}
                          type="button"
                          onClick={() => handleCitationClick(cit)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-black/25 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-[11px] font-semibold text-black dark:text-zinc-100 hover:bg-black hover:text-white dark:hover:bg-zinc-100 dark:hover:text-black transition-colors cursor-pointer"
                        >
                          <span>{cit.label}</span>
                          <ArrowUpRight size={11} />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {loading && (
                <div className="flex items-start">
                  <div className="rounded-xl px-3 py-2 text-xs bg-zinc-100 dark:bg-zinc-900 text-[#71717A] dark:text-zinc-400 border border-black/10 dark:border-zinc-800 animate-pulse">
                    Searching portfolio &amp; generating answer...
                  </div>
                </div>
              )}
            </div>

            {/* Suggested Prompt Chips */}
            <div className="px-3.5 pb-2 flex flex-wrap gap-1.5 bg-white dark:bg-zinc-950">
              {SUGGESTED_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  disabled={loading}
                  onClick={() => submitQuery(prompt)}
                  className="px-2.5 py-1 rounded-full border border-black/15 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-[10px] font-medium text-[#52525B] dark:text-zinc-300 hover:border-black dark:hover:border-zinc-400 hover:text-black dark:hover:text-white disabled:opacity-50 transition-colors cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                submitQuery(input);
              }}
              className="flex items-center gap-2 p-2.5 border-t border-black/10 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900"
            >
              <input
                type="text"
                value={input}
                disabled={loading}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, RAG, or experience..."
                className="flex-1 min-w-0 px-3 py-1.5 rounded-full border border-black/20 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-xs text-black dark:text-zinc-50 placeholder:text-[#71717A] dark:placeholder:text-zinc-500 focus:outline-none focus:border-black dark:focus:border-white disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={loading}
                aria-label="Send message"
                className="p-2 rounded-full bg-black dark:bg-zinc-100 text-white dark:text-black hover:opacity-85 disabled:opacity-50 transition-opacity shrink-0 cursor-pointer"
              >
                <Send size={13} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Pill */}
      <div className="flex justify-end">
        <motion.button
          type="button"
          onClick={onToggleOpen}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          aria-expanded={isOpen}
          aria-label="Toggle Portfolio AI Assistant"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border-2 border-black dark:border-zinc-200 bg-black dark:bg-zinc-100 text-white dark:text-black text-xs font-bold shadow-[3px_3px_0_#4ADE80] hover:shadow-[4px_4px_0_#22C55E] transition-all cursor-pointer"
        >
          <Sparkles size={14} className="text-[#4ADE80] dark:text-[#16A34A]" />
          <span>{isOpen ? 'Close AI' : 'Ask AI'}</span>
        </motion.button>
      </div>
    </div>
  );
}
