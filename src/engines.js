// ---------- Ortak oyun motorları ----------
const E = {};
const fs = (t, big = 64) => { const n = String(t).length; return Math.min(big, n <= 4 ? 66 : n <= 8 ? 50 : n <= 12 ? 42 : n <= 18 ? 34 : 27); };
const SIDE = ['#1769d8', '#e03a3e'];

// 1) DÜELLO — iki oyuncu aynı anda yarışır
E.duel = (C, { skin, q }) => {
  C.ask(skin === 'rope' ? 'Doğru cevaba dokun, halatı kendine çek!' : 'Doğru cevaba dokun, öne geç!');
  const goal = skin === 'rope' ? 5 : 10, sc = [0, 0]; let over = false;
  const scene = C.add('<div class="scene"></div>'), upd = SKINS[skin](scene, goal);
  upd(0, 0);
  const next = q(C.g);
  [0, 1].forEach(p => {
    const box = C.add(`<div class="pane" style="left:${p ? 812 : 28}px;background:${SIDE[p]}"><div class="q"></div><div class="opts"></div><div class="lock">Dikkatli bak!</div></div>`);
    const qe = box.children[0], oe = box.children[1];
    const turn = () => {
      const it = next();
      const opts = it.opts || shuf([it.a, ...it.w]);
      qe.innerHTML = (it.img ? I(it.img, 104) : '') + `<span style="font-size:${it.q.length > 26 ? 40 : it.q.length > 14 ? 48 : 68}px">${it.q}</span>`;
      oe.innerHTML = '';
      const m = Math.max(...opts.map(o => String(o).length));
      opts.forEach(o => {
        const b = el(`<button class="opt" style="font-size:${fs('x'.repeat(m), 60)}px">${o}</button>`, oe);
        tap(b, () => {
          if (over || box.classList.contains('locked')) return;
          if (o === it.a) {
            Snd.ok(); C.spark(b); sc[p]++; upd(sc[0], sc[1]);
            const w = skin === 'rope' ? sc[p] - sc[1 - p] >= goal : sc[p] >= goal;
            if (w) { over = true; Snd.win(); C.after(1500, () => C.win(sc[0], sc[1])); } else turn();
          } else {
            Snd.no(); box.classList.add('locked'); b.classList.add('bad');
            [...oe.children].forEach(x => x.textContent === String(it.a) && x.classList.add('good'));
            C.after(1700, () => { box.classList.remove('locked'); turn(); });
          }
        });
      });
    };
    turn();
  });
};
const SKINS = {
  rope(s) {
    s.innerHTML = `<svg viewBox="0 0 1544 300"><defs><linearGradient id="rs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fcaf0"/><stop offset="1" stop-color="#cdf3ef"/></linearGradient></defs><rect width="1544" height="300" fill="url(#rs)"/>${cloud(200, 30, .8)}${cloud(1150, 40, .9)}<path d="M0 190q380-60 772-20t772-20v150H0z" fill="#7fd6a0"/><path d="M0 238q700-20 1544 0v62H0z" fill="#48b877"/><path d="M752 246h40v54h-40z" fill="#fff"/><g class="mv"><path d="M170 182Q772 194 1374 182" stroke="#8f5b2a" stroke-width="11" fill="none"/><path d="M170 180Q772 192 1374 180" stroke="#d9a566" stroke-width="6" fill="none" stroke-dasharray="14 8"/><path d="M762 186h20v44l-10-10-10 10z" fill="#ffcf33"/>
    ${[0, 1, 2].map(i => `<g transform="translate(${500 - i * 150} 82)">${kid([0, 3, 2][i], 'pull', '#1769d8')}</g><g transform="translate(${1044 + i * 150} 82) scale(-1 1)">${kid([5, 4, 1][i], 'pull', '#e03a3e')}</g>`).join('')}</g></svg>`;
    // çocuklar geriye yaslanır: mavi sola, kırmızı sağa çeker
    const m = s.querySelector('.mv');
    return (a, b) => { m.style.transform = `translateX(${clamp(b - a, -5, 5) * 40}px)`; };
  },
  race(s, goal) {
    s.innerHTML = `<svg viewBox="0 0 1544 300"><rect width="1544" height="300" fill="#8ed8f5"/>${cloud(300, 8, .5)}${cloud(1000, 0, .6)}<path d="M0 70q400-40 800-10t744-10v60H0z" fill="#56bf85"/><rect y="92" width="1544" height="200" fill="#4b5a68"/><path d="M0 192h1544" stroke="#fff" stroke-width="6" stroke-dasharray="54 36"/><path d="M0 92h1544M0 291h1544" stroke="#fff" stroke-width="7"/>${range(20, i => `<rect x="${1410 + (i % 2) * 20}" y="${96 + Math.floor(i / 2) * 19.4}" width="20" height="19.400" fill="${(i + Math.floor(i / 2)) % 2 ? '#111' : '#fff'}"/>`).join('')}<g class="r0"><g transform="translate(110 136)">${carArt('#2f86ee', '#1757b3')}</g></g><g class="r1"><g transform="translate(110 236)">${carArt('#f0474b', '#b3262b')}</g></g></svg>`;
    return runner(s, goal, 1240);
  },
  rocket(s, goal) {
    s.innerHTML = `<svg viewBox="0 0 1544 300"><rect width="1544" height="300" fill="#0b2744"/>${range(70, i => `<circle cx="${(i * 233) % 1544}" cy="${(i * 97) % 300}" r="${1 + i % 3}" fill="#fff" opacity=".7"/>`).join('')}<path d="M0 0h70q50 150 0 300H0z" fill="#3aa66b"/><path d="M0 40q50 20 60 70T40 200L0 210z" fill="#2c85d8"/><circle cx="1500" cy="150" r="128" fill="#ffb36b"/><path d="M1500 22a128 128 0 0 0 0 256z" fill="#ffcf94"/><circle cx="1450" cy="110" r="18" fill="#e58c40"/><circle cx="1470" cy="200" r="26" fill="#e58c40"/><path d="M90 150h1290" stroke="#fff" opacity=".25" stroke-width="3" stroke-dasharray="6 16"/><g class="r0"><g transform="translate(140 78) rotate(45)">${svgI('rocket', -62, -62, 124)}</g><circle cx="140" cy="140" r="9" fill="${SIDE[0]}" stroke="#fff" stroke-width="3"/></g><g class="r1"><g transform="translate(140 216) rotate(45)">${svgI('rocket', -62, -62, 124)}</g><circle cx="140" cy="278" r="9" fill="${SIDE[1]}" stroke="#fff" stroke-width="3"/></g></svg>`;
    return runner(s, goal, 1180);
  },
  balon(s, goal) {
    const chim = (x, h) => `<path d="M${x} 300q8-${h} 26-${h}t30 ${h}z" fill="#e3b583"/><path d="M${x + 28} ${300 - h}q22 20 28 ${h}h-26z" fill="#c99560"/><path d="M${x + 6} ${304 - h}l22-34 26 34z" fill="#8d5f3c"/>`;
    s.innerHTML = `<svg viewBox="0 0 1544 300"><defs><linearGradient id="cs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9d7a"/><stop offset="1" stop-color="#ffe6b8"/></linearGradient></defs><rect width="1544" height="300" fill="url(#cs)"/><circle cx="1200" cy="180" r="70" fill="#fff3cf"/><path d="M0 230q300-70 620-20t500-30 424 30v90H0z" fill="#e9b48a"/>${[[60, 90], [180, 60], [420, 110], [560, 70], [820, 90], [930, 60], [1180, 100], [1330, 70]].map(c => chim(...c)).join('')}<path d="M0 285q800-20 1544 0v15H0z" fill="#b57f4f"/><path d="M1470 300V60" stroke="#fff" stroke-width="7"/>${turkishFlag(1474, 60, 66)}<g class="r0"><g transform="translate(90 92) scale(.95)">${balloonArt('#2f86ee', '#ffffff')}</g></g><g class="r1"><g transform="translate(90 178) scale(.95)">${balloonArt('#f0474b', '#ffe08a')}</g></g></svg>`;
    return runner(s, goal, 1270);
  }
};
const runner = (s, goal, d) => { const r = [s.querySelector('.r0'), s.querySelector('.r1')]; return (a, b) => [a, b].forEach((v, i) => { r[i].style.transform = `translateX(${v / goal * d}px)`; }); };

