// ---------- Kendine özgü oyunlar ----------
const OKBTN = (t = 'Kontrol et') => `<button class="go">${t}</button>`;

// SAAT
const HR = { y: ['', 'biri', 'ikiyi', 'üçü', 'dördü', 'beşi', 'altıyı', 'yediyi', 'sekizi', 'dokuzu', 'onu', 'on biri', 'on ikiyi'], e: ['', 'bire', 'ikiye', 'üçe', 'dörde', 'beşe', 'altıya', 'yediye', 'sekize', 'dokuza', 'ona', 'on bire', 'on ikiye'], n: ['', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz', 'on', 'on bir', 'on iki'] };
const MN = { 5: 'beş', 10: 'on', 15: 'çeyrek', 20: 'yirmi', 25: 'yirmi beş' };
function saatOku(h, m) {
  if (m === 0) return `Saat ${HR.n[h]}`;
  if (m === 30) return h === 12 ? 'Saat yarım' : `Saat ${HR.n[h]} buçuk`;
  return m < 30 ? `Saat ${HR.y[h]} ${MN[m]} geçiyor` : `Saat ${HR.e[h % 12 + 1]} ${MN[60 - m]} var`;
}
E.clock = C => {
  const N = 8; let i = 0;
  const f = C.at(`<svg width="640" height="640" viewBox="-160 -160 320 320" style="touch-action:none"><circle r="156" fill="#0b2744" opacity=".18" cy="6"/><circle r="154" fill="#e2453c"/><path d="M-109-109A154 154 0 0 1 109 109L98 98A139 139 0 0 0-98-98z" fill="#ff7a62"/><circle r="136" fill="#fff"/><g>${range(60, k => `<path d="M0-130V${k % 5 ? -124 : -116}" stroke="#12304a" stroke-width="${k % 5 ? 1.5 : 4}" transform="rotate(${k * 6})"/>`).join('')}${range(12, k => { const a = (k + 1) * Math.PI / 6; return `<text x="${97 * Math.sin(a)}" y="${-97 * Math.cos(a) + 10}" text-anchor="middle" font-size="28" font-weight="800" fill="#12304a">${k + 1}</text>`; }).join('')}${C.g > 1 ? range(12, k => { const a = (k + 1) * Math.PI / 6; return `<text x="${146 * Math.sin(a)}" y="${-146 * Math.cos(a) + 4}" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">${(k + 1) * 5}</text>`; }).join('') : ''}</g><g class="hh"><path d="M0 14V-62" stroke="#1f7ae0" stroke-width="13" stroke-linecap="round"/></g><g class="mm"><path d="M0 18V-104" stroke="#12304a" stroke-width="8" stroke-linecap="round"/></g><circle r="10" fill="#ffc21f" stroke="#12304a" stroke-width="4"/></svg>`, 470, 456);
  const box = C.add(`<div class="side" style="left:880px;top:170px;width:620px"><div class="card digi"><span></span><b></b></div><div class="legend"><i style="background:#1f7ae0"></i>Kısa kol (akrep): saat<br><i style="background:#12304a"></i>Uzun kol (yelkovan): dakika</div>${OKBTN()}</div>`);
  let h, m, th, tm, mode, lastM;
  const step = C.g === 1 ? 30 : C.g === 2 ? 15 : 5;
  const paint = () => { f.querySelector('.hh').style.transform = `rotate(${(h % 12) * 30 + m / 2}deg)`; f.querySelector('.mm').style.transform = `rotate(${m * 6}deg)`; };
  function show() {
    C.prog(i, N); if (i >= N) return C.done();
    do { th = ri(1, 12); tm = C.g === 1 && i < 4 ? 0 : pick(range(60 / step, k => k * step)); } while (th === h && tm === m);
    h = 12; m = 0; if (th === 12 && tm === 0) th = 3; paint();
    const s = saatOku(th, tm); C.ask('Akrep ve yelkovanı sürükle, saati göster.', s);
    box.querySelector('span').textContent = s;
    const d = C.g === 4 ? (th % 12) + 12 : th; box.querySelector('b').textContent = `${String(d).padStart(2, '0')}:${String(tm).padStart(2, '0')}`;
  }
  drag(f, {
    start(p) { const x = p.x - 470, y = p.y - 456, r = Math.hypot(x, y); const a = (Math.atan2(x, -y) * 180 / Math.PI + 360) % 360; const da = t => Math.abs((a - t + 540) % 360 - 180); mode = r < 135 && da((h % 12) * 30 + m / 2) < da(m * 6) + 8 ? 'h' : 'm'; if (r > 150) mode = 'm'; lastM = m; Snd.tap(); },
    move(p) {
      const a = (Math.atan2(p.x - 470, 456 - p.y) * 180 / Math.PI + 360) % 360;
      if (mode === 'h') { h = Math.round((a - m / 2 + 360) / 30) % 12 || 12; }
      else { const nm = Math.round(a / 6 / step) * step % 60; if (nm !== m) { if (lastM > 40 && nm < 20) h = h % 12 + 1; else if (lastM < 20 && nm > 40) h = (h + 10) % 12 + 1; m = lastM = nm; Snd.tone(1200, .02, 'square', .03); } }
      paint();
    }
  });
  tap(box.querySelector('.go'), () => {
    if (C.busy) return;
    if (h === th && m === tm) { C.busy = 1; C.ok(); C.spark({ x: 470, y: 456 }); speak(saatOku(th, tm)); i++; C.after(1600, () => { C.busy = 0; show(); }); }
    else { C.no(box.querySelector('.digi')); C.tip(h !== th && m !== tm ? 'İki kola da bir daha bak.' : m === tm ? 'Kısa kola bir daha bak.' : 'Uzun kola bir daha bak.'); }
  });
  show();
};

// KANTİN — değerler kuruş cinsinden
const money = v => v % 100 ? `${Math.floor(v / 100)},${String(v % 100).padStart(2, '0')} TL` : `${v / 100} TL`;
function cash(v) {
  const c = { 500: '#9a7351', 1000: '#d6554f', 2000: '#3f9e68', 5000: '#e78a35', 10000: '#3a78c9', 20000: '#a65bb5' }[v];
  if (c) return `<svg width="190" height="96" viewBox="0 0 190 96"><rect width="190" height="96" rx="9" fill="${c}"/><rect x="7" y="7" width="176" height="82" rx="5" fill="none" stroke="#fff" stroke-width="2" opacity=".6"/><circle cx="142" cy="48" r="27" fill="#fff" opacity=".22"/><path d="M120 76q22-34 44 0z" fill="#fff" opacity=".35"/><text x="20" y="64" font-size="46" font-weight="800" fill="#fff">${v / 100}</text><text x="${v < 1000 ? 54 : v < 10000 ? 78 : 104}" y="64" font-size="20" font-weight="700" fill="#fff">TL</text></svg>`;
  const k = v < 100;
  return `<svg width="96" height="96" viewBox="0 0 96 96"><circle cx="48" cy="50" r="45" fill="#8a7440"/><circle cx="48" cy="47" r="45" fill="${k ? '#e9c258' : '#d9dfe4'}"/><circle cx="48" cy="47" r="32" fill="${k ? '#f7d983' : '#f3cf6b'}"/><text x="48" y="54" text-anchor="middle" font-size="30" font-weight="800" fill="#5a4312">${k ? v : 1}</text><text x="48" y="70" text-anchor="middle" font-size="14" font-weight="700" fill="#5a4312">${k ? 'Kr' : 'TL'}</text></svg>`;
}
E.shop = C => {
  const goods = [['sandwich', 'tost'], ['red-apple', 'elma'], ['pbottle', 'su'], ['beverage-box', 'meyve suyu'], ['pencil', 'kalem'], ['notebook', 'defter'], ['pretzel', 'simit'], ['banana', 'muz'], ['glass-of-milk', 'süt'], ['eraser', 'silgi'], ['cupcake', 'kek'], ['ruler', 'cetvel']];
  const coins = { 1: [100, 500, 1000], 2: [100, 500, 1000, 2000, 5000], 3: [100, 500, 1000, 2000, 5000, 10000], 4: [25, 50, 100, 500, 1000, 2000, 5000] }[C.g];
  const N = 6, next = deck(goods); let i = 0, paid, price, its;
  C.add(`<svg class="fill" viewBox="0 0 1600 900" width="1600" height="900"><path d="M60 118h1480v70H60z" fill="#c9762f"/>${range(12, k => `<path d="M${60 + k * 123.4} 118h123.400v62a61.700 40 0 0 1-123.400 0z" fill="${k % 2 ? '#fff' : '#e2453c'}"/>`).join('')}<path d="M60 218h20v400H60zM1520 218h20v400h-20z" fill="#a85c22"/><path d="M30 610h1540v44H30z" fill="#e79a4d"/><path d="M50 654h1500v170H50z" fill="#c9762f"/></svg>`);
  const shelf = C.add('<div class="shelf"></div>'), till = C.add('<div class="till"><span>Tezgâh</span><div></div><b></b></div>'), tray = C.add('<div class="coins"></div>');
  const btn = C.at(OKBTN('Öde'), 1390, 560);
  coins.forEach(v => { const b = el(`<button class="cash" aria-label="${money(v)}">${cash(v)}</button>`, tray); tap(b, () => { if (paid.length < 14 && !C.busy) { paid.push(v); Snd.tone(1500, .08, 'triangle', .12); draw(); } }); });
  const sum = () => paid.reduce((a, b) => a + b, 0);
  function draw() {
    const d = till.children[1]; d.innerHTML = '';
    paid.forEach((v, k) => { const b = el(`<button class="cash sm" aria-label="${money(v)} geri al">${cash(v)}</button>`, d); tap(b, () => { if (C.busy) return; paid.splice(k, 1); Snd.tap(); draw(); }); });
    till.children[2].textContent = C.g < 3 ? 'Toplam: ' + money(sum()) : paid.length ? 'Geri almak için paraya dokun' : 'Paraları buraya koy';
  }
  function show() {
    C.prog(i, N); if (i >= N) return C.done(); paid = [];
    const n = C.g === 1 ? 1 : C.g === 4 ? 1 + i % 2 : 2;
    its = range(n, () => { const g = next(); const p = C.g === 1 ? ri(2, 19) * 100 : C.g === 2 ? ri(5, 45) * 100 : C.g === 3 ? ri(20, 95) * 100 : ri(8, 160) * 25; return [...g, p]; });
    price = its.reduce((a, b) => a + b[2], 0);
    shelf.innerHTML = its.map(t => `<div>${I(t[0], 150)}<span>${t[1]}</span><b>${money(t[2])}</b></div>`).join('');
    C.ask(n > 1 ? 'İki ürünün toplamını tam olarak öde.' : 'Ürünün fiyatını tam olarak öde.'); draw();
  }
  tap(btn, () => {
    if (C.busy) return;
    if (sum() === price) { C.busy = 1; C.ok(btn); C.tip('Afiyet olsun! Toplam ' + money(price), 1500); i++; C.after(1600, () => { C.busy = 0; btn.classList.remove('ok'); show(); }); }
    else { C.no(till); C.tip(sum() < price ? 'Eksik para verdin.' : 'Fazla para verdin.'); }
  });
  show();
};

// PİZZA
E.pizza = C => {
  const N = 8, gen = {
    1: () => pick([[2, 1, 'Yarım pizza'], [4, 2, 'Yarım pizza'], [2, 2, 'Bütün pizza'], [4, 4, 'Bütün pizza'], [6, 3, 'Yarım pizza'], [8, 4, 'Yarım pizza']]),
    2: () => pick([[4, 1, 'Çeyrek pizza'], [8, 2, 'Çeyrek pizza'], [4, 2, 'Yarım pizza'], [8, 4, 'Yarım pizza'], [6, 3, 'Yarım pizza'], [8, 8, 'Bütün pizza']]),
    3: () => { const b = ri(3, 8), a = ri(1, b - 1); return [b, a, null, a, b]; },
    4: () => { const [b, k] = pick([[3, 2], [4, 2], [5, 2], [3, 3], [4, 3], [6, 2], [2, 5], [3, 4]]), a = ri(1, b - 1); return [b * k, a * k, null, a, b]; }
  }[C.g];
  let i = 0, r, on, last; const top = C.at('<div class="card frac"></div>', 1230, 330), btn = C.at(OKBTN('Servis et'), 1230, 640), pz = C.at('<div></div>', 520, 460);
  function show() {
    C.prog(i, N); if (i >= N) return C.done(); let t = 0;
    do r = gen(); while (r.join() === last && t++ < 9); last = r.join(); on = new Set(); C.busy = 0; btn.classList.remove('ok');
    const T = r[2]; C.ask(T ? `${T} kadar dilime dokun.` : C.g === 4 ? `${r[0]} dilimin ${r[3]}/${r[4]} kadarını seç.` : 'Kesir kadar dilime dokun.', T || `${r[4]} parçadan ${r[3]} tanesi`);
    top.innerHTML = T ? `<b style="font-size:74px">${T}</b>` : `<div class="fr2"><b>${r[3]}</b><b>${r[4]}</b></div>`; draw();
  }
  function draw() {
    const n = r[0], pol = (rr, a) => [rr * Math.sin(a), -rr * Math.cos(a)];
    pz.innerHTML = `<svg width="700" height="700" viewBox="-175 -175 350 350"><ellipse cy="10" rx="172" ry="168" fill="#000" opacity=".16"/><circle r="170" fill="#c98a4b"/><circle r="160" fill="#e0a868"/>${range(n, k => {
      const a0 = k * 2 * Math.PI / n, a1 = (k + 1) * 2 * Math.PI / n, am = (a0 + a1) / 2, big = n === 2 ? 0 : 0, s = on.has(k), off = s ? 13 : 2.5, [dx, dy] = pol(off, am);
      const w = R => { const [x0, y0] = pol(R, a0), [x1, y1] = pol(R, a1); return `M0 0L${x0} ${y0}A${R} ${R} 0 ${big} 1 ${x1} ${y1}z`; };
      const tp = (R, da) => pol(R, am + da * (a1 - a0));
      const q = n <= 4 ? [[95, -.28], [95, .28], [55, 0], [112, 0]] : n <= 8 ? [[104, -.22], [100, .24], [62, 0]] : [[104, 0], [66, 0]];
      return `<g data-k="${k}" role="button" tabindex="0" style="transform:translate(${dx}px,${dy}px);cursor:pointer;transition:transform .2s"><path d="${w(143)}" fill="#d98b3a"/><path d="${w(128)}" fill="#e2432f"/><path d="${w(122)}" fill="${s ? '#ffe26b' : '#ffc94d'}"/>${q.map((c, j) => { const [x, y] = tp(...c), z = n > 8 ? 8 : 12; return j % 3 === 2 ? `<ellipse cx="${x}" cy="${y}" rx="${z * .8}" ry="${z * .45}" fill="#3e9b4f" transform="rotate(${k * 40} ${x} ${y})"/>` : `<circle cx="${x}" cy="${y}" r="${z}" fill="#c9372c"/><circle cx="${x - 3}" cy="${y - 3}" r="${z * .3}" fill="#ec7a63"/>`; }).join('')}${s ? `<path d="${w(143)}" fill="none" stroke="#1f7ae0" stroke-width="5" stroke-linejoin="round"/>` : ''}</g>`;
    }).join('')}</svg>`;
    pz.querySelectorAll('g[data-k]').forEach(g => tap(g, () => { if (C.busy) return; const k = +g.dataset.k; on.has(k) ? on.delete(k) : on.add(k); Snd.tap(); draw(); }));
  }
  tap(btn, () => { if (C.busy) return; if (on.size === r[1]) { C.busy = 1; C.ok(btn); C.tip(`Doğru! ${r[0]} dilimden ${r[1]} dilim.`, 1500); i++; C.after(1600, show); } else { C.no(pz); C.tip(on.size < r[1] ? 'Daha fazla dilim gerek.' : 'Çok fazla dilim seçtin.'); } });
  show();
};

// TERAZİ
E.scale = C => {
  const N = 7, W8 = { 1: [1, 2, 5, 10], 2: [1, 5, 10, 20, 50], 3: [1, 5, 10, 50, 100], 4: [10, 50, 100, 500, 1000] }[C.g];
  const gen = { 1: () => { const a = ri(2, 9), b = ri(1, 9); return [`${a} + ${b}`, a + b]; }, 2: () => { const a = ri(11, 60), b = ri(5, 35); return Math.random() < .5 ? [`${a} + ${b}`, a + b] : [`${a + b} − ${b}`, a]; }, 3: () => { if (Math.random() < .5) { const a = ri(3, 9), b = ri(3, 9); return [`${a} × ${b}`, a * b]; } const a = ri(60, 160), b = ri(20, 90); return [`${a} + ${b}`, a + b]; }, 4: () => { const a = ri(12, 48) * 10, b = ri(2, 4); return Math.random() < .5 ? [`${a} × ${b}`, a * b] : [`${a * b} ÷ ${b}`, a]; } }[C.g];
  let i = 0, r, put; C.ask('Sağ kefeye ağırlık koy, iki tarafı eşitle.');
  const s = C.add('<div class="fill"></div>'), tray = C.add('<div class="coins"></div>');
  const wsvg = (v, k = 1) => { const c = { 1: '#f2a100', 2: '#1fa463', 5: '#1f7ae0', 10: '#e2453c', 20: '#8b4fd8', 50: '#12a5b5', 100: '#d6457f', 500: '#4b5a68', 1000: '#a85c22' }[v]; return `<svg width="${112 * k}" height="${116 * k}" viewBox="0 0 112 116"><path d="M40 26V14q0-10 16-10t16 10v12" fill="none" stroke="#5f6f7e" stroke-width="9"/><path d="M26 26h60l22 78q2 10-8 10H12q-10 0-8-10z" fill="${c}"/><path d="M66 26h20l22 78q2 10-8 10H78q10-40-12-88z" fill="#000" opacity=".14"/><text x="54" y="88" text-anchor="middle" font-size="${v > 99 ? 36 : 44}" font-weight="800" fill="#fff">${v}</text></svg>`; };
  W8.forEach(v => tap(el(`<button class="cash" aria-label="${v}">${wsvg(v)}</button>`, tray), () => { if (!C.busy && put.length < 12) { put.push(v); Snd.tone(300, .12, 'triangle', .2); draw(); } }));
  const sum = () => put.reduce((a, b) => a + b, 0);
  s.innerHTML = `<svg viewBox="0 0 1600 900" width="1600" height="900" style="pointer-events:none"><path d="M640 640h320l40 34H600z" fill="#8f5b2a"/><path d="M776 250h48l14 392H762z" fill="#d9a566"/><path d="M804 250h20l14 392h-26z" fill="#b57f4f"/><g class="beam"><rect x="330" y="236" width="940" height="26" rx="13" fill="#12304a"/><circle cx="800" cy="249" r="30" fill="#ffc21f" stroke="#12304a" stroke-width="8"/></g><g class="pl"><path d="M345 249L200 470M345 249L490 470" stroke="#5f6f7e" stroke-width="6"/><path d="M170 468h350q-20 72-175 72T170 468z" fill="#2f9bff"/><path d="M170 468h350v12H170z" fill="#8fcbff"/></g><g class="pr"><path d="M1255 249l-145 221M1255 249l145 221" stroke="#5f6f7e" stroke-width="6"/><path d="M1080 468h350q-20 72-175 72t-175-72z" fill="#ff6b57"/><path d="M1080 468h350v12h-350z" fill="#ffb3a6"/></g></svg><div class="abs load" style="left:345px"></div><div class="abs wts" style="left:1255px"></div><div class="abs eq" style="left:800px;top:172px"></div>`;
  function draw(first) {
    const d = r[1] - sum(), t = clamp(d / r[1] * 11, -9, 9) || 0, dy = Math.sin(t * Math.PI / 180) * 455, q = c => s.querySelector(c);
    q('.beam').style.transform = `rotate(${-t}deg)`; q('.pl').style.transform = `translateY(${dy}px)`; q('.pr').style.transform = `translateY(${-dy}px)`;
    q('.load').style.top = 402 + dy + 'px'; q('.wts').style.top = 402 - dy + 'px';
    q('.load').innerHTML = `<b>${r[0]}</b>`;
    q('.wts').innerHTML = put.map((v, k) => `<button class="cash" data-k="${k}" aria-label="${v} geri al">${wsvg(v, put.length > 6 ? .42 : put.length > 3 ? .54 : .74)}</button>`).join('');
    s.querySelectorAll('.wts button').forEach(b => tap(b, () => { if (C.busy) return; put.splice(+b.dataset.k, 1); Snd.tap(); draw(); }));
    q('.eq').innerHTML = `${r[0]} ${d === 0 ? '=' : '≠'} ${sum()}`; q('.eq').classList.toggle('on', d === 0);
    if (d === 0 && !first) { C.busy = 1; C.ok(); C.spark({ x: 800, y: 249 }); i++; C.after(1700, show); }
    else if (d < 0) { C.errs += .5; C.tip('Sağ kefe ağır geldi. Ağırlığa dokunup geri al.', 1800); }
  }
  function show() { C.prog(i, N); if (i >= N) return C.done(); C.busy = 0; r = gen(); put = []; draw(true); }
  show();
};

// SAYI KAPMACA — sırayla, dörtlü yap
E.grab = C => {
  const op = { 1: () => { const a = ri(1, 10), b = ri(1, 10); return Math.random() < .5 ? [`${a} + ${b}`, a + b] : [`${a + b} − ${b}`, a]; }, 2: () => { const a = ri(10, 60), b = ri(3, 35); return Math.random() < .3 ? (() => { const x = ri(1, 5), y = ri(1, 10); return [`${x} × ${y}`, x * y]; })() : Math.random() < .5 ? [`${a} + ${b}`, a + b] : [`${a + b} − ${b}`, a]; }, 3: () => { const a = ri(3, 9), b = ri(3, 9); return Math.random() < .6 ? [`${a} × ${b}`, a * b] : [`${a * b} ÷ ${b}`, a]; }, 4: () => { const a = ri(11, 35), b = ri(3, 9); return Math.random() < .6 ? [`${a} × ${b}`, a * b] : [`${a * b} ÷ ${b}`, a]; } }[C.g];
  const cells = [], used = new Set(); let guard = 0;
  while (cells.length < 25 && guard++ < 5000) { const o = op(); if (!used.has(o[1])) { used.add(o[1]); cells.push({ q: o[0], v: o[1], own: -1 }); } }
  let k = 1; while (cells.length < 25) { if (!used.has(k)) { used.add(k); cells.push({ q: `${k + 3} − 3`, v: k, own: -1 }); } k++; }
  let turn = 0, cur, lock = false; const sc = [0, 0];
  const g = C.at('<div class="grid" style="grid-template-columns:repeat(5,146px);grid-auto-rows:116px;gap:12px"></div>', 800, 498);
  const team = [0, 1].map(p => C.at(`<div class="team" style="background:${SIDE[p]}">${kidSvg(p ? 1 : 2, 'stand', 190)}<b>0</b></div>`, p ? 1420 : 180, 500));
  shuf(cells).forEach((c, i) => { cells[i] = c; });
  const list = shuf(cells);
  list.forEach((c, i) => { c.i = i; c.e = el(`<button class="opt num">${c.v}</button>`, g); tap(c.e, () => {
    if (lock || c.own >= 0) return; lock = true;
    if (c === cur) { c.own = turn; c.e.style.cssText = `background:${SIDE[turn]};color:#fff`; sc[turn]++; team[turn].querySelector('b').textContent = sc[turn]; Snd.ok(); C.spark(c.e); const w = line(turn); if (w) { w.forEach(j => list[j].e.classList.add('glow')); Snd.win(); return C.after(1800, () => C.win(turn === 0 ? 1 : 0, turn === 1 ? 1 : 0)); } }
    else { Snd.no(); c.e.classList.add('bad'); cur.e.classList.add('hintc'); C.after(1300, () => { c.e.classList.remove('bad'); cur.e.classList.remove('hintc'); }); }
    C.after(c === cur ? 500 : 1400, () => { turn = 1 - turn; ask(); });
  }); });
  function line(p) { for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) for (const [dx, dy] of [[1, 0], [0, 1], [1, 1], [1, -1]]) { const L = range(4, t => [x + dx * t, y + dy * t]); if (L.every(([a, b]) => a >= 0 && a < 5 && b >= 0 && b < 5 && list[b * 5 + a].own === p)) return L.map(([a, b]) => b * 5 + a); } return null; }
  function ask() { const free = list.filter(c => c.own < 0); if (!free.length) return C.win(...sc); cur = pick(free); lock = false; team.forEach((t, p) => t.classList.toggle('act', p === turn)); C.ask(`${turn ? 'Kırmızı' : 'Mavi'} takım: <strong>${cur.q}</strong> = ? &nbsp; Dört kareyi yan yana getir!`, cur.q.replace('−', 'eksi').replace('×', 'çarpı').replace('÷', 'bölü').replace('+', 'artı')); }
  ask();
};

// YAZMA — tahtada parmakla
E.trace = C => {
  const L = byG(D.yaz, C.g), N = C.g === 1 ? 6 : 5, list = take(L, N); let i = 0;
  const cv = C.at('<canvas width="1200" height="640" class="paper"></canvas>', 800, 452), x = cv.getContext('2d'), mk = document.createElement('canvas'); mk.width = 300; mk.height = 160;
  const tools = C.add('<div class="tools"></div>'); let ink = '#1f7ae0', hit, need, out, M, busy, strokes;
  ['#1f7ae0', '#e2453c', '#1fa463', '#f2a100'].forEach((c, k) => { const b = el(`<button class="pen" style="background:${c}" aria-label="kalem ${k + 1}"></button>`, tools); tap(b, () => { ink = c; [...tools.children].forEach(q => q.classList.toggle('on', q === b)); }); });
  tools.children[0].classList.add('on');
  const cl = C.at(OKBTN('Temizle'), 1490, 740); tap(cl, () => !busy && show());
  const font = px => `700 ${px}px Andika, sans-serif`;
  function show() {
    C.prog(i, N); if (i >= N) return C.done(); const t = list[i]; busy = false; C.ask(`Üstünden giderek yaz: <strong>${t}</strong>`, t); if (C.g > 1) speak(t);
    x.clearRect(0, 0, 1200, 640); x.fillStyle = '#fffdf6'; x.fillRect(0, 0, 1200, 640);
    let px = 560; x.font = font(px); px = Math.min(px, 560 * 1050 / x.measureText(t).width); const base = 330 + px * .24;
    x.lineWidth = 3; [[base, '#e2453c'], [base - px * .5, '#8fc4f0'], [base - px * .76, '#8fc4f0'], [base + px * .24, '#8fc4f0']].forEach(([y, c]) => { x.strokeStyle = c; x.beginPath(); x.moveTo(0, y); x.lineTo(1200, y); x.stroke(); });
    x.font = font(px); x.textAlign = 'center'; x.fillStyle = '#d3dbe2'; x.fillText(t, 600, base);
    const m = mk.getContext('2d'); m.setTransform(1, 0, 0, 1, 0, 0); m.clearRect(0, 0, 300, 160); m.setTransform(.25, 0, 0, .25, 0, 0); m.font = font(px); m.textAlign = 'center'; m.fillText(t, 600, base);
    const d = m.getImageData(0, 0, 300, 160).data; M = new Uint8Array(48000); need = 0; for (let k = 0; k < 48000; k++) if (d[k * 4 + 3] > 110) { M[k] = 1; need++; }
    hit = 0; out = 0; strokes = px * .13;
  }
  const dot = (a, b) => {
    x.strokeStyle = ink; x.lineWidth = strokes; x.lineCap = 'round'; x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y + .1); x.stroke();
    const n = Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / 8) + 1, R = Math.ceil(strokes / 8);
    for (let s = 0; s <= n; s++) { const cx = (a.x + (b.x - a.x) * s / n) / 4, cy = (a.y + (b.y - a.y) * s / n) / 4; if (!M[Math.round(cy) * 300 + Math.round(cx)]) out++; for (let u = -R; u <= R; u++) for (let v = -R; v <= R; v++) if (u * u + v * v <= R * R) { const X = Math.round(cx + u), Y = Math.round(cy + v), k = Y * 300 + X; if (X >= 0 && X < 300 && Y >= 0 && Y < 160 && M[k] === 1) { M[k] = 2; hit++; } } }
  };
  const loc = p => ({ x: p.x - 200, y: p.y - 132 }); let last;
  drag(cv, { start(p) { if (busy) return false; last = loc(p); dot(last, last); }, move(p) { if (busy) return; const q = loc(p); dot(last, q); last = q; }, end() {
    if (busy) return; if (hit / need > .86) { busy = true; if (out > need * .5) C.errs++; C.ok(); C.spark({ x: 800, y: 452 }); speak(list[i]); i++; C.after(1500, show); } } });
  document.fonts.load('700 100px Andika', 'ağışçöü').then(() => { if (!C.dead) show(); });
};

