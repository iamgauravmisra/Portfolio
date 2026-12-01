import { createHttpError } from '../utils/http.js';

export const VALID_REACTIONS = ['like', 'celebrate', 'support', 'love', 'insightful', 'funny'];
const COLLECTION = 'project_likes';

/**
 * Data model for project-level LinkedIn-style reactions (`project_likes` collection).
 */
export const ProjectReaction = {
  /**
   * Validates that a reactionType belongs to the supported reaction set.
   * @param {string} reactionType
   */
  validateReactionType(reactionType) {
    if (!VALID_REACTIONS.includes(reactionType)) {
      throw createHttpError(400, `Unsupported reactionType: ${reactionType}`);
    }
    return reactionType;
  },

  /**
   * Returns aggregated reaction counts per projectId and type.
   * Legacy records without `reactionType` are counted as `like`.
   * @param {import('mongodb').Db} db
   * @param {string} [projectId]
   */
  async getCountsByProject(db, projectId = '') {
    const pipeline = [];
    if (projectId) pipeline.push({ $match: { projectId } });
    pipeline.push({
      $group: {
        _id: {
          projectId: '$projectId',
          reactionType: { $ifNull: ['$reactionType', 'like'] },
        },
        count: { $sum: 1 },
      },
    });

    const rows = await db.collection(COLLECTION).aggregate(pipeline).toArray();
    const byProject = {};

    for (const row of rows) {
      const pid = row._id.projectId;
      const type = VALID_REACTIONS.includes(row._id.reactionType) ? row._id.reactionType : 'like';
      if (!byProject[pid]) {
        byProject[pid] = { likesCount: 0, reactionCounts: {} };
      }
      byProject[pid].reactionCounts[type] = (byProject[pid].reactionCounts[type] || 0) + row.count;
      byProject[pid].likesCount += row.count;
    }

    return byProject;
  },

  /**
   * Returns a map of `{ [projectId]: reactionType }` for the given visitor.
   * @param {import('mongodb').Db} db
   * @param {string} visitorToken
   * @param {string} [projectId]
   */
  async getVisitorReactions(db, visitorToken, projectId = '') {
    if (!visitorToken) return {};
    const query = projectId ? { projectId, visitorToken } : { visitorToken };
    const docs = await db
      .collection(COLLECTION)
      .find(query, { projection: { projectId: 1, reactionType: 1 } })
      .toArray();

    const result = {};
    for (const doc of docs) {
      result[doc.projectId] = doc.reactionType || 'like';
    }
    return result;
  },

  /**
   * Sets, switches, or removes a visitor's reaction for a project.
   * Clicking the same active reaction removes it; otherwise upserts the new type.
   * @param {import('mongodb').Db} db
   * @param {{ projectId: string, visitorToken: string, reactionType?: string }} params
   */
  async setReaction(db, { projectId, visitorToken, reactionType = 'like' }) {
    this.validateReactionType(reactionType);
    const col = db.collection(COLLECTION);
    const existing = await col.findOne({ projectId, visitorToken });
    const currentType = existing ? existing.reactionType || 'like' : null;

    let userReaction = null;
    if (existing && currentType === reactionType) {
      await col.deleteOne({ _id: existing._id });
    } else {
      await col.updateOne(
        { projectId, visitorToken },
        {
          $set: { reactionType, updatedAt: new Date() },
          $setOnInsert: { createdAt: new Date() },
        },
        { upsert: true }
      );
      userReaction = reactionType;
    }

    const countsMap = await this.getCountsByProject(db, projectId);
    const stats = countsMap[projectId] || { likesCount: 0, reactionCounts: {} };

    return {
      projectId,
      userReaction,
      liked: Boolean(userReaction),
      likesCount: stats.likesCount,
      reactionCounts: stats.reactionCounts,
    };
  },
};
