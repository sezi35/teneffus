// ---------- Yardımcılar ----------
const W = 1600, H = 900;
const CDN = {};
const rnd = n => Math.floor(Math.random() * n);
const ri = (a, b) => a + rnd(b - a + 1);
const pick = a => a[rnd(a.length)];
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const take = (a, n) => shuf(a).slice(0, n);
const range = (n, f = i => i) => Array.from({ length: n }, (_, i) => f(i));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const up = s => s.toLocaleUpperCase('tr');
// Tekrarsız çekiliş: deste bitince yeniden karılır
const deck = arr => { let d = []; return () => { if (!d.length) d = shuf(arr); return d.pop(); }; };
// Sınıfa uygun içerik: {1:[..],2:[..]} -> o sınıfın listesi
const byG = (o, g) => { for (let i = g; i > 0; i--) if (o[i]) return o[i]; return o[Object.keys(o)[0]]; };

function el(html, parent) {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  const e = t.content.firstElementChild;
  if (parent) parent.append(e);
  return e;
}
const store = {
  get(k, d) { try { const v = localStorage.getItem('teneffus:' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('teneffus:' + k, JSON.stringify(v)); } catch (e) { /* depolama kapalı */ } }
};
const S = { g: store.get('g', 1), sound: store.get('sound', true), stars: store.get('stars', {}) };

// ---------- Resimler ----------
const urls = {};
function src(name) {
  if (urls[name]) return urls[name];
  let body = CUSTOM[name] || ICONS[name], vb = '0 0 32 32';
  if (!body) { console.error('Eksik resim: ' + name); body = ''; }
  return urls[name] = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${body}</svg>`);
}
const I = (name, size = 100, style = '') => {
  const u = typeof size === 'number' ? size + 'px' : size;
  return `<img class="ic" draggable="false" alt="" src="${src(name)}" style="width:${u};height:${u};${style}">`;
};
const svgI = (name, x, y, s, extra = '') => `<image href="${src(name)}" x="${x}" y="${y}" width="${s}" height="${s}" ${extra}/>`;

// ---------- Ses ----------
const Snd = {
  ctx: null,
  wake() {
    try {
      this.ctx = this.ctx || new (window.AudioContext || window.webkitAudioContext)();
      if (this.ctx.state === 'suspended') this.ctx.resume();
    } catch (e) { /* ses yok */ }
  },
  tone(f, d = .15, type = 'sine', v = .18, at = 0, slide) {
    if (!S.sound || !this.ctx || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime + at, o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + d);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .012);
    g.gain.exponentialRampToValueAtTime(.0008, t + d);
    o.connect(g).connect(this.ctx.destination); o.start(t); o.stop(t + d + .02);
  },
  tap() { this.tone(520, .07, 'triangle', .12); },
  ok() { this.tone(660, .14, 'triangle', .2); this.tone(990, .22, 'triangle', .2, .09); },
  no() { this.tone(230, .22, 'sawtooth', .07, 0, 150); },
  pop() { this.tone(900, .08, 'square', .07, 0, 240); },
  win() { [523, 659, 784, 1047, 784, 1047].forEach((f, i) => this.tone(f, .28, 'triangle', .2, i * .12)); },
  bell() { [0, .16, .32].forEach(a => { this.tone(1320, .5, 'sine', .1, a); this.tone(1980, .4, 'sine', .05, a); }); }
};
['pointerdown', 'pointerup', 'click', 'keydown'].forEach(e => addEventListener(e, () => Snd.wake(), true));

const voiceFor = lang => { try { return speechSynthesis.getVoices().find(v => v.lang.replace('_', '-').toLowerCase().startsWith(lang)); } catch (e) { return null; } };
try { speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged = () => {}; } catch (e) { /* okuma yok */ }
function speak(text, lang = 'tr') {
  const v = voiceFor(lang);
  if (!v || !S.sound) return false;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.voice = v; u.lang = v.lang; u.rate = .88;
  speechSynthesis.speak(u);
  return true;
}

// ---------- Dokunma ----------
const stage = { s: 1, rot: false, left: 0, top: 0 };
function fit() {
  const s = document.getElementById('stage'), w = innerWidth, h = innerHeight;
  stage.rot = w < 700 && h > w * 1.2;                    // telefonda dikey: sahneyi çevir
  const k = stage.rot ? Math.min(h / W, w / H) : Math.min(w / W, h / H);
  stage.s = k;
  const bw = (stage.rot ? H : W) * k, bh = (stage.rot ? W : H) * k;
  stage.left = (w - bw) / 2; stage.top = (h - bh) / 2;
  s.style.transform = stage.rot
    ? `translate(${stage.left + bw}px,${stage.top}px) rotate(90deg) scale(${k})`
    : `translate(${stage.left}px,${stage.top}px) scale(${k})`;
}
const pt = e => stage.rot
  ? { x: (e.clientY - stage.top) / stage.s, y: H - (e.clientX - stage.left) / stage.s }
  : { x: (e.clientX - stage.left) / stage.s, y: (e.clientY - stage.top) / stage.s };
// Elemanın sahne koordinatındaki orta noktası
function mid(e) {
  const r = e.getBoundingClientRect();
  return pt({ clientX: r.left + r.width / 2, clientY: r.top + r.height / 2 });
}
// pointerdown: iki öğrenci aynı anda dokunabilsin diye click yerine
function tap(e, fn) {
  if (!/^(BUTTON|A)$/.test(e.tagName)) { e.setAttribute('role', 'button'); e.tabIndex = 0; }
  e.style.touchAction = 'none';
  e.addEventListener('pointerdown', ev => { if (ev.button > 0 || e.disabled) return; ev.preventDefault(); fn(ev); });
  e.addEventListener('keydown', ev => { if ((ev.key === 'Enter' || ev.key === ' ') && !e.disabled) { ev.preventDefault(); fn(ev); } });
  return e;
}
function drag(e, { start, move, end }) {
  e.style.touchAction = 'none';
  e.addEventListener('pointerdown', ev => {
    if (ev.button > 0) return;
    const p0 = pt(ev);
    if (start && start(p0, ev) === false) return;
    ev.preventDefault();
    const id = ev.pointerId;
    const mv = v => { if (v.pointerId === id) move && move(pt(v), p0); };
    const fin = v => {
      if (v.pointerId !== id) return;
      removeEventListener('pointermove', mv); removeEventListener('pointerup', fin); removeEventListener('pointercancel', fin);
      end && end(pt(v), p0);
    };
    addEventListener('pointermove', mv); addEventListener('pointerup', fin); addEventListener('pointercancel', fin);
  });
}
// Taşı-bırak: bırakılınca hits(p) true dönmezse yerine döner
function carry(e, onDrop, onStart) {
  let ox = 0, oy = 0;
  drag(e, {
    start() { if (e.dataset.off) return false; ox = +(e.dataset.dx || 0); oy = +(e.dataset.dy || 0); e.classList.add('drag'); Snd.tap(); onStart && onStart(); },
    move(p, p0) { e.style.marginLeft = ox + p.x - p0.x + 'px'; e.style.marginTop = oy + p.y - p0.y + 'px'; },
    end(p, p0) {
      e.classList.remove('drag');
      const moved = Math.hypot(p.x - p0.x, p.y - p0.y) > 14;
      if (!onDrop(p, moved)) { e.style.marginLeft = ox + 'px'; e.style.marginTop = oy + 'px'; }
    }
  });
}
const inBox = (p, b) => p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h;

// ---------- Oyun bağlamı ----------
class Ctx {
  constructor(game, root, hud) {
    this.game = game; this.g = S.g; this.root = root; this.hud = hud;
    this.timers = new Set(); this.raf = 0; this.loops = []; this.errs = 0; this.dead = false; this.lang = 'tr';
  }
  after(ms, fn) { const t = setTimeout(() => { this.timers.delete(t); if (!this.dead) fn(); }, ms); this.timers.add(t); return t; }
  loop(fn) {
    this.loops.push(fn);
    if (this.raf) return;
    let last = performance.now();
    const f = t => { if (this.dead) return; const dt = Math.min(.05, (t - last) / 1000); last = t; this.loops.forEach(l => l(dt)); this.raf = requestAnimationFrame(f); };
    this.raf = requestAnimationFrame(f);
  }
  kill() { this.dead = true; this.timers.forEach(clearTimeout); cancelAnimationFrame(this.raf); try { speechSynthesis.cancel(); } catch (e) { /**/ } }
  add(html) { return el(html, this.root); }
  at(html, x, y) { const e = this.add(html); e.classList.add('abs'); e.style.left = x + 'px'; e.style.top = y + 'px'; return e; }
  clear() { this.root.innerHTML = ''; }
  ask(html, say, lang) {
    this.hud.ask.innerHTML = html;
    this.said = [say || this.hud.ask.textContent, lang || 'tr'];
    const n = this.hud.ask.textContent.length;
    this.hud.ask.style.fontSize = (n > 62 ? 30 : n > 44 ? 35 : 42) + 'px';
  }
  prog(i, n) { this.hud.prog.innerHTML = range(n, k => `<i class="${k < i ? 'on' : ''}"></i>`).join(''); }
  ok(e, big) { Snd.ok(); if (e) { e.classList.add('ok'); this.spark(e); } cheer('happy'); }
  no(e) { this.errs++; Snd.no(); if (e) { e.classList.remove('shake'); void e.offsetWidth; e.classList.add('shake'); } cheer('oops'); }
  spark(e) {
    const p = e.getBoundingClientRect ? mid(e) : e;
    const cs = ['#ffcf33', '#ff6b57', '#35c4a5', '#4aa3ff', '#fff'];
    const box = this.at('<div class="spark"></div>', p.x, p.y);
    box.innerHTML = range(12, i => `<b style="--a:${i * 30}deg;--d:${90 + rnd(70)}px;background:${cs[i % 5]}"></b>`).join('');
    this.after(700, () => box.remove());
  }
  // kısa açıklama balonu
  tip(text, ms = 2200) {
    if (this.tipEl) this.tipEl.remove();
    const t = this.tipEl = this.add(`<div class="tip">${text}</div>`);
    this.after(ms, () => t.remove());
  }
  done(msg = 'Harika iş!') {
    const stars = this.errs <= 2 ? 3 : this.errs <= 7 ? 2 : 1;
    const key = this.game.id + this.g;
    if ((S.stars[key] || 0) < stars) { S.stars[key] = stars; store.set('stars', S.stars); }
    endScreen({ stars, msg });
  }
  win(a, b, names = ['Mavi takım', 'Kırmızı takım']) { endScreen({ duel: true, w: a === b ? -1 : a > b ? 0 : 1, a, b, names }); }
}