// HECE MAKASI
E.syll = C => {
  const list = take(byG(D.hece, C.g), 8); let i = 0;
  const row = C.at('<div class="cut"></div>', 800, 360), out = C.at('<div class="cnt"></div>', 800, 560), btn = C.at(OKBTN(), 800, 700); let cuts, sol, w;
  function show() {
    C.prog(i, 8); if (i >= 8) return C.done(); C.busy = 0; btn.classList.remove('ok'); const sy = list[i].split('-'); w = sy.join(''); sol = new Set(); let p = 0; sy.slice(0, -1).forEach(s => { p += s.length; sol.add(p); }); cuts = new Set(); C.ask('Kelimeyi hecelerine ayır: harflerin arasına dokun.', w); draw();
  }
  function draw() {
    const z = Math.min(150, 1250 / w.length); row.innerHTML = '';
    [...w].forEach((ch, k) => {
      if (k) { const b = el(`<button class="gap ${cuts.has(k) ? 'on' : ''}" aria-label="kes" style="height:${z * 1.5}px;width:${cuts.has(k) ? 64 : Math.max(34, z * .3)}px">${cuts.has(k) ? I('scissors', 54) : '<i></i>'}</button>`, row); tap(b, () => { if (C.busy) return; cuts.has(k) ? cuts.delete(k) : cuts.add(k); Snd.tone(cuts.has(k) ? 1400 : 500, .06, 'square', .06); draw(); }); }
      const part = [...cuts].filter(c => c <= k).length; el(`<span style="font-size:${z}px;color:${['#1f7ae0', '#e2453c', '#1a8f56', '#8b4fd8', '#d97800', '#0b8c9a'][part % 6]}">${ch}</span>`, row);
    });
    out.textContent = `${cuts.size + 1} hece`;
  }
  tap(btn, () => { if (C.busy) return; if (cuts.size === sol.size && [...cuts].every(c => sol.has(c))) { C.busy = 1; C.ok(btn); speak(list[i].split('-').join(', ')); i++; C.after(1900, show); } else { C.no(row); C.tip(cuts.size !== sol.size ? `Bu kelime ${sol.size + 1} heceli.` : 'Hece sayısı doğru, kesim yerini değiştir.'); } });
  show();
};

