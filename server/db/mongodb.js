import { MongoClient } from 'mongodb';

const DB_NAME = process.env.MONGODB_DB || 'portfolio';

/**
 * Ensures collection indexes exist once per server lifecycle.
 * @param {import('mongodb').Db} db
 */
async function ensureIndexes(db) {
  if (!globalThis._portfolioIndexesReady) {
    globalThis._portfolioIndexesReady = Promise.all([
      db.collection('project_likes').createIndex({ projectId: 1, visitorToken: 1 }, { unique: true }),
      db.collection('project_comments').createIndex({ projectId: 1, createdAt: 1 }),
      db.collection('comment_likes').createIndex({ commentId: 1, visitorToken: 1 }, { unique: true }),
      db.collection('contact_messages').createIndex({ createdAt: -1 }),
      db.collection('portfolio_vectors').createIndex({ chunkId: 1 }, { unique: true }),
    ]).catch((err) => {
      globalThis._portfolioIndexesReady = null;
      throw err;
    });
  }

  await globalThis._portfolioIndexesReady;
}

/**
 * Returns a cached MongoDB database instance with initialized indexes.
 * @returns {Promise<import('mongodb').Db>}
 */
export async function getDatabase() {
  const uri = process.env.MONGODB_URI;

  if (!uri || uri.includes('<db_password>') || uri.includes('<db_username>')) {
    const err = new Error('MongoDB URI is not configured with valid credentials.');
    err.statusCode = 503;
    throw err;
  }

  if (!globalThis._portfolioMongoClientPromise) {
    const client = new MongoClient(uri);
    globalThis._portfolioMongoClientPromise = client.connect();
  }

  const client = await globalThis._portfolioMongoClientPromise;
  const db = client.db(DB_NAME);
  await ensureIndexes(db);
  return db;
}
