import React, { useState } from 'react';
import { Layers, Sparkles } from 'lucide-react';

function ArchitectureExplorer({ nodes = [] }) {
  const [selectedId, setSelectedId] = useState(() => nodes[0]?.id || null);
  const selected = nodes.find((n) => n.id === selectedId) || nodes[0];

  if (!nodes.length) return null;

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {nodes.map((node, idx) => {
          const isSelected = node.id === selected?.id;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedId(node.id)}
              className={`text-left p-2.5 rounded-xl border transition-all cursor-pointer ${
                isSelected
                  ? 'border-black dark:border-white bg-black dark:bg-zinc-100 text-white dark:text-black shadow-[2px_2px_0_#4ADE80]'
                  : 'border-black/20 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-black dark:text-zinc-100 hover:border-black dark:hover:border-zinc-500'
              }`}
            >
              <span
                className={`block text-[10px] font-mono ${
                  isSelected
                    ? 'text-[#4ADE80] dark:text-[#16A34A]'
                    : 'text-[#71717A] dark:text-zinc-400'
                }`}
              >
                0{idx + 1} · {node.role}
              </span>
              <span className="block text-xs font-bold mt-0.5 leading-snug">
                {node.title}
              </span>
            </button>
          );
        })}
      </div>

      {selected && (
        <div className="p-3 rounded-xl border border-black/15 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-xs text-[#52525B] dark:text-zinc-300 leading-relaxed">
          <span className="font-bold text-black dark:text-white">{selected.title}: </span>
          {selected.detail}
        </div>
      )}
    </div>
  );
}

/**
 * Interactive tabs inside each expanded Project card: Overview and Architecture.
 */
export default function ProjectInteractiveTabs({ project }) {
  const [tab, setTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Sparkles },
    ...(project.architecture?.length
      ? [{ id: 'architecture', label: 'Architecture', icon: Layers }]
      : []),
  ];

  return (
    <div className="pt-2 border-t border-black/10 dark:border-zinc-800 space-y-3">
      {/* Tab Bar */}
      <div className="flex flex-wrap gap-1.5">
        {tabs.map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-semibold transition-colors cursor-pointer ${
                active
                  ? 'border-black dark:border-zinc-100 bg-black dark:bg-zinc-100 text-white dark:text-black'
                  : 'border-black/20 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-[#52525B] dark:text-zinc-300 hover:text-black dark:hover:text-white'
              }`}
            >
              <Icon size={12} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      {tab === 'overview' && (
        <ul className="space-y-2 text-xs sm:text-sm/6 text-[#52525B] dark:text-zinc-300">
          {project.highlights.map((bullet, idx) => (
            <li key={idx} className="flex items-start gap-2 sm:gap-2.5 min-w-0">
              <span className="text-black dark:text-white font-bold mt-0.5 shrink-0">—</span>
              <span className="min-w-0 break-words">{bullet}</span>
            </li>
          ))}
        </ul>
      )}

      {tab === 'architecture' && <ArchitectureExplorer nodes={project.architecture} />}
    </div>
  );
}
