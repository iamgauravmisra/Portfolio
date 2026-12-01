import { useState, useEffect, useCallback } from 'react';
import { getOrCreateVisitorToken } from '../utils/interactionFormatters';

const EMPTY_INTERACTION = {
  likesCount: 0,
  liked: false,
  userReaction: null,
  reactionCounts: {},
  comments: [],
};

async function parseApiResponse(res) {
  const text = await res.text();
  let data = {};
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = {};
    }
  }
  if (!res.ok) {
    const fallback =
      res.status === 404
        ? 'API route not found (404). Please restart `npm run dev`.'
        : `Request failed with status ${res.status}.`;
    throw new Error(data.error || fallback);
  }
  return data;
}

async function postInteraction(payload) {
  const res = await fetch('/api/interactions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return parseApiResponse(res);
}

/**
 * Manages LinkedIn-style project reactions, comments, replies, and comment likes.
 */
export function useProjectInteractions() {
  const [byProject, setByProject] = useState({});
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState('');

  useEffect(() => {
    let cancelled = false;
    const visitorToken = getOrCreateVisitorToken();

    async function load() {
      try {
        const res = await fetch(
          `/api/interactions?visitorToken=${encodeURIComponent(visitorToken)}`
        );
        const data = await parseApiResponse(res);
        if (!cancelled && data.projects) {
          setByProject(data.projects);
          setApiError('');
        }
      } catch (err) {
        if (!cancelled) {
          setApiError(err.message || 'Unable to connect to interactions service.');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const setReaction = useCallback(async (projectId, reactionType = 'like') => {
    const visitorToken = getOrCreateVisitorToken();
    let previousState;

    setByProject((prev) => {
      const current = prev[projectId] || EMPTY_INTERACTION;
      previousState = current;

      const prevReaction = current.userReaction;
      const nextReaction = prevReaction === reactionType ? null : reactionType;
      const nextCounts = { ...(current.reactionCounts || {}) };

      if (prevReaction) {
        nextCounts[prevReaction] = Math.max(0, (nextCounts[prevReaction] || 1) - 1);
        if (nextCounts[prevReaction] === 0) delete nextCounts[prevReaction];
      }
      if (nextReaction) {
        nextCounts[nextReaction] = (nextCounts[nextReaction] || 0) + 1;
      }

      const delta = (nextReaction ? 1 : 0) - (prevReaction ? 1 : 0);

      return {
        ...prev,
        [projectId]: {
          ...current,
          userReaction: nextReaction,
          liked: Boolean(nextReaction),
          reactionCounts: nextCounts,
          likesCount: Math.max(0, current.likesCount + delta),
        },
      };
    });

    try {
      const data = await postInteraction({
        action: 'setReaction',
        projectId,
        visitorToken,
        reactionType,
      });

      setByProject((prev) => ({
        ...prev,
        [projectId]: {
          ...(prev[projectId] || EMPTY_INTERACTION),
          likesCount: data.likesCount,
          liked: data.liked,
          userReaction: data.userReaction,
          reactionCounts: data.reactionCounts || {},
        },
      }));
      setApiError('');
    } catch (err) {
      if (previousState) {
        setByProject((prev) => ({ ...prev, [projectId]: previousState }));
      }
      throw err;
    }
  }, []);

  const addComment = useCallback(
    async (projectId, { authorName, authorRole = '', text, parentId = null }) => {
      const data = await postInteraction({
        action: 'addComment',
        projectId,
        authorName,
        authorRole,
        text,
        parentId,
      });

      setByProject((prev) => {
        const current = prev[projectId] || EMPTY_INTERACTION;
        return {
          ...prev,
          [projectId]: {
            ...current,
            comments: [...current.comments, data.comment],
          },
        };
      });

      return data.comment;
    },
    []
  );

  const toggleCommentLike = useCallback(async (projectId, commentId) => {
    const visitorToken = getOrCreateVisitorToken();
    let previousState;

    setByProject((prev) => {
      const current = prev[projectId] || EMPTY_INTERACTION;
      previousState = current;

      return {
        ...prev,
        [projectId]: {
          ...current,
          comments: current.comments.map((comment) => {
            if (comment.id !== commentId) return comment;
            const nextLiked = !comment.liked;
            return {
              ...comment,
              liked: nextLiked,
              likesCount: Math.max(0, (comment.likesCount || 0) + (nextLiked ? 1 : -1)),
            };
          }),
        },
      };
    });

    try {
      const data = await postInteraction({
        action: 'toggleCommentLike',
        projectId,
        commentId,
        visitorToken,
      });

      setByProject((prev) => {
        const current = prev[projectId] || EMPTY_INTERACTION;
        return {
          ...prev,
          [projectId]: {
            ...current,
            comments: current.comments.map((comment) =>
              comment.id === commentId
                ? { ...comment, likesCount: data.likesCount, liked: data.liked }
                : comment
            ),
          },
        };
      });
    } catch (err) {
      if (previousState) {
        setByProject((prev) => ({ ...prev, [projectId]: previousState }));
      }
      throw err;
    }
  }, []);

  return {
    getProjectData: (projectId) => byProject[projectId] || EMPTY_INTERACTION,
    loading,
    apiError,
    setReaction,
    addComment,
    toggleCommentLike,
  };
}
