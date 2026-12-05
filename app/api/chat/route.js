import Anthropic from '@anthropic-ai/sdk';
import { systemPrompt, searchAnswer } from '@/lib/knowledge.mjs';
import { allow, clean, oneLine, readJson, fail } from '@/lib/guard.mjs';

const MODEL = process.env.CHAT_MODEL || 'claude-opus-5-5';
// These models can hand a declined request to a fallback model inside the same call.
const HAS_FALLBACK = /^claude-(opus-5|sonnet-5-5|fable-5-[12])/.test(MODEL);

let client;

export async function POST(request) {
  if (!allow(request, 'chat', 20, 10 * 60 * 1000)) return fail(429, 'You are sending messages quickly. Please wait a few minutes.');
  const body = await readJson(request);
  if (!body || !Array.isArray(body.messages)) return fail(400, 'Invalid request.');

  // Keep the recent turns only, and make sure the conversation starts with the visitor.
  let messages = body.messages
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .map((m) => ({ role: m.role, content: clean(m.content, m.role === 'user' ? 1500 : 4000) }))
    .filter((m) => m.content)
    .slice(-16);
  while (messages.length && messages[0].role !== 'user') messages.shift();
  const last = messages[messages.length - 1];
  if (!last || last.role !== 'user') return fail(400, 'Please type a question.');

  const name = oneLine(body.name, 60).replace(/[^\p{L}\p{M} .'-]/gu, '');
  const system = [{ type: 'text', text: systemPrompt, cache_control: { type: 'ephemeral' } }];
  if (name) system.push({ type: 'text', text: `The visitor gave their first name as: ${name}.` });

  try {
    client ??= new Anthropic({ maxRetries: 1 });
    const params = { model: MODEL, max_tokens: 16000, output_config: { effort: 'low' }, system, messages };
    const response = HAS_FALLBACK
      ? await client.beta.messages.create({ ...params, betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' }, { timeout: 60_000 })
      : await client.messages.create(params, { timeout: 60_000 });

    if (response.stop_reason === 'refusal') {
      return Response.json({ ok: true, reply: 'I cannot help with that one. I can answer questions about our services, solutions, how we work and careers, or you can reach the team on the [contact page](/contact).' });
    }
    const reply = response.content.filter((b) => b.type === 'text').map((b) => b.text).join('').trim();
    return Response.json({ ok: true, reply: reply || searchAnswer(last.content) });
  } catch (error) {
    if (error instanceof Anthropic.RateLimitError) return fail(429, 'The assistant is busy right now. Please try again in a moment.');
    if (error instanceof Anthropic.APIError && error.status && error.status !== 401 && error.status !== 403) {
      console.error('[chat] Claude API error', error.status, error.message);
      return fail(502, 'The assistant could not answer just now. Please try again.');
    }
    // No working credentials (key missing or rejected): answer from a keyword search of the site instead.
    if (!(error instanceof Anthropic.APIError)) console.warn('[chat] AI not available, using site search:', error.message);
    return Response.json({ ok: true, reply: searchAnswer(last.content), mode: 'search' });
  }
}
