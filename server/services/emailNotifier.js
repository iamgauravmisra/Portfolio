import nodemailer from 'nodemailer';

const DEFAULT_NOTIFY_EMAIL = 'iamgauravmisra@gmail.com';

function escapeHtml(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function getTransporter() {
  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_APP_PASSWORD;

  if (!user || !pass || pass.includes('xxxx-xxxx')) {
    return null;
  }

  return nodemailer.createTransport({
    service: 'gmail',
    auth: { user, pass },
  });
}

/**
 * Sends an email notification when a visitor submits the portfolio contact form.
 * Returns `{ sent, reason }` instead of throwing so DB persistence is never lost.
 * @param {{ name: string, email: string, message: string, createdAt: Date }} inquiry
 */
export async function sendContactNotification({ name, email, message, createdAt }) {
  const transporter = getTransporter();
  if (!transporter) {
    return {
      sent: false,
      reason: 'EMAIL_USER or EMAIL_APP_PASSWORD is not configured.',
    };
  }

  const recipient = process.env.NOTIFY_EMAIL || DEFAULT_NOTIFY_EMAIL;
  const timestamp = createdAt.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

  try {
    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
      to: recipient,
      replyTo: email,
      subject: `New Portfolio Inquiry from ${name}`,
      text: [
        'You received a new message on your Portfolio:',
        '',
        `Name: ${name}`,
        `Email: ${email}`,
        `Time (IST): ${timestamp}`,
        '',
        'Message:',
        message,
      ].join('\n'),
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; color: #1c1d20;">
          <h2 style="margin-bottom: 12px;">New Portfolio Inquiry</h2>
          <p style="margin: 4px 0;"><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p style="margin: 4px 0;"><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p style="margin: 4px 0;"><strong>Time (IST):</strong> ${escapeHtml(timestamp)}</p>
          <div style="margin-top: 16px; padding: 14px; background: #f8f9fa; border: 1px solid #e2e8f0; border-radius: 10px; white-space: pre-wrap;">
            ${escapeHtml(message)}
          </div>
          <p style="margin-top: 16px; font-size: 12px; color: #64748b;">
            Hit Reply in your inbox to respond directly to ${escapeHtml(email)}.
          </p>
        </div>
      `,
    });

    return { sent: true, reason: null };
  } catch (err) {
    return { sent: false, reason: err.message || 'SMTP delivery failed.' };
  }
}
