const nodemailer = require("nodemailer");
const { mail } = require("../config/env");

let transporter = null;

function getTransporter() {
  if (!mail.host || !mail.user || !mail.pass) return null;
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: mail.host,
      port: mail.port,
      secure: mail.port === 465,
      auth: { user: mail.user, pass: mail.pass },
    });
  }
  return transporter;
}

/**
 * Sends mail if SMTP is configured; otherwise logs and resolves quietly.
 * Never throws - a notification failure must not break the request that
 * triggered it (e.g. a saved enquiry).
 */
async function sendMail({ to, subject, text, html }) {
  const t = getTransporter();
  if (!t) {
    console.log(`[mailer] SMTP not configured - skipping email "${subject}" to ${to}`);
    return;
  }
  try {
    await t.sendMail({ from: mail.from, to, subject, text, html });
  } catch (err) {
    console.error("[mailer] Failed to send email:", err.message);
  }
}

module.exports = { sendMail };
