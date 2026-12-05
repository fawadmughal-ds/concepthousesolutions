(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Mobile menu
  const menuBtn = $('.menu-btn');
  const navEl = $('#site-nav');
  if (menuBtn && navEl) {
    menuBtn.addEventListener('click', () => {
      const open = menuBtn.getAttribute('aria-expanded') !== 'true';
      menuBtn.setAttribute('aria-expanded', open);
      navEl.classList.toggle('is-open', open);
      document.body.classList.toggle('nav-open', open);
    });
  }

  // Header dropdowns (Services, Solutions, Industries, Company): one open at a time
  const megas = $$('.has-mega');
  const setMega = (wrap, open) => {
    wrap.classList.toggle('is-open', open);
    $('.mega-btn', wrap).setAttribute('aria-expanded', open);
  };
  megas.forEach((wrap) => {
    $('.mega-btn', wrap).addEventListener('click', (e) => {
      e.stopPropagation();
      const open = !wrap.classList.contains('is-open');
      megas.forEach((w) => setMega(w, w === wrap && open));
    });
    // a link to a section on the page we are already on: close the menus so the section is visible
    $$('a', wrap).forEach((link) => link.addEventListener('click', () => {
      megas.forEach((w) => setMega(w, false));
      if (menuBtn && navEl && navEl.classList.contains('is-open')) menuBtn.click();
    }));
  });
  document.addEventListener('click', (e) => { megas.forEach((w) => { if (!w.contains(e.target)) setMega(w, false); }); });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    megas.forEach((w) => { if (w.classList.contains('is-open')) { setMega(w, false); $('.mega-btn', w).focus(); } });
  });

  // Scroll reveal. Each element gets a direction and a stagger index, so a section
  // stages itself: heading first, then its content, one beat apart.
  const reveals = $$('[data-reveal]');
  reveals.forEach((el) => {
    if (!el.dataset.reveal) {
      const col = el.closest('.two-col > *');
      if (el.matches('.sheet-head')) el.dataset.reveal = 'head';
      else if (col) el.dataset.reveal = col === col.parentElement.firstElementChild ? 'left' : 'right';
      else if (el.matches('.sol, .timeline li')) el.dataset.reveal = [...el.parentElement.children].indexOf(el) % 2 ? 'right' : 'left';
      else if (el.matches('.card, .ind-grid li, .steps li')) el.dataset.reveal = 'pop';
      else el.dataset.reveal = 'up';
    }
    const sibs = [...el.parentElement.children].filter((c) => c.hasAttribute('data-reveal'));
    el.style.setProperty('--i', sibs.indexOf(el) % 4);
  });
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -10% 0px' });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-in'));
  }

  // Hero figures count up, easing out, then land with a small squash
  const noMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!noMotion) {
    $$('.facts dt').forEach((dt, n) => {
      const end = parseInt(dt.textContent, 10);
      if (!end) return;
      const t0 = performance.now() + 700 + n * 120;
      dt.textContent = '0';
      const tick = (t) => {
        const k = Math.min(Math.max((t - t0) / 1100, 0), 1);
        dt.textContent = Math.round(end * (1 - Math.pow(1 - k, 4)));
        if (k < 1) requestAnimationFrame(tick);
        else dt.classList.add('landed');
      };
      requestAnimationFrame(tick);
    });
  }

  // Practice explorer (home): tabs switch the panel and light up the matching layer
  const explorer = $('.explorer');
  if (explorer) {
    const tabs = $$('[role=tab]', explorer);
    const select = (level) => {
      tabs.forEach((t) => { const on = t.dataset.level === level; t.classList.toggle('is-active', on); t.setAttribute('aria-selected', on); });
      $$('.ex-panel', explorer).forEach((p) => p.classList.toggle('is-active', p.id === 'panel-' + level));
      $$('.slab', explorer).forEach((sl) => sl.classList.toggle('is-active', sl.dataset.level === level));
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(t.dataset.level));
      t.addEventListener('keydown', (e) => {
        const d = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
        if (!d) return;
        e.preventDefault();
        const n = tabs[(i + d + tabs.length) % tabs.length];
        n.focus(); select(n.dataset.level);
      });
    });
    $$('.slab', explorer).forEach((sl) => sl.addEventListener('mouseenter', () => select(sl.dataset.level)));
  }

  // Header shadow once the page scrolls
  const hdr = $('.site-header');
  const onScroll = () => hdr && hdr.classList.toggle('is-stuck', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Service catalogue search and filter
  const search = $('#svc-search');
  if (search) {
    const groups = $$('.cat-group');
    const buttons = $$('.filters button');
    const count = $('#svc-count');
    const empty = $('#svc-empty');
    let level = 'all';
    const apply = () => {
      const q = search.value.trim().toLowerCase();
      let total = 0;
      groups.forEach((g) => {
        let shown = 0;
        const levelOk = level === 'all' || g.dataset.level === level;
        $$('li', g).forEach((li) => {
          const ok = levelOk && (!q || li.dataset.text.includes(q));
          li.hidden = !ok;
          if (ok) shown++;
        });
        g.hidden = shown === 0;
        total += shown;
      });
      count.textContent = total;
      empty.hidden = total !== 0;
    };
    search.addEventListener('input', apply);
    buttons.forEach((b) => b.addEventListener('click', () => {
      level = b.dataset.filter;
      buttons.forEach((x) => x.classList.toggle('is-on', x === b));
      apply();
    }));
  }

  // Contact form: preselect interest from ?interest=
  const interest = $('#interest');
  if (interest) {
    const want = new URLSearchParams(location.search).get('interest');
    if (want && $$('option', interest).some((o) => o.value === want)) interest.value = want;
  }

  // Forms are emailed to the team by the server. If that is not available,
  // they fall back to composing an email in the visitor's own mail app.
  $$('form[data-mailto]').forEach((form) => {
    const btn = $('button[type="submit"]', form);
    const label = btn.textContent;
    const status = document.createElement('p');
    status.className = 'form-status'; status.setAttribute('role', 'status'); status.hidden = true;
    form.appendChild(status);
    const say = (text, kind) => { status.textContent = text; status.dataset.kind = kind; status.hidden = false; };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (btn.disabled) return;
      const fields = {}, lines = [];
      $$('input, select, textarea', form).forEach((f) => {
        const v = f.tagName === 'SELECT' ? f.options[f.selectedIndex].text : f.value.trim();
        if (v) { fields[f.name] = v; lines.push(`${f.name}: ${v}`); }
      });
      const name = fields.Name || '';
      const mailApp = () => {
        const subject = `${form.dataset.subject}${name ? ' from ' + name : ''}`;
        location.href = `mailto:${form.dataset.mailto}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
        say('We opened a prepared email in your mail app. Press send there to reach us.', 'info');
      };
      btn.disabled = true; btn.textContent = 'Sending…';
      try {
        const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ form: form.dataset.form, fields }) });
        const data = await res.json().catch(() => ({}));
        if (res.ok && data.ok) {
          form.reset();
          say(`Thank you${name ? ', ' + name.split(' ')[0] : ''}. Your message is with our team and we will reply by email.`, 'ok');
        } else if (res.status === 400 || res.status === 429) {
          say(data.error || 'Please check the form and try again.', 'err');
        } else {
          mailApp();
        }
      } catch {
        mailApp();
      }
      btn.disabled = false; btn.textContent = label;
    });
  });

  /* ---------- Pointer-driven effects (desktop pointers only, motion allowed) ---------- */
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

  // Scroll progress bar
  const bar = document.createElement('div');
  bar.className = 'progress';
  document.body.append(bar);
  const prog = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  };
  addEventListener('scroll', prog, { passive: true });
  prog();

  if (fine && !reduce) {
    // Spotlight: sections and cards light up under the cursor
    const GLOW = '.card, .sol, .ind-grid a, .svc-list a, .ex-view, .models li, .faq details, .timeline li, .who li, .cta-in, .form';
    document.addEventListener('pointermove', (e) => {
      const t = e.target instanceof Element ? e.target : null;
      if (!t) return;
      const sec = t.closest('.section, .hero, .page-hero');
      if (sec) {
        const r = sec.getBoundingClientRect();
        sec.style.setProperty('--sx', `${e.clientX - r.left}px`);
        sec.style.setProperty('--sy', `${e.clientY - r.top}px`);
      }
      const el = t.closest(GLOW);
      if (el) {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${e.clientX - r.left}px`);
        el.style.setProperty('--my', `${e.clientY - r.top}px`);
      }
    }, { passive: true });

    // Trailing cursor ring
    const ring = document.createElement('div');
    ring.className = 'cursor';
    document.body.append(ring);
    let cx = innerWidth / 2, cy = innerHeight / 2, tx = cx, ty = cy, shown = false;
    document.addEventListener('pointermove', (e) => {
      tx = e.clientX; ty = e.clientY;
      if (!shown) { shown = true; cx = tx; cy = ty; ring.classList.add('is-on'); }
      const t = e.target instanceof Element ? e.target : null;
      ring.classList.toggle('is-link', !!(t && t.closest('a, button, summary, input, select, textarea')));
    }, { passive: true });
    document.addEventListener('pointerleave', () => { shown = false; ring.classList.remove('is-on'); });
    // The ring lags behind the pointer and stretches along its direction of travel
    const follow = () => {
      const dx = tx - cx, dy = ty - cy;
      cx += dx * 0.18; cy += dy * 0.18;
      const v = Math.min(Math.hypot(dx, dy) / 140, 0.45);
      ring.style.transform = `translate(${cx}px, ${cy}px) rotate(${Math.atan2(dy, dx)}rad) scale(${1 + v}, ${1 - v * 0.6})`;
      requestAnimationFrame(follow);
    };
    follow();

    // Hero: floating cards drift against the cursor
    const hero = $('.hero');
    const mock = $('.mock');
    if (hero && mock) {
      hero.addEventListener('pointermove', (e) => {
        const r = hero.getBoundingClientRect();
        mock.style.setProperty('--px', ((e.clientX - r.left) / r.width - 0.5) * 2);
        mock.style.setProperty('--py', ((e.clientY - r.top) / r.height - 0.5) * 2);
      }, { passive: true });
    }

    // Magnetic primary buttons
    $$('.btn-accent').forEach((b) => {
      b.addEventListener('pointermove', (e) => {
        const r = b.getBoundingClientRect();
        b.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.18}px ${(e.clientY - r.top - r.height / 2) * 0.3}px`;
      });
      b.addEventListener('pointerleave', () => { b.style.translate = ''; });
    });
  }

  // Hero network: drifting nodes that link to each other and to the cursor
  const cv = $('.net');
  if (cv && !reduce) {
    const ctx = cv.getContext('2d');
    const host = cv.parentElement;
    let w = 0, h = 0, pts = [], running = false, raf = 0;
    const mouse = { x: -999, y: -999 };
    const size = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = host.clientWidth; h = host.clientHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.min(80, Math.round((w * h) / 17000));
      pts = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35, r: Math.random() * 1.6 + 1 }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
      }
      for (let a = 0; a < pts.length; a++) {
        const p = pts[a];
        for (let b = a + 1; b < pts.length; b++) {
          const q = pts[b];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 130) {
            ctx.strokeStyle = `rgba(106, 85, 152, ${0.16 * (1 - d / 130)})`;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
        const dm = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (dm < 200) {
          ctx.strokeStyle = `rgba(79, 181, 136, ${0.5 * (1 - dm / 200)})`;
          ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
          p.x += (mouse.x - p.x) * 0.004; p.y += (mouse.y - p.y) * 0.004;
        }
        ctx.fillStyle = dm < 200 ? 'rgba(79, 181, 136, 0.9)' : 'rgba(106, 85, 152, 0.45)';
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      }
      if (running) raf = requestAnimationFrame(draw);
    };
    host.addEventListener('pointermove', (e) => {
      const r = host.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    }, { passive: true });
    host.addEventListener('pointerleave', () => { mouse.x = mouse.y = -999; });
    addEventListener('resize', size);
    size();
    new IntersectionObserver(([en]) => {
      running = en.isIntersecting;
      cancelAnimationFrame(raf);
      if (running) draw();
    }).observe(host);
  }

  /* ---------- Hero centrepiece ----------
     The logo is held as a crisp 3D object, then breaks into particles that spin
     and re-form as symbols for four practices, and finally return to the logo. */
  const morph = $('.morph');
  if (morph && !reduce) {
    const cvm = $('canvas', morph);
    const c2 = cvm.getContext('2d');
    const stackEl = $('.logo3d', morph);
    const cap = $('.morph-cap', morph);
    const capText = $('span', cap);
    const dots = $$('.morph-dots i', morph);
    const states = JSON.parse(morph.dataset.states);
    const src = new Image();
    src.onload = () => {
      const N = innerWidth < 700 ? 1800 : 3600;
      const G = 200;
      const off = document.createElement('canvas');
      off.width = off.height = G;
      const o = off.getContext('2d', { willReadFrequently: true });
      const palette = (k) => (k < 0.5
        ? [106 + (154 - 106) * k * 2, 85 + (136 - 85) * k * 2, 152 + (194 - 152) * k * 2]
        : [154 + (79 - 154) * (k - 0.5) * 2, 136 + (181 - 136) * (k - 0.5) * 2, 194 + (136 - 194) * (k - 0.5) * 2]);
      const sample = (draw, ownColour) => {
        o.clearRect(0, 0, G, G);
        o.save(); o.strokeStyle = o.fillStyle = '#000'; o.lineCap = o.lineJoin = 'round';
        draw(o); o.restore();
        const d = o.getImageData(0, 0, G, G).data;
        const pix = [];
        for (let k = 0; k < G * G; k++) if (d[k * 4 + 3] > 110) pix.push(k);
        const P = new Float32Array(N * 3), C = new Float32Array(N * 3), S = new Array(N);
        for (let n = 0; n < N; n++) {
          const k = pix[(Math.random() * pix.length) | 0];
          const x = k % G, y = (k / G) | 0;
          P[n * 3] = (x - G / 2 + Math.random() - 0.5) / G;
          P[n * 3 + 1] = (y - G / 2 + Math.random() - 0.5) / G;
          P[n * 3 + 2] = (Math.random() - 0.5) * 0.1;
          const col = ownColour ? [d[k * 4], d[k * 4 + 1], d[k * 4 + 2]] : palette(x / G);
          C[n * 3] = col[0]; C[n * 3 + 1] = col[1]; C[n * 3 + 2] = col[2];
          S[n] = `rgb(${col[0] | 0},${col[1] | 0},${col[2] | 0})`;
        }
        return { P, C, S };
      };
      const line = (g, w, pts) => { g.lineWidth = w; g.beginPath(); pts.forEach(([x, y], k) => (k ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); };
      const shapes = [
        // 0: the logo itself
        sample((g) => { const h = G * src.height / src.width; g.drawImage(src, 0, (G - h) / 2, G, h); }, true),
        // 1: neural network (Data, AI & Automation)
        sample((g) => {
          const layers = [[40, [55, 100, 145]], [100, [35, 78, 122, 165]], [160, [55, 100, 145]]];
          for (let l = 0; l < 2; l++) layers[l][1].forEach((y1) => layers[l + 1][1].forEach((y2) => line(g, 3.2, [[layers[l][0], y1], [layers[l + 1][0], y2]])));
          layers.forEach(([x, ys]) => ys.forEach((y) => { g.beginPath(); g.arc(x, y, 12, 0, 6.283); g.fill(); }));
        }),
        // 2: code brackets (Software & Product Engineering)
        sample((g) => { line(g, 15, [[72, 55], [24, 100], [72, 145]]); line(g, 15, [[128, 55], [176, 100], [128, 145]]); line(g, 13, [[113, 42], [87, 158]]); }),
        // 3: cloud with an upload arrow (Cloud & Infrastructure)
        sample((g) => {
          g.lineWidth = 11; g.beginPath();
          g.moveTo(58, 150); g.arc(58, 118, 32, Math.PI / 2, Math.PI * 1.42); g.arc(100, 88, 44, Math.PI * 1.1, Math.PI * 1.9); g.arc(146, 118, 32, Math.PI * 1.55, Math.PI / 2); g.closePath(); g.stroke();
          line(g, 10, [[100, 138], [100, 100]]); line(g, 10, [[84, 114], [100, 98], [116, 114]]);
        }),
        // 4: shield with a tick (Cybersecurity & Compliance)
        sample((g) => {
          g.lineWidth = 12; g.beginPath();
          g.moveTo(100, 24); g.lineTo(166, 50); g.lineTo(166, 104); g.bezierCurveTo(166, 146, 130, 170, 100, 180); g.bezierCurveTo(70, 170, 34, 146, 34, 104); g.lineTo(34, 50); g.closePath(); g.stroke();
          line(g, 14, [[72, 102], [94, 124], [132, 80]]);
        }),
      ];
      // A loose cloud of the logo's own particles: the starting point of the intro
      const cloud = { P: new Float32Array(N * 3), C: shapes[0].C, S: shapes[0].S };
      for (let n = 0; n < N; n++) {
        const th = Math.random() * 6.283, ph = Math.acos(2 * Math.random() - 1), rad = 0.18 + Math.random() * 0.3;
        cloud.P[n * 3] = Math.sin(ph) * Math.cos(th) * rad; cloud.P[n * 3 + 1] = Math.sin(ph) * Math.sin(th) * rad; cloud.P[n * 3 + 2] = Math.cos(ph) * rad;
      }
      shapes.push(cloud);
      const CYCLE = shapes.length - 1;
      const floor = $('.floor', morph);
      const D = new Float32Array(N), R = new Float32Array(N * 3);
      for (let n = 0; n < N; n++) {
        D[n] = Math.random() * 0.3;
        const th = Math.random() * 6.283, ph = Math.acos(2 * Math.random() - 1), mag = 0.1 + Math.random() * 0.22;
        R[n * 3] = Math.sin(ph) * Math.cos(th) * mag; R[n * 3 + 1] = Math.sin(ph) * Math.sin(th) * mag; R[n * 3 + 2] = Math.cos(ph) * mag;
      }
      let size = 0, dpr = 1;
      const fit = () => {
        dpr = Math.min(devicePixelRatio || 1, 2);
        size = morph.clientWidth;
        cvm.width = cvm.height = size * dpr;
        c2.setTransform(dpr, 0, 0, dpr, 0, 0);
      };
      fit();
      addEventListener('resize', fit);
      let mx = 0, my = 0, smx = 0, smy = 0;
      const heroEl = morph.closest('.hero') || morph;
      heroEl.addEventListener('pointermove', (e) => {
        const r = heroEl.getBoundingClientRect();
        mx = ((e.clientX - r.left) / r.width - 0.5) * 2;
        my = ((e.clientY - r.top) / r.height - 0.5) * 2;
      }, { passive: true });
      heroEl.addEventListener('pointerleave', () => { mx = my = 0; });

      const HOLD = 2600, HOLD_LOGO = 5200, MOVE = 2600;
      let a = CYCLE, b = 0, moving = true, t0 = performance.now() + 500, swapped = true, live = true, rafm = 0, logoAt = -1e9;
      const backOut = (t) => 1 + 2.7 * Math.pow(t - 1, 3) + 1.7 * Math.pow(t - 1, 2);
      const io2 = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
      const c2k = 1.70158 * 1.15;
      const back = (t) => (t < 0.5
        ? (Math.pow(2 * t, 2) * ((c2k + 1) * 2 * t - c2k)) / 2
        : (Math.pow(2 * t - 2, 2) * ((c2k + 1) * (t * 2 - 2) + c2k) + 2) / 2);
      const setState = (k) => {
        capText.textContent = states[k].label;
        cap.href = states[k].href;
        cap.classList.remove('swap'); void cap.offsetWidth; cap.classList.add('swap');
        dots.forEach((d, n) => d.classList.toggle('on', n === k));
      };
      dots[0].classList.add('on');

      const frame = (now) => {
        let p = 0;
        const el = now - t0;
        if (!moving && el > (a === 0 ? HOLD_LOGO : HOLD)) { moving = true; swapped = false; b = (a + 1) % CYCLE; t0 = now; }
        if (moving) {
          p = Math.min(Math.max((now - t0) / MOVE, 0), 1);
          if (!swapped && p > 0.45) { swapped = true; setState(b); }
          if (p >= 1) { moving = false; a = b; t0 = now; p = 0; if (a === 0) logoAt = now; }
        }
        smx += (mx - smx) * 0.06; smy += (my - smy) * 0.06;
        const sway = Math.sin(now / 2400) * 0.13;
        const ay = sway + smx * 0.22;
        const ax = Math.sin(now / 3100) * 0.05 - smy * 0.14;
        // crisp logo is shown while the logo state is held, particles the rest of the time
        let logoO = 0;
        if (!moving && a === 0) logoO = 1;
        else if (moving && a === 0) logoO = 1 - io2(Math.min(p / 0.16, 1));
        else if (moving && b === 0) logoO = io2(Math.max((p - 0.84) / 0.16, 0));
        stackEl.style.opacity = logoO;
        // The rendered logo only floats and leans a little: its depth is already in the artwork
        const bob = Math.sin(now / 1500) * 7;
        stackEl.style.transform = `translateY(${bob}px) rotateX(${-ax}rad) rotateY(${ay}rad)`;
        floor.style.setProperty('--shadow-o', logoO);
        floor.style.setProperty('--shadow-s', 1 - bob / 90);

        c2.clearRect(0, 0, size, size);
        const cx = size / 2, cy = size * 0.47 + Math.sin(now / 1500) * 7, W = size * 0.88, F = size * 1.7;
        // orbit lines with a travelling satellite
        for (let k = 0; k < 2; k++) {
          const rx = size * (0.47 - k * 0.05), ry = size * (0.15 + k * 0.05), tilt = (k ? 0.5 : -0.35) + smx * 0.08;
          c2.strokeStyle = k ? 'rgba(127, 220, 156, 0.45)' : 'rgba(142, 123, 176, 0.35)';
          c2.lineWidth = 1;
          c2.beginPath(); c2.ellipse(cx, cy, rx, ry, tilt, 0, 6.283); c2.stroke();
          const ang = now / (k ? 2100 : 3000) + k * 2;
          const ex = Math.cos(ang) * rx, ey = Math.sin(ang) * ry;
          c2.fillStyle = k ? '#4fb588' : '#8e7bb0';
          c2.beginPath(); c2.arc(cx + ex * Math.cos(tilt) - ey * Math.sin(tilt), cy + ex * Math.sin(tilt) + ey * Math.cos(tilt), 4, 0, 6.283); c2.fill();
        }
        if (logoO < 1) {
          const A = shapes[a], B = shapes[moving ? b : a];
          const sy_ = Math.sin(ay), cy_ = Math.cos(ay), sx_ = Math.sin(ax), cx_ = Math.cos(ax);
          const pa = 1 - logoO;
          for (let n = 0; n < N; n++) {
            const j = n * 3;
            let x, y, z;
            if (moving) {
              // One sweep from left to right: each particle eases out, arcs gently and eases in
              const tt = Math.min(Math.max(p * 1.5 - (A.P[j] + 0.5) * 0.36 - D[n] * 0.45, 0), 1);
              const e = tt * tt * tt * (tt * (tt * 6 - 15) + 10), arc = Math.sin(e * Math.PI), ph = D[n] * 21;
              x = A.P[j] + (B.P[j] - A.P[j]) * e;
              y = A.P[j + 1] + (B.P[j + 1] - A.P[j + 1]) * e - arc * (0.05 + 0.05 * Math.sin(ph));
              z = A.P[j + 2] + (B.P[j + 2] - A.P[j + 2]) * e + arc * 0.22 * Math.cos(ph);
              const ce = Math.min(Math.max(e, 0), 1);
              c2.fillStyle = `rgb(${(A.C[j] + (B.C[j] - A.C[j]) * ce) | 0},${(A.C[j + 1] + (B.C[j + 1] - A.C[j + 1]) * ce) | 0},${(A.C[j + 2] + (B.C[j + 2] - A.C[j + 2]) * ce) | 0})`;
            } else {
              x = A.P[j]; y = A.P[j + 1]; z = A.P[j + 2];
              c2.fillStyle = A.S[n];
            }
            const x1 = x * cy_ + z * sy_, z1 = -x * sy_ + z * cy_;
            const y1 = y * cx_ - z1 * sx_, z2 = y * sx_ + z1 * cx_;
            const sc = Math.min(F / (F + z2 * W), 1.35);
            const r = (size / 190) * sc * sc;
            c2.globalAlpha = pa * Math.min(Math.max(0.5 + (0.5 - z2) * 0.9, 0.45), 1);
            c2.fillRect(cx + x1 * W * sc - r / 2, cy + y1 * W * sc - r / 2, r, r);
          }
          c2.globalAlpha = 1;
        }
        if (live) rafm = requestAnimationFrame(frame);
      };
      new IntersectionObserver(([en]) => {
        live = en.isIntersecting;
        cancelAnimationFrame(rafm);
        if (live) rafm = requestAnimationFrame(frame);
      }).observe(morph);
    };
    src.src = morph.dataset.logo;
  }
})();