// 2) İLK BASAN — ortak cümle, doğru/yanlış
E.buzzer = (C, { items }) => {
  C.ask('Cümleyi dinle. Doğruysa yeşile, yanlışsa kırmızıya ilk sen bas!');
  const list = shuf(byG(items, C.g)), sc = [0, 0], n = list.length; let i = 0;
  const card = C.at('<div class="card stmt"></div>', 800, 300);
  const panes = [0, 1].map(p => {
    const b = C.add(`<div class="pane low" style="left:${p ? 812 : 28}px;background:${SIDE[p]}"><div class="pips"></div><div class="tf"><button class="opt yes">Doğru</button><button class="opt nope">Yanlış</button></div></div>`);
    [1, 0].forEach((v, k) => tap(b.querySelectorAll('button')[k], () => hit(p, v, b.querySelectorAll('button')[k])));
    return b;
  });
  let open = false, out;
  const pips = () => panes.forEach((b, p) => { b.firstChild.innerHTML = range(n, k => `<i class="${k < sc[p] ? 'on' : ''}"></i>`).join(''); });
  function show() {
    if (i >= n) { Snd.win(); return C.win(...sc); }
    out = [false, false]; open = true; C.prog(i, n); pips();
    panes.forEach(b => b.classList.remove('locked', 'won'));
    card.className = 'card stmt abs'; card.innerHTML = I(list[i][2], 170) + `<b>${list[i][0]}</b>`;
    C.said = [list[i][0], 'tr']; speak(list[i][0]);
  }
  function hit(p, v, b) {
    if (!open || out[p]) return;
    if (v === list[i][1]) { open = false; sc[p]++; Snd.ok(); C.spark(b); panes[p].classList.add('won'); reveal(); }
    else { out[p] = true; Snd.no(); panes[p].classList.add('locked'); if (out[0] && out[1]) { open = false; reveal(); } }
  }
  function reveal() { pips(); card.classList.add(list[i][1] ? 'isT' : 'isF'); card.insertAdjacentHTML('beforeend', `<em>${list[i][1] ? 'Doğru' : 'Yanlış'}</em>`); i++; C.after(2300, show); }
  show();
};

