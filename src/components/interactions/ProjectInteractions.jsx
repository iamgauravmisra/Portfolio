import React, { useState, useRef, useMemo } from 'react';
import { MessageCircle, Share2, Check, CornerDownRight } from 'lucide-react';
import {
  getSavedCommenterProfile,
  saveCommenterProfile,
  copyTextToClipboard,
} from '../../utils/interactionFormatters';
import ReactionSummaryBar from './ReactionSummaryBar';
import ReactionPicker from './ReactionPicker';
import CommentComposer from './CommentComposer';
import CommentItem from './CommentItem';

/**
 * LinkedIn-style Reactions, Comments, Replies, Comment Likes, and Share bar for a project card.
 */
export default function ProjectInteractions({
  projectId,
  shareUrl,
  data,
  loading,
  onSetReaction,
  onAddComment,
  onToggleCommentLike,
}) {
  const initialProfile = useMemo(() => getSavedCommenterProfile(), []);
  const [commentsOpen, setCommentsOpen] = useState(false);
  const [authorName, setAuthorName] = useState(initialProfile.name);
  const [authorRole, setAuthorRole] = useState(initialProfile.role);
  const [commentText, setCommentText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [reacting, setReacting] = useState(false);
  const [replyingToId, setReplyingToId] = useState(null);
  const [replyText, setReplyText] = useState('');
  const [copiedShare, setCopiedShare] = useState(false);
  const [feedbackError, setFeedbackError] = useState('');
  const commentInputRef = useRef(null);

  const { topLevelComments, repliesByParent } = useMemo(() => {
    const repliesMap = {};
    const topLevel = [];
    for (const comment of data.comments) {
      if (comment.parentId) {
        if (!repliesMap[comment.parentId]) repliesMap[comment.parentId] = [];
        repliesMap[comment.parentId].push(comment);
      } else {
        topLevel.push(comment);
      }
    }
    topLevel.reverse();
    return { topLevelComments: topLevel, repliesByParent: repliesMap };
  }, [data.comments]);

  const handleSelectReaction = async (reactionType) => {
    if (reacting) return;
    setReacting(true);
    setFeedbackError('');
    try {
      await onSetReaction(projectId, reactionType);
    } catch (err) {
      setFeedbackError(err.message || 'Could not update reaction.');
    } finally {
      setReacting(false);
    }
  };

  const handleToggleComments = () => {
    setCommentsOpen((prev) => {
      const next = !prev;
      if (next) {
        setTimeout(() => commentInputRef.current?.focus(), 60);
      }
      return next;
    });
  };

  const handleShare = async () => {
    const urlToShare = shareUrl || `${window.location.origin}/#project-${projectId}`;
    setFeedbackError('');
    const copied = await copyTextToClipboard(urlToShare);
    if (copied) {
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2000);
    } else {
      setFeedbackError(`Copy failed in this browser. Share link: ${urlToShare}`);
    }
  };

  const submitComment = async (textToPost, parentId = null) => {
    const trimmedName = authorName.trim();
    const trimmedRole = authorRole.trim();
    const trimmedText = textToPost.trim();

    if (!trimmedName) {
      setFeedbackError('Please enter your name before posting.');
      return false;
    }
    if (!trimmedText) {
      setFeedbackError('Please write a comment before posting.');
      return false;
    }

    setSubmitting(true);
    setFeedbackError('');
    try {
      saveCommenterProfile(trimmedName, trimmedRole);
      await onAddComment(projectId, {
        authorName: trimmedName,
        authorRole: trimmedRole,
        text: trimmedText,
        parentId,
      });
      return true;
    } catch (err) {
      setFeedbackError(err.message || 'Failed to post comment.');
      return false;
    } finally {
      setSubmitting(false);
    }
  };

  const handleMainSubmit = async (e) => {
    e.preventDefault();
    const ok = await submitComment(commentText, null);
    if (ok) setCommentText('');
  };

  const handleReplySubmit = async (e, parentId) => {
    e.preventDefault();
    const ok = await submitComment(replyText, parentId);
    if (ok) {
      setReplyText('');
      setReplyingToId(null);
    }
  };

  const handleCommentLike = async (commentId) => {
    setFeedbackError('');
    try {
      await onToggleCommentLike(projectId, commentId);
    } catch (err) {
      setFeedbackError(err.message || 'Could not update comment like.');
    }
  };

  return (
    <div className="px-1 py-1">
      <ReactionSummaryBar
        likesCount={data.likesCount}
        reactionCounts={data.reactionCounts}
        totalComments={data.comments.length}
        loading={loading}
        onToggleComments={handleToggleComments}
      />

      {/* LinkedIn-style Action Row: Like · Comment · Share */}
      <div className="grid grid-cols-3 gap-2 border-t border-black/10 dark:border-zinc-800 pt-2">
        <ReactionPicker
          userReaction={data.userReaction}
          disabled={reacting}
          onSelectReaction={handleSelectReaction}
        />

        <button
          type="button"
          onClick={handleToggleComments}
          aria-expanded={commentsOpen}
          className={`flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
            commentsOpen
              ? 'text-black dark:text-white bg-zinc-200/80 dark:bg-zinc-800'
              : 'text-[#52525B] dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-black dark:hover:text-white'
          }`}
        >
          <MessageCircle size={15} />
          <span>Comment</span>
        </button>

        <button
          type="button"
          onClick={handleShare}
          className={`flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
            copiedShare
              ? 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60'
              : 'text-[#52525B] dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-black dark:hover:text-white'
          }`}
        >
          {copiedShare ? <Check size={15} /> : <Share2 size={15} />}
          <span>{copiedShare ? 'Copied!' : 'Share'}</span>
        </button>
      </div>

      {feedbackError && (
        <p className="mt-2 text-xs text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 rounded-lg px-3 py-1.5">
          {feedbackError}
        </p>
      )}

      {commentsOpen && (
        <div className="mt-3 pt-3 border-t border-black/10 dark:border-zinc-800 space-y-4">
          <CommentComposer
            authorName={authorName}
            authorRole={authorRole}
            commentText={commentText}
            submitting={submitting}
            inputRef={commentInputRef}
            onNameChange={setAuthorName}
            onRoleChange={setAuthorRole}
            onTextChange={setCommentText}
            onSubmit={handleMainSubmit}
          />

          {topLevelComments.length > 0 ? (
            <div className="space-y-3.5 max-h-96 overflow-y-auto pr-1">
              {topLevelComments.map((comment) => {
                const replies = repliesByParent[comment.id] || [];
                return (
                  <div key={comment.id} className="space-y-2.5">
                    <CommentItem
                      comment={comment}
                      onToggleLike={handleCommentLike}
                      onReplyClick={(id) =>
                        setReplyingToId((prev) => (prev === id ? null : id))
                      }
                    />

                    {replies.length > 0 && (
                      <div className="ml-5 sm:ml-9 pl-3 border-l-2 border-zinc-200 dark:border-zinc-800 space-y-2.5">
                        {replies.map((reply) => (
                          <CommentItem
                            key={reply.id}
                            comment={reply}
                            isReply
                            onToggleLike={handleCommentLike}
                          />
                        ))}
                      </div>
                    )}

                    {replyingToId === comment.id && (
                      <form
                        onSubmit={(e) => handleReplySubmit(e, comment.id)}
                        className="ml-5 sm:ml-9 pl-3 border-l-2 border-black/30 dark:border-zinc-600 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 min-w-0"
                      >
                        <CornerDownRight
                          size={14}
                          className="text-[#71717A] dark:text-zinc-400 hidden sm:block shrink-0"
                        />
                        {!authorName.trim() && (
                          <input
                            type="text"
                            maxLength={60}
                            value={authorName}
                            onChange={(e) => setAuthorName(e.target.value)}
                            placeholder="Your name *"
                            className="sm:w-36 min-w-0 w-full px-3 py-1.5 rounded-full border border-black/25 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-xs text-black dark:text-zinc-50 placeholder:text-[#71717A] dark:placeholder:text-zinc-500 focus:outline-none focus:border-black dark:focus:border-white"
                          />
                        )}
                        <input
                          type="text"
                          maxLength={500}
                          autoFocus
                          value={replyText}
                          onChange={(e) => setReplyText(e.target.value)}
                          placeholder={`Reply to ${comment.authorName}...`}
                          className="flex-1 min-w-0 w-full px-3.5 py-1.5 rounded-full border border-black/25 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-xs text-black dark:text-zinc-50 placeholder:text-[#71717A] dark:placeholder:text-zinc-500 focus:outline-none focus:border-black dark:focus:border-white"
                        />
                        <button
                          type="submit"
                          disabled={submitting}
                          className="px-4 py-1.5 rounded-full bg-black dark:bg-zinc-100 hover:bg-zinc-800 dark:hover:bg-zinc-300 disabled:opacity-50 text-white dark:text-black text-xs font-semibold transition-colors shrink-0 cursor-pointer"
                        >
                          Reply
                        </button>
                      </form>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-xs text-[#71717A] dark:text-zinc-400 text-center py-2">
              No comments yet. Be the first to share your thoughts!
            </p>
          )}
        </div>
      )}
    </div>
  );
}
