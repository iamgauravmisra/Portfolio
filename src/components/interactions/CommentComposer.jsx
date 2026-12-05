import React from 'react';
import { Send } from 'lucide-react';
import { getInitials } from '../../utils/interactionFormatters';

/**
 * LinkedIn-style rounded pill comment composer with name and optional role/headline.
 */
export default function CommentComposer({
  authorName,
  authorRole,
  commentText,
  submitting,
  inputRef,
  onNameChange,
  onRoleChange,
  onTextChange,
  onSubmit,
}) {
  return (
    <form onSubmit={onSubmit} className="space-y-2.5">
      <div className="grid sm:grid-cols-2 gap-2.5">
        <div>
          <label className="block text-[11px] font-medium text-[#71717A] mb-1 px-1">
            Name <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            maxLength={60}
            value={authorName}
            onChange={(e) => onNameChange(e.target.value)}
            placeholder="Name (e.g. Gaurav Mishra)"
            className="w-full px-3.5 py-2 rounded-xl border border-black/20 bg-white text-xs text-black placeholder:text-[#A1A1AA] focus:outline-none focus:border-black"
          />
        </div>

        <div>
          <label className="block text-[11px] font-medium text-[#71717A] mb-1 px-1">
            Role <span className="text-[#A1A1AA] font-normal">(optional)</span>
          </label>
          <input
            type="text"
            maxLength={80}
            value={authorRole}
            onChange={(e) => onRoleChange(e.target.value)}
            placeholder="Role (e.g. Software Engineer)"
            className="w-full px-3.5 py-2 rounded-xl border border-black/20 bg-white text-xs text-black placeholder:text-[#A1A1AA] focus:outline-none focus:border-black"
          />
        </div>
      </div>

      <div className="flex items-center gap-2.5 min-w-0">
        <div className="w-8 h-8 rounded-full bg-black text-white text-xs font-bold flex items-center justify-center shrink-0 border border-black">
          {getInitials(authorName || 'You')}
        </div>

        <div className="flex-1 min-w-0 flex items-center gap-2">
          <input
            ref={inputRef}
            type="text"
            maxLength={500}
            value={commentText}
            onChange={(e) => onTextChange(e.target.value)}
            placeholder="Add a comment..."
            className="flex-1 min-w-0 w-full px-3.5 sm:px-4 py-2 rounded-full border border-black/25 bg-white text-xs text-black placeholder:text-[#A1A1AA] focus:outline-none focus:border-black"
          />
          <button
            type="submit"
            disabled={submitting}
            aria-label="Post comment"
            className="inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full bg-black hover:bg-zinc-800 disabled:opacity-50 text-white text-xs font-semibold transition-colors shrink-0 cursor-pointer"
          >
            <Send size={13} />
            <span>Post</span>
          </button>
        </div>
      </div>
    </form>
  );
}