// 3) BALON PATLATMA
E.pop = (C, { round }) => {
  const total = 12; let got = 0, r, since = 9, inRound = 0, bs = [];
  const cols = [['#ff5a5f', '#d63a40'], ['#2f9bff', '#1a76d2'], ['#ffc42e', '#e09c00'], ['#35c27b', '#1c9a5b'], ['#ff8bc0', '#e2629d']];
  const newR = () => { r = round(C.g, Math.floor(got / 4)); inRound = 0; C.ask(r.ask, r.say, r.lang); if (r.say) speak(r.say, r.lang); bs.forEach(b => { b.old = true; b.e.classList.add('fade'); }); since = 9; };
  const lane = deck([170, 380, 590, 800, 1010, 1220, 1430]); let bad = 0;
  function spawn() {
    const good = bad >= 2 || Math.random() < .45; bad = good ? 0 : bad + 1;
    const it = good ? r.good() : r.bad(), c = it.color || pick(cols), x = lane();
    const dark = it.color && ['#ffffff', '#ffcd1f'].includes(it.color[0]);
    const e = C.at(`<div class="bal"><svg viewBox="0 0 160 220"><path d="M80 178q-14 20 0 42" stroke="#fff" stroke-width="3" fill="none"/><path d="M80 4c44 0 74 34 74 78 0 46-38 84-68 92l8 12H66l8-12C44 166 6 128 6 82 6 38 36 4 80 4z" fill="${c[0]}"/><path d="M112 12c26 14 42 40 42 70 0 46-38 84-68 92l8 12H80c40-40 66-110 32-174z" fill="${c[1]}"/><path d="M34 62q6-22 26-32" stroke="#fff" stroke-width="10" stroke-linecap="round" fill="none" opacity=".75"/></svg><span style="font-size:${(it.t || '').length > 7 ? 31 : fs(it.t || '', 58) * .8}px;color:${dark ? '#12304a' : '#fff'}">${it.t || ''}</span></div>`, x, 960);
    const b = { e, y: 960, x, v: 92 + C.g * 9 + rnd(26), ph: Math.random() * 6, good };
    bs.push(b);
    tap(e, () => {
      if (b.gone || b.old) return;
      if (b.good) {
        b.gone = true; Snd.pop(); C.spark({ x: b.x, y: b.y }); e.remove(); got++; inRound++; C.prog(got, total); Snd.ok();
        if (got >= total) return C.after(500, () => C.done()); if (got % 4 === 0) newR();
      } else C.no(e);
    });
  }
  newR(); C.prog(0, total);
  C.loop(dt => {
    if (got >= total) return;
    since += dt; if (since > 1.15 && bs.length < 9) { since = 0; spawn(); }
    bs.forEach(b => { b.y -= b.v * dt; b.ph += dt * 1.6; b.e.style.transform = `translate(-50%,-50%) translate(${Math.sin(b.ph) * 12}px,${b.y - 960}px)`; if (b.y < -40) { b.gone = true; b.e.remove(); } });
    bs = bs.filter(b => !b.gone);
  });
};

