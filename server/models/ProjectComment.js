import { ObjectId } from 'mongodb';
import { createHttpError } from '../utils/http.js';

const COLLECTION = 'project_comments';

/**
 * Data model for project comments and threaded replies (`project_comments` collection).
 */
export const ProjectComment = {
  /**
   * Formats a MongoDB comment document into a client-safe JSON object.
   * @param {Record<string, any>} doc
   * @param {{ likesCount?: number, liked?: boolean }} [likeStats]
   */
  serialize(doc, likeStats = { likesCount: 0, liked: false }) {
    return {
      id: doc._id.toString(),
      projectId: doc.projectId,
      authorName: doc.authorName,
      authorRole: doc.authorRole || '',
      text: doc.text,
      parentId: doc.parentId ? doc.parentId.toString() : null,
      likesCount: likeStats.likesCount || 0,
      liked: Boolean(likeStats.liked),
      createdAt: doc.createdAt instanceof Date ? doc.createdAt.toISOString() : doc.createdAt,
    };
  },

  /**
   * Lists comments sorted chronologically so replies maintain order.
   * @param {import('mongodb').Db} db
   * @param {string} [projectId]
   */
  async list(db, projectId = '') {
    const query = projectId ? { projectId } : {};
    return db.collection(COLLECTION).find(query).sort({ createdAt: 1 }).toArray();
  },

  /**
   * Inserts a validated comment or reply into MongoDB.
   * @param {import('mongodb').Db} db
   * @param {{ projectId: string, authorName: string, authorRole?: string, text: string, parentId?: string }} params
   */
  async create(db, { projectId, authorName, authorRole = '', text, parentId = '' }) {
    let parentObjectId = null;
    if (parentId) {
      if (!ObjectId.isValid(parentId)) {
        throw createHttpError(400, 'Invalid parentId.');
      }
      parentObjectId = new ObjectId(parentId);
    }

    const doc = {
      projectId,
      authorName,
      authorRole,
      text,
      parentId: parentObjectId,
      createdAt: new Date(),
    };

    const result = await db.collection(COLLECTION).insertOne(doc);
    return this.serialize({ ...doc, _id: result.insertedId });
  },
};