// KELİME AVI
E.search = (C, { rounds }) => {
  const R = rounds(C.g); let i = 0;
  function show() {
    C.prog(i, R.length); if (i >= R.length) return C.done();
    const [title, words, up2] = R[i], U = words.map(w => up2(w)), n = Math.max([7, 8, 9, 10][C.g - 1], ...U.map(u => u.length)); C.clear(); C.ask(`${title}: harflerin üstünden parmağını kaydır.`, title);
    const dirs = C.g < 3 ? [[1, 0], [0, 1]] : [[1, 0], [0, 1], [1, 1]]; let G, ok = false, t = 0;
    while (!ok && t++ < 200) { G = Array(n * n).fill(''); ok = U.slice().sort((a, b) => b.length - a.length).every(w => { for (let k = 0; k < 150; k++) { const [dx, dy] = pick(dirs), x = rnd(n - dx * (w.length - 1)), y = rnd(n - dy * (w.length - 1)), at = range(w.length, q => (y + dy * q) * n + x + dx * q); if (at.every((c, q) => !G[c] || G[c] === w[q])) { at.forEach((c, q) => { G[c] = w[q]; }); return true; } } return false; }); }
    const abc = up2 === up ? 'AEİIKLMNRSTUÜYBDOÖŞ' : 'ABCDEFGHIKLMNOPRSTUWY', z = 690 / n;
    const b = C.at(`<div class="card ws" style="width:${n * z + 24}px;height:${n * z + 24}px"><svg width="${n * z}" height="${n * z}"></svg><div style="grid-template-columns:repeat(${n},${z}px);grid-auto-rows:${z}px;font-size:${z * .58}px">${G.map(c => `<span>${c || pick(abc)}</span>`).join('')}</div></div>`, 560, 456);
    const li = C.add(`<div class="wl">${U.map((w, k) => `<div data-k="${k}">${w}</div>`).join('')}</div>`), svg = b.querySelector('svg'), left = new Set(U.map((_, k) => k)), cells = b.querySelectorAll('span'); let a, ln;
    const x0 = 560 - n * z / 2, y0 = 456 - n * z / 2, loc = p => ({ x: clamp(Math.floor((p.x - x0) / z), 0, n - 1), y: clamp(Math.floor((p.y - y0) / z), 0, n - 1) });
    const snap = c => { const dx = c.x - a.x, dy = c.y - a.y, L = Math.max(Math.abs(dx), Math.abs(dy)); if (!L) return c; const sx = Math.abs(dx) * 2 < L ? 0 : Math.sign(dx), sy = Math.abs(dy) * 2 < L ? 0 : Math.sign(dy); let m = L; while (a.x + sx * m < 0 || a.x + sx * m >= n || a.y + sy * m < 0 || a.y + sy * m >= n) m--; return { x: a.x + sx * m, y: a.y + sy * m }; };
    const set = (e, p, q) => { [['x1', p.x], ['y1', p.y], ['x2', q.x], ['y2', q.y]].forEach(([k, v]) => e.setAttribute(k, (v + .5) * z)); }; let endc;
    drag(b, {
      start(p) { a = endc = loc(p); ln = document.createElementNS('http://www.w3.org/2000/svg', 'line'); ln.setAttribute('stroke-width', z * .74); ln.setAttribute('stroke-linecap', 'round'); ln.setAttribute('stroke', '#ffd34d'); svg.append(ln); set(ln, a, a); Snd.tap(); },
      move(p) { endc = snap(loc(p)); set(ln, a, endc); },
      end() {
        const L = Math.max(Math.abs(endc.x - a.x), Math.abs(endc.y - a.y)), s = range(L + 1, q => cells[(a.y + Math.sign(endc.y - a.y) * q) * n + a.x + Math.sign(endc.x - a.x) * q].textContent).join(''), r = [...s].reverse().join('');
        const k = U.findIndex((w, j) => left.has(j) && (w === s || w === r));
        if (k < 0) { ln.remove(); if (L > 1) C.no(); return; }
        left.delete(k); ln.setAttribute('stroke', ['#8fd0ff', '#ffb3a6', '#9be3bb', '#d9c0ff', '#ffd98a', '#ffb9d9', '#a5e6ec'][k % 7]); const w = li.querySelector(`[data-k="${k}"]`); w.classList.add('done'); C.ok(); C.spark(w); if (up2 !== up) speak(words[k], 'en'); if (!left.size) { i++; C.after(1500, show); }
      }
    });
  }
  show();
};