// 4) HAFIZA — iki oyuncu sırayla
E.memory = (C, { pairs, lang }) => {
  const n = [6, 8, 8, 10][C.g - 1], P = take(pairs(C.g), n), cols = n === 6 ? 4 : n === 8 ? 4 : 5, sc = [0, 0];
  let turn = 0, open = [], lock = false;
  const rows = Math.ceil(P.length * 2 / cols), cw = cols === 4 ? 232 : 206, ch = rows === 3 ? 214 : 162;
  const face = f => f.img ? I(f.img, Math.min(ch - 62, 130)) + (f.t ? `<b style="font-size:28px">${f.t}</b>` : '') : `<b style="font-size:${fs(f.t, 46)}px">${f.t}</b>`;
  const g = C.at(`<div class="grid" style="grid-template-columns:repeat(${cols},${cw}px);grid-auto-rows:${ch}px"></div>`, 800, 452);
  const team = [0, 1].map(p => C.at(`<div class="team" style="background:${SIDE[p]}">${kidSvg(p ? 3 : 0, 'cheer', 190)}<b>0</b></div>`, p ? 1475 : 125, 460));
  const who = () => { team.forEach((t, p) => t.classList.toggle('act', p === turn)); C.ask(turn ? 'Sıra kırmızı takımda. İki kart aç.' : 'Sıra mavi takımda. İki kart aç.'); };
  shuf(P.flatMap((p, i) => p.map(f => ({ f, i })))).forEach(c => {
    const e = el(`<div class="mem"><div class="bk">${bellMark}</div><div class="fr">${face(c.f)}</div></div>`, g);
    tap(e, () => {
      if (lock || e.classList.contains('open')) return;
      e.classList.add('open'); Snd.tap(); if (lang && c.f.say) speak(c.f.say, lang);
      open.push({ e, i: c.i });
      if (open.length < 2) return;
      lock = true; const [a, b] = open; open = [];
      if (a.i === b.i) C.after(550, () => { [a, b].forEach(x => { x.e.classList.add('p' + turn); }); Snd.ok(); C.spark(b.e); sc[turn]++; team[turn].querySelector('b').textContent = sc[turn]; lock = false; if (sc[0] + sc[1] === P.length) { Snd.win(); C.after(900, () => C.win(...sc)); } });
      else C.after(1500, () => { [a, b].forEach(x => x.e.classList.remove('open')); turn = 1 - turn; who(); lock = false; });
    });
  });
  who();
};
const bellMark = `<svg viewBox="0 0 60 60" width="64"><path d="M30 8c14 0 18 11 18 23 0 9 3 13 6 16H6c3-3 6-7 6-16C12 19 16 8 30 8z" fill="#fff"/><circle cx="30" cy="52" r="6" fill="#fff"/></svg>`;

