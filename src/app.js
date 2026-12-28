// ---------- Uygulama ----------
const $ = id => document.getElementById(id);
const app = $('app'), stageEl = $('stage'); let cur = null;
const catOf = id => CATS.find(c => c.id === id);
const starRow = n => `<span class="stars" aria-label="${n} yıldız">${range(3, i => `<svg viewBox="0 0 24 24"><path d="M12 1.500l3.200 6.700 7.300 1-5.300 5.100 1.300 7.300L12 18l-6.500 3.600 1.300-7.300L1.500 9.200l7.300-1z" fill="${i < n ? '#ffc21f' : '#d5dde4'}"/></svg>`).join('')}</span>`;
const IC = {
  home: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z', back: 'M15 4l-8 8 8 8', full: 'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5', redo: 'M5 12a7 7 0 1 0 2-5L4 9m0-5v5h5',
  sound: 'M4 9v6h4l5 4V5L8 9zM16 9q2 3 0 6M18.500 6.500q4 5.500 0 11', mute: 'M4 9v6h4l5 4V5L8 9zM17 9l5 6M22 9l-5 6'
};
const ico = k => `<svg class="i" viewBox="0 0 24 24" fill="${k === 'home' ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"><path d="${IC[k]}"/></svg>`;
const gradeBar = () => `<div class="grades" role="group" aria-label="Sınıf seç">${[1, 2, 3, 4].map(g => `<button data-g="${g}" class="${S.g === g ? 'on' : ''}" aria-pressed="${S.g === g}">${g}. sınıf</button>`).join('')}</div>`;
const tools = () => `<button data-a="sound" aria-label="Sesi aç veya kapat">${ico(S.sound ? 'sound' : 'mute')}<span>Ses</span></button><button data-a="full" aria-label="Tam ekran">${ico('full')}<span>Tam ekran</span></button>`;
const thumb = g => { const c = catOf(g.cat); return `<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" font-family="Baloo 2 Variable,sans-serif"><rect width="320" height="180" fill="${c.l}"/><circle cx="160" cy="80" r="120" fill="#fff" opacity=".16"/><path d="M0 138q80-26 170-8t150-10v60H0z" fill="${c.c}"/>${g.art()}</svg>`; };
const card = g => `<a class="gc" href="#${g.id}" style="--c:${catOf(g.cat).c};--d:${catOf(g.cat).d}">${thumb(g)}<div><b>${g.name}</b><span>${g.d}</span>${g.two ? `<i>2 kişilik · ${g.two.toLowerCase()}</i>` : starRow(S.stars[g.id + S.g] || 0)}</div></a>`;