// KARŞIYA GEÇ
E.cross = C => {
  const N = 6; let i = 0, st, timer;
  C.ask('Önce sola, sağa, tekrar sola bak. Güvenliyse yürü!');
  const sv = C.add(`<svg class="fill" viewBox="0 0 1600 900" width="1600" height="900" style="pointer-events:none"><rect y="560" width="1600" height="270" fill="#d8dee3"/><rect y="560" width="1600" height="10" fill="#b4bec7"/><rect y="250" width="1600" height="300" fill="#4b5a68"/><path d="M0 550h1600v14H0zM0 236h1600v14H0z" fill="#f2f5f7"/><rect y="150" width="1600" height="86" fill="#d8dee3"/><path d="M0 400h640M960 400h640" stroke="#fff" stroke-width="7" stroke-dasharray="60 40"/><g fill="#fff">${range(6, k => `<rect x="${668 + k * 46}" y="262" width="28" height="276" rx="3"/>`).join('')}</g><g class="cars"></g><g class="lamp"><rect x="1026" y="330" width="12" height="250" fill="#22303d"/><rect x="996" y="250" width="72" height="136" rx="16" fill="#22303d"/><circle class="lr" cx="1032" cy="286" r="24"/><circle class="lg" cx="1032" cy="348" r="24"/></g><g class="sgn"><rect x="1026" y="350" width="12" height="230" fill="#8d99a6"/><svg x="972" y="230" width="120" height="120" viewBox="0 0 100 100">${SIGNS.yaya}</svg></g><g class="kid"></g></svg>`);
  const bar = C.add('<div class="acts"><button class="opt">◀ Sola bak</button><button class="opt">Sağa bak ▶</button><button class="opt walk">Yürü</button></div>');
  const q = c => sv.querySelector(c), cars = [];
  const seq = ['L', 'R', 'L'];
  const drawKid = p => { q('.kid').innerHTML = `<g transform="translate(720 ${st.y}) scale(1.05)">${st.look === 'L' ? `<g transform="translate(120 0) scale(-1 1)">${kid(i, p)}</g>` : kid(i, p)}</g>`; };
  function show() {
    C.prog(i, N); if (i >= N) return C.done();
    st = { light: i % 2 === 0, green: false, y: 560, look: 'R', seen: [], go: false, t: 0, wait: 3 + rnd(3), stop: false };
    q('.lamp').style.display = st.light ? '' : 'none'; q('.sgn').style.display = st.light ? 'none' : ''; lamp(); drawKid('stand');
    C.tip(st.light ? 'Işıklı geçit: yeşil adamı bekle.' : 'Işıksız yaya geçidi: araçların durmasını bekle.', 2600);
  }
  const lamp = () => { q('.lr').setAttribute('fill', st.green ? '#5a2320' : '#ff3b30'); q('.lg').setAttribute('fill', st.green ? '#2ee06c' : '#1c4a2d'); };
  const spawn = lane => { const c = pick([['#2f86ee', '#1757b3'], ['#ffc21f', '#d99700'], ['#f0474b', '#b3262b'], ['#22b07d', '#158059'], ['#ffffff', '#c8d4dd']]), g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.innerHTML = carArt(...c); q('.cars').append(g); cars.push({ g, lane, x: lane ? 1750 : -150, v: 330 + rnd(120) }); };
  let sp = [0, 1.2];
  C.loop(dt => {
    if (!st || i >= N) return; st.t += dt;
    if (!st.stop && st.t > st.wait) { st.stop = true; st.stopT = st.t; C.after(1100, () => { if (st.go) return; st.green = true; lamp(); if (st.light) Snd.tone(880, .1, 'square', .05); }); }
    if (st.stop && !st.go && st.t - st.stopT > 8 + (4 - C.g)) { st.stop = false; st.green = false; lamp(); st.t = 0; st.wait = 3 + rnd(3); }
    [0, 1].forEach(l => { sp[l] -= dt; if (sp[l] < 0 && cars.filter(c => c.lane === l).length < 4) { spawn(l); sp[l] = 1.3 + Math.random() * 1.5; } });
    cars.forEach(c => {
      const dir = c.lane ? -1 : 1, line = c.lane ? 1090 : 530; let v = c.v;
      const before = (line - c.x) * dir; if (st.stop && before > -5 && before < 240) v = Math.min(v, Math.max(0, before) * 2.4);
      const ahead = cars.filter(o => o !== c && o.lane === c.lane && (o.x - c.x) * dir > 0).reduce((m, o) => Math.min(m, (o.x - c.x) * dir), 9999); if (ahead < 330) v = Math.min(v, Math.max(0, ahead - 215) * 2.5);
      c.x += v * dir * dt; c.g.setAttribute('transform', `translate(${c.x} ${c.lane ? 320 : 462}) scale(${dir * 1.02} 1.02)`);
      if (c.x > 1800 || c.x < -200) { c.g.remove(); c.out = 1; }
    });
    for (let k = cars.length; k--;) if (cars[k].out) cars.splice(k, 1);
    if (st.go) { st.y -= 190 * dt; st.look = 'R'; drawKid(Math.floor(st.t * 5) % 2 ? 'walk' : 'stand'); if (st.y < 60) { st.go = false; const s = st; st = null; i++; C.ok(); C.spark({ x: 780, y: 180 }); C.after(1300, show); void s; } }
  });
  const clearRoad = () => cars.every(c => { const d = c.lane ? c.x - 930 : 670 - c.x; return d < -290 || c.v === 0 || (st.stop && d > 60); });
  [...bar.children].forEach((b, k) => tap(b, () => {
    if (!st || st.go) return;
    if (k < 2) { st.look = 'LR'[k]; st.seen.push(st.look); if (st.seen.length > 3) st.seen.shift(); drawKid('stand'); Snd.tap(); const w = st.seen.join(''); if (w === 'LRL') C.tip('Güzel! Şimdi güvenliyse yürü.', 1400); return; }
    if (st.seen.join('') !== seq.join('')) { C.no(b); return C.tip('Önce sola, sonra sağa, sonra tekrar sola bak.'); }
    if (st.light && !st.green) { C.no(b); return C.tip('Kırmızı yanıyor, bekle!'); }
    if (!clearRoad()) { C.no(b); return C.tip('Araçlar henüz durmadı, bekle!'); }
    st.go = true; st.stop = true;
  }));
  show();
};