// 5) AYIRMA — taşı veya kutuya dokun
E.sort = (C, { set }) => {
  const s = set(C.g), items = take(s.items, 12), k = s.bins.length; let i = 0, cur;
  C.ask(s.ask); const w = Math.min(470, 1480 / k);
  const bins = s.bins.map((b, j) => {
    const x = 800 + (j - (k - 1) / 2) * w, c = b.color || ['#1f7ae0', '#f2701d', '#1fa463', '#7d8a97'][j];
    const e = C.at(`<div class="bin" style="width:${w - 36}px"><svg viewBox="0 0 400 250" preserveAspectRatio="none"><path d="M18 40h364l-26 196q-2 12-14 12H58q-12 0-14-12z" fill="${c}"/><path d="M300 40h82l-26 196q-2 12-14 12h-70z" fill="#000" opacity=".12"/><rect x="4" y="16" width="392" height="36" rx="14" fill="${c}"/><rect x="4" y="16" width="392" height="36" rx="14" fill="#fff" opacity=".28"/></svg><b style="font-size:${fs(b.t || b, 44)}px">${b.t || b}</b></div>`, x, 676);
    tap(e, () => put(j)); return { e, box: { x: x - w / 2, y: 520, w, h: 300 } };
  });
  function next() {
    C.prog(i, items.length);
    if (i >= items.length) return C.done();
    const it = items[i];
    cur = C.at(`<div class="card item">${it.img ? I(it.img, 170) : ''}<b style="font-size:${it.img ? 38 : fs(it.t, 96) * (it.t.length < 3 ? 2 : 1.2)}px">${it.t}</b></div>`, 800, 300);
    cur.classList.add('pop'); carry(cur, (p, moved) => { if (!moved) return false; const j = bins.findIndex(b => inBox(p, b.box)); return j >= 0 && put(j); });
  }
  function put(j) {
    if (!cur) return false; const it = items[i], e = cur;
    if (it.bin === j) { cur = null; e.dataset.off = 1; const m = mid(bins[j].e); e.style.transition = 'all .35s'; e.style.left = m.x + 'px'; e.style.top = m.y + 'px'; e.style.marginLeft = e.style.marginTop = 0; e.style.opacity = 0; e.style.transform = 'translate(-50%,-50%) scale(.3)'; C.ok(bins[j].e); i++; C.after(380, () => { e.remove(); bins[j].e.classList.remove('ok'); next(); }); return true; }
    C.no(bins[j].e); if (it.why) C.tip(it.why); return false;
  }
  next();
};

