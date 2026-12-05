import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  Terminal,
  Cpu,
  Database,
  Layers,
  Smartphone,
  Server,
  Globe,
  BrainCircuit,
  Search,
  ShieldCheck,
  GitBranch,
  Cloud,
  Send,
  Sparkles,
  FileCode2,
  Workflow,
  Table2,
} from 'lucide-react';
import { technicalSkills } from '../data/portfolioData';

const SKILL_ICONS = {
  Python: Terminal,
  'JavaScript (ES6+)': FileCode2,
  'C++': Cpu,
  Java: Code2,
  SQL: Table2,
  React: Layers,
  'React Native': Smartphone,
  'Node.js': Server,
  'Express.js': Workflow,
  FastAPI: Workflow,
  'Socket.IO': Globe,
  HTML5: FileCode2,
  CSS3: Sparkles,
  'Tailwind CSS': Sparkles,
  Streamlit: Globe,
  LangChain: BrainCircuit,
  LangGraph: Workflow,
  RAG: BrainCircuit,
  Ollama: BrainCircuit,
  'Scikit-Learn': Cpu,
  Pandas: Table2,
  Selenium: Globe,
  OAuth: ShieldCheck,
  'API Pagination': Server,
  'Application Testing': ShieldCheck,
  PostgreSQL: Database,
  MongoDB: Database,
  MySQL: Database,
  ChromaDB: Search,
  Git: GitBranch,
  GitHub: GitBranch,
  Render: Cloud,
};

const CATEGORIES = [
  { key: 'all', label: 'All Skills' },
  { key: 'languages', label: 'Languages' },
  { key: 'webAndMobile', label: 'Web & Mobile' },
  { key: 'aiDataAutomation', label: 'AI & Data' },
  { key: 'databasesAndTools', label: 'Databases & Tools' },
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');

  const allSkills = [
    ...(technicalSkills.languages || []).map((s) => ({ ...s, category: 'languages' })),
    ...(technicalSkills.webAndMobile || []).map((s) => ({ ...s, category: 'webAndMobile' })),
    ...(technicalSkills.aiDataAutomation || []).map((s) => ({ ...s, category: 'aiDataAutomation' })),
    ...(technicalSkills.databasesAndTools || []).map((s) => ({ ...s, category: 'databasesAndTools' })),
  ];

  const visibleSkills =
    activeCategory === 'all'
      ? allSkills
      : allSkills.filter((skill) => skill.category === activeCategory);

  return (
    <section id="skills" className="bg-white py-12 lg:py-20 px-5 lg:px-16 xl:px-24 overflow-x-clip">
      <div className="max-w-7xl mx-auto">
        {/* Centered Reference Heading */}
        <motion.h2
          className="text-2xl lg:text-4xl text-center text-black"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          My <span className="font-extrabold">Skills</span>
        </motion.h2>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2.5 mt-7 lg:mt-10">
          {CATEGORIES.map((cat) => {
            const isSelected = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => setActiveCategory(cat.key)}
                className={`px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded border-2 border-black transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-black text-white'
                    : 'bg-white text-black hover:bg-black hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Reference 5-Column Square Monochrome Skill Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 lg:gap-6 mt-8 lg:mt-14 w-full">
          {visibleSkills.map((skill, idx) => {
            const Icon = SKILL_ICONS[skill.name] || Code2;
            return (
              <motion.div
                key={skill.name}
                className="min-w-0 group bg-white text-black border-2 border-black hover:bg-black hover:text-white transition-all duration-300 rounded p-3.5 sm:p-4 min-h-[132px] lg:min-h-[168px] flex flex-col items-center justify-center gap-3 text-center"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  ease: 'easeOut',
                  delay: (idx % 5) * 0.08,
                }}
                viewport={{ once: true, amount: 0.1 }}
              >
                <Icon size={36} strokeWidth={1.75} className="shrink-0" />
                <div className="min-w-0 w-full">
                  <p className="font-bold text-sm lg:text-base leading-snug break-words">
                    {skill.name}
                  </p>
                  <p className="text-[11px] font-normal text-[#71717A] group-hover:text-[#D4D4D8] mt-1 transition-colors break-words">
                    {skill.type}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