// DEVRE KUR
E.circuit = C => {
  const P = { b: [230, 445], l: [800, 215], w: [1370, 445], s: [800, 690] };
  const R = { 1: [['l'], ['b'], ['s']], 2: [['b'], ['l', 's'], ['b', 'l']], 3: [['b', 'l'], ['l', 's'], ['w'], ['b', 'w', 'l']], 4: [['w'], ['b', 'l', 's'], ['w', 's'], ['b', 'l', 's', 'w']] }[C.g];
  const all = { b: ['battery', 'pil'], l: ['light-bulb', 'ampul'], s: ['switch', 'anahtar'] };
  const iletken = [['spoon', 'metal kaşık'], ['nail', 'demir çivi'], ['wire', 'bakır tel'], ['paperclip', 'ataş']], yal = [['eraser', 'silgi'], ['wood', 'tahta'], ['pbottle', 'plastik şişe'], ['feather', 'tüy']];
  let i = 0;
  function show() {
    C.prog(i, R.length); if (i >= R.length) return C.done(); C.clear();
    const miss = new Set(R[i]); let on = false, closed = false;
    C.ask(miss.has('w') ? 'Boşluklara doğru parçaları koy. Elektriği ileten maddeyi bul!' : 'Eksik parçayı yerine sürükle, sonra anahtarı kapat.');
    const sv = C.add('<svg class="fill" viewBox="0 0 1600 900" width="1600" height="900" style="pointer-events:none"></svg>');
    const node = Object.keys(P).map(k => { const [x, y] = P[k]; const e = C.at(`<div class="cir ${miss.has(k) ? 'miss' : ''}"></div>`, x, y); return { k, x, y, e }; });
    const inner = k => k === 'w' ? '' : k === 's' ? `<svg width="190" height="110" viewBox="0 0 190 110"><rect y="66" width="190" height="34" rx="12" fill="#4b5a68"/><circle cx="34" cy="62" r="14" fill="#f2c230"/><circle cx="156" cy="62" r="14" fill="#f2c230"/><path class="arm" d="M34 60H156" stroke="#dfe6ec" stroke-width="15" stroke-linecap="round" style="transform-origin:34px 60px;transform:rotate(${closed ? 0 : -32}deg);transition:transform .25s"/></svg>` : k === 'b' ? I('battery', 170) : I('light-bulb', 190, on ? '' : 'filter:grayscale(1) brightness(.92)');
    const draw = () => {
      const c = on ? '#ffb400' : '#c2571b';
      sv.innerHTML = `<rect x="230" y="205" width="1140" height="485" rx="46" fill="#fff" opacity=".12"/><rect x="230" y="205" width="1140" height="485" rx="46" fill="none" stroke="#062c3a" stroke-width="22"/><rect x="230" y="205" width="1140" height="485" rx="46" fill="none" stroke="${c}" stroke-width="13"/>${on ? '<rect class="flow" x="230" y="205" width="1140" height="485" rx="46" fill="none" stroke="#fffbe0" stroke-width="9" stroke-dasharray="4 44" stroke-linecap="round"/><circle cx="800" cy="200" r="175" fill="#ffe26b" opacity=".35"/><circle cx="800" cy="195" r="120" fill="#fff1a8" opacity=".5"/>' : ''}`;
      node.forEach(n => { if (n.k === 'w' && !R[i].includes('w')) { n.e.style.display = 'none'; return; } n.e.className = 'cir abs ' + (miss.has(n.k) ? 'miss' : 'full'); n.e.innerHTML = miss.has(n.k) ? '<b>?</b>' : n.pic || inner(n.k); });
    };
    draw();
    const sw = node.find(n => n.k === 's');
    tap(sw.e, () => { if (miss.has('s') || on) return; if (miss.size) return C.tip('Önce eksik parçayı tamamla.'); closed = true; on = true; draw(); Snd.tone(200, .5, 'sine', .15, 0, 900); C.ok(); C.spark({ x: 800, y: 210 }); C.tip('Devre tamamlandı, ampul ışık verdi!', 1900); i++; C.after(2600, show); });
    const items = shuf([...R[i].filter(k => k !== 'w').map(k => [...all[k], k]), ...(miss.has('w') ? [...take(iletken, 1).map(x => [...x, 'w']), ...take(yal, 3).map(x => [...x, 'x'])] : take(yal, 2).map(x => [...x, 'x']))]);
    items.forEach((it, k) => {
      const m = items.length, two = m > 4, per = two ? Math.ceil(m / 2) : m, row = Math.floor(k / per), inR = row ? m - per : per;
      const e = C.at(`<div class="card part ${two ? 'sm' : ''}">${I(it[0], two ? 72 : 86)}<b>${it[1]}</b></div>`, 800 + (k % per - (inR - 1) / 2) * 200, two ? 376 + row * 146 : 450);
      carry(e, (p, mv) => {
        const n = node.find(n => miss.has(n.k) && Math.hypot(p.x - n.x, p.y - n.y) < 130); if (!mv || !n) return false;
        if (n.k === it[2]) { miss.delete(n.k); if (n.k === 'w') n.pic = I(it[0], 150); e.remove(); C.ok(n.e); C.after(500, () => n.e.classList.remove('ok')); draw(); if (!miss.size) { C.ask('Harika! Şimdi anahtara dokun.'); sw.e.classList.add('pulse'); } return true; }
        C.no(n.e); C.tip(it[2] === 'x' ? `${it[1][0].toLocaleUpperCase('tr') + it[1].slice(1)} elektriği iletmez.` : 'Bu parça buraya ait değil.'); return false;
      });
    });
  }
  show();
};

// MIKNATIS
E.magnet = C => {
  const N = 3; let i = 0;
  function show() {
    C.prog(i, N); if (i >= N) return C.done(); C.clear(); const ny = C.g < 3 ? 3 : 4, nn = C.g < 3 ? 4 : 6;
    C.ask('Mıknatıs hangilerini çeker? Önce tahmin et, dokunup işaretle.');
    const its = shuf([...take(D.miknatis.yes, ny).map(x => [...x, 1]), ...take(D.miknatis.no, nn).map(x => [...x, 0])]), cols = Math.ceil(its.length / 2);
    const o = its.map((t, k) => { const r = Math.floor(k / cols), inR = r ? its.length - cols : cols, x = 800 + (k % cols - (inR - 1) / 2) * 250, y = 250 + r * 230; const e = C.at(`<div class="mg">${I(t[0], 124)}<b>${t[1]}</b></div>`, x, y); const q = { t, x, y, e, g: false }; tap(e, () => { if (phase) return; q.g = !q.g; e.classList.toggle('sel', q.g); Snd.tap(); }); return q; });
    let phase = 0; const btn = C.at(OKBTN('Mıknatısı dene'), 800, 740);
    tap(btn, () => {
      if (!o.some(q => q.g)) return C.tip('Önce en az bir tahmin yap.'); phase = 1; btn.remove(); C.ask('Mıknatısı sürükle, nesnelere yaklaştır!');
      const m = C.at(`<div class="mag"><svg width="190" height="210" viewBox="0 0 190 210"><path d="M10 74V8h52v78a33 33 0 0 0 66 0V8h52v78a85 85 0 0 1-170 0z" transform="translate(0 200) scale(1 -1)" fill="#e2453c"/><path d="M10 156h52v40H10zM128 156h52v40h-52z" fill="#dfe6ec"/><path d="M95 29a85 85 0 0 1 85 85v42h-16v-42a69 69 0 0 0-69-69z" fill="#000" opacity=".14"/><text x="36" y="188" text-anchor="middle" font-size="30" font-weight="800" fill="#12304a">N</text><text x="154" y="188" text-anchor="middle" font-size="30" font-weight="800" fill="#12304a">S</text></svg></div>`, 800, 700);
      let mx = 800, my = 700, bx, by, left = o.filter(q => q.t[2]).length; const tested = new Set();
      drag(m, { start() { bx = mx; by = my; Snd.tap(); }, move(p, p0) {
        mx = clamp(bx + p.x - p0.x, 90, 1510); my = clamp(by + p.y - p0.y, 150, 780); m.style.left = mx + 'px'; m.style.top = my + 'px';
        o.filter(q => q.on).forEach((q, k) => { q.e.style.left = mx + (k - 1.5) * 52 + 'px'; q.e.style.top = my + 130 + (k % 2) * 24 + 'px'; });
        o.forEach(q => { if (q.on || tested.has(q) || Math.hypot(q.x - mx, q.y - my - 70) > 150) return; tested.add(q); if (q.t[2]) { q.on = true; q.e.classList.add('stuck'); Snd.tone(300, .12, 'square', .1, 0, 900); C.spark(q.e); left--; } else { q.e.classList.add('no'); Snd.tone(180, .1, 'triangle', .1); } if (q.g !== !!q.t[2]) C.errs++;
          if (!left && !C.busy) { C.busy = 1; C.after(700, () => { const h = o.filter(q => q.g === !!q.t[2]).length; C.ok(); C.tip(`${o.length} tahminin ${h} tanesi doğru. Mıknatıs demir içeren nesneleri çeker.`, 3000); i++; C.after(3300, () => { C.busy = 0; show(); }); }); } });
      } });
    });
  }
  show();
};

