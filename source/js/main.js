import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';
gsap.registerPlugin(ScrollTrigger, Flip);
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
const small = matchMedia('(max-width:960px)');

/* header */
const top = $('.top'), nav = $('#nav'), menu = $('.menu'); let last = 0;
const shut = () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); };
addEventListener('scroll', () => { const y = scrollY; top.classList.toggle('solid', y > 60); if (!nav.classList.contains('open')) top.classList.toggle('away', y > last + 4 && y > 500); if (Math.abs(y - last) > 4) last = y; $('.float')?.classList.toggle('in', y > innerHeight * 0.8 && y < document.body.scrollHeight - innerHeight * 1.9); }, { passive: true });
menu.onclick = () => { const o = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', o); if (o) top.classList.add('solid'); };
nav.onclick = (e) => e.target.closest('a') && shut();
addEventListener('keydown', (e) => e.key === 'Escape' && shut());
document.addEventListener('click', (e) => { const a = e.target.closest('a[href*="#"]'); if (!a) return; const u = new URL(a.href); if (u.pathname !== location.pathname || !u.hash) return; const t = $(u.hash); if (!t) return; e.preventDefault(); t.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }); history.replaceState(null, '', u.hash); });

/* background: nodes wake up and connect around the pointer */
(() => {
  if (calm || !fine) return; const c = $('#nodes'), g = c.getContext('2d'); let w, h, d, raf = 0, mx = -999, my = -999, ax = -999, ay = -999, heat = 0; const G = 46, R = 190;
  const fit = () => { d = Math.min(devicePixelRatio, 2); w = innerWidth; h = innerHeight; c.width = w * d; c.height = h * d; g.setTransform(d, 0, 0, d, 0, 0); };
  const draw = () => { raf = 0; ax += (mx - ax) * 0.16; ay += (my - ay) * 0.16; heat *= 0.975; g.clearRect(0, 0, w, h); const P = [];
    for (let x = Math.floor((ax - R) / G) * G; x < ax + R; x += G) for (let y = Math.floor((ay - R) / G) * G; y < ay + R; y += G) { const q = 1 - Math.hypot(x - ax, y - ay) / R; if (q > 0) P.push([x + (ax - x) * q * 0.14, y + (ay - y) * q * 0.14, q * heat]); }
    g.lineWidth = 2; for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) { const a = P[i], b = P[j], l = Math.hypot(a[0] - b[0], a[1] - b[1]); if (l < G * 1.5 && (i * 7 + j * 3) % 4 < 2) { g.globalAlpha = Math.min(a[2], b[2]) * 0.5; g.strokeStyle = '#0b6a44'; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); } }
    g.strokeStyle = '#b0652a'; for (const p of P) { g.globalAlpha = p[2] * 0.8; g.beginPath(); g.arc(p[0], p[1], 2 + p[2] * 3, 0, 7); g.stroke(); } g.globalAlpha = 1; if (heat > 0.02) raf = requestAnimationFrame(draw); };
  addEventListener('pointermove', (e) => { if (ax < -900) { ax = e.clientX; ay = e.clientY; } mx = e.clientX; my = e.clientY; heat = Math.min(1, heat + 0.12); raf ||= requestAnimationFrame(draw); }, { passive: true }); addEventListener('resize', fit); fit();
})();

