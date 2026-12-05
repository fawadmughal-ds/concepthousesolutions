// Email: branded HTML templates, sent through Gmail (app password) or Resend.
// Set the credentials in .env.local. Nothing is sent, and callers are told so, until they are set.
import { site } from './data.mjs';

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const nl2br = (s) => esc(s).replace(/\r?\n/g, '<br>');

const C = { plum: '#2b2540', night: '#17132a', purple: '#6a5598', lavender: '#9a88c2', mint: '#a8ecb9', mintDeep: '#2f7d58', ink2: '#544d6b', line: '#e6e2f1', bg: '#f3f1f9' };
const font = "'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

/**
 * A notification email for the team.
 * rows: [label, value] pairs shown as a details table (empty values are skipped)
 * message: { label, text } shown as a quoted block
 * replyTo: { name, email } adds a reply button
 */
export function emailHtml({ kicker, title, intro = '', rows = [], message = null, replyTo = null, footnote = '' }) {
  const shown = rows.filter(([, v]) => v != null && String(v).trim() !== '');
  const detail = shown.map(([k, v], i) => `
              <tr>
                <td style="padding:12px 16px;width:150px;vertical-align:top;font:600 12px ${font};letter-spacing:.04em;text-transform:uppercase;color:${C.lavender};${i ? `border-top:1px solid ${C.line};` : ''}">${esc(k)}</td>
                <td style="padding:12px 16px;vertical-align:top;font:400 15px/1.5 ${font};color:${C.plum};${i ? `border-top:1px solid ${C.line};` : ''}">${/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v)) ? `<a href="mailto:${esc(v)}" style="color:${C.purple};text-decoration:none;font-weight:600">${esc(v)}</a>` : nl2br(v)}</td>
              </tr>`).join('');

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<title>${esc(title)}</title>
</head>
<body style="margin:0;padding:0;background:${C.bg};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent">${esc(intro || title)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.bg};">
  <tr><td align="center" style="padding:32px 12px;">
    <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:600px;max-width:100%;">

      <tr><td style="background:${C.night};background-image:linear-gradient(120deg,${C.night} 0%,#3a2f63 70%,#4f6f6a 100%);border-radius:20px 20px 0 0;padding:28px 32px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
          <td style="font:800 17px/1.1 ${font};letter-spacing:.02em;text-transform:uppercase;color:#ffffff;">Concept House
            <div style="font:600 10px ${font};letter-spacing:.42em;color:${C.mint};padding-top:5px;">Solutions</div></td>
          <td align="right" style="font:600 12px ${font};color:#cfc6e6;">${esc(kicker)}</td>
        </tr></table>
      </td></tr>
      <tr><td style="height:4px;line-height:4px;font-size:0;background:${C.mint};background-image:linear-gradient(90deg,#8e7bb0,${C.mint});">&nbsp;</td></tr>

      <tr><td style="background:#ffffff;padding:32px 32px 8px;">
        <h1 style="margin:0;font:700 24px/1.25 ${font};letter-spacing:-.01em;color:${C.plum};">${esc(title)}</h1>
        ${intro ? `<p style="margin:10px 0 0;font:400 15px/1.6 ${font};color:${C.ink2};">${esc(intro)}</p>` : ''}
      </td></tr>

      ${detail ? `<tr><td style="background:#ffffff;padding:20px 32px 8px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid ${C.line};border-radius:14px;border-collapse:separate;">${detail}
        </table>
      </td></tr>` : ''}

      ${message && message.text ? `<tr><td style="background:#ffffff;padding:20px 32px 8px;">
        <div style="font:600 12px ${font};letter-spacing:.04em;text-transform:uppercase;color:${C.lavender};padding-bottom:8px;">${esc(message.label)}</div>
        <div style="background:#f8f7fc;border-left:4px solid ${C.mint};border-radius:0 12px 12px 0;padding:16px 18px;font:400 15px/1.65 ${font};color:${C.plum};">${nl2br(message.text)}</div>
      </td></tr>` : ''}

      ${replyTo && replyTo.email ? `<tr><td style="background:#ffffff;padding:24px 32px 8px;">
        <table role="presentation" cellpadding="0" cellspacing="0"><tr>
          <td style="background:${C.purple};border-radius:999px;"><a href="mailto:${esc(replyTo.email)}" style="display:inline-block;padding:13px 26px;font:600 15px ${font};color:#ffffff;text-decoration:none;">Reply to ${esc(replyTo.name || replyTo.email)} &rarr;</a></td>
        </tr></table>
      </td></tr>` : ''}

      <tr><td style="background:#ffffff;border-radius:0 0 20px 20px;padding:24px 32px 30px;">
        <p style="margin:0;padding-top:18px;border-top:1px solid ${C.line};font:400 12px/1.6 ${font};color:#857e9c;">${esc(footnote || `Sent from the ${site.name} website.`)}</p>
      </td></tr>

      <tr><td align="center" style="padding:18px 12px 0;font:400 12px ${font};color:#857e9c;">${esc(site.name)} &middot; Enterprise software house</td></tr>
    </table>
  </td></tr>
</table>
</body>
</html>`;
}

// Plain-text version, for mail apps that do not show HTML
export function emailText({ title, intro = '', rows = [], message = null }) {
  const out = [title, intro, ''];
  rows.filter(([, v]) => v != null && String(v).trim() !== '').forEach(([k, v]) => out.push(`${k}: ${v}`));
  if (message && message.text) out.push('', `${message.label}:`, message.text);
  return out.filter((l, i) => l !== '' || i > 0).join('\n');
}

export const mailTo = () => process.env.MAIL_TO || site.email;
export const mailToCareers = () => process.env.MAIL_TO_CAREERS || process.env.MAIL_TO || site.careersEmail;

/**
 * Sends through Gmail when GMAIL_USER and GMAIL_APP_PASSWORD are set, otherwise through Resend.
 * Returns { ok: true } or { ok: false, code: 'not_configured' | 'send_failed' }.
 */
export async function sendMail({ to, subject, html, text, replyTo }) {
  const gmailUser = process.env.GMAIL_USER, gmailPass = (process.env.GMAIL_APP_PASSWORD || '').replace(/\s/g, '');
  if (gmailUser && gmailPass) {
    try {
      const { default: nodemailer } = await import('nodemailer');
      const transport = nodemailer.createTransport({ host: 'smtp.gmail.com', port: 465, secure: true, auth: { user: gmailUser, pass: gmailPass }, connectionTimeout: 15000 });
      await transport.sendMail({ from: process.env.MAIL_FROM || `"${site.name}" <${gmailUser}>`, to, subject, html, text, ...(replyTo ? { replyTo } : {}) });
      return { ok: true };
    } catch (err) {
      console.error('[mail] Gmail did not accept the email:', err.code || '', err.message);
      return { ok: false, code: 'send_failed' };
    }
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) return { ok: false, code: 'not_configured' };
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.MAIL_FROM || `${site.name} <onboarding@resend.dev>`,
        to: [to],
        subject,
        html,
        text,
        ...(replyTo ? { reply_to: replyTo } : {}),
      }),
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) {
      console.error('[mail] Resend rejected the email:', res.status, (await res.text()).slice(0, 300));
      return { ok: false, code: 'send_failed' };
    }
    return { ok: true };
  } catch (err) {
    console.error('[mail] could not reach Resend:', err.message);
    return { ok: false, code: 'send_failed' };
  }
}