// VÜCUDUM
E.body = C => {
  const young = C.g < 3;
  const T = young ? [['eye', 'göz', 885, 268, 'Görmemizi sağlar'], ['ear', 'kulak', 655, 330, 'Duymamızı sağlar'], ['nose', 'burun', 800, 345, 'Koku almamızı sağlar'], ['mouth', 'ağız ve dil', 800, 440, 'Tat almamızı sağlar'], ['hand-with-fingers-splayed', 'el', 1085, 700, 'Derimizle dokunuruz']]
    : [['brain', 'beyin', 800, 178, 'Vücudu yönetir'], ['lungs', 'akciğer', 742, 418, 'Nefes almamızı sağlar'], ['anatomical-heart', 'kalp', 862, 420, 'Kanı pompalar'], ['liver', 'karaciğer', 742, 532, 'Kanı temizler'], ['stomach', 'mide', 862, 530, 'Besinleri sindirir'], ['kidneys', 'böbrekler', 742, 640, 'Kanı süzer'], ['gut', 'bağırsak', 862, 646, 'Besinleri emer']];
  C.ask(young ? 'Duyu organlarını yerine sürükle.' : 'Organları vücutta yerine sürükle.');
  const sk = '#f6c9a0', sh = '#e9ab7c';
  C.add(young ? `<svg class="fill" viewBox="0 0 1600 900" width="1600" height="900" style="pointer-events:none"><path d="M590 830q0-190 210-190t210 190z" fill="#1fa463"/><path d="M740 560h120v110q-60 50-120 0z" fill="${sh}"/><circle cx="650" cy="330" r="44" fill="${sh}"/><circle cx="950" cy="330" r="44" fill="${sh}"/><ellipse cx="800" cy="340" rx="158" ry="190" fill="${sk}"/><path d="M640 320c-30-190 60-220 160-220s200 40 160 220c-20-60-40-100-60-116-60 34-150 34-210 0-20 20-40 60-50 116z" fill="#4a2b17"/><path d="M1000 830q-10-60 20-90h130q24 40 10 90z" fill="${sk}"/>${range(4, k => `<rect x="${1022 + k * 33}" y="${660 + Math.abs(k - 1.5) * 12}" width="28" height="110" rx="14" fill="${sk}"/>`).join('')}<path d="M700 285q25-16 50 0" stroke="#4a2b17" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="725" cy="312" r="13" fill="#2a1a12"/></svg>`
    : `<svg class="fill" viewBox="0 0 1600 900" width="1600" height="900" style="pointer-events:none"><path d="M610 830V470q0-120 120-130V270h140v70q120 10 120 130v360h-70V520h-14v310H694V520h-14v310z" fill="${sk}"/><path d="M694 360h212v440q-106 40-212 0z" fill="#fff" opacity=".28"/><ellipse cx="800" cy="200" rx="106" ry="112" fill="${sk}"/><circle cx="690" cy="215" r="22" fill="${sh}"/><circle cx="910" cy="215" r="22" fill="${sh}"/><circle cx="764" cy="246" r="8" fill="#2a1a12"/><circle cx="836" cy="246" r="8" fill="#2a1a12"/><path d="M776 276q24 18 48 0" stroke="#8c3a28" stroke-width="7" fill="none" stroke-linecap="round"/></svg>`);
  let left = T.length; const sz = young ? 120 : 104;
  const slot = T.map(t => { const e = C.at(`<div class="osl" style="width:${sz}px;height:${sz}px"></div>`, t[2], t[3]); return e; });
  shuf(T).forEach((t, k) => {
    const lft = k % 2 === 0, e = C.at(`<div class="card org">${I(t[0], 100)}<div><b>${t[1]}</b><span>${t[4]}</span></div></div>`, lft ? 270 : 1340, 190 + Math.floor(k / 2) * 162);
    carry(e, (p, mv) => {
      if (!mv) { speak(t[1] + '. ' + t[4]); return false; }
      const j = T.map((q, z) => [Math.hypot(p.x - q[2], p.y - q[3]), z]).filter(q => q[0] < 95 && !slot[q[1]].dataset.f).sort((a, b) => a[0] - b[0])[0]; if (!j) return false;
      if (T[j[1]] !== t) { C.no(slot[j[1]]); C.tip(`${t[1][0].toLocaleUpperCase('tr') + t[1].slice(1)}: ${t[4].toLocaleLowerCase('tr')}. Başka yer dene.`); return false; }
      const s = slot[j[1]]; s.dataset.f = 1; s.innerHTML = I(t[0], sz); s.classList.add('full'); e.remove(); C.ok(s); C.spark(s); left--; C.prog(T.length - left, T.length); C.tip(`${t[1]}: ${t[4].toLocaleLowerCase('tr')}`, 1500); if (!left) C.after(1600, () => C.done()); return true;
    });
  });
  C.prog(0, T.length);
};

// FEED THE MONSTER
E.monster = C => {
  const N = 6, num = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'], pl = w => ({ strawberry: 'strawberries', tomato: 'tomatoes', sandwich: 'sandwiches' }[w] || w + 's'); let i = 0;
  const M = C.at('<div class="mon"></div>', 420, 470), tray = C.add('<div class="foods"></div>'), bub = C.add('<div class="bub"></div>');
  const face = m => { M.innerHTML = `<svg width="560" height="620" viewBox="0 0 280 310"><ellipse cx="140" cy="298" rx="110" ry="12" fill="#000" opacity=".18"/><path d="M70 50L48 6l46 24zM210 50l22-44-46 24z" fill="#ffc21f"/><path d="M140 22c80 0 116 62 116 140 0 90-30 134-116 134S24 252 24 162C24 84 60 22 140 22z" fill="#7b4fe0"/><path d="M176 28c54 16 80 70 80 134 0 90-30 134-116 134 90-40 100-190 36-268z" fill="#6237c2"/><ellipse cx="140" cy="236" rx="64" ry="50" fill="#a98bf2"/><g fill="#5a2fb8"><circle cx="58" cy="140" r="8"/><circle cx="48" cy="168" r="6"/><circle cx="228" cy="150" r="8"/></g><circle cx="104" cy="96" r="30" fill="#fff"/><circle cx="176" cy="96" r="30" fill="#fff"/><circle cx="112" cy="98" r="14" fill="#1b1030"/><circle cx="168" cy="98" r="14" fill="#1b1030"/><circle cx="116" cy="92" r="5" fill="#fff"/><circle cx="172" cy="92" r="5" fill="#fff"/>${m === 'yum' ? '<path d="M92 150q48 40 96 0" stroke="#1b1030" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="78" cy="146" r="12" fill="#ff8bc0"/><circle cx="202" cy="146" r="12" fill="#ff8bc0"/>' : m === 'no' ? '<path d="M100 170q40-26 80 0" stroke="#1b1030" stroke-width="9" fill="none" stroke-linecap="round"/>' : '<path d="M86 142h108q-4 58-54 58t-54-58z" fill="#3a0f3f"/><path d="M96 142h18l-9 18zM166 142h18l-9 18z" fill="#fff"/><path d="M108 184q32-24 64 0-12 16-32 16t-32-16z" fill="#ff6b8b"/>'}</svg>`; };
  let need, say;
  function show() {
    C.prog(i, N); if (i >= N) return C.done(); C.busy = 0; const f = take(D.food, C.g < 3 ? 4 : 6), k = C.g < 3 ? 1 : 2, mx = [3, 5, 5, 8][C.g - 1];
    need = range(k, j => ({ w: f[j][0], n: ri(1, mx) })); if (k === 1 && need[0].n === 1 && C.g > 1) need[0].n = 2;
    const ph = o => `${o.n === 1 ? (/^[aeiou]/.test(o.w) ? 'an' : 'a') : num[o.n]} ${o.n > 1 ? pl(o.w) : o.w}`; say = `Can I have ${need.map(ph).join(' and ')}, please?`;
    C.ask('Canavarın istediği yiyecekleri ver.', say, 'en'); bub.innerHTML = `<b>${say}</b><span></span>`; speak(say, 'en'); face(); st();
    tray.innerHTML = ''; shuf(f).forEach(([w, im]) => {
      const b = el(`<div class="food">${I(im, 150)}<b>${C.g < 3 ? w : ''}</b></div>`, tray);
      carry(b, (p, mv) => { if (C.busy) return false; if (mv && !(p.x < 740 && p.y > 130)) return false; feed(w, im); return false; });
      b.tabIndex = 0; b.addEventListener('keydown', e => { if (e.key === 'Enter' && !C.busy) feed(w, im); });
    });
  }
  const st = () => { bub.lastChild.innerHTML = need.map(o => `${range(o.n0 || 0, () => I(D.food.find(x => x[0] === o.w)[1], 46)).join('')}`).join(''); };
  function feed(w) {
    const o = need.find(q => q.w === w);
    if (!o || (o.n0 || 0) >= o.n) { C.no(M); face('no'); C.busy = 1; C.tip('No, thank you!', 1100); speak('No, thank you!', 'en'); return C.after(1100, () => { C.busy = 0; face(); }); }
    o.n0 = (o.n0 || 0) + 1; Snd.pop(); st(); C.spark({ x: 420, y: 480 });
    if (need.every(q => (q.n0 || 0) === q.n)) { C.busy = 1; face('yum'); C.ok(); C.tip('Yummy! Thank you!', 1500); speak('Yummy! Thank you!', 'en'); i++; C.after(2000, show); } else if (o.n0 <= 10) speak(num[o.n0], 'en');
  }
  show();
};

// XOX
E.xox = C => {
  const n = C.g < 3 ? 3 : 5, need = C.g < 3 ? 3 : 4, z = n === 3 ? 206 : 126; let turn = 0, start = 0, b, lock; const sc = [0, 0], goal = 3;
  const mark = p => p ? '<svg viewBox="0 0 100 100" width="74%"><circle cx="50" cy="50" r="32" fill="none" stroke="#e03a3e" stroke-width="18"/><path d="M27 36a28 28 0 0 1 20-14" stroke="#ff9a90" stroke-width="7" fill="none" stroke-linecap="round"/></svg>' : '<svg viewBox="0 0 100 100" width="74%"><path d="M22 22l56 56M78 22L22 78" stroke="#1769d8" stroke-width="19" stroke-linecap="round"/><path d="M24 20l22 22" stroke="#8fc4ff" stroke-width="7" stroke-linecap="round"/></svg>';
  const g = C.at(`<div class="grid" style="grid-template-columns:repeat(${n},${z}px);grid-auto-rows:${z}px;gap:14px"></div>`, 800, 458);
  const team = [0, 1].map(p => C.at(`<div class="team" style="background:${SIDE[p]}">${kidSvg(p ? 5 : 4, 'cheer', 190)}<b>0</b></div>`, p ? 1380 : 220, 460));
  function round() { g.innerHTML = ''; b = Array(n * n).fill(-1); lock = false; turn = start; start = 1 - start; who(); b.forEach((_, i) => { const e = el('<div class="xc" aria-label="kare"></div>', g); tap(e, () => {
    if (lock || b[i] >= 0) return; b[i] = turn; e.innerHTML = mark(turn); Snd.tone(turn ? 440 : 620, .12, 'triangle', .2); const w = win();
    if (w) { lock = true; w.forEach(j => g.children[j].classList.add('glow')); sc[turn]++; team[turn].querySelector('b').textContent = sc[turn]; Snd.ok(); if (sc[turn] >= goal) { Snd.win(); C.after(1500, () => C.win(...sc)); } else C.after(1700, round); return; }
    if (!b.includes(-1)) { lock = true; C.tip('Berabere!', 1300); return C.after(1500, round); } turn = 1 - turn; who(); }); }); }
  const who = () => { team.forEach((t, p) => t.classList.toggle('act', p === turn)); C.ask(`${turn ? 'Kırmızı' : 'Mavi'} oynuyor. ${need} tanesini yan yana getir! 3 olan kazanır.`); };
  const win = () => { for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) for (const [dx, dy] of [[1, 0], [0, 1], [1, 1], [1, -1]]) { const L = range(need, t => [x + dx * t, y + dy * t]); if (L.every(([a, c]) => a >= 0 && a < n && c >= 0 && c < n && b[c * n + a] === turn)) return L.map(([a, c]) => c * n + a); } };
  round();
};

