import React from 'react';
import { ThumbsUp } from 'lucide-react';
import { LINKEDIN_REACTIONS, REACTION_BY_ID } from '../../constants/reactions';

/**
 * Displays stacked LinkedIn reaction badges on the left and comment count on the right.
 */
export default function ReactionSummaryBar({
  likesCount,
  reactionCounts = {},
  totalComments,
  loading,
  onToggleComments,
}) {
  const activeReactions = Object.entries(reactionCounts)
    .filter(([, count]) => count > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([id]) => REACTION_BY_ID[id])
    .filter(Boolean);

  return (
    <div className="flex items-center justify-between text-xs text-[#71717A] dark:text-zinc-400 pb-2">
      <div className="flex items-center gap-2">
        {activeReactions.length > 0 ? (
          <div className="flex items-center -space-x-1.5">
            {activeReactions.map((reaction) => (
              <span
                key={reaction.id}
                title={reaction.label}
                className={`w-5 h-5 rounded-full inline-flex items-center justify-center text-[10px] text-white ring-2 ring-white dark:ring-zinc-900 ${reaction.badgeBg}`}
              >
                {reaction.emoji}
              </span>
            ))}
          </div>
        ) : (
          <span
            className="w-5 h-5 rounded-full inline-flex items-center justify-center bg-zinc-200 dark:bg-zinc-800 text-black dark:text-zinc-200"
            title={LINKEDIN_REACTIONS[0].label}
          >
            <ThumbsUp size={11} />
          </span>
        )}

        <span className="tabular-nums">
          {loading
            ? 'Loading...'
            : likesCount === 0
            ? 'Be the first to react'
            : `${likesCount} ${likesCount === 1 ? 'reaction' : 'reactions'}`}
        </span>
      </div>

      <button
        type="button"
        onClick={onToggleComments}
        className="hover:underline hover:text-black dark:hover:text-white transition-colors tabular-nums cursor-pointer"
      >
        {totalComments === 0
          ? 'No comments yet'
          : `${totalComments} ${totalComments === 1 ? 'comment' : 'comments'}`}
      </button>
    </div>
  );
}
