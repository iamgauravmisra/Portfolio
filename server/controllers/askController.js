import { checkAskRateLimit, queryPortfolioAssistant } from '../services/portfolioRag.js';
import { createHttpError, normalizeString, parseJsonBody } from '../utils/http.js';

/**
 * Handles POST `/api/ask` queries using server-side portfolio RAG retrieval and LLM synthesis.
 */
export async function askPortfolioAssistant(req, res) {
  const clientIp =
    (req.headers['x-forwarded-for'] || '').toString().split(',')[0].trim() ||
    req.socket?.remoteAddress ||
    'unknown';

  const rate = checkAskRateLimit(clientIp);
  if (!rate.allowed) {
    throw createHttpError(429, 'Too many questions in a short time. Please wait a minute.');
  }

  const body = await parseJsonBody(req);
  const question = normalizeString(body.question, 'Question', {
    required: true,
    maxLength: 500,
  });

  const rawHistory = Array.isArray(body.history) ? body.history.slice(-6) : [];
  const history = rawHistory
    .filter((item) => item && typeof item.text === 'string' && item.text.trim())
    .map((item) => ({
      role: item.role === 'assistant' ? 'assistant' : 'user',
      text: item.text.trim().slice(0, 500),
    }));

  const result = await queryPortfolioAssistant({ question, history });
  return res.status(200).json(result);
}