// RİTİM (Simon)
E.simon = C => {
  const n = C.g < 3 ? 4 : 6, cs = ['#e5342c', '#2678ea', '#ffc21f', '#2fb35f', '#8b4fd8', '#ff8a24'], nt = [262, 330, 392, 523, 587, 659], ic = ['drum', 'trumpet', 'guitar', 'maracas', 'violin', 'saxophone'], goal = [5, 6, 7, 9][C.g - 1]; let seq = [], pos = 0, lock = true;
  const wrap = C.at(`<div class="simon n${n}"></div>`, 800, 460), pads = range(n, k => { const e = el(`<div class="pad" style="--c:${cs[k]}">${I(ic[k], 150)}</div>`, wrap); tap(e, () => press(k)); return e; });
  const flash = (k, ms = 380) => { pads[k].classList.add('lit'); Snd.tone(nt[k], .38, 'triangle', .28); C.after(ms, () => pads[k].classList.remove('lit')); };
  const play = () => { lock = true; pos = 0; C.ask('İyi izle…'); const sp = Math.max(430, 760 - seq.length * 35); seq.forEach((k, j) => C.after(700 + j * sp, () => flash(k, sp * .6))); C.after(750 + seq.length * sp, () => { lock = false; C.ask('Sıra sende! Aynı sırayla dokun.'); }); };
  const add = () => { seq.push(rnd(n)); C.prog(seq.length - 1, goal); play(); };
  function press(k) { if (lock) return; flash(k, 220); if (k !== seq[pos]) { lock = true; C.after(200, () => C.no(wrap)); C.tip('Bir daha izle.', 1200); return C.after(1200, play); } if (++pos === seq.length) { lock = true; if (seq.length >= goal) { C.prog(goal, goal); return C.after(600, () => C.done('Hafızan çok güçlü!')); } C.after(350, () => C.ok()); C.after(1000, add); } }
  seq = [rnd(n), rnd(n)]; C.prog(1, goal); C.after(500, play);
};

// SUDOKU
E.sudoku = C => {
  const n = C.g < 3 ? 4 : 6, bw = n === 4 ? 2 : 3, bh = 2, z = n === 4 ? 160 : 112, pics = take(['strawberry', 'banana', 'grapes', 'watermelon', 'cherries', 'pineapple', 'kiwi-fruit', 'tangerine'], n), N = C.g < 3 ? 3 : 2, holes = [6, 8, 14, 19][C.g - 1]; let i = 0;
  function show() {
    C.prog(i, N); if (i >= N) return C.done(); C.clear(); C.ask('Her satır, sütun ve kalın çerçevede her meyve bir kez olsun.');
    const rows = shuf(range(n / bh)).flatMap(b => shuf(range(bh)).map(r => b * bh + r)), cols = shuf(range(n / bw)).flatMap(b => shuf(range(bw)).map(c => b * bw + c)), p = shuf(range(n)), sol = rows.flatMap(r => cols.map(c => p[(c + bw * (r % bh) + Math.floor(r / bh)) % n]));
    const cur = sol.slice(), fixed = Array(n * n).fill(true); take(range(n * n), holes).forEach(k => { cur[k] = -1; fixed[k] = false; });
    let sel = 0; const g = C.at(`<div class="card sud" style="grid-template-columns:repeat(${n},${z}px);grid-auto-rows:${z}px"></div>`, 620, 458), pal = C.at(`<div class="pal"></div>`, 1240, 458);
    const pe = pics.map((q, k) => { const e = el(`<div class="card">${I(q, n === 4 ? 116 : 96)}</div>`, pal); tap(e, () => { sel = k; Snd.tap(); pe.forEach((x, j) => x.classList.toggle('sel', j === k)); }); return e; }); pe[0].classList.add('sel');
    const clash = k => range(n * n).some(j => j !== k && cur[j] === cur[k] && (Math.floor(j / n) === Math.floor(k / n) || j % n === k % n || (Math.floor(j / n / bh) === Math.floor(k / n / bh) && Math.floor(j % n / bw) === Math.floor(k % n / bw))));
    cur.forEach((v, k) => { const r = Math.floor(k / n), c = k % n, e = el(`<div class="sc ${fixed[k] ? 'fx' : ''}" style="border-right-width:${(c + 1) % bw || c === n - 1 ? 2 : 7}px;border-bottom-width:${(r + 1) % bh || r === n - 1 ? 2 : 7}px">${v >= 0 ? I(pics[v], z * .72) : ''}</div>`, g);
      if (!fixed[k]) tap(e, () => { if (C.busy) return; if (cur[k] === sel) { cur[k] = -1; e.innerHTML = ''; return Snd.tap(); } const old = cur[k]; cur[k] = sel; if (clash(k)) { cur[k] = old; C.no(e); return C.tip('Bu meyve aynı satırda, sütunda ya da çerçevede var.'); } e.innerHTML = I(pics[sel], z * .72); Snd.pop(); if (!cur.includes(-1)) { C.busy = 1; C.ok(); C.spark({ x: 620, y: 458 }); i++; C.after(1500, () => { C.busy = 0; show(); }); } }); });
  }
  show();
};

// ROBOT YOLU
E.robot = C => {
  const cfg = [[5, 4, 3], [6, 4, 5], [7, 5, 9], [8, 5, 13]][C.g - 1], [cw, chh, wn] = cfg, N = 5, z = Math.min(660 / chh, 900 / cw); let i = 0;
  const DX = { U: [0, -1], D: [0, 1], L: [-1, 0], R: [1, 0] }, ar = d => `<svg viewBox="0 0 60 60" width="100%"><path d="M30 8l20 22H38v22H22V30H10z" fill="#fff" transform="rotate(${{ U: 0, R: 90, D: 180, L: 270 }[d]} 30 30)"/></svg>`;
  function path(w, s, t) { const q = [[s, '']], seen = new Set([s]); while (q.length) { const [c, p] = q.shift(); if (c === t) return p; for (const d in DX) { const x = c % cw + DX[d][0], y = Math.floor(c / cw) + DX[d][1], k = y * cw + x; if (x >= 0 && x < cw && y >= 0 && y < chh && !w.has(k) && !seen.has(k)) { seen.add(k); q.push([k, p + d]); } } } return null; }
  function show() {
    C.prog(i, N); if (i >= N) return C.done('Harika bir kodlayıcısın!'); C.clear(); C.ask('Robotu yıldıza götüren okları sırala, sonra Çalıştır’a bas.');
    let s, t, w, p; do { const c = shuf(range(cw * chh)); s = c[0]; t = c[1]; w = new Set(c.slice(2, 2 + wn)); p = path(w, s, t); } while (!p || p.length < 3 + Math.min(i, C.g + 1) || p.length > 11);
    const gx = 40 + (930 - cw * z) / 2, gy = 118 + (690 - chh * z) / 2; let cmd = [], run = false, pos = s;
    C.add(`<div class="card brd" style="left:${gx - 12}px;top:${gy - 12}px;width:${cw * z + 24}px;height:${chh * z + 24}px"></div>`);
    range(cw * chh, k => C.add(`<div class="cell ${w.has(k) ? 'wall' : ''}" style="left:${gx + k % cw * z + 3}px;top:${gy + Math.floor(k / cw) * z + 3}px;width:${z - 6}px;height:${z - 6}px">${w.has(k) ? I('rock', z * .7) : k === t ? I('glowing-star', z * .8) : ''}</div>`));
    const rb = C.at(`<div class="rb">${I('robot', z * .86)}</div>`, 0, 0), put = () => { rb.style.left = gx + (pos % cw + .5) * z + 'px'; rb.style.top = gy + (Math.floor(pos / cw) + .5) * z + 'px'; }; put();
    const ui = C.add('<div class="code"><div class="tape"></div><div class="dpad"></div><div class="rbt"><button class="opt">Sil</button><button class="go">Çalıştır</button></div></div>'), tape = ui.children[0];
    const draw = a => { tape.innerHTML = range(12, k => `<i class="${cmd[k] ? 'on' : ''} ${a === k ? 'act' : ''}">${cmd[k] ? ar(cmd[k]) : ''}</i>`).join(''); }; draw();
    ['U', 'L', 'D', 'R'].forEach(d => tap(el(`<button class="ar ${d}" aria-label="${{ U: 'yukarı', D: 'aşağı', L: 'sola', R: 'sağa' }[d]}">${ar(d)}</button>`, ui.children[1]), () => { if (run || cmd.length >= 12) return; cmd.push(d); Snd.tap(); draw(); }));
    tap(ui.querySelector('.rbt .opt'), () => { if (!run) { cmd.pop(); Snd.tap(); draw(); } });
    tap(ui.querySelector('.go'), () => { if (run || !cmd.length) return; run = true; let k = 0; const fail = m => { C.no(rb); C.tip(m); C.after(1400, () => { pos = s; put(); run = false; draw(); }); };
      const step = () => { if (pos === t) { C.ok(); C.spark(rb); i++; return C.after(1500, show); } if (k >= cmd.length) return fail('Yıldıza ulaşamadı. Oklara bir daha bak.'); draw(k); const [dx, dy] = DX[cmd[k++]], x = pos % cw + dx, y = Math.floor(pos / cw) + dy; if (x < 0 || x >= cw || y < 0 || y >= chh) return fail('Robot tahtadan çıkıyordu!'); if (w.has(y * cw + x)) return fail('Robot taşa çarptı!'); pos = y * cw + x; put(); Snd.tone(440 + k * 40, .1, 'square', .06); C.after(430, step); }; step(); });
  }
  show();
};

// FARKLI OLANI BUL
E.odd = C => {
  const P = [['cat', 'dog'], ['red-apple', 'green-apple'], ['lion', 'tiger'], ['duck', 'goose'], ['full-moon', 'yellow-circle'], ['automobile', 'taxi'], ['bus', 'trolleybus'], ['mouse', 'hamster'], ['tulip', 'rose'], ['lemon', 'pear'], ['wolf', 'raccoon'], ['turtle', 'snail'], ['strawberry', 'cherries'], ['star', 'glowing-star'], ['closed-book', 'orange-book'], ['doughnut', 'cookie'], ['horse', 'zebra'], ['leopard', 'tiger']], turnable = ['fish', 'rocket', 'pencil', 'key', 'bicycle', 'snail', 'locomotive', 'duck', 'carrot'], N = 10, sz = [[4, 3], [5, 3], [7, 4], [9, 5]][C.g - 1]; let i = 0; const nx = deck(P), nt = deck(turnable);
  function show() {
    C.prog(i, N); if (i >= N) return C.done('Gözünden hiçbir şey kaçmıyor!'); C.clear(); C.ask('Farklı olanı bul ve dokun!'); const [c, r] = sz, z = Math.min(1440 / c, 670 / r), o = rnd(c * r), fl = C.g > 1 && i % 3 === 2, pr = shuf(nx()), one = nt(); let busy = false;
    const g = C.at(`<div class="grid odd" style="grid-template-columns:repeat(${c},${z - 14}px);grid-auto-rows:${z - 14}px;gap:14px"></div>`, 800, 458);
    range(c * r, k => { const e = el(`<div class="oc">${I(fl ? one : pr[k === o ? 1 : 0], z * .7, fl && k === o ? 'transform:scaleX(-1)' : '')}</div>`, g); tap(e, () => { if (busy) return; if (k === o) { busy = true; C.ok(e); i++; C.after(800, show); } else C.no(e); }); });
  }
  show();
};

