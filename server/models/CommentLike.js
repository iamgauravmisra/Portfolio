import { ObjectId } from 'mongodb';
import { createHttpError } from '../utils/http.js';

const COLLECTION = 'comment_likes';

/**
 * Data model for likes on individual comments and replies (`comment_likes` collection).
 */
export const CommentLike = {
  /**
   * Returns a map of `{ [commentId]: { likesCount, liked } }` across matching comments.
   * @param {import('mongodb').Db} db
   * @param {string} visitorToken
   * @param {string} [projectId]
   */
  async getStatsByComment(db, visitorToken = '', projectId = '') {
    const matchStage = projectId ? [{ $match: { projectId } }] : [];

    const [counts, visitorDocs] = await Promise.all([
      db
        .collection(COLLECTION)
        .aggregate([...matchStage, { $group: { _id: '$commentId', count: { $sum: 1 } } }])
        .toArray(),
      visitorToken
        ? db
            .collection(COLLECTION)
            .find(
              projectId ? { projectId, visitorToken } : { visitorToken },
              { projection: { commentId: 1 } }
            )
            .toArray()
        : Promise.resolve([]),
    ]);

    const stats = {};
    for (const row of counts) {
      stats[row._id] = { likesCount: row.count, liked: false };
    }
    for (const doc of visitorDocs) {
      if (!stats[doc.commentId]) {
        stats[doc.commentId] = { likesCount: 0, liked: true };
      } else {
        stats[doc.commentId].liked = true;
      }
    }

    return stats;
  },

  /**
   * Toggles a visitor's like on a single comment or reply.
   * @param {import('mongodb').Db} db
   * @param {{ projectId: string, commentId: string, visitorToken: string }} params
   */
  async toggle(db, { projectId, commentId, visitorToken }) {
    if (!ObjectId.isValid(commentId)) {
      throw createHttpError(400, 'Invalid commentId.');
    }

    const col = db.collection(COLLECTION);
    const existing = await col.deleteOne({ commentId, visitorToken });
    let liked = false;

    if (existing.deletedCount === 0) {
      await col.insertOne({ commentId, projectId, visitorToken, createdAt: new Date() });
      liked = true;
    }

    const likesCount = await col.countDocuments({ commentId });
    return { projectId, commentId, likesCount, liked };
  },
};
