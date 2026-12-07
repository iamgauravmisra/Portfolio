export const LINKEDIN_REACTIONS = [
  {
    id: 'like',
    label: 'Like',
    emoji: '👍',
    badgeBg: 'bg-[#0a66c2]',
    textColor: 'text-[#0a66c2] dark:text-[#60a5fa]',
    activeBg: 'bg-[#0a66c2]/10 dark:bg-[#0a66c2]/20 hover:bg-[#0a66c2]/15 dark:hover:bg-[#0a66c2]/30',
  },
  {
    id: 'celebrate',
    label: 'Celebrate',
    emoji: '👏',
    badgeBg: 'bg-emerald-600',
    textColor: 'text-emerald-700 dark:text-emerald-400',
    activeBg: 'bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100/80 dark:hover:bg-emerald-900/60',
  },
  {
    id: 'support',
    label: 'Support',
    emoji: '🤝',
    badgeBg: 'bg-purple-600',
    textColor: 'text-purple-700 dark:text-purple-400',
    activeBg: 'bg-purple-50 dark:bg-purple-950/60 hover:bg-purple-100/80 dark:hover:bg-purple-900/60',
  },
  {
    id: 'love',
    label: 'Love',
    emoji: '❤️',
    badgeBg: 'bg-rose-600',
    textColor: 'text-rose-600 dark:text-rose-400',
    activeBg: 'bg-rose-50 dark:bg-rose-950/60 hover:bg-rose-100/80 dark:hover:bg-rose-900/60',
  },
  {
    id: 'insightful',
    label: 'Insightful',
    emoji: '💡',
    badgeBg: 'bg-amber-500',
    textColor: 'text-amber-700 dark:text-amber-400',
    activeBg: 'bg-amber-50 dark:bg-amber-950/60 hover:bg-amber-100/80 dark:hover:bg-amber-900/60',
  },
  {
    id: 'funny',
    label: 'Funny',
    emoji: '😄',
    badgeBg: 'bg-sky-500',
    textColor: 'text-sky-700 dark:text-sky-400',
    activeBg: 'bg-sky-50 dark:bg-sky-950/60 hover:bg-sky-100/80 dark:hover:bg-sky-900/60',
  },
];

export const REACTION_BY_ID = Object.fromEntries(
  LINKEDIN_REACTIONS.map((reaction) => [reaction.id, reaction])
);
