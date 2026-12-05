import { emailHtml, emailText, sendMail, mailTo } from '@/lib/mail.mjs';
import { allow, oneLine, isEmail, readJson, fail } from '@/lib/guard.mjs';

// A visitor gave their name and email to start a chat: tell the team.
export async function POST(request) {
  if (!allow(request, 'lead', 4, 10 * 60 * 1000)) return fail(429, 'Too many requests.');
  const body = await readJson(request, 4000);
  if (!body) return fail(400, 'Invalid request.');
  const name = oneLine(body.name, 80), email = oneLine(body.email, 200);
  if (!name || !isEmail(email)) return fail(400, 'Please enter your name and a valid email address.');
  const page = oneLine(body.page, 200).replace(/[^\w\-/#?=&.]/g, '');

  const content = {
    kicker: 'Website chat',
    title: `${name} started a chat`,
    intro: 'A visitor left their details in the website chat assistant.',
    rows: [['Name', name], ['Email', email], ['Page', page], ['Time', new Date().toUTCString()]],
    replyTo: { name, email },
  };
  const sent = await sendMail({ to: mailTo(), subject: `New chat lead: ${name}`, html: emailHtml(content), text: emailText(content), replyTo: email });
  // The chat opens either way; the visitor should not be blocked by our mail setup.
  return Response.json({ ok: true, emailed: sent.ok });
}
