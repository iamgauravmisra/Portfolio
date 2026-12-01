/**
 * Creates a structured HTTP error with an attached statusCode.
 * @param {number} statusCode
 * @param {string} message
 */
export function createHttpError(statusCode, message) {
  const err = new Error(message);
  err.statusCode = statusCode;
  return err;
}

/**
 * Parses a JSON request body for both Vercel Serverless and local Node streams.
 * @param {import('http').IncomingMessage & { body?: unknown }} req
 * @returns {Promise<Record<string, unknown>>}
 */
export async function parseJsonBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') return JSON.parse(req.body || '{}');

  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 64 * 1024) {
        reject(createHttpError(413, 'Request body too large.'));
      }
    });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(createHttpError(400, 'Invalid JSON payload.'));
      }
    });
    req.on('error', reject);
  });
}

/**
 * Trims and validates a string field with length bounds.
 * @param {unknown} value
 * @param {string} fieldName
 * @param {{ required?: boolean, maxLength?: number }} options
 * @returns {string}
 */
export function normalizeString(value, fieldName, { required = false, maxLength = 500 } = {}) {
  const trimmed = typeof value === 'string' ? value.trim() : '';

  if (required && !trimmed) {
    throw createHttpError(400, `${fieldName} is required.`);
  }
  if (trimmed.length > maxLength) {
    throw createHttpError(400, `${fieldName} must be at most ${maxLength} characters.`);
  }

  return trimmed;
}
