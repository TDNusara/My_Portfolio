import nodemailer from 'nodemailer';
import { ENV } from '../config/env';

export interface ContactNotificationPayload {
  toEmail: string;
  senderName: string;
  senderEmail: string;
  subject: string;
  message: string;
  createdAt: Date;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getAdminInboxUrl(): string {
  const firstOrigin = ENV.CLIENT_URL.split(',')[0]?.trim().replace(/\/+$/, '');
  const base = firstOrigin || 'http://localhost:5173';
  return `${base}/admin/messages`;
}

function buildEmailContent(payload: ContactNotificationPayload) {
  const inboxUrl = getAdminInboxUrl();
  const formattedTime = payload.createdAt.toLocaleString('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const emailSubject = `[Portfolio Message] ${payload.subject}`;

  const text = [
    'You received a new message from your Portfolio Contact Form.',
    '',
    `From: ${payload.senderName} <${payload.senderEmail}>`,
    `Subject: ${payload.subject}`,
    `Received: ${formattedTime}`,
    '',
    'Message:',
    payload.message,
    '',
    `View in Admin Inbox: ${inboxUrl}`,
  ].join('\n');

  const safeName = escapeHtml(payload.senderName);
  const safeEmail = escapeHtml(payload.senderEmail);
  const safeSubject = escapeHtml(payload.subject);
  const safeMessage = escapeHtml(payload.message).replace(/\r?\n/g, '<br />');
  const safeInboxUrl = escapeHtml(inboxUrl);

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0f172a; color: #e2e8f0; border-radius: 16px; overflow: hidden; border: 1px solid #1e293b;">
      <div style="padding: 20px 24px; background: linear-gradient(135deg, #0ea5e9, #6366f1); color: #ffffff;">
        <h2 style="margin: 0; font-size: 18px;">New Portfolio Contact Message</h2>
        <p style="margin: 4px 0 0; font-size: 12px; opacity: 0.9;">Received via your portfolio contact form</p>
      </div>
      <div style="padding: 24px;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 16px;">
          <tr>
            <td style="padding: 6px 0; color: #94a3b8; width: 90px;">From:</td>
            <td style="padding: 6px 0; color: #ffffff; font-weight: bold;">${safeName} (${safeEmail})</td>
          </tr>
          <tr>
            <td style="padding: 6px 0; color: #94a3b8;">Subject:</td>
            <td style="padding: 6px 0; color: #38bdf8; font-weight: bold;">${safeSubject}</td>
          </tr>
          <tr>
            <td style="padding: 6px 0; color: #94a3b8;">Time:</td>
            <td style="padding: 6px 0; color: #cbd5e1;">${escapeHtml(formattedTime)}</td>
          </tr>
        </table>
        <div style="padding: 16px; background: #020617; border: 1px solid #1e293b; border-radius: 12px; color: #e2e8f0; font-size: 14px; line-height: 1.6;">
          ${safeMessage}
        </div>
        <div style="margin-top: 20px;">
          <a href="${safeInboxUrl}" style="display: inline-block; padding: 10px 18px; background: #0ea5e9; color: #ffffff; text-decoration: none; border-radius: 10px; font-weight: bold; font-size: 13px;">
            Open Admin Inbox
          </a>
        </div>
      </div>
    </div>
  `;

  return { emailSubject, text, html };
}

export async function sendContactNotificationEmail(
  payload: ContactNotificationPayload
): Promise<{ sent: boolean; provider?: string; reason?: string }> {
  const { emailSubject, text, html } = buildEmailContent(payload);

  // 1. Resend HTTP API (recommended for Render Free Tier - uses HTTPS port 443)
  if (ENV.EMAIL.RESEND_API_KEY) {
    const from = ENV.EMAIL.FROM || 'NSR Portfolio <onboarding@resend.dev>';
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      signal: AbortSignal.timeout(8000),
      headers: {
        Authorization: `Bearer ${ENV.EMAIL.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [payload.toEmail],
        reply_to: payload.senderEmail,
        subject: emailSubject,
        html,
        text,
      }),
    });

    if (!response.ok) {
      const errText = await response.text().catch(() => '');
      throw new Error(`Resend API error (${response.status}): ${errText}`);
    }

    return { sent: true, provider: 'resend' };
  }

  // 2. Brevo HTTP API (alternative HTTPS port 443 provider)
  if (ENV.EMAIL.BREVO_API_KEY) {
    const senderEmail = ENV.EMAIL.FROM || payload.toEmail;
    const response = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      signal: AbortSignal.timeout(8000),
      headers: {
        'api-key': ENV.EMAIL.BREVO_API_KEY,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        sender: { name: 'NSR Portfolio', email: senderEmail },
        to: [{ email: payload.toEmail }],
        replyTo: { email: payload.senderEmail, name: payload.senderName },
        subject: emailSubject,
        htmlContent: html,
        textContent: text,
      }),
    });

    if (!response.ok) {
      const errText = await response.text().catch(() => '');
      throw new Error(`Brevo API error (${response.status}): ${errText}`);
    }

    return { sent: true, provider: 'brevo' };
  }

  // 3. Standard SMTP via Nodemailer (local dev or paid hosts allowing outbound 465/587)
  if (ENV.EMAIL.SMTP_HOST && ENV.EMAIL.SMTP_USER && ENV.EMAIL.SMTP_PASS) {
    const transporter = nodemailer.createTransport({
      host: ENV.EMAIL.SMTP_HOST,
      port: ENV.EMAIL.SMTP_PORT,
      secure: ENV.EMAIL.SMTP_PORT === 465,
      auth: {
        user: ENV.EMAIL.SMTP_USER,
        pass: ENV.EMAIL.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: ENV.EMAIL.FROM || `"NSR Portfolio" <${ENV.EMAIL.SMTP_USER}>`,
      to: payload.toEmail,
      replyTo: payload.senderEmail,
      subject: emailSubject,
      text,
      html,
    });

    return { sent: true, provider: 'smtp' };
  }

  return {
    sent: false,
    reason: 'No email provider configured (set RESEND_API_KEY, BREVO_API_KEY, or SMTP_* env vars).',
  };
}
