import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  Cpu,
  Database,
  Server,
  Globe,
  BrainCircuit,
  Search,
  ShieldCheck,
  Cloud,
  Send,
  Workflow,
  Table2,
  Flame,
  Bot,
  Activity,
} from 'lucide-react';
import { technicalSkills } from '../data/portfolioData';
import {
  Css3Logo,
  FastApiLogo,
  GitHubLogo,
  GitLogo,
  Html5Logo,
  JavaScriptLogo,
  MongoDbLogo,
  NodeJsLogo,
  PythonLogo,
  ReactLogo,
  TailwindLogo,
} from './BrandIcons';

const SKILL_ICON_META = {
  Python: { Icon: PythonLogo },
  'JavaScript (ES6+)': { Icon: JavaScriptLogo },
  'C++': { Icon: Cpu, colorClass: 'text-[#00599C]' },
  Java: { Icon: Code2, colorClass: 'text-[#EA580C]' },
  SQL: { Icon: Table2, colorClass: 'text-[#2563EB]' },
  React: { Icon: ReactLogo },
  'React Native': { Icon: ReactLogo },
  'Node.js': { Icon: NodeJsLogo },
  'Express.js': { Icon: Workflow, colorClass: 'text-zinc-700 group-hover:text-white transition-colors' },
  FastAPI: { Icon: FastApiLogo },
  'Socket.IO': { Icon: Activity, colorClass: 'text-[#16A34A]' },
  HTML5: { Icon: Html5Logo },
  CSS3: { Icon: Css3Logo },
  'Tailwind CSS': { Icon: TailwindLogo },
  Streamlit: { Icon: Flame, colorClass: 'text-[#FF4B4B]' },
  LangChain: { Icon: BrainCircuit, colorClass: 'text-[#16A34A]' },
  LangGraph: { Icon: Workflow, colorClass: 'text-[#8B5CF6]' },
  RAG: { Icon: BrainCircuit, colorClass: 'text-[#0EA5E9]' },
  Ollama: { Icon: Bot, colorClass: 'text-[#F97316]' },
  'Scikit-Learn': { Icon: Cpu, colorClass: 'text-[#F59E0B]' },
  Pandas: { Icon: Table2, colorClass: 'text-[#6366F1]' },
  Selenium: { Icon: Globe, colorClass: 'text-[#22C55E]' },
  OAuth: { Icon: ShieldCheck, colorClass: 'text-[#0284C7]' },
  'API Pagination': { Icon: Server, colorClass: 'text-[#6366F1]' },
  'Application Testing': { Icon: ShieldCheck, colorClass: 'text-[#10B981]' },
  PostgreSQL: { Icon: Database, colorClass: 'text-[#4169E1]' },
  MongoDB: { Icon: MongoDbLogo },
  MySQL: { Icon: Database, colorClass: 'text-[#00758F]' },
  ChromaDB: { Icon: Search, colorClass: 'text-[#EC4899]' },
  Git: { Icon: GitLogo, colorClass: 'text-[#F05032]' },
  GitHub: { Icon: GitHubLogo, colorClass: 'text-black group-hover:text-white transition-colors' },
  Render: { Icon: Cloud, colorClass: 'text-[#10B981]' },
  Postman: { Icon: Send, colorClass: 'text-[#FF6C37]' },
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

        {/* Reference 5-Column Square Skill Grid with Colored Tech Icons */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 lg:gap-6 mt-8 lg:mt-14 w-full">
          {visibleSkills.map((skill, idx) => {
            const meta = SKILL_ICON_META[skill.name] || {
              Icon: Code2,
              colorClass: 'text-[#16A34A]',
            };
            const Icon = meta.Icon;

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
                <Icon
                  size={36}
                  strokeWidth={1.85}
                  className={`shrink-0 ${meta.colorClass || ''}`}
                />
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
