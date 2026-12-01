import { getDatabase } from '../db/mongodb.js';
import { ProjectReaction } from '../models/ProjectReaction.js';
import { ProjectComment } from '../models/ProjectComment.js';
import { CommentLike } from '../models/CommentLike.js';
import { createHttpError, normalizeString, parseJsonBody } from '../utils/http.js';

function createEmptyProjectInteractions() {
  return {
    likesCount: 0,
    liked: false,
    userReaction: null,
    reactionCounts: {},
    comments: [],
  };
}

/**
 * Loads aggregated reactions, visitor reaction state, comments, and comment likes.
 */
export async function getInteractions(req, res) {
  const db = await getDatabase();
  const url = new URL(req.url, 'http://localhost');
  const visitorToken = normalizeString(url.searchParams.get('visitorToken'), 'visitorToken', {
    maxLength: 120,
  });
  const projectId = normalizeString(url.searchParams.get('projectId'), 'projectId', {
    maxLength: 100,
  });

  const [reactionMap, visitorReactions, commentDocs, commentLikeStats] = await Promise.all([
    ProjectReaction.getCountsByProject(db, projectId),
    ProjectReaction.getVisitorReactions(db, visitorToken, projectId),
    ProjectComment.list(db, projectId),
    CommentLike.getStatsByComment(db, visitorToken, projectId),
  ]);

  const projects = {};
  const ensureProject = (id) => {
    if (!projects[id]) {
      projects[id] = createEmptyProjectInteractions();
    }
    return projects[id];
  };

  for (const [pid, stats] of Object.entries(reactionMap)) {
    const entry = ensureProject(pid);
    entry.likesCount = stats.likesCount;
    entry.reactionCounts = stats.reactionCounts;
  }

  for (const [pid, reactionType] of Object.entries(visitorReactions)) {
    const entry = ensureProject(pid);
    entry.userReaction = reactionType;
    entry.liked = true;
  }

  for (const doc of commentDocs) {
    const id = doc._id.toString();
    const likeStats = commentLikeStats[id] || { likesCount: 0, liked: false };
    ensureProject(doc.projectId).comments.push(ProjectComment.serialize(doc, likeStats));
  }

  return res.status(200).json({ projects });
}

const ACTION_HANDLERS = {
  async setReaction(db, body) {
    const projectId = normalizeString(body.projectId, 'projectId', {
      required: true,
      maxLength: 100,
    });
    const visitorToken = normalizeString(body.visitorToken, 'visitorToken', {
      required: true,
      maxLength: 120,
    });
    const reactionType =
      normalizeString(body.reactionType, 'reactionType', { maxLength: 30 }) || 'like';

    const payload = await ProjectReaction.setReaction(db, {
      projectId,
      visitorToken,
      reactionType,
    });
    return { status: 200, payload };
  },

  async toggleLike(db, body) {
    return ACTION_HANDLERS.setReaction(db, { ...body, reactionType: 'like' });
  },

  async addComment(db, body) {
    const projectId = normalizeString(body.projectId, 'projectId', {
      required: true,
      maxLength: 100,
    });
    const authorName = normalizeString(body.authorName, 'Name', {
      required: true,
      maxLength: 60,
    });
    const authorRole = normalizeString(body.authorRole, 'Role', {
      maxLength: 80,
    });
    const text = normalizeString(body.text, 'Comment text', {
      required: true,
      maxLength: 500,
    });
    const parentId = normalizeString(body.parentId, 'parentId', { maxLength: 40 });

    const comment = await ProjectComment.create(db, {
      projectId,
      authorName,
      authorRole,
      text,
      parentId,
    });
    return { status: 201, payload: { comment } };
  },

  async toggleCommentLike(db, body) {
    const projectId = normalizeString(body.projectId, 'projectId', {
      required: true,
      maxLength: 100,
    });
    const commentId = normalizeString(body.commentId, 'commentId', {
      required: true,
      maxLength: 40,
    });
    const visitorToken = normalizeString(body.visitorToken, 'visitorToken', {
      required: true,
      maxLength: 120,
    });

    const payload = await CommentLike.toggle(db, { projectId, commentId, visitorToken });
    return { status: 200, payload };
  },
};

/**
 * Dispatches POST interaction actions (`setReaction`, `toggleLike`, `addComment`, `toggleCommentLike`).
 */
export async function handleInteractionAction(req, res) {
  const db = await getDatabase();
  const body = await parseJsonBody(req);
  const action = normalizeString(body.action, 'action', { required: true, maxLength: 40 });

  const actionHandler = ACTION_HANDLERS[action];
  if (!actionHandler) {
    throw createHttpError(400, `Unsupported action: ${action}`);
  }

  const result = await actionHandler(db, body);
  return res.status(result.status).json(result.payload);
}
