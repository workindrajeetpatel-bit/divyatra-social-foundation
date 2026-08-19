/**
 * notificationService.js
 * ─────────────────────────────────────────────────────────────────────────────
 * EmailJS-powered notification service.
 *
 * Phase 1 (now):  Uses @emailjs/browser — no backend needed
 * Phase 2 (later): Replace sendEmail() body with fetch('/api/send-email', ...)
 * ─────────────────────────────────────────────────────────────────────────────
 */

import emailjs from '@emailjs/browser';

const SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

/**
 * Send a password-reset OTP email to the director.
 * @param {string} toEmail   - Recipient email address
 * @param {string} resetCode - The 6-digit OTP to send
 * @returns {Promise<{ success: boolean, error?: string }>}
 */
export async function sendResetCode(toEmail, resetCode) {
  try {
    await emailjs.send(
      SERVICE_ID,
      TEMPLATE_ID,
      {
        to_email:   toEmail,
        reset_code: resetCode,
      },
      { publicKey: PUBLIC_KEY }
    );
    return { success: true };
  } catch (err) {
    console.error('[EmailJS] sendResetCode failed:', err);
    return {
      success: false,
      error: err?.text || 'Failed to send email. Please try again.',
    };
  }
}

/**
 * Send a login-alert notification email to the director.
 * Called after every successful login.
 * (Wire up a second EmailJS template in Phase 2 for full audit trail)
 */
export async function sendLoginAlert(toEmail, username) {
  // Placeholder — wire up a second template when EmailJS quota allows
  console.info(`[Notification] Login alert would be sent to ${toEmail} for user ${username}`);
  return { success: true };
}