// KARE KAPMACA
E.dots = C => {
  const [c, r] = [[4, 3], [5, 3], [6, 4], [7, 4]][C.g - 1], z = Math.min(900 / c, 620 / r), X = 800 - c * z / 2, Y = 458 - r * z / 2, L = {}, own = Array(c * r).fill(-1), sc = [0, 0]; let turn = 0;
  const team = [0, 1].map(p => C.at(`<div class="team" style="background:${SIDE[p]}">${kidSvg(p ? 1 : 0, 'cheer', 190)}<b>0</b></div>`, p ? 1450 : 150, 460));
  const sv = C.add('<svg class="fill" viewBox="0 0 1600 900" width="1600" height="900"></svg>'), ns = 'http://www.w3.org/2000/svg';
  sv.innerHTML = `<rect x="${X - 34}" y="${Y - 34}" width="${c * z + 68}" height="${r * z + 68}" rx="30" fill="#fff"/><g class="bx"></g><g class="ln"></g><g class="dt" style="pointer-events:none">${range((c + 1) * (r + 1), k => `<circle cx="${X + k % (c + 1) * z}" cy="${Y + Math.floor(k / (c + 1)) * z}" r="13" fill="#12304a"/>`).join('')}</g>`;
  const who = () => { team.forEach((t, p) => t.classList.toggle('act', p === turn)); C.ask(`${turn ? 'Kırmızı' : 'Mavi'}: iki nokta arasına çizgi çek. Kareyi kapatan bir daha oynar!`); };
  const edge = (h, x, y) => {
    const id = h + x + '_' + y, x1 = X + x * z, y1 = Y + y * z, x2 = h === 'h' ? x1 + z : x1, y2 = h === 'h' ? y1 : y1 + z, g = document.createElementNS(ns, 'g'); g.innerHTML = `<path d="M${(x1 + x2) / 2} ${(y1 + y2) / 2}m${h === 'h' ? `${-z * .5} 0l${z * .5} ${-z * .34} ${z * .5} ${z * .34} ${-z * .5} ${z * .34}z` : `0 ${-z * .5}l${z * .34} ${z * .5} ${-z * .34} ${z * .5} ${-z * .34} ${-z * .5}z`}" fill="transparent"/><path class="l" d="M${x1} ${y1}L${x2} ${y2}" stroke="#dbe3ea" stroke-width="9" stroke-linecap="round"/>`; g.style.cursor = 'pointer'; g.setAttribute('aria-label', 'çizgi'); sv.querySelector('.ln').append(g);
    tap(g, () => { if (L[id]) return; L[id] = 1; const p = g.querySelector('.l'); p.setAttribute('stroke', SIDE[turn]); p.setAttribute('stroke-width', 15); Snd.tap(); let got = 0;
      const bx = h === 'h' ? [[x, y - 1], [x, y]] : [[x - 1, y], [x, y]]; bx.forEach(([a, b]) => { if (a < 0 || b < 0 || a >= c || b >= r) return; if (L['h' + a + '_' + b] && L['h' + a + '_' + (b + 1)] && L['v' + a + '_' + b] && L['v' + (a + 1) + '_' + b]) { own[b * c + a] = turn; got++; const q = document.createElementNS(ns, 'g'); q.innerHTML = `<rect x="${X + a * z + 8}" y="${Y + b * z + 8}" width="${z - 16}" height="${z - 16}" rx="16" fill="${SIDE[turn]}" opacity=".85"/>${svgI('star', X + a * z + z * .25, Y + b * z + z * .25, z * .5)}`; sv.querySelector('.bx').append(q); } });
      if (got) { sc[turn] += got; team[turn].querySelector('b').textContent = sc[turn]; Snd.ok(); if (!own.includes(-1)) { Snd.win(); return C.after(1200, () => C.win(...sc)); } } else turn = 1 - turn; who(); });
  };
  range(r + 1, y => range(c, x => edge('h', x, y))); range(r, y => range(c + 1, x => edge('v', x, y))); who();
};

// LABİRENT
E.maze = C => {
  const N = 3, sz = [[8, 5], [11, 6], [14, 8], [18, 10]][C.g - 1]; let i = 0; const th = shuf([['mouse', 'cheese-wedge', 'Fareyi peynire götür.'], ['rabbit', 'carrot', 'Tavşanı havuca götür.'], ['honeybee', 'sunflower', 'Arıyı çiçeğe götür.'], ['monkey', 'banana', 'Maymunu muza götür.'], ['dog', 'bone', 'Köpeği kemiğe götür.']]);
  function show() {
    C.prog(i, N); if (i >= N) return C.done(); C.clear(); const [c, r] = sz, z = Math.min(1440 / c, 680 / r), X = 800 - c * z / 2, Y = 458 - r * z / 2, [who, goal, txt] = th[i]; C.ask(txt + ' Parmağını kaydır.');
    const op = range(c * r, () => new Set()), seen = new Set([0]), st = [0]; while (st.length) { const k = st[st.length - 1], n = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([a, b]) => [k % c + a, Math.floor(k / c) + b]).filter(([a, b]) => a >= 0 && b >= 0 && a < c && b < r && !seen.has(b * c + a)); if (!n.length) { st.pop(); continue; } const [a, b] = pick(n), q = b * c + a; op[k].add(q); op[q].add(k); seen.add(q); st.push(q); }
    let d = ''; op.forEach((o, k) => { const x = X + k % c * z, y = Y + Math.floor(k / c) * z; if (!o.has(k + 1)) d += `M${x + z} ${y}v${z}`; if (!o.has(k + c)) d += `M${x} ${y + z}h${z}`; if (k < c) d += `M${x} ${y}h${z}`; if (k % c === 0) d += `M${x} ${y}v${z}`; });
    C.add(`<svg class="fill" viewBox="0 0 1600 900" width="1600" height="900" style="pointer-events:none"><rect x="${X - 16}" y="${Y - 16}" width="${c * z + 32}" height="${r * z + 32}" rx="24" fill="#fff"/><path class="tr" fill="none" stroke="#ffd34d" stroke-width="${z * .36}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="#0b7a86" stroke-width="${Math.max(7, z * .1)}" stroke-linecap="round" fill="none"/></svg>`);
    const ce = k => [X + (k % c + .5) * z, Y + (Math.floor(k / c) + .5) * z], end = c * r - 1; C.at(I(goal, z * .76), ...ce(end)); const e = C.at(`<div class="rb fast">${I(who, z * .8)}</div>`, ...ce(0)); let tr = [0], fin = false;
    const pad = C.add('<div class="fill"></div>');
    const mv = p => { if (fin) return; const x = Math.floor((p.x - X) / z), y = Math.floor((p.y - Y) / z); let k = tr[tr.length - 1]; for (let s = 0; s < 40; s++) { const dx = x - k % c, dy = y - Math.floor(k / c), tryd = Math.abs(dx) >= Math.abs(dy) ? [[Math.sign(dx), 0], [0, Math.sign(dy)]] : [[0, Math.sign(dy)], [Math.sign(dx), 0]]; const m = tryd.find(([a, b]) => (a || b) && op[k].has(k + a + b * c)); if (!m) break; k = k + m[0] + m[1] * c; if (tr[tr.length - 2] === k) tr.pop(); else tr.push(k); if (k === end) break; }
      C.root.querySelector('.tr').setAttribute('d', 'M' + tr.map(q => ce(q).join(' ')).join('L')); const [a, b] = ce(k); e.style.left = a + 'px'; e.style.top = b + 'px'; if (k === end) { fin = true; C.ok(); C.spark({ x: a, y: b }); i++; C.after(1500, show); } };
    drag(pad, { start: mv, move: mv }); pad.tabIndex = 0; pad.addEventListener('keydown', v => { const k = tr[tr.length - 1], m = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[v.key]; if (m) mv({ x: X + (k % c + m[0] + .5) * z, y: Y + (Math.floor(k / c) + m[1] + .5) * z }); });
  }
  show();
};

// GÜNEŞ SİSTEMİ
E.planets = C => {
  const n = C.g < 3 ? 4 : 8, k = n === 4 ? 1.45 : .9; let left = n; C.ask(n === 4 ? 'Güneş’e en yakın dört gezegeni yörüngesine taşı.' : 'Gezegenleri Güneş’e yakınlık sırasına göre yerleştir.');
  const xs = n === 4 ? [440, 690, 950, 1220] : [255, 385, 525, 660, 840, 1055, 1245, 1410];
  C.add(`<svg class="fill" viewBox="0 0 1600 900" width="1600" height="900" style="pointer-events:none"><defs><radialGradient id="gs"><stop offset="0" stop-color="#fff6c2"/><stop offset=".6" stop-color="#ffc21f"/><stop offset="1" stop-color="#ff7a1f"/></radialGradient></defs><circle cx="-60" cy="330" r="330" fill="#ffb41f" opacity=".16"/><circle cx="-60" cy="330" r="265" fill="#ffb41f" opacity=".25"/><circle cx="-60" cy="330" r="210" fill="url(#gs)"/><text x="66" y="342" text-anchor="middle" font-size="34" font-weight="800" fill="#7a3a00">Güneş</text>${xs.map(x => `<path d="M${x - 40} 110Q${x + 45} 330 ${x - 40} 550" fill="none" stroke="#fff" opacity=".35" stroke-width="3" stroke-dasharray="4 12"/>`).join('')}</svg>`);
  const sl = xs.map((x, j) => C.at(`<div class="osl or" style="width:${n === 4 ? 160 : 112}px;height:${n === 4 ? 160 : 112}px"><b>${j + 1}</b></div>`, x, 330));
  const pz = i => Math.min(k, (n === 4 ? 78 : 58) / PLANETS[i].r);
  shuf(range(n)).forEach((p, j) => { const e = C.at(`<div class="pl">${planetSvg(p, pz(p))}<b>${PLANETS[p].n}</b></div>`, 800 + (j - (n - 1) / 2) * (n === 4 ? 300 : 186), 670);
    carry(e, (q, mv) => { if (!mv) { speak(PLANETS[p].n); return false; } const s = xs.map((x, z) => [Math.hypot(q.x - x, q.y - 330), z]).sort((a, b) => a[0] - b[0])[0]; if (s[0] > 130 || sl[s[1]].dataset.f) return false; if (s[1] !== p) { C.no(sl[s[1]]); C.tip(`${PLANETS[p].n}, Güneş’e ${p < s[1] ? 'daha yakın' : 'daha uzak'}.`); return false; }
      sl[p].dataset.f = 1; sl[p].classList.add('full'); sl[p].innerHTML = planetSvg(p, pz(p)) + `<em>${PLANETS[p].n}</em>`; e.remove(); C.ok(); C.spark(sl[p]); left--; C.prog(n - left, n); if (!left) C.after(1500, () => C.done('Güneş sistemini kurdun!')); return true; }); });
  C.prog(0, n);
};
