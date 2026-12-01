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
        } rounded-full bg-[#0a66c2]/10 text-[#0a66c2] font-semibold flex items-center justify-center shrink-0 border border-[#0a66c2]/20`}
      >
        {getInitials(comment.authorName)}
      </div>

      <div className="flex-1 min-w-0">
        <div className="rounded-2xl rounded-tl-sm bg-slate-100/90 px-3.5 py-2.5 border border-slate-200/70">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#1c1d20] leading-snug truncate">
                {comment.authorName}
              </p>
              {comment.authorRole && (
                <p className="text-[11px] text-slate-500 leading-tight truncate">
                  {comment.authorRole}
                </p>
              )}
            </div>
            <span className="text-[11px] text-slate-400 shrink-0 tabular-nums">
              {formatRelativeTime(comment.createdAt)}
            </span>
          </div>

          <p className="text-sm text-[#3d4148] leading-relaxed whitespace-pre-wrap break-words mt-1.5">
            {comment.text}
          </p>
        </div>

        {/* LinkedIn-style Like & Reply bar under comment */}
        <div className="flex items-center gap-2 px-2 mt-1 text-[11px] text-slate-500">
          <button
            type="button"
            onClick={() => onToggleLike(comment.id)}
            aria-pressed={Boolean(comment.liked)}
            className={`inline-flex items-center gap-1 font-semibold transition-colors ${
              comment.liked ? 'text-[#0a66c2]' : 'hover:text-[#1c1d20]'
            }`}
          >
            <span>{comment.liked ? 'Liked' : 'Like'}</span>
            {comment.likesCount > 0 && (
              <span className="inline-flex items-center gap-0.5 text-slate-600 tabular-nums">
                <span className="w-3.5 h-3.5 rounded-full bg-[#0a66c2] text-white inline-flex items-center justify-center">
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
                className="font-semibold hover:text-[#0a66c2] transition-colors"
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
