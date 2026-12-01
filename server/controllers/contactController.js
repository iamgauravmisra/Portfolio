import { getDatabase } from '../db/mongodb.js';
import { ContactMessage } from '../models/ContactMessage.js';
import { sendContactNotification } from '../services/emailNotifier.js';
import { createHttpError, normalizeString, parseJsonBody } from '../utils/http.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validates and persists a contact form submission, then dispatches an email notification.
 */
export async function submitContactMessage(req, res) {
  const db = await getDatabase();
  const body = await parseJsonBody(req);

  const name = normalizeString(body.name, 'Name', { required: true, maxLength: 80 });
  const email = normalizeString(body.email, 'Email', { required: true, maxLength: 120 });
  const message = normalizeString(body.message, 'Message', { required: true, maxLength: 2000 });

  if (!EMAIL_PATTERN.test(email)) {
    throw createHttpError(400, 'Please enter a valid email address.');
  }

  const savedDoc = await ContactMessage.create(db, { name, email, message });
  const notification = await sendContactNotification(savedDoc);

  const nextStatus = notification.sent ? 'sent' : 'failed';
  await ContactMessage.updateNotificationStatus(db, savedDoc._id, nextStatus, notification.reason);

  return res.status(201).json({
    ok: true,
    notified: notification.sent,
    inquiry: ContactMessage.serialize({ ...savedDoc, notificationStatus: nextStatus }),
  });
}
