import {
  getInteractions,
  handleInteractionAction,
} from '../server/controllers/interactionsController.js';

/**
 * Vercel Serverless Function entrypoint for `/api/interactions`.
 */
export default async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json');

  if (req.method === 'OPTIONS') {
    return res.status(200).json({ ok: true });
  }

  try {
    if (req.method === 'GET') {
      return await getInteractions(req, res);
    }
    if (req.method === 'POST') {
      return await handleInteractionAction(req, res);
    }
    return res.status(405).json({ error: 'Method not allowed.' });
  } catch (err) {
    const status = err.statusCode || 500;
    return res.status(status).json({ error: err.message || 'Internal server error.' });
  }
}
