import { submitContactMessage } from '../server/controllers/contactController.js';

/**
 * Vercel Serverless Function entrypoint for `/api/contact`.
 */
export default async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json');

  if (req.method === 'OPTIONS') {
    return res.status(200).json({ ok: true });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  try {
    return await submitContactMessage(req, res);
  } catch (err) {
    const status = err.statusCode || 500;
    return res.status(status).json({ error: err.message || 'Internal server error.' });
  }
}
