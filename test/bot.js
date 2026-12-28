// Oyunları hızlandırılmış zamanda gerçek dokunma olaylarıyla sonuna kadar oynar.
(() => {
  if (window.__bot) return; window.__bot = 1;
  const T0 = setTimeout.bind(window), SPEED = 20; let fake = performance.now();
  window.setTimeout = (f, ms, ...a) => T0(f, (ms || 0) / SPEED, ...a);
  window.requestAnimationFrame = f => T0(() => f(fake += 50), 3);
  const st = document.createElement('style'); st.textContent = '*{transition-duration:0s!important;animation-duration:.001s!important}'; document.head.append(st);
  const errs = window.__errs = []; addEventListener('error', e => errs.push(e.message + ' @' + e.lineno));
  const ce = console.error; console.error = (...a) => { errs.push(a.join(' ')); ce(...a); };
  const wait = ms => new Promise(r => T0(r, ms));
  const q = s => [...document.querySelectorAll('#play ' + s)];
  const blocked = window.__blocked = {};
  const cl = p => ({ clientX: stage.left + p.x * stage.s, clientY: stage.top + p.y * stage.s });
  const fire = (t, type, p, id = 1) => t.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, pointerId: id, button: 0, ...cl(p) }));
  const hit = (e, p) => { const c = cl(p), h = document.elementFromPoint(c.clientX, c.clientY); if (h && (e.contains(h) || h === e)) return h; const k = cur && cur.game.id; if (!q('.end').length) blocked[k + ': ' + (e.className.baseVal ?? e.className) + ' < ' + (h ? h.tagName + '.' + (h.className.baseVal ?? h.className) : 'yok')] = 1; return e; };
  const tapE = (e, id) => { const p = mid(e), t = hit(e, p); fire(t, 'pointerdown', p, id); fire(t, 'pointerup', p, id); };
  const dragE = (e, to, from) => { const p = from || mid(e), t = hit(e, p); fire(t, 'pointerdown', p); for (let k = 1; k <= 6; k++) fire(window, 'pointermove', { x: p.x + (to.x - p.x) * k / 6, y: p.y + (to.y - p.y) * k / 6 }); fire(window, 'pointerup', to); };
  const calc = s => Function('return ' + s.replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/'))();
  const spans = (o, k) => { if (!o || !o[k] || o[k].__w) return; const f = o[k]; o[k] = (...a) => (window.__cap = f(...a)); o[k].__w = 1; };
  const B = {
    duel() { q('.pane').forEach((b, p) => { if (!b.classList.contains('locked') && Math.random() < (p ? .5 : .9)) { const o = [...b.querySelectorAll('.opt')]; const good = window.__q[p]; const e = o.find(x => x.textContent === String(good)); e && tapE(e, p + 1); } }); },
    buzzer() { const o = q('.pane .opt'); [0, 3].forEach(i => tapE(o[i], i + 1)); },
    pop() { q('.bal').forEach(e => { const m = mid(e); if (e.isConnected && m.y < 780 && !e.classList.contains('fade')) tapE(e); }); },
    async memory() { const m = q('.mem'); for (let i = 0; i < m.length; i++) for (let j = i + 1; j < m.length; j++) { if (/p[01]/.test(m[i].className) || /p[01]/.test(m[j].className)) continue; tapE(m[i]); tapE(m[j]); await wait(95); } },
    sort() { q('.bin').forEach((b, k) => k % 2 ? tapE(b) : q('.item').length && dragE(q('.item')[0], mid(b))); },
    async order() { const r = window.__cap.find(r => !r.lock); if (!r) return; for (const s of r.sol) { const t = q('.tile').find(t => t.textContent === s.t && !t.__u); if (t) { t.__u = 1; tapE(t); await wait(4); } } await wait(110); },
    quiz() { const o = q('.opt.big:not([disabled])'); o.length && tapE(o[0]); },
    async link() { for (const a of q('.lk').filter(e => mid(e).x < 700)) for (const b of q('.lk').filter(e => mid(e).x > 700)) if (!a.classList.contains('done') && a.isConnected && !b.classList.contains('done')) { dragE(a, mid(b)); } },
    async clock() { const [H, M] = q('.digi b')[0].textContent.split(':').map(Number), at = (a, r) => ({ x: 470 + r * Math.sin(a * Math.PI / 180), y: 456 - r * Math.cos(a * Math.PI / 180) }), f = q('svg').find(e => e.querySelector('.hh')), an = c => +/rotate\((.+)deg/.exec(f.querySelector(c).style.transform)[1];
      dragE(f, at(M * 6, 200), at(an('.mm'), 200)); let a = an('.hh'); fire(hit(f, at(a, 90)), 'pointerdown', at(a, 90)); fire(window, 'pointermove', at((H % 12) * 30 + M / 2, 90)); fire(window, 'pointerup', at(0, 90)); tapE(q('.go')[0]); },
    async shop() { if (cur.busy) return; const val = s => Math.round(parseFloat(s.replace(',', '.')) * 100); let t = q('.shelf b').reduce((a, b) => a + val(b.textContent), 0); const c = q('.coins .cash').map(e => [val(e.getAttribute('aria-label')), e]).sort((a, b) => b[0] - a[0]); for (const [v, e] of c) while (t >= v) { t -= v; tapE(e); } tapE(q('.go')[0]); },
    async pizza() { if (cur.busy) return; const g = q('g[data-k]').findIndex(g => !g.querySelector('path[fill="none"]')); if (g >= 0) { const e = q('g[data-k]')[g].children[1]; const b = e.getBBox(), m = e.getScreenCTM(), pts = e.getPointAtLength(e.getTotalLength() * .5); const s = new DOMPoint(pts.x * .6, pts.y * .6).matrixTransform(m); const p = pt({ clientX: s.x, clientY: s.y }); fire(hit(e.parentNode, p), 'pointerdown', p); } tapE(q('.go')[0]); },
    async scale() { if (cur.busy) return; let t = calc(q('.load b')[0].textContent) - q('.wts .cash').reduce((a, e) => a + parseInt(e.getAttribute('aria-label')), 0); const c = q('.coins .cash').map(e => [+e.getAttribute('aria-label'), e]).sort((a, b) => b[0] - a[0]); for (const [v, e] of c) while (t >= v) { t -= v; tapE(e); } },
    async grab() { const v = calc(document.querySelector('.ask strong').textContent), e = q('.num').find(e => +e.textContent === v); e && tapE(e); await wait(30); },
    async trace() { const c = q('canvas')[0]; for (let y = 140; y < 770; y += 22) dragE(c, { x: 1390, y }, { x: 210, y }); await wait(90); },
    async syll() { if (cur.busy) return; const w = q('.cut span').map(e => e.textContent).join(''), s = byG(D.hece, S.g).find(x => x.replace(/-/g, '') === w).split('-'); let p = 0; for (const x of s.slice(0, -1)) { p += x.length; tapE(q('.gap')[p - 1]); } tapE(q('.go')[0]); },
    async search() { const sp = q('.ws span'), n = Math.sqrt(sp.length), G = sp.map(e => e.textContent); for (const d of q('.wl div:not(.done)')) { const w = [...d.textContent]; o: for (let k = 0; k < n * n; k++) for (const [dx, dy] of [[1, 0], [0, 1], [1, 1]]) { const x = k % n, y = Math.floor(k / n); if (x + dx * (w.length - 1) >= n || y + dy * (w.length - 1) >= n) continue; if (w.every((c, i) => G[(y + dy * i) * n + x + dx * i] === c)) { dragE(sp[k], mid(sp[(y + dy * (w.length - 1)) * n + x + dx * (w.length - 1)])); break o; } } } await wait(80); },
    cross() { const b = q('.acts .opt'); [0, 1, 0, 2].forEach(i => tapE(b[i])); },
    async circuit() { const sw = q('.cir')[3]; for (const m of q('.cir.miss')) for (const e of q('.part')) if (e.isConnected && m.classList.contains('miss')) dragE(e, mid(m)); await wait(5); q('.cir')[3] && tapE(q('.cir')[3]); await wait(140); },
    async magnet() { if (q('.go').length) { tapE(q('.mg')[0]); tapE(q('.go')[0]); } const m = q('.mag')[0]; for (const e of q('.mg')) { const p = mid(e); if (m && m.isConnected) dragE(m, { x: p.x, y: p.y - 60 }); } await wait(220); },
    body() { for (const s of q('.osl:not(.full)')) for (const e of q('.org')) if (e.isConnected && !s.dataset.f) dragE(e, mid(s)); },
    async monster() { if (cur.busy) return; const say = q('.bub b')[0].textContent; for (const f of q('.food')) { const im = f.querySelector('img').src, w = D.food.find(x => src(x[1]) === im)[0]; const pl = { strawberry: 'strawberries', tomato: 'tomatoes', sandwich: 'sandwiches' }[w] || w + 's', m = new RegExp('(\\w+) (' + pl + '|' + w + ')\\b').exec(say); if (m) { const n = { a: 1, an: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8 }[m[1]]; for (let k = 0; k < n; k++) dragE(f, { x: 420, y: 480 }); } } await wait(110); },
    async xox() { const f = q('.xc').filter(e => !e.innerHTML); f.length && tapE(pick(f)); await wait(5); },
    dots() { const e = q('.ln g').filter(g => g.children[1].getAttribute('stroke') === '#dbe3ea'); e.length && tapE(pick(e)); },
    async simon() { const ask = document.querySelector('.ask').textContent; if (/Sıra sende/.test(ask) && window.__seq) { const s = window.__seq; window.__seq = null; for (const k of s) { tapE(q('.pad')[k]); await wait(3); } window.__rec = []; } },
    async sudoku() { const c = q('.sc'); if (!c.length || cur.busy) return; const n = Math.sqrt(c.length), P = q('.pal img').map(i => i.src), bw = n === 4 ? 2 : 3, g = c.map(e => { const i = e.querySelector('img'); return i ? P.indexOf(i.src) : -1; }), ok = (k, v) => g.every((w, j) => w !== v || !(Math.floor(j / n) === Math.floor(k / n) || j % n === k % n || (Math.floor(j / n / 2) === Math.floor(k / n / 2) && Math.floor(j % n / bw) === Math.floor(k % n / bw)))); const em = g.map((v, k) => v < 0 ? k : -1).filter(k => k >= 0); const go = z => { if (z === em.length) return true; for (let v = 0; v < n; v++) if (ok(em[z], v)) { g[em[z]] = v; if (go(z + 1)) return true; g[em[z]] = -1; } return false; }; go(0); for (const k of em) { tapE(q('.pal .card')[g[k]]); tapE(c[k]); } await wait(80); },
    async robot() { const c = q('.cell'), xs = [...new Set(c.map(e => e.style.left))].length, n = c.length, w = c.map(e => e.classList.contains('wall')), t = c.findIndex(e => !e.classList.contains('wall') && e.innerHTML), m = mid(q('.rb')[0]), s = c.findIndex(e => { const p = mid(e); return Math.hypot(p.x - m.x, p.y - m.y) < 20; }); const D4 = { U: -xs, D: xs, L: -1, R: 1 }, Q = [[s, '']], seen = new Set([s]); let r; while (Q.length) { const [k, p] = Q.shift(); if (k === t) { r = p; break; } for (const d in D4) { const j = k + D4[d]; if (j < 0 || j >= n || w[j] || seen.has(j) || (d === 'L' && k % xs === 0) || (d === 'R' && j % xs === 0)) continue; seen.add(j); Q.push([j, p + d]); } } if (!r) return; for (const d of r) tapE(q('.ar.' + d)[0]); tapE(q('.rbt .go')[0]); await wait(450); },
    odd() { const e = q('.oc'), k = e.map(x => x.innerHTML), o = e.find((x, i) => k.filter(y => y === k[i]).length === 1); o && tapE(o); },
    async maze() { const pad = q('div.fill')[0], g = [8, 11, 14, 18][S.g - 1], r = [5, 6, 8, 10][S.g - 1], z = Math.min(1440 / g, 680 / r), X = 800 - g * z / 2, Y = 458 - r * z / 2, at = k => ({ x: X + (k % g + .5) * z, y: Y + (Math.floor(k / g) + .5) * z }), pos = () => { const e = q('.rb')[0]; return Math.round((parseFloat(e.style.top) - Y) / z - .5) * g + Math.round((parseFloat(e.style.left) - X) / z - .5); }; fire(hit(pad, at(0)), 'pointerdown', at(0)); const seen = new Set([0]); const go = k => { if (k === g * r - 1) return true; for (const j of [k + 1, k + g, k - 1, k - g]) { if (j < 0 || j >= g * r || seen.has(j) || (Math.abs(j - k) === 1 && Math.floor(j / g) !== Math.floor(k / g))) continue; fire(window, 'pointermove', at(j)); if (pos() !== j) continue; seen.add(j); if (go(j)) return true; fire(window, 'pointermove', at(k)); } return false; }; go(0); fire(window, 'pointerup', at(g * r - 1)); await wait(90); },
    async pack() { q('.part').forEach(e => { if (e.isConnected && !e.dataset.off) tapE(e); }); await wait(20); },
    planets() { q('.pl').forEach(e => { const k = PLANETS.findIndex(p => p.n === e.querySelector('b').textContent); dragE(e, mid(q('.osl')[k])); }); }
  };
  window.playOne = async (id, g, max = 14000) => {
    S.g = g; S.sound = false; const G = GAMES.find(x => x.id === id); window.__cap = null; window.__q = [];
    if (G.e === 'order') spans(G.o, 'rounds');
    if (G.e === 'duel' && !G.o.q.__w) { const f = G.o.q; let n = 0; G.o.q = x => { const nx = f(x); let last = []; return () => { const it = nx(); window.__pend = it; const qs = window.__q; T0(() => 0, 0); it.__t = 1; qs.push(it.a); return it; }; }; G.o.q.__w = 1; }
    if (location.hash === '#' + id) play(G); else { location.hash = id; }
    await wait(60); if (G.e === 'duel') { // her takımın sorusunun cevabını sırayla izle
      const ans = window.__q.slice(0, 2); window.__q = ans; const push = ans.push; ans.push = function (a) { const p = window.__who; this[p] = a; return 2; };
      const pn = q('.pane'); pn.forEach((b, p) => b.addEventListener('pointerdown', () => { window.__who = p; }, true)); }
    if (G.e === 'simon') { window.__rec = []; new MutationObserver(ms => ms.forEach(m => { if (m.target.classList.contains('lit') && !(m.oldValue || '').includes('lit') && /İyi izle/.test(document.querySelector('.ask').textContent)) window.__rec.push(q('.pad').indexOf(m.target)); if (m.type === 'childList' && /Sıra sende/.test(document.querySelector('.ask').textContent)) { window.__seq = window.__rec; window.__rec = []; } })).observe(stageEl, { subtree: true, childList: true, attributes: true, attributeOldValue: true, attributeFilter: ['class'] }); }
    const t = performance.now(); let e0 = errs.length;
    while (!q('.end').length && performance.now() - t < max) { try { await B[G.e](); } catch (x) { errs.push(id + ' bot: ' + x.message); break; } await wait(12); }
    const end = q('.end h2')[0]; return `${id}/${g} ${end ? 'OK ' + end.textContent : 'BİTMEDİ prog=' + document.querySelectorAll('.prog .on').length}${errs.length > e0 ? ' HATA ' + errs.slice(e0).join(';') : ''} ${Math.round(performance.now() - t)}ms`;
  };
  window.GAMES = GAMES; window.mid = mid;
  window.playAll = async (ids, gs) => { const out = window.__out = []; for (const id of ids) for (const g of gs) out.push(await playOne(id, g)); window.__fin = 1; return out; };
})();
