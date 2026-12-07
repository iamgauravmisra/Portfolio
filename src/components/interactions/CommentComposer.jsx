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
          <label className="block text-[11px] font-medium text-[#71717A] dark:text-zinc-400 mb-1 px-1">
            Name <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            maxLength={60}
            value={authorName}
            onChange={(e) => onNameChange(e.target.value)}
            placeholder="Name (e.g. Gaurav Mishra)"
            className="w-full px-3.5 py-2 rounded-xl border border-black/20 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-xs text-black dark:text-zinc-50 placeholder:text-[#A1A1AA] dark:placeholder:text-zinc-500 focus:outline-none focus:border-black dark:focus:border-white"
          />
        </div>

        <div>
          <label className="block text-[11px] font-medium text-[#71717A] dark:text-zinc-400 mb-1 px-1">
            Role <span className="text-[#A1A1AA] dark:text-zinc-500 font-normal">(optional)</span>
          </label>
          <input
            type="text"
            maxLength={80}
            value={authorRole}
            onChange={(e) => onRoleChange(e.target.value)}
            placeholder="Role (e.g. Software Engineer)"
            className="w-full px-3.5 py-2 rounded-xl border border-black/20 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-xs text-black dark:text-zinc-50 placeholder:text-[#A1A1AA] dark:placeholder:text-zinc-500 focus:outline-none focus:border-black dark:focus:border-white"
          />
        </div>
      </div>

      <div className="flex items-center gap-2.5 min-w-0">
        <div className="w-8 h-8 rounded-full bg-black dark:bg-zinc-100 text-white dark:text-black text-xs font-bold flex items-center justify-center shrink-0 border border-black dark:border-zinc-100">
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
            className="flex-1 min-w-0 w-full px-3.5 sm:px-4 py-2 rounded-full border border-black/25 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-xs text-black dark:text-zinc-50 placeholder:text-[#A1A1AA] dark:placeholder:text-zinc-500 focus:outline-none focus:border-black dark:focus:border-white"
          />
          <button
            type="submit"
            disabled={submitting}
            aria-label="Post comment"
            className="inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full bg-black dark:bg-zinc-100 hover:bg-zinc-800 dark:hover:bg-zinc-300 disabled:opacity-50 text-white dark:text-black text-xs font-semibold transition-colors shrink-0 cursor-pointer"
          >
            <Send size={13} />
            <span>Post</span>
          </button>
        </div>
      </div>
    </form>
  );
}
