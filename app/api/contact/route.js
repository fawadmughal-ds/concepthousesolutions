import { emailHtml, emailText, sendMail, mailTo, mailToCareers } from '@/lib/mail.mjs';
import { allow, clean, oneLine, isEmail, readJson, fail } from '@/lib/guard.mjs';

// The two forms on the site. The destination is decided here, never by the browser.
const FORMS = {
  enquiry: { kicker: 'Project enquiry', title: (n) => `New project enquiry from ${n}`, intro: 'Someone filled in the project brief on the contact page.', long: 'Brief', longLabel: 'What they need', to: mailTo },
  application: { kicker: 'Careers', title: (n) => `New application from ${n}`, intro: 'Someone applied through the careers page.', long: 'About', longLabel: 'About the applicant', to: mailToCareers },
};

export async function POST(request) {
  if (!allow(request, 'contact', 5, 10 * 60 * 1000)) return fail(429, 'Too many messages. Please try again in a few minutes.');
  const body = await readJson(request);
  const form = body && FORMS[body.form];
  if (!form || !body.fields || typeof body.fields !== 'object') return fail(400, 'Invalid form.');

  const entries = Object.entries(body.fields).slice(0, 16).map(([k, v]) => [oneLine(k, 40), clean(v, 4000)]);
  const get = (k) => (entries.find(([name]) => name === k) || [])[1] || '';
  const name = oneLine(get('Name'), 80), email = oneLine(get('Email'), 200);
  if (!name || !isEmail(email)) return fail(400, 'Please enter your name and a valid email address.');
  if (!get(form.long)) return fail(400, 'Please fill in the message.');

  const rows = entries.filter(([k, v]) => k && v && k !== form.long);
  const content = {
    kicker: form.kicker,
    title: form.title(name),
    intro: form.intro,
    rows,
    message: { label: form.longLabel, text: get(form.long) },
    replyTo: { name, email },
  };
  const sent = await sendMail({ to: form.to(), subject: content.title, html: emailHtml(content), text: emailText(content), replyTo: email });
  if (!sent.ok) return fail(sent.code === 'not_configured' ? 503 : 502, sent.code);
  return Response.json({ ok: true });
}
