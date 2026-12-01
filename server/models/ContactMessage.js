const COLLECTION = 'contact_messages';

/**
 * Data model for portfolio contact form inquiries (`contact_messages` collection).
 */
export const ContactMessage = {
  /**
   * Formats a contact message document for API responses.
   * @param {Record<string, any>} doc
   */
  serialize(doc) {
    return {
      id: doc._id.toString(),
      name: doc.name,
      email: doc.email,
      message: doc.message,
      notificationStatus: doc.notificationStatus,
      createdAt: doc.createdAt instanceof Date ? doc.createdAt.toISOString() : doc.createdAt,
    };
  },

  /**
   * Saves a new visitor inquiry in MongoDB before attempting notification delivery.
   * @param {import('mongodb').Db} db
   * @param {{ name: string, email: string, message: string }} params
   */
  async create(db, { name, email, message }) {
    const doc = {
      name,
      email,
      message,
      notificationStatus: 'pending',
      notificationError: null,
      createdAt: new Date(),
    };

    const result = await db.collection(COLLECTION).insertOne(doc);
    return { ...doc, _id: result.insertedId };
  },

  /**
   * Records whether the email notification succeeded or failed.
   * @param {import('mongodb').Db} db
   * @param {import('mongodb').ObjectId} id
   * @param {'sent' | 'failed'} status
   * @param {string | null} [errorMessage]
   */
  async updateNotificationStatus(db, id, status, errorMessage = null) {
    await db.collection(COLLECTION).updateOne(
      { _id: id },
      {
        $set: {
          notificationStatus: status,
          notificationError: errorMessage,
          notifiedAt: status === 'sent' ? new Date() : null,
        },
      }
    );
  },
};