/* magnetic buttons */
if (fine && !calm) $$('.btn').forEach((b) => { b.addEventListener('pointermove', (e) => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.14}px,${(e.clientY - r.top - r.height / 2) * 0.24}px)`; }); b.addEventListener('pointerleave', () => (b.style.transform = '')); });

/* 3D board: assembles once, then scroll opens it layer by layer */
const host = $('#board');
if (host) {
  const b = window.createBoard?.(host); window.__board = b;
  const still = () => { const i = new Image(); i.src = 'assets/img/board.webp'; i.alt = ''; host.append(i); };
  if (!b) still();
  else {
    const s = b.state; const place = () => { const a = innerWidth / innerHeight; if (small.matches) { const acts = $('.acts'), H = innerHeight, below = (e) => (e && !e.classList.contains('hero') ? e.offsetTop + below(e.offsetParent) : 0), from = below(acts) + acts.offsetHeight + 4, room = Math.max(0, H - from), fit = Math.min(0.8, ((room / H) * 6.93) / 5.5, (6.93 * a) / 7.5); s.hx = 0.1; s.hs = fit < 0.24 ? 0.001 : fit; s.hy = ((H / 2 - (from + room / 2)) / H) * 8.3 - 0.24; if (a > 1.35) { s.hx = a * 1.85; s.hy = -0.15; s.hs = Math.min(0.8, a * 0.32); } s.sx = 0; s.sy = 1.5; s.ss = Math.min(0.56, a * 0.8); } else { s.hx = Math.min(3.05, a * 1.64); s.hy = -0.1; s.hs = Math.min(0.82, a * 0.42); s.sx = Math.min(2.3, a * 1.2); s.sy = 0; s.ss = Math.min(0.72, a * 0.4); } };
    let k = 0; const mix = () => { place(); s.x = s.hx + (s.sx - s.hx) * k; s.y = s.hy + (s.sy - s.hy) * k; s.scale = s.hs + (s.ss - s.hs) * k; if (calm) b.kick(); }; mix(); addEventListener('resize', mix); document.fonts?.ready.then(mix);
    if (calm) { s.a = 1; b.still(); } else gsap.to(s, { a: 1, duration: 3.6, ease: 'none', delay: 0.15 });
    const panes = $$('.svc');
    ScrollTrigger.create({ trigger: '.services', start: 'top bottom', end: 'top 25%', scrub: true, onUpdate: (t) => { k = gsap.parseEase('power2.inOut')(t.progress); s.explode = k; mix(); } });
    ScrollTrigger.create({ trigger: '.services', start: 'top bottom', end: 'bottom bottom', onUpdate: (t) => { if (!calm) s.spin = t.progress * 0.55; } });
    panes.forEach((p, i) => ScrollTrigger.create({ trigger: p, start: 'top 55%', end: 'bottom 55%', onToggle: (t) => { if (t.isActive) s.focus = i; else if (s.focus === i) s.focus = -1; if (calm) b.kick(); } }));
    if (!calm) panes.forEach((p) => { gsap.fromTo($('.pane', p), { '--g': 0 }, { '--g': 1, ease: 'none', scrollTrigger: { trigger: p, start: 'top 60%', end: 'top top', scrub: true } }); gsap.from($$('li', p), { x: -26, opacity: 0, stagger: 0.07, duration: 0.6, ease: 'power3.out', scrollTrigger: { trigger: p, start: 'top 45%' } }); });
  }
  if (!calm) { gsap.from('h1 .ln', { fontStretch: '62%', fontWeight: 300, duration: 1.5, stagger: 0.12, ease: 'power4.out', clearProps: 'all' }); gsap.from('.hero .lede, .hero .acts', { opacity: 0, duration: 0.9, delay: 0.7, stagger: 0.15 }); gsap.to('.hero .wrap', { yPercent: -26, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.hero', start: '35% top', end: '95% top', scrub: true } }); }
}

/* projects: filter, show all, tilt */
const cards = $$('.card');
if (cards.length && $('.filters')) {
  const SPAN = [7, 5, 4, 4, 4, 5, 7, 6, 6], FIRST = 9; let cat = 'all', all = false; const btn = $('#all'), wrap = $('.showall');
  const lay = () => { const vis = cards.filter((c) => cat === 'all' || c.dataset.cat === cat), lim = cat === 'all' && !all ? FIRST : 99, n = Math.min(vis.length, lim); cards.forEach((c) => { c.classList.add('off'); c.classList.remove('s5', 's6', 's7', 's12'); });
    let used = 0; vis.slice(0, lim).forEach((c, i) => { let s = SPAN[i % 9]; if (used % 12 === 0 && i === n - 1) s = 12; else if (i === n - 1) s = 12 - (used % 12); used += s; c.classList.remove('off'); if (s === 8) { s = 7; } if (s !== 4) c.classList.add('s' + s); }); wrap.hidden = lim === 99; };
  const go = (fn) => { if (calm) { fn(); return ScrollTrigger.refresh(); } const st = Flip.getState(cards); fn(); Flip.from(st, { duration: 0.75, ease: 'power3.inOut', absolute: true, stagger: 0.015, onEnter: (e) => gsap.fromTo(e, { opacity: 0, scale: 0.86 }, { opacity: 1, scale: 1, duration: 0.55 }), onLeave: (e) => gsap.to(e, { opacity: 0, scale: 0.86, duration: 0.35 }), onComplete: () => { gsap.set(cards, { clearProps: 'all' }); cards.forEach((c) => c.style.setProperty('--c', col[c.dataset.cat])); ScrollTrigger.refresh(); } }); };
  const col = { pcb: 'var(--mask)', matlab: 'var(--blue)', firmware: 'var(--orange)', ai: 'var(--purple)' };
  const pick = (k) => { if (k === cat) return; cat = k; $$('.filters button').forEach((b) => { const on = b.dataset.cat === k; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); go(lay); };
  lay(); $$('.filters button').forEach((b) => (b.onclick = () => pick(b.dataset.cat))); btn.onclick = () => { all = true; go(lay); }; $$('[data-filter]').forEach((a) => a.addEventListener('click', () => pick(a.dataset.filter)));
  if (!calm) {
    cards.forEach((c) => { const s = $('.shot', c); ScrollTrigger.create({ trigger: s, start: 'top 92%', once: true, onEnter: () => gsap.fromTo(s, { clipPath: 'inset(0 0 100% 0 round 10px)' }, { clipPath: 'inset(0 0 0% 0 round 10px)', duration: 0.9, ease: 'power3.inOut', clearProps: 'clipPath' }) });
      if (fine) { s.addEventListener('pointermove', (e) => { const r = s.getBoundingClientRect(); s.style.setProperty('--ry', ((e.clientX - r.left) / r.width - 0.5) * 9 + 'deg'); s.style.setProperty('--rx', -((e.clientY - r.top) / r.height - 0.5) * 9 + 'deg'); }); s.addEventListener('pointerleave', () => { s.style.removeProperty('--rx'); s.style.removeProperty('--ry'); }); } });
  }
}

/* live PID bench: plant 1/(s(0.5s+1)) with a torque limit */
const cv = $('#scope');
if (cv) {
  const K = ['kp', 'ki', 'kd'].map((i) => $('#' + i)), g = cv.getContext('2d'), T = 4, N = 800, dt = T / N; let Y = new Float32Array(N + 1), shown = new Float32Array(N + 1), raf = 0, head = calm ? 1 : 0, started = calm;
  const solve = () => { const [kp, ki, kd] = K.map((k) => +k.value); let x = 0, v = 0, I = 0; for (let i = 0; i <= N; i++) { Y[i] = x; for (let q = 0; q < 4; q++) { const h = dt / 4, e = 1 - x; I += e * h; const u = Math.max(-60, Math.min(60, kp * e + ki * I - kd * v)); v += ((u - v) / 0.5) * h; x += v * h; } }
    const pk = Math.max(...Y), os = Math.max(0, (pk - 1) * 100); let ts = T; for (let i = N; i >= 0; i--) if (Math.abs(Y[i] - 1) > 0.02) { ts = i * dt; break; } else ts = i * dt; const never = ts > T - 0.03;
    $('#os').textContent = os.toFixed(0) + '%'; $('#ts').textContent = never ? 'over 4 s' : ts.toFixed(2) + ' s'; $('#vd').textContent = os > 25 ? 'Ringing' : never ? 'Too slow' : os > 8 ? 'Lively' : ts < 1.4 ? 'Sharp' : 'Calm';
    K.forEach((k) => { k.style.setProperty('--v', ((k.value - k.min) / (k.max - k.min)) * 100 + '%'); k.parentNode.querySelector('output').textContent = (+k.value).toFixed(k.id === 'kd' ? 1 : 0); }); raf ||= requestAnimationFrame(draw); };
  const draw = () => { raf = 0; const d = Math.min(devicePixelRatio, 2), w = cv.clientWidth, h = cv.clientHeight; if (cv.width !== Math.round(w * d)) { cv.width = w * d; cv.height = h * d; } g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); const L = 44, B = 34, pw = w - L - 16, ph = h - B - 16, X = (t) => L + (t / T) * pw, Yp = (y) => 16 + ph - (y / 1.8) * ph; let diff = 0;
    for (let i = 0; i <= N; i++) { const e = Y[i] - shown[i]; diff = Math.max(diff, Math.abs(e)); shown[i] += calm ? e : e * 0.2; }
    g.font = '500 13px Archivo,Arial'; g.fillStyle = '#41594d'; g.strokeStyle = '#dbe4de'; g.lineWidth = 1; g.textAlign = 'center'; for (let t = 0; t <= T; t++) { g.beginPath(); g.moveTo(X(t), 16); g.lineTo(X(t), 16 + ph); g.stroke(); g.fillText(t + ' s', X(t) - (t === T ? 8 : 0), h - 12); } g.textAlign = 'right'; for (const y of [0, 0.5, 1, 1.5]) { g.beginPath(); g.moveTo(L, Yp(y)); g.lineTo(L + pw, Yp(y)); g.stroke(); g.fillText(y, L - 9, Yp(y) + 4); }
    g.strokeStyle = '#D95319'; g.lineWidth = 2; g.setLineDash([8, 6]); g.beginPath(); g.moveTo(X(0), Yp(1)); g.lineTo(X(T), Yp(1)); g.stroke(); g.setLineDash([]);
    if (started && head < 1) head = Math.min(1, head + 0.012); const m = Math.floor(N * head); g.save(); g.beginPath(); g.rect(L, 10, pw + 10, ph + 6); g.clip(); g.strokeStyle = '#0072BD'; g.lineWidth = 3.5; g.lineJoin = 'round'; g.beginPath(); for (let i = 0; i <= m; i++) (i ? g.lineTo : g.moveTo).call(g, X(i * dt), Yp(shown[i])); g.stroke(); g.restore(); if (head < 1 && started) { g.fillStyle = '#0072BD'; g.beginPath(); g.arc(X(m * dt), Yp(shown[m]), 6, 0, 7); g.fill(); }
    if (diff > 0.0008 || (started && head < 1)) raf = requestAnimationFrame(draw); };
  K.forEach((k) => (k.oninput = solve)); addEventListener('resize', () => (raf ||= requestAnimationFrame(draw))); solve();
  ScrollTrigger.create({ trigger: cv, start: 'top 75%', once: true, onEnter: () => { started = true; raf ||= requestAnimationFrame(draw); } });
  $('#tune').onclick = () => { const goal = { kp: 22, ki: 0, kd: 5 }, o = Object.fromEntries(K.map((k) => [k.id, +k.value])); gsap.to(o, { ...goal, duration: calm ? 0 : 1.1, ease: 'power2.inOut', onUpdate: () => { K.forEach((k) => (k.value = o[k.id])); solve(); } }); };
}

/* process: a copper trace routes itself through the four steps */
const track = $('.track');
if (track) {
  const bed = $('.bed'), cu = $('.cu'), li = $$('li', track); let len = 0;
  const route = () => { const o = track.getBoundingClientRect(), P = $$('.via', track).map((v) => { const r = v.getBoundingClientRect(); return [r.left - o.left + 28, r.top - o.top + 28]; }); let d = `M${P[0]}`; for (let i = 1; i < P.length; i++) { const [x, y] = P[i - 1], [X, Y] = P[i], dy = Y - y; if (Math.abs(X - x) < 4) d += `L${X} ${Y}`; else { const a = Math.abs(dy), m = dy > 0 ? X - a - 36 : x + 40; d += `H${m}L${m + a} ${Y}H${X}`; } } bed.setAttribute('d', d); cu.setAttribute('d', d); len = cu.getTotalLength(); cu.style.strokeDasharray = len; };
  const at = (p) => { cu.style.strokeDashoffset = len * (1 - p); li.forEach((l, i) => l.classList.toggle('lit', p >= i / (li.length - 1) - 0.02)); };
  route(); if (calm) at(1); else ScrollTrigger.create({ trigger: track, start: 'top 78%', end: 'bottom 62%', scrub: true, onRefresh: (t) => { route(); at(t.progress); }, onUpdate: (t) => at(t.progress) });
  addEventListener('resize', route);
}
if (!calm) $$('.face').forEach((f, i) => gsap.from(f, { clipPath: i ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)', duration: 1.1, ease: 'power3.inOut', scrollTrigger: { trigger: f, start: 'top 82%' } }));
if (!calm && $('.contact h2')) gsap.from('.contact h2', { fontStretch: '62%', ease: 'none', scrollTrigger: { trigger: '.contact', start: 'top 85%', end: 'top 25%', scrub: true } });

/* questions: smooth open and close */
$$('.qs details').forEach((d) => { const b = $('div', d); $('summary', d).onclick = (e) => { if (calm) return; e.preventDefault(); if (d.open && !d.classList.contains('shut')) { d.classList.add('shut'); gsap.to(b, { height: 0, duration: 0.35, ease: 'power2.inOut', onComplete: () => { d.open = false; d.classList.remove('shut'); gsap.set(b, { clearProps: 'height' }); } }); } else { gsap.killTweensOf(b); d.classList.remove('shut'); d.open = true; gsap.fromTo(b, { height: 0 }, { height: 'auto', duration: 0.45, ease: 'power3.out', clearProps: 'height' }); } }; });

/* contact: build the WhatsApp message */
const form = $('.compose');
if (form) { const links = $$('.send a'), up = () => { const r = form.need.value ? $('input[name=need]:checked', form) : null, m = form.msg.value.trim(); const text = `Hello NodeCraft Studio, I need help with ${r.value}.${m ? '\n\n' + m : ''}`; links.forEach((a) => { a.href = a.href.split('?')[0] + '?text=' + encodeURIComponent(text); a.classList.toggle('pick', a.dataset.who === r.dataset.who); }); }; form.addEventListener('input', up); form.onsubmit = (e) => e.preventDefault(); up(); }

/* service pages: card reveal and tilt */
if (cards.length && !$('.filters') && !calm) cards.forEach((c) => { const sh = $('.shot', c); gsap.from(sh, { clipPath: 'inset(0 0 100% 0 round 10px)', duration: 0.9, ease: 'power3.inOut', clearProps: 'clipPath', scrollTrigger: { trigger: sh, start: 'top 90%' } }); });
/* project pages: image viewer */
const z = $('.zoom');
if (z) { const bs = $$('[data-zoom]'), box = $('.zi', z), cap = $('p', z); let i = 0; const put = () => { const n = $('img,svg', bs[i]).cloneNode(true); n.removeAttribute('loading'); box.replaceChildren(n); cap.textContent = (n.alt || n.getAttribute('aria-label') || '') + (bs.length > 1 ? ` (${i + 1} of ${bs.length})` : ''); if (!calm) gsap.fromTo(n, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.35 }); };
  bs.forEach((b, k) => (b.onclick = () => { i = k; put(); z.showModal(); })); z.onclick = (e) => { if (e.target === $('.x', z) || !e.target.closest('img,svg')) return z.close(); i = (i + 1) % bs.length; put(); }; z.addEventListener('keydown', (e) => { const s = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (s) { i = (i + s + bs.length) % bs.length; put(); } });
  if (!calm) $$('.gal figure').forEach((f) => gsap.from($('.shot', f), { clipPath: 'inset(0 0 100% 0)', duration: 0.9, ease: 'power3.inOut', scrollTrigger: { trigger: f, start: 'top 88%' } })); }
document.fonts?.ready.then(() => ScrollTrigger.refresh());
addEventListener('load', () => ScrollTrigger.refresh());
