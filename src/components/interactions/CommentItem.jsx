import React from 'react';
import { ThumbsUp } from 'lucide-react';
import { formatRelativeTime, getInitials } from '../../utils/interactionFormatters';

/**
 * Renders a single LinkedIn-style comment or reply with Like and Reply controls.
 */
export default function CommentItem({
  comment,
  isReply = false,
  onToggleLike,
  onReplyClick,
}) {
  return (
    <div className="flex items-start gap-2.5">
      <div
        className={`${
          isReply ? 'w-7 h-7 text-[10px]' : 'w-8 h-8 text-xs'
        } rounded-full bg-black text-white font-bold flex items-center justify-center shrink-0 border border-black`}
      >
        {getInitials(comment.authorName)}
      </div>

      <div className="flex-1 min-w-0">
        <div className="rounded-2xl rounded-tl-sm bg-zinc-100 px-3.5 py-2.5 border border-black/10">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-black leading-snug truncate">
                {comment.authorName}
              </p>
              {comment.authorRole && (
                <p className="text-[11px] text-[#71717A] leading-tight truncate">
                  {comment.authorRole}
                </p>
              )}
            </div>
            <span className="text-[11px] text-[#A1A1AA] shrink-0 tabular-nums">
              {formatRelativeTime(comment.createdAt)}
            </span>
          </div>

          <p className="text-sm text-[#3f3f46] leading-relaxed whitespace-pre-wrap break-words mt-1.5">
            {comment.text}
          </p>
        </div>

        {/* LinkedIn-style Like & Reply bar under comment */}
        <div className="flex items-center gap-2 px-2 mt-1 text-[11px] text-[#71717A]">
          <button
            type="button"
            onClick={() => onToggleLike(comment.id)}
            aria-pressed={Boolean(comment.liked)}
            className={`inline-flex items-center gap-1 font-semibold transition-colors cursor-pointer ${
              comment.liked ? 'text-black' : 'hover:text-black'
            }`}
          >
            <span>{comment.liked ? 'Liked' : 'Like'}</span>
            {comment.likesCount > 0 && (
              <span className="inline-flex items-center gap-1 text-black tabular-nums">
                <span className="w-3.5 h-3.5 rounded-full bg-black text-white inline-flex items-center justify-center">
                  <ThumbsUp size={8} fill="currentColor" />
                </span>
                <span>{comment.likesCount}</span>
              </span>
            )}
          </button>

          {!isReply && onReplyClick && (
            <>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => onReplyClick(comment.id)}
                className="font-semibold hover:text-black transition-colors cursor-pointer"
              >
                Reply
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