// 6) SIRALAMA / KURMA — parçalara sırayla dokun
E.order = (C, { rounds, skin = 'tile' }) => {
  const R = rounds(C.g); let i = 0;
  function show() {
    C.prog(i, R.length); if (i >= R.length) return C.done();
    const r = R[i], n = r.sol.length, slots = Array(n).fill(null); C.clear(); C.ask(r.ask, r.say, r.lang); if (r.auto) speak(r.say, r.lang);
    if (r.img || r.head) C.at(`<div class="hint">${r.img ? I(r.img, 210) : ''}${r.head ? `<b>${r.head}</b>` : ''}</div>`, 800, r.img ? 230 : 170);
    const gap = 14, wide = r.sol.some(s => s.img), max = Math.max(...r.sol.map(s => s.t.length));
    const tw = Math.min(wide ? 250 : max < 3 ? 122 : Math.max(150, max * 24 + 44), (1480 - gap * (n - 1)) / n), th = wide ? 230 : max < 3 ? 126 : 118;
    const f = Math.min(max < 3 ? 78 : 54, (tw - 18) / (max * .56)), sy = wide ? 290 : r.img ? 425 : 330;
    const lab = t => (t.img ? I(t.img, Math.min(130, tw - 40)) : '') + `<b style="font-size:${t.img ? clamp((tw - 14) / (Math.max(...t.t.split(' ').map(x => x.length)) * .56), 19, 32) : f}px">${t.t}</b>`;
    const sx = k => 800 + (k - (n - 1) / 2) * (tw + gap);
    if (skin === 'train') C.at(`<svg width="1600" height="70" viewBox="0 0 1600 70"><path d="M0 14h1600" stroke="#6d4526" stroke-width="8"/>${range(40, k => `<path d="M${k * 41} 8v30" stroke="#6d4526" stroke-width="12"/>`).join('')}<path d="M0 10h1600" stroke="#dfe6ec" stroke-width="7"/></svg>`, 800, sy + th / 2 + 60);
    const se = r.sol.map((_, k) => {
      const e = C.at(`<div class="slot ${skin}" style="width:${tw}px;height:${th}px"><i>${n > 2 && skin !== 'letter' ? k + 1 : ''}</i>${skin === 'train' ? '<u></u><u></u>' : ''}</div>`, sx(k), sy);
      return e;
    });
    const pool = shuf(r.sol.concat(r.extra || []).map((t, k) => ({ t, k })));
    const m = pool.length, per = Math.min(m, Math.floor(1500 / (tw + gap)));
    const tiles = pool.map((o, k) => {
      const row = Math.floor(k / per), inRow = row === Math.floor((m - 1) / per) ? m - row * per : per;
      const hx = 800 + (k % per - (inRow - 1) / 2) * (tw + gap), hy = (wide ? 640 : 610) + row * (th + 16);
      const e = C.at(`<div class="tile ${skin}" style="width:${tw}px;height:${th}px;--c:${['#ff6b57', '#2f9bff', '#22b07d', '#f5a81c', '#d95aa0', '#6a7be0', '#12a5b5'][k % 7]}">${lab(o.t)}</div>`, hx, hy);
      const T = { e, o, hx, hy, at: -1 };
      const go = (x, y) => { e.style.transition = 'left .22s, top .22s, margin .22s'; e.style.left = x + 'px'; e.style.top = y + 'px'; e.style.marginLeft = e.style.marginTop = 0; };
      T.go = go; T.home = () => { if (T.at >= 0) slots[T.at] = null; T.at = -1; go(hx, hy); };
      carry(e, (p, moved) => {
        if (r.lock) return false;
        if (!moved) { if (T.at >= 0) { T.home(); return true; } const f0 = slots.indexOf(null); if (f0 < 0) return false; place(T, f0); return true; }
        const j = range(n).find(q => inBox(p, { x: sx(q) - tw / 2 - 8, y: sy - th / 2 - 50, w: tw + 16, h: th + 100 }));
        if (j == null) { T.home(); return true; } if (slots[j] && slots[j] !== T) slots[j].home(); place(T, j); return true;
      });
      e.addEventListener('keydown', ev => { if (ev.key === 'Enter' && !r.lock) { if (T.at >= 0) T.home(); else if (slots.includes(null)) place(T, slots.indexOf(null)); } }); e.tabIndex = 0;
      return T;
    });
    function place(T, j) {
      if (T.at >= 0) slots[T.at] = null; T.at = j; slots[j] = T; T.go(sx(j), sy); Snd.tap();
      if (slots.includes(null)) return;
      const cur = slots.map(x => x.o.t.t), good = [r.sol.map(x => x.t), ...(r.alt || [])].some(s => s.join('|') === cur.join('|'));
      if (good) { r.lock = true; slots.forEach((x, k) => C.after(k * 70, () => { x.e.classList.add('ok'); C.spark(x.e); })); C.ok(); if (r.after) speak(r.after, r.lang); i++; C.after(1700, show); }
      else C.after(350, () => { C.no(); slots.slice().forEach((x, k) => { if (x && x.o.t.t !== r.sol[k].t) { x.e.classList.remove('shake'); void x.e.offsetWidth; x.e.classList.add('shake'); C.after(450, () => x.home()); } }); });
    }
  }
  show();
};

