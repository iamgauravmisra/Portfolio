export const LINKEDIN_REACTIONS = [
  {
    id: 'like',
    label: 'Like',
    emoji: '👍',
    badgeBg: 'bg-[#0a66c2]',
    textColor: 'text-[#0a66c2]',
    activeBg: 'bg-[#0a66c2]/10 hover:bg-[#0a66c2]/15',
  },
  {
    id: 'celebrate',
    label: 'Celebrate',
    emoji: '👏',
    badgeBg: 'bg-emerald-600',
    textColor: 'text-emerald-700',
    activeBg: 'bg-emerald-50 hover:bg-emerald-100/80',
  },
  {
    id: 'support',
    label: 'Support',
    emoji: '🤝',
    badgeBg: 'bg-purple-600',
    textColor: 'text-purple-700',
    activeBg: 'bg-purple-50 hover:bg-purple-100/80',
  },
  {
    id: 'love',
    label: 'Love',
    emoji: '❤️',
    badgeBg: 'bg-rose-600',
    textColor: 'text-rose-600',
    activeBg: 'bg-rose-50 hover:bg-rose-100/80',
  },
  {
    id: 'insightful',
    label: 'Insightful',
    emoji: '💡',
    badgeBg: 'bg-amber-500',
    textColor: 'text-amber-700',
    activeBg: 'bg-amber-50 hover:bg-amber-100/80',
  },
  {
    id: 'funny',
    label: 'Funny',
    emoji: '😄',
    badgeBg: 'bg-sky-500',
    textColor: 'text-sky-700',
    activeBg: 'bg-sky-50 hover:bg-sky-100/80',
  },
];

export const REACTION_BY_ID = Object.fromEntries(
  LINKEDIN_REACTIONS.map((reaction) => [reaction.id, reaction])
);