function home() {
  document.body.style.setProperty('--bg', '#e9b978');
  app.innerHTML = `<section class="home"><div class="sky">${schoolyard()}<div class="ttl">${bell()}<div><h1>Teneffüs</h1><p>1-4. sınıflar için akıllı tahta oyunları</p></div></div></div>
  <nav class="cats">${CATS.map(c => `<a href="#${c.id}" style="--c:${c.c};--d:${c.d};--l:${c.l}"><svg viewBox="0 0 240 230" font-family="Baloo 2 Variable,sans-serif"><path d="M0 96q60-34 124-14t116-10v170H0z" fill="${c.l}" opacity=".55"/>${c.art()}</svg><b>${c.name}</b></a>`).join('')}</nav>
  <footer class="dock">${gradeBar()}<a class="two" href="#iki-kisilik">${kidSvg(0, 'stand', 60)}${kidSvg(3, 'stand', 60)}<span>2 kişilik oyunlar</span></a><div class="tls">${tools()}</div></footer></section>`;
}
function list(id) {
  const two = id === 'iki-kisilik', c = two ? { name: '2 kişilik oyunlar', c: '#1b6f93', d: '#0f4a64' } : catOf(id), L = GAMES.filter(g => two ? g.two : g.cat === id);
  document.body.style.setProperty('--bg', c.c);
  app.innerHTML = `<section class="list" style="--c:${c.c};--d:${c.d}"><header><h1>${c.name}</h1><p>${L.length} oyun, ${S.g}. sınıf düzeyi</p></header><div class="gs n${L.length}">${L.map(card).join('')}</div><footer class="dock"><a class="hm" href="#ana">${ico('home')}<span>Ana sayfa</span></a>${gradeBar()}<div class="tls">${tools()}</div></footer></section>`;
}
function cheer(m) { const b = $('mascot'); if (!b) return; b.innerHTML = bell(m); b.classList.remove('jump'); void b.offsetWidth; b.classList.add('jump'); clearTimeout(cheer.t); cheer.t = setTimeout(() => { if (b.isConnected) b.innerHTML = bell(); }, 1100); }
function play(g) {
  if (cur) cur.kill();
  const c = catOf(g.cat); document.body.style.setProperty('--bg', c.d);
  $('back').innerHTML = backdrop(g.cat);
  stageEl.innerHTML = `<div id="play"></div><div class="top"><button class="say" aria-label="Soruyu oku">${ico('sound')}</button><div class="ask"></div><div class="prog"></div></div>
  <div class="bar" style="--c:${c.d}"><a href="#${c.id}">${ico('back')}<span>${c.name}</span></a><div class="nm"><div id="mascot">${bell()}</div><b>${g.name}</b></div>${gradeBar()}<button data-a="redo">${ico('redo')}<span>Baştan</span></button>${tools()}</div>`;
  stageEl.hidden = false; $('back').hidden = false; app.hidden = true; fit();
  const hud = { ask: stageEl.querySelector('.ask'), prog: stageEl.querySelector('.prog') };
  const C = cur = new Ctx(g, $('play'), hud); C.kill = C.kill.bind(C);
  tap(stageEl.querySelector('.say'), () => { if (!S.sound) return C.tip('Ses kapalı. Alttaki ses düğmesine dokun.'); if (C.said && !speak(...C.said)) C.tip('Bu cihazda seslendirme yok.'); });
  E[g.e](C, g.o || {});
  document.title = g.name + ' | Teneffüs';
}
function endScreen({ stars, msg, duel, w, a, b, names }) {
  const C = cur, g = C.game; Snd.win();
  const conf = range(60, i => `<i style="left:${rnd(100)}%;background:${['#ffcf33', '#ff6b57', '#35c4a5', '#4aa3ff', '#ff8bc0'][i % 5]};animation-delay:${(i % 20) * .09}s;--r:${rnd(720)}deg;--x:${rnd(200) - 100}px"></i>`).join('');
  const L = GAMES.filter(x => x.cat === g.cat), nx = L[(L.indexOf(g) + 1) % L.length];
  const who = duel ? (w < 0 ? [0, 3] : w ? [3, 1] : [0, 2]) : [];
  const e = C.add(`<div class="end"><div class="conf">${conf}</div><div class="card">${duel ? `<div class="wn">${kidSvg(who[0], 'cheer', 230)}${I('trophy', 190)}${kidSvg(who[1], 'cheer', 230)}</div><h2 style="color:${w < 0 ? '#12304a' : SIDE[w]}">${w < 0 ? 'Berabere!' : names[w] + ' kazandı!'}</h2>${a + b > 1 ? `<p class="scr"><b style="background:${SIDE[0]}">${a}</b><b style="background:${SIDE[1]}">${b}</b></p>` : ''}` : `<div class="wn">${bell()}</div><h2>${msg}</h2><p>${starRow(stars)}</p>`}<div class="eb"><button class="go ag">Tekrar oyna</button><a class="opt" href="#${nx.id}">Sıradaki: ${nx.name}</a></div></div></div>`);
  if (S.g === C.g) speak(duel ? (w < 0 ? 'Berabere' : names[w] + ' kazandı') : msg);
  tap(e.querySelector('.ag'), () => play(g));
}
function route() {
  const h = location.hash.slice(1), g = GAMES.find(x => x.id === h);
  if (cur) { cur.kill(); cur = null; }
  if (g) return play(g);
  stageEl.hidden = $('back').hidden = true; app.hidden = false; stageEl.innerHTML = ''; document.title = 'Teneffüs';
  if (h === 'iki-kisilik' || catOf(h)) list(h); else home();
  scrollTo(0, 0);
}
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.g) { S.g = +b.dataset.g; store.set('g', S.g); Snd.tap(); route(); }
  else if (b.dataset.a === 'sound') { S.sound = !S.sound; store.set('sound', S.sound); if (!S.sound) try { speechSynthesis.cancel(); } catch (x) { /**/ } document.querySelectorAll('[data-a=sound]').forEach(q => { q.innerHTML = ico(S.sound ? 'sound' : 'mute') + '<span>Ses</span>'; }); Snd.bell(); }
  else if (b.dataset.a === 'full') { const d = document, r = d.documentElement; try { const p = (d.fullscreenElement || d.webkitFullscreenElement) ? (d.exitFullscreen || d.webkitExitFullscreen).call(d) : (r.requestFullscreen || r.webkitRequestFullscreen).call(r); if (p && p.catch) p.catch(() => {}); } catch (x) { /* desteklenmiyor */ } }
  else if (b.dataset.a === 'redo' && cur) play(cur.game);
});
addEventListener('contextmenu', e => e.preventDefault());
addEventListener('hashchange', route); addEventListener('resize', fit);
route();
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