// 7) RESİMLİ SORU
E.quiz = (C, { rounds, cols }) => {
  const R = rounds(C.g); let i = 0;
  function show() {
    C.prog(i, R.length); if (i >= R.length) return C.done();
    const r = R[i]; C.clear(); C.ask(r.ask, r.say, r.lang); if (r.auto) C.after(250, () => speak(r.say, r.lang));
    C.at(`<div class="card show">${r.show}</div>`, 800, 300);
    const n = r.opts.length, w = n <= 4 ? 350 : 280; let busy = false;
    if (r.replay) tap(C.root.querySelector('.show'), () => speak(r.say, r.lang) || C.tip(r.say));
    r.opts.forEach((o, k) => {
      const b = C.at(`<button class="opt big" style="width:${w}px;font-size:${fs(o.t || '', 60)}px">${o.html || o.t}</button>`, 800 + (k - (n - 1) / 2) * (w + 26), 670);
      tap(b, () => {
        if (busy || b.disabled) return;
        if (o.ok) { busy = true; b.classList.add('good'); C.ok(b); if (r.why) C.tip(r.why, 1900); i++; C.after(r.why ? 2000 : 1200, show); }
        else { b.classList.add('bad'); b.disabled = true; C.no(b); }
      });
    });
  }
  show();
};

// 8) EŞLEŞTİRME — çizgi çek
E.link = (C, { rounds }) => {
  const R = rounds(C.g); let i = 0;
  function show() {
    C.prog(i, R.length); if (i >= R.length) return C.done();
    const r = R[i], n = r.pairs.length, h = 690 / n; let left = n, sel = null; C.clear(); C.ask(r.ask);
    const svg = C.add('<svg class="lines" viewBox="0 0 1600 900" width="1600" height="900"></svg>');
    const mk = (tag, a) => { const e = document.createElementNS('http://www.w3.org/2000/svg', tag); for (const k in a) e.setAttribute(k, a[k]); svg.append(e); return e; };
    const line = (a, b, c) => mk('line', { x1: a.x, y1: a.y, x2: b.x, y2: b.y, stroke: c, 'stroke-width': 12, 'stroke-linecap': 'round' });
    const cs = ['#e5342c', '#1f7ae0', '#f2a100', '#1fa463', '#8b4fd8'];
    const col = (list, x, w, side) => list.map((p, k) => {
      const y = 118 + h * (k + .5), v = p.f[side];
      const e = C.at(`<div class="lk" style="width:${w}px;height:${h - 18}px">${v.img ? I(v.img, h - 40, v.shadow ? 'filter:brightness(0) opacity(.75)' : '') : ''}${v.t ? `<b style="font-size:${Math.min(fs(v.t, 46), h * .42)}px">${v.t}</b>` : ''}</div>`, x, y);
      return { e, id: p.id, pin: { x: side ? x - w / 2 : x + w / 2, y }, box: { x: x - w / 2, y: y - h / 2, w, h } };
    });
    const ps = r.pairs.map((f, id) => ({ f, id }));
    const L = col(shuf(ps), 330, 420, 0), Rr = col(shuf(ps), 1210, 620, 1);
    function join(a, b) {
      sel = null; L.forEach(x => x.e.classList.remove('sel'));
      if (a.id === b.id) { a.done = b.done = true; line(a.pin, b.pin, cs[a.id]); [a, b].forEach(x => { x.e.classList.add('done'); x.e.style.setProperty('--c', cs[a.id]); }); C.ok(); C.spark(b.pin); if (r.lang) speak(r.pairs[a.id][1].t, r.lang); if (!--left) { i++; C.after(1500, show); } }
      else C.no(b.e);
    }
    L.forEach(a => {
      let ln; a.e.tabIndex = 0;
      drag(a.e, {
        start() { if (a.done) return false; L.forEach(x => x.e.classList.remove('sel')); a.e.classList.add('sel'); sel = a; Snd.tap(); ln = line(a.pin, a.pin, '#12304a'); },
        move(p) { ln.setAttribute('x2', p.x); ln.setAttribute('y2', p.y); },
        end(p) { ln.remove(); const b = Rr.find(x => !x.done && inBox(p, x.box)); if (b) join(a, b); }
      });
      a.e.addEventListener('keydown', ev => { if (ev.key === 'Enter' && !a.done) { L.forEach(x => x.e.classList.remove('sel')); a.e.classList.add('sel'); sel = a; } });
    });
    Rr.forEach(b => tap(b.e, () => { if (sel && !b.done) join(sel, b); }));
  }
  show();
};
