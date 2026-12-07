import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BrainCircuit,
  Code2,
  ShieldCheck,
  Server,
  Table2,
} from 'lucide-react';
import { projectsData, technicalSkills } from '../data/portfolioData';
import {
  ChromaLogo,
  CppLogo,
  Css3Logo,
  ExpressLogo,
  FastApiLogo,
  GitHubLogo,
  GitLogo,
  Html5Logo,
  JavaLogo,
  JavaScriptLogo,
  LangChainLogo,
  LangGraphLogo,
  MongoDbLogo,
  MySqlLogo,
  NodeJsLogo,
  OllamaLogo,
  PandasLogo,
  PostgresLogo,
  PythonLogo,
  ReactLogo,
  RenderLogo,
  ScikitLearnLogo,
  SeleniumLogo,
  SocketIoLogo,
  StreamlitLogo,
  TailwindLogo,
} from './BrandIcons';

const SKILL_ICON_META = {
  Python: { Icon: PythonLogo },
  'JavaScript (ES6+)': { Icon: JavaScriptLogo },
  'C++': { Icon: CppLogo },
  Java: { Icon: JavaLogo },
  SQL: { Icon: Table2, colorClass: 'text-[#2563EB] group-hover:text-[#60A5FA] transition-colors' },
  React: { Icon: ReactLogo },
  'React Native': { Icon: ReactLogo },
  'Node.js': { Icon: NodeJsLogo },
  'Express.js': { Icon: ExpressLogo, colorClass: 'text-black dark:text-white group-hover:text-white transition-colors' },
  FastAPI: { Icon: FastApiLogo },
  'Socket.IO': { Icon: SocketIoLogo, colorClass: 'text-black dark:text-white group-hover:text-white transition-colors' },
  HTML5: { Icon: Html5Logo },
  CSS3: { Icon: Css3Logo },
  'Tailwind CSS': { Icon: TailwindLogo },
  Streamlit: { Icon: StreamlitLogo },
  LangChain: { Icon: LangChainLogo },
  LangGraph: { Icon: LangGraphLogo },
  RAG: { Icon: BrainCircuit, colorClass: 'text-[#0EA5E9] group-hover:text-[#38BDF8] transition-colors' },
  Ollama: { Icon: OllamaLogo, colorClass: 'text-black dark:text-white group-hover:text-white transition-colors' },
  'Scikit-Learn': { Icon: ScikitLearnLogo },
  Pandas: { Icon: PandasLogo },
  Selenium: { Icon: SeleniumLogo },
  OAuth: { Icon: ShieldCheck, colorClass: 'text-[#0284C7] group-hover:text-[#38BDF8] transition-colors' },
  'API Pagination': { Icon: Server, colorClass: 'text-[#6366F1] group-hover:text-[#A5B4FC] transition-colors' },
  'Application Testing': { Icon: ShieldCheck, colorClass: 'text-[#10B981] group-hover:text-[#34D399] transition-colors' },
  PostgreSQL: { Icon: PostgresLogo },
  MongoDB: { Icon: MongoDbLogo },
  MySQL: { Icon: MySqlLogo },
  ChromaDB: { Icon: ChromaLogo },
  Git: { Icon: GitLogo, colorClass: 'text-[#F05032]' },
  GitHub: { Icon: GitHubLogo, colorClass: 'text-black dark:text-white group-hover:text-white transition-colors' },
  Render: { Icon: RenderLogo, colorClass: 'text-black dark:text-white group-hover:text-white transition-colors' },
};

const CATEGORIES = [
  { key: 'all', label: 'All Skills' },
  { key: 'languages', label: 'Languages' },
  { key: 'webAndMobile', label: 'Web & Mobile' },
  { key: 'aiDataAutomation', label: 'AI & Data' },
  { key: 'databasesAndTools', label: 'Databases & Tools' },
];

export default function Skills({ onSelectSkill }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const projectCountBySkill = React.useMemo(() => {
    const map = {};
    projectsData.forEach((project) => {
      const tags = new Set([...(project.skillTags || []), ...(project.technologies || [])]);
      tags.forEach((tag) => {
        map[tag] = (map[tag] || 0) + 1;
      });
    });
    return map;
  }, []);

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
    <section id="skills" className="bg-white dark:bg-zinc-950 py-12 lg:py-20 px-5 lg:px-16 xl:px-24 overflow-x-clip transition-colors duration-200">
      <div className="max-w-7xl mx-auto">
        {/* Centered Reference Heading */}
        <motion.h2
          className="text-2xl lg:text-4xl text-center text-black dark:text-white"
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
                className={`px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded border-2 transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-black dark:bg-zinc-100 text-white dark:text-black border-black dark:border-zinc-100'
                    : 'bg-white dark:bg-zinc-900 text-black dark:text-zinc-200 border-black dark:border-zinc-700 hover:bg-black hover:text-white dark:hover:bg-zinc-100 dark:hover:text-black dark:hover:border-zinc-100'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Subtitle cue for interactive project filtering */}
        <p className="text-center text-xs text-[#71717A] dark:text-zinc-400 mt-3">
          Click any highlighted skill to view matching shipped projects below.
        </p>

        {/* Reference 5-Column Square Skill Grid with Colored Tech Icons */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 lg:gap-6 mt-8 lg:mt-12 w-full">
          {visibleSkills.map((skill, idx) => {
            const meta = SKILL_ICON_META[skill.name] || {
              Icon: Code2,
              colorClass: 'text-[#16A34A]',
            };
            const Icon = meta.Icon;
            const shippedCount = projectCountBySkill[skill.name] || 0;
            const clickable = shippedCount > 0 && typeof onSelectSkill === 'function';

            return (
              <motion.div
                key={skill.name}
                role={clickable ? 'button' : undefined}
                tabIndex={clickable ? 0 : undefined}
                onClick={clickable ? () => onSelectSkill(skill.name) : undefined}
                onKeyDown={
                  clickable
                    ? (e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onSelectSkill(skill.name);
                        }
                      }
                    : undefined
                }
                className={`min-w-0 group bg-white dark:bg-zinc-900 text-black dark:text-zinc-50 border-2 border-black dark:border-zinc-700 hover:bg-black hover:text-white dark:hover:bg-zinc-800 dark:hover:border-white transition-all duration-300 rounded p-3.5 sm:p-4 min-h-[132px] lg:min-h-[168px] flex flex-col items-center justify-center gap-3 text-center ${
                  clickable ? 'cursor-pointer' : ''
                }`}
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
                  <p className="text-[11px] font-normal text-[#71717A] dark:text-zinc-400 group-hover:text-[#D4D4D8] mt-1 transition-colors break-words">
                    {skill.type}
                  </p>
                  {shippedCount > 0 && (
                    <span className="inline-block mt-1.5 text-[10px] font-mono px-2 py-0.5 rounded-full border border-black/15 dark:border-zinc-700 group-hover:border-white/30 text-[#16A34A] dark:text-[#4ADE80] group-hover:text-[#4ADE80]">
                      {shippedCount} {shippedCount === 1 ? 'project' : 'projects'} ↗
                    </span>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
