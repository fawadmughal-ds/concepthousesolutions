/* Website chat assistant. Asks for a name and email first, then answers questions about the site. */
(() => {
  'use strict';
  const LEAD = 'chs-chat-lead', LOG = 'chs-chat-log';
  const read = (store, key) => { try { return JSON.parse(store.getItem(key)); } catch { return null; } };
  const write = (store, key, v) => { try { store.setItem(key, JSON.stringify(v)); } catch { /* storage blocked */ } };

  let lead = read(localStorage, LEAD);
  let log = read(sessionStorage, LOG) || [];
  let busy = false;

  const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  // Replies use a tiny safe subset: bold, bullet lines and links to our own pages or https sites.
  const format = (text) => esc(text)
    .replace(/\[([^\]]{1,120})\]\((\/[^\s)]{0,200}|https:\/\/[^\s)]{1,300})\)/g, (_, t, u) => `<a href="${u}"${u[0] === '/' ? '' : ' target="_blank" rel="noopener noreferrer"'}>${t}</a>`)
    .replace(/\*\*([^*\n]{1,200})\*\*/g, '<b>$1</b>')
    .replace(/^\s*[-•]\s+/gm, '• ')
    .replace(/\n/g, '<br>');

  const root = el('div', 'chat');
  root.innerHTML = `
    <button class="chat-fab" type="button" aria-expanded="false" aria-controls="chat-panel" aria-label="Open chat">
      <svg class="i-open" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H11l-4.6 3.7a.6.6 0 0 1-1-.47V16A2.5 2.5 0 0 1 4 13.5z"/><circle cx="8.5" cy="9.5" r="1.1"/><circle cx="12" cy="9.5" r="1.1"/><circle cx="15.5" cy="9.5" r="1.1"/></svg>
      <svg class="i-close" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
    </button>
    <section class="chat-panel" id="chat-panel" role="dialog" aria-label="Chat with Concept House Solutions" hidden>
      <header class="chat-head">
        <img src="/assets/logo-mark.webp" alt="" width="200" height="126">
        <div><b>Concept House Assistant</b><span><i></i>Answers from our website</span></div>
        <button class="chat-x" type="button" aria-label="Close chat"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
      </header>
      <form class="chat-lead" novalidate>
        <p class="chat-hello">Hello. Before we start, who are we talking to?</p>
        <label>Your name<input name="name" autocomplete="name" required maxlength="80"></label>
        <label>Email<input name="email" type="email" autocomplete="email" required maxlength="200"></label>
        <p class="chat-err" role="alert" hidden></p>
        <button class="btn btn-accent" type="submit">Start chat</button>
        <p class="chat-fine">We send these details to our team so someone can follow up with you.</p>
      </form>
      <div class="chat-body" hidden>
        <div class="chat-log" aria-live="polite"></div>
        <div class="chat-chips"></div>
        <form class="chat-send">
          <textarea name="q" rows="1" maxlength="1500" placeholder="Ask about our services…" aria-label="Your question"></textarea>
          <button type="submit" aria-label="Send"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12l15-7-5 15-3-6z"/></svg></button>
        </form>
      </div>
    </section>`;
  document.body.appendChild(root);

  const $ = (s) => root.querySelector(s);
  const fab = $('.chat-fab'), panel = $('.chat-panel'), leadForm = $('.chat-lead'), bodyEl = $('.chat-body');
  const logEl = $('.chat-log'), chips = $('.chat-chips'), sendForm = $('.chat-send'), input = sendForm.elements.q, errEl = $('.chat-err');

  const scroll = () => { logEl.scrollTop = logEl.scrollHeight; };
  const bubble = (role, text) => {
    const b = el('div', 'chat-msg ' + (role === 'user' ? 'me' : 'bot'), role === 'user' ? esc(text).replace(/\n/g, '<br>') : format(text));
    logEl.appendChild(b); scroll();
    return b;
  };
  const SUGGEST = ['What services do you offer?', 'Can you build an AI chatbot for us?', 'How do you price projects?', 'Do you have internships?'];
  const showChips = () => {
    chips.innerHTML = '';
    if (log.length) return;
    SUGGEST.forEach((q) => { const c = el('button', '', esc(q)); c.type = 'button'; c.addEventListener('click', () => ask(q)); chips.appendChild(c); });
  };

  const showChat = () => {
    leadForm.hidden = true; bodyEl.hidden = false;
    logEl.innerHTML = '';
    bubble('assistant', `Hi ${lead.name.split(' ')[0]}, I can answer questions about our services, solutions, industries, how we work and careers. What would you like to know?`);
    log.forEach((m) => bubble(m.role, m.content));
    showChips();
  };

  const open = (yes) => {
    panel.hidden = !yes;
    root.classList.toggle('is-open', yes);
    fab.setAttribute('aria-expanded', String(yes));
    fab.setAttribute('aria-label', yes ? 'Close chat' : 'Open chat');
    if (yes) setTimeout(() => (lead ? input : leadForm.elements.name).focus(), 60);
  };
  fab.addEventListener('click', () => open(panel.hidden));
  $('.chat-x').addEventListener('click', () => { open(false); fab.focus(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden) { open(false); fab.focus(); } });

  leadForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = leadForm.elements.name.value.trim(), email = leadForm.elements.email.value.trim();
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      errEl.textContent = 'Please enter your name and a valid email address.'; errEl.hidden = false;
      return;
    }
    errEl.hidden = true;
    const btn = leadForm.querySelector('button');
    btn.disabled = true; btn.textContent = 'Starting…';
    try {
      await fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, email, page: location.pathname }) });
    } catch { /* the chat still opens if this fails */ }
    lead = { name, email };
    write(localStorage, LEAD, lead);
    showChat();
    input.focus();
  });

  async function ask(question) {
    const q = question.trim();
    if (!q || busy) return;
    busy = true;
    chips.innerHTML = '';
    input.value = ''; input.style.height = '';
    bubble('user', q);
    log.push({ role: 'user', content: q });
    const wait = el('div', 'chat-msg bot typing', '<i></i><i></i><i></i>');
    logEl.appendChild(wait); scroll();
    let reply;
    try {
      const res = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: lead.name.split(' ')[0], messages: log }) });
      const data = await res.json();
      reply = data.ok ? data.reply : (data.error || 'Something went wrong. Please try again.');
      if (data.ok) log.push({ role: 'assistant', content: reply }); else log.pop();
    } catch {
      reply = 'I could not reach the server. Please check your connection and try again.';
      log.pop();
    }
    wait.remove();
    bubble('assistant', reply);
    write(sessionStorage, LOG, log.slice(-16));
    busy = false;
  }

  sendForm.addEventListener('submit', (e) => { e.preventDefault(); ask(input.value); });
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); ask(input.value); } });
  input.addEventListener('input', () => { input.style.height = ''; input.style.height = Math.min(input.scrollHeight, 110) + 'px'; });

  if (lead && lead.name) showChat();
})();
