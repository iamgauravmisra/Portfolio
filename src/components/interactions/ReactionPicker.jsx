import React, { useState, useRef } from 'react';
import { ThumbsUp } from 'lucide-react';
import { LINKEDIN_REACTIONS, REACTION_BY_ID } from '../../constants/reactions';

/**
 * LinkedIn-style Like button with a hover/focus floating 6-reaction selector tray.
 */
export default function ReactionPicker({ userReaction, disabled, onSelectReaction }) {
  const [trayOpen, setTrayOpen] = useState(false);
  const closeTimerRef = useRef(null);

  const activeReaction = userReaction ? REACTION_BY_ID[userReaction] : null;

  const openTray = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setTrayOpen(true);
  };

  const scheduleClose = () => {
    closeTimerRef.current = setTimeout(() => setTrayOpen(false), 180);
  };

  const handlePrimaryClick = () => {
    setTrayOpen(false);
    onSelectReaction(userReaction || 'like');
  };

  const handleTrayPick = (reactionId) => {
    setTrayOpen(false);
    onSelectReaction(reactionId);
  };

  return (
    <div
      className="relative"
      onMouseEnter={openTray}
      onMouseLeave={scheduleClose}
    >
      {/* Floating LinkedIn reaction tray */}
      {trayOpen && (
        <div className="absolute bottom-full left-0 pb-2 z-30">
          <div className="flex items-center gap-1 px-2 py-1.5 rounded-full bg-white border border-black/15 shadow-lg">
            {LINKEDIN_REACTIONS.map((reaction) => {
              const isSelected = userReaction === reaction.id;
              return (
                <button
                  key={reaction.id}
                  type="button"
                  disabled={disabled}
                  onClick={() => handleTrayPick(reaction.id)}
                  aria-label={reaction.label}
                  className={`group relative w-9 h-9 rounded-full flex items-center justify-center text-lg transition-transform duration-150 hover:scale-125 hover:-translate-y-1 cursor-pointer ${
                    isSelected ? 'bg-zinc-100 ring-2 ring-black/30' : 'hover:bg-zinc-50'
                  }`}
                >
                  <span>{reaction.emoji}</span>
                  <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute -top-7 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-md bg-black text-white text-[10px] font-medium whitespace-nowrap shadow-sm">
                    {reaction.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={handlePrimaryClick}
        disabled={disabled}
        aria-pressed={Boolean(activeReaction)}
        className={`w-full flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
          activeReaction
            ? `${activeReaction.textColor} ${activeReaction.activeBg}`
            : 'text-[#52525B] hover:bg-zinc-100 hover:text-black'
        }`}
      >
        {activeReaction ? (
          <>
            <span className="text-sm leading-none">{activeReaction.emoji}</span>
            <span>{activeReaction.label}</span>
          </>
        ) : (
          <>
            <ThumbsUp size={15} />
            <span>Like</span>
          </>
        )}
      </button>
    </div>
  );
}
