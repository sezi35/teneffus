// ---------- Elde çizilmiş ek resimler (32x32) ----------
const CUSTOM = {
  jar: `<rect x="8" y="3" width="16" height="5" rx="1.5" fill="#e2574c"/><path d="M8 8h16l2 5v13a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V13z" fill="#bfe8ee"/><path d="M6 17h20v9a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3z" fill="#f59a3a"/><path d="M9 12v13" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".8"/><rect x="12" y="18" width="10" height="6" rx="1" fill="#fff"/>`,
  gbottle: `<path d="M13 2h6v8c0 2 4 3 4 8v9a3 3 0 0 1-3 3h-8a3 3 0 0 1-3-3v-9c0-5 4-6 4-8z" fill="#3aa76d"/><rect x="12.500" y="1.500" width="7" height="3" rx="1" fill="#c9a26b"/><path d="M12 18v8" stroke="#a9ecc5" stroke-width="2" stroke-linecap="round"/><rect x="14" y="18" width="7" height="6" rx="1" fill="#eaf7ee"/>`,
  pbottle: `<rect x="13" y="1" width="6" height="4" rx="1" fill="#1769d8"/><path d="M13 5h6v2c0 2 4 3 4 6v14a3 3 0 0 1-3 3h-8a3 3 0 0 1-3-3V13c0-3 4-4 4-6z" fill="#a9dcfb"/><rect x="9" y="15" width="14" height="8" fill="#1f86e8"/><path d="M12 19q2-2 4 0t4 0" stroke="#fff" stroke-width="1.500" fill="none"/><path d="M12 11v2M12 25v2" stroke="#fff" stroke-width="1.500" stroke-linecap="round"/>`,
  sodacan: `<path d="M9 6l2-3h10l2 3v21l-2 3H11l-2-3z" fill="#e2453c"/><path d="M11 3h10l1 2H10zM10 28h12l-1 2H11z" fill="#c8d0d8"/><path d="M9 19q7-7 14-3v5q-7-4-14 3z" fill="#fff"/><path d="M12 8v16" stroke="#ff9a90" stroke-width="1.500" stroke-linecap="round"/>`,
  whistle: `<circle cx="12" cy="18" r="9" fill="#f2542d"/><path d="M10 9h19v8H17z" fill="#f2542d"/><circle cx="12" cy="18" r="4.500" fill="#7d1f0b"/><path d="M29 9v8h-4V9z" fill="#c43d1b"/><path d="M4 9L1 4" stroke="#1769d8" stroke-width="2" stroke-linecap="round"/>`,
  firstaid: `<path d="M11 8V5h10v3" fill="none" stroke="#a3221c" stroke-width="2.500"/><rect x="2" y="8" width="28" height="20" rx="4" fill="#e63b33"/><path d="M2 22h28v2a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4z" fill="#bd2a23"/><circle cx="16" cy="17.500" r="7" fill="#fff"/><path d="M14.200 12.500h3.600v3.200H21v3.600h-3.200v3.200h-3.600v-3.200H11v-3.600h3.200z" fill="#e63b33"/>`,
  blanket: `<path d="M4 9q12-6 24 0v17q-12-5-24 0z" fill="#4f8fe0"/><path d="M4 14q12-6 24 0v3q-12-6-24 0zM4 21q12-5 24 0v2q-12-5-24 0z" fill="#fff" opacity=".85"/><path d="M9 7v18M23 7v18" stroke="#2f6bb8" stroke-width="2"/>`,
  stomach: `<path d="M13 2v7c0 4-8 6-8 13 0 5 4 8 9 8 9 0 14-7 14-14 0-6-3-9-6-9-4 0-4 5-5 5V2z" fill="#f08a7c"/><path d="M9 22c0 3 3 4 6 4 6 0 9-5 9-10" fill="none" stroke="#c95e52" stroke-width="2" stroke-linecap="round"/>`,
  liver: `<path d="M2 12C5 4 20 4 30 9c1 4-6 6-10 9S9 28 4 25C1 22 1 16 2 12z" fill="#a43a32"/><path d="M17 7c0 5-2 9-3 13" stroke="#7d2720" stroke-width="1.500" fill="none"/><path d="M6 12q4-4 8-4" stroke="#d2746a" stroke-width="2" fill="none" stroke-linecap="round"/>`,
  kidneys: `<path d="M9 5c6 0 6 7 3 10 3 3 2 11-3 11C3 26 2 20 2 15S4 5 9 5z" fill="#b4483f"/><path d="M23 5c-6 0-6 7-3 10-3 3-2 11 3 11 6 0 7-6 7-11S28 5 23 5z" fill="#b4483f"/><path d="M12 15q3 1 3 14M20 15q-3 1-3 14" stroke="#f0c04a" stroke-width="2" fill="none"/>`,
  gut: `<path d="M5 6h20a4 4 0 0 1 0 7H8a4 4 0 0 0 0 7h15a3.500 3.500 0 0 1 0 7H10" fill="none" stroke="#c9635a" stroke-width="6" stroke-linecap="round"/><path d="M5 6h20a4 4 0 0 1 0 7H8a4 4 0 0 0 0 7h15a3.500 3.500 0 0 1 0 7H10" fill="none" stroke="#f4a79c" stroke-width="3.500" stroke-linecap="round"/>`,
  nail: `<path d="M8 3l8 3-3 2.500 13 18.500 1 3-3-1.500L10 11l-3 2z" fill="#8d99a6"/><path d="M12 9l12 17" stroke="#dfe6ec" stroke-width="1.500"/>`,
  eraser: `<path d="M3 20L17 6a3 3 0 0 1 4 0l7 7a3 3 0 0 1 0 4L17 28H11z" fill="#ff8fa8"/><path d="M12 11l11 11-6 6h-6l-8-8z" fill="#3e8be0"/>`,
  wire: `<path d="M3 16c4-10 8 10 13 0s9 10 13 0" fill="none" stroke="#c2571b" stroke-width="4.500" stroke-linecap="round"/><path d="M3 16c4-10 8 10 13 0s9 10 13 0" fill="none" stroke="#ff9d57" stroke-width="1.500" stroke-linecap="round"/>`,
  switch: `<rect x="2" y="19" width="28" height="8" rx="3" fill="#6b7a89"/><circle cx="7" cy="18" r="3" fill="#f2c230"/><circle cx="25" cy="18" r="3" fill="#f2c230"/><path d="M7 17L22 6" stroke="#dfe6ec" stroke-width="3.500" stroke-linecap="round"/><circle cx="22.500" cy="5.500" r="3" fill="#e2453c"/>`,
  sprout0: `<path d="M2 20q14-6 28 0v10H2z" fill="#8a5a34"/><ellipse cx="16" cy="22" rx="5" ry="3.500" fill="#d9a05b"/><path d="M13 21q3-2 6 0" stroke="#fff" opacity=".5" fill="none"/>`,
  ruler: `<rect x="1" y="10" width="30" height="12" rx="2" fill="#f7c948"/><path d="M5 10v5M9 10v3M13 10v5M17 10v3M21 10v5M25 10v3" stroke="#8a6414" stroke-width="1.300"/>`
};

// ---------- Gezegenler ----------
const PLANETS = [
  { n: 'Merkür', r: 30, c: ['#c9b8a5', '#7e6d5e'] }, { n: 'Venüs', r: 42, c: ['#ffe2a1', '#d08b35'] },
  { n: 'Dünya', r: 44, c: ['#6cc6ff', '#1659b5'] }, { n: 'Mars', r: 35, c: ['#ff9d6b', '#b5401c'] },
  { n: 'Jüpiter', r: 74, c: ['#f6d7ae', '#b5723f'] }, { n: 'Satürn', r: 60, c: ['#ffe9b0', '#c49a45'] },
  { n: 'Uranüs', r: 50, c: ['#c8f5f3', '#4fb0bd'] }, { n: 'Neptün', r: 49, c: ['#7fa6ff', '#2438a8'] }];
function planetSvg(i, k = 1) {
  const p = PLANETS[i], R = p.r * k, s = R * 3.2, id = 'p' + i + Math.round(k * 100) + rnd(1e6);
  const extra = {
    2: `<path d="M-30-14q14-16 26-6t4 18-20 6zM8 6q16-6 22 4T14 32Q2 22 8 6z" fill="#4fbf67"/><path d="M-34 8q20-8 40 2" stroke="#fff" stroke-width="5" opacity=".6" fill="none" stroke-linecap="round"/>`,
    3: `<ellipse cx="-8" cy="-8" rx="9" ry="6" fill="#a63a18" opacity=".6"/><ellipse cx="12" cy="10" rx="7" ry="5" fill="#a63a18" opacity=".6"/><path d="M-12-31q12-6 24 0-12 6-24 0z" fill="#fff"/>`,
    4: `<path d="M-74-26H74v12H-74zM-74 2H74v16H-74zM-74 32H74v9H-74z" fill="#a85c2c" opacity=".55"/><ellipse cx="28" cy="12" rx="17" ry="10" fill="#c43f22"/>`,
    5: `<path d="M-60-14H60v8H-60zM-60 12H60v7H-60z" fill="#b98a35" opacity=".5"/>`,
    0: `<circle cx="-9" cy="-6" r="6" fill="#6b5b4d" opacity=".5"/><circle cx="9" cy="9" r="4" fill="#6b5b4d" opacity=".5"/>`,
    7: `<path d="M-49-8q40-10 98 2v7q-50-10-98 0z" fill="#fff" opacity=".25"/>`
  }[i] || '';
  const ring = i === 5 ? k : 0;
  return `<svg width="${s}" height="${s}" viewBox="${-p.r * 1.6} ${-p.r * 1.6} ${p.r * 3.2} ${p.r * 3.2}"><defs><radialGradient id="${id}" cx=".32" cy=".3" r=".8"><stop offset="0" stop-color="${p.c[0]}"/><stop offset="1" stop-color="${p.c[1]}"/></radialGradient><clipPath id="c${id}"><circle r="${p.r}"/></clipPath></defs>
  ${ring ? `<ellipse rx="92" ry="22" fill="none" stroke="#e8cf92" stroke-width="11" transform="rotate(-16)"/>` : ''}<circle r="${p.r}" fill="url(#${id})"/><g clip-path="url(#c${id})">${extra}<circle cx="${p.r * .4}" cy="${p.r * .4}" r="${p.r * 1.25}" fill="none" stroke="#000" stroke-width="${p.r * .4}" opacity=".12"/></g>
  ${ring ? `<path d="M-92 0A92 22 0 0 0 92 0" fill="none" stroke="#f7e3b0" stroke-width="11" transform="rotate(-16)"/>` : ''}</svg>`;
}

// ---------- Zil: uygulamanın maskotu ----------
function bell(mood = 'happy') {
  const eyes = mood === 'oops'
    ? `<path d="M66 98l14 8-14 8M134 98l-14 8 14 8" fill="none" stroke="#4a2a05" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`
    : `<ellipse cx="74" cy="104" rx="9" ry="12" fill="#4a2a05"/><ellipse cx="126" cy="104" rx="9" ry="12" fill="#4a2a05"/><circle cx="77" cy="99" r="3.500" fill="#fff"/><circle cx="129" cy="99" r="3.500" fill="#fff"/>`;
  const mouth = mood === 'oops' ? `<ellipse cx="100" cy="132" rx="8" ry="9" fill="#7d2a12"/>`
    : `<path d="M80 122q20 26 40 0z" fill="#7d2a12"/><path d="M90 134q10-6 20 0-10 9-20 0z" fill="#ff7d6b"/>`;
  return `<svg class="bell" viewBox="0 0 200 220"><g class="ring"><path d="M100 12a14 14 0 0 1 14 14v8H86v-8a14 14 0 0 1 14-14z" fill="none" stroke="#c9760a" stroke-width="9"/>
  <circle cx="100" cy="186" r="18" fill="#c9760a"/><circle cx="95" cy="190" r="6" fill="#ffd566"/>
  <path d="M100 30c44 0 58 34 60 74 1 30 8 46 20 58H20c12-12 19-28 20-58 2-40 16-74 60-74z" fill="#ffc21f"/>
  <path d="M124 34c26 10 34 38 36 70 1 30 8 46 20 58h-46c8-40 10-92-10-128z" fill="#f29d0c"/>
  <path d="M62 60q8-14 22-18" stroke="#fff3c4" stroke-width="9" stroke-linecap="round" fill="none"/>
  <rect x="14" y="156" width="172" height="20" rx="10" fill="#e2453c"/><path d="M14 166a10 10 0 0 0 10 10h152a10 10 0 0 0 10-10z" fill="#b92f28"/>
  <circle cx="58" cy="122" r="9" fill="#ff8f5a" opacity=".7"/><circle cx="142" cy="122" r="9" fill="#ff7a45" opacity=".7"/>${eyes}${mouth}</g></svg>`;
}

// ---------- Çocuk figürleri ----------
const KIDS = [
  { sk: '#f6c9a0', h: '#4a2b17', s: '#1f7ae0', p: '#223a5e', girl: 0 }, { sk: '#eab183', h: '#241713', s: '#f2b200', p: '#b2402b', girl: 1 },
  { sk: '#fbd9b8', h: '#c7702a', s: '#1fa463', p: '#35415c', girl: 0 }, { sk: '#f6c9a0', h: '#6b3a1c', s: '#e2453c', p: '#223a5e', girl: 1 },
  { sk: '#c98d5f', h: '#1c1412', s: '#ff8a34', p: '#28506b', girl: 0 }, { sk: '#fbd9b8', h: '#2f1c14', s: '#d6457f', p: '#5a3f8e', girl: 1 }];
// poz: stand, pull, walk, cheer — sağa bakar
function kid(i, pose = 'stand', shirt) {
  const k = KIDS[i % KIDS.length], s = shirt || k.s;
  const limb = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const P = {
    stand: { legs: ['M50 138L48 182', 'M68 138L70 182'], arms: ['M42 96L30 128', 'M76 96L88 128'], feet: [[48, 186], [72, 186]], hands: [[30, 130], [88, 130]], r: 0 },
    walk: { legs: ['M52 138L34 178', 'M66 138L84 176'], arms: ['M44 96L62 126', 'M74 96L56 128'], feet: [[34, 184], [90, 182]], hands: [[63, 128], [54, 130]], r: 3 },
    cheer: { legs: ['M50 138L44 182', 'M68 138L76 182'], arms: ['M42 94L20 60', 'M76 94L98 60'], feet: [[42, 186], [80, 186]], hands: [[19, 57], [99, 57]], r: 0 },
    pull: { legs: ['M52 136L84 178', 'M64 138L104 172'], arms: ['M52 98L92 104', 'M72 96L104 100'], feet: [[88, 184], [110, 178]], hands: [[94, 104], [106, 101]], r: -16 }
  }[pose];
  const hair = k.girl
    ? `<path d="M26 46c0-46 66-46 66 0 2 16 3 30-1 42-4-8-2-30-5-46-20 0-36-4-44-12-4 10-6 22-4 50-14-8-17-20-16-34z" fill="${k.h}"/>`
    : `<path d="M28 46c-6-40 24-44 40-38 20 0 28 20 23 40-4-4-6-10-7-16-14 6-34 4-44-4-4 6-8 10-12 18z" fill="${k.h}"/>`;
  return `<g transform="rotate(${P.r} 60 184)"><g>${P.legs.map(d => limb(d, k.p, 17)).join('')}${P.feet.map(f => `<ellipse cx="${f[0] + 5}" cy="${f[1]}" rx="14" ry="7.500" fill="#fff"/><path d="M${f[0] - 9} ${f[1] + 1}h28q0 7-6 7h-18q-4 0-4-7z" fill="${s}"/>`).join('')}</g>
  ${limb(P.arms[0], s, 14)}<circle cx="${P.hands[0][0]}" cy="${P.hands[0][1]}" r="8" fill="${k.sk}"/>
  ${k.girl ? `<path d="M40 88q19-10 38 0l12 58H28z" fill="${s}"/><path d="M64 84q8 0 14 4l12 58H70z" fill="#000" opacity=".12"/>` : `<path d="M38 96q2-14 21-14t21 14v48H38z" fill="${s}"/><path d="M66 83q13 2 14 13v48H66z" fill="#000" opacity=".12"/>`}
  ${limb(P.arms[1], s, 14)}<circle cx="${P.hands[1][0]}" cy="${P.hands[1][1]}" r="8" fill="${k.sk}"/>
  <rect x="52" y="72" width="14" height="16" fill="${k.sk}"/><circle cx="59" cy="48" r="32" fill="${k.sk}"/>${hair}
  <circle cx="58" cy="52" r="4" fill="#2a1a12"/><circle cx="79" cy="52" r="4" fill="#2a1a12"/><path d="M61 64q8 8 16 0" stroke="#8c3a28" stroke-width="3.500" fill="none" stroke-linecap="round"/><circle cx="50" cy="62" r="5" fill="#ff8f7a" opacity=".5"/><circle cx="85" cy="61" r="4" fill="#ff8f7a" opacity=".5"/></g>`;
}
const kidSvg = (i, pose, h = 200, st = '') => `<svg width="${h * .6}" height="${h}" viewBox="0 0 120 200" style="overflow:visible;${st}">${kid(i, pose)}</svg>`;

// ---------- Doğa parçaları ----------
const cloud = (x, y, s = 1, o = 1) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}"><path d="M20 60a26 26 0 0 1 8-51 40 40 0 0 1 74-6 30 30 0 0 1 48 24 18 18 0 0 1-2 33z" fill="#fff"/><path d="M20 60a26 26 0 0 1-17-34q14 16 60 14t84 8a18 18 0 0 1-9 12z" fill="#cfe9f5"/></g>`;
const tree = (x, y, s = 1, c = ['#37b36b', '#22915a']) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="6" cy="0" rx="60" ry="9" fill="#000" opacity=".12"/><path d="M-9 0l3-70h12l3 70z" fill="#8a5a34"/><path d="M2-70h4l3 70H2z" fill="#6d4526"/><circle cx="0" cy="-120" r="52" fill="${c[0]}"/><circle cx="-38" cy="-92" r="34" fill="${c[0]}"/><circle cx="38" cy="-90" r="34" fill="${c[1]}"/><path d="M20-168a52 52 0 0 1-14 100h34a34 34 0 0 0 28-46 52 52 0 0 0-48-54z" fill="${c[1]}"/><circle cx="-18" cy="-138" r="12" fill="#fff" opacity=".18"/></g>`;
const balloonArt = (c, c2) => `<path d="M0-62c34 0 52 26 52 54C52 26 22 52 12 64h-24C-22 52-52 26-52-8c0-28 18-54 52-54z" fill="${c}"/><path d="M0-62c-14 10-22 30-22 54 0 32 12 58 16 72h12c4-14 16-40 16-72 0-24-8-44-22-54z" fill="${c2}"/><path d="M26-54c16 10 26 26 26 46C52 26 22 52 12 64H4c18-24 36-70 22-118z" fill="#000" opacity=".1"/><path d="M-10 66l-3 16M10 66l3 16" stroke="#6d4526" stroke-width="3"/><path d="M-16 82h32l-4 22h-24z" fill="#a8703c"/><path d="M-16 82h32l-1 6h-30z" fill="#7d4f27"/>`;
function carArt(c, d) {
  return `<ellipse cx="0" cy="34" rx="92" ry="8" fill="#000" opacity=".18"/><path d="M-88 6q2-16 26-18l22-24q4-5 12-5h36q8 0 13 5l22 24q38 2 42 16v18q0 6-6 6H-82q-6 0-6-6z" fill="${c}"/><path d="M-88 16H85v6q0 6-6 6H-82q-6 0-6-6z" fill="${d}"/><path d="M-50-12l17-19q3-3 7-3h20v22zM2-34h12q4 0 7 3l17 19H2z" fill="#d9f1fb"/><path d="M-14-34h8v22h-18z" fill="#fff" opacity=".6"/><circle cx="80" cy="4" r="6" fill="#fff1a8"/><rect x="-88" y="0" width="8" height="10" rx="2" fill="#ff5b4d"/>${[-50, 48].map(x => `<circle cx="${x}" cy="28" r="18" fill="#22303d"/><circle cx="${x}" cy="28" r="8" fill="#c8d4dd"/>`).join('')}`;
}
const turkishFlag = (x, y, w) => { // 2:3 oran, resmî yerleşime uygun ay-yıldız
  const G = w / 1.5, star = range(10, i => { const r = i % 2 ? .125 * .382 : .125, a = Math.PI + i * Math.PI / 5; return `${(G * .8208 + G * r * Math.cos(a)).toFixed(2)},${(G * .5 + G * r * Math.sin(a)).toFixed(2)}`; }).join(' ');
  return `<g transform="translate(${x} ${y})"><rect width="${w}" height="${G}" fill="#e30a17"/><circle cx="${G * .5}" cy="${G * .5}" r="${G * .25}" fill="#fff"/><circle cx="${G * .5625}" cy="${G * .5}" r="${G * .2}" fill="#e30a17"/><polygon points="${star}" fill="#fff"/></g>`;
};

// ---------- Okul bahçesi (ana sayfa) ----------
function schoolyard() {
  const win = (x, y) => `<rect x="${x}" y="${y}" width="46" height="54" rx="4" fill="#fff"/><rect x="${x + 5}" y="${y + 5}" width="36" height="44" fill="#8fd6f2"/><path d="M${x + 5} ${y + 49}l36-44v44z" fill="#6cc3e6"/><path d="M${x + 23} ${y + 5}v44M${x + 5} ${y + 27}h36" stroke="#fff" stroke-width="4"/>`;
  return `<svg class="yard" viewBox="0 0 1600 620" preserveAspectRatio="xMidYMax slice"><defs><linearGradient id="ysky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#19a7d8"/><stop offset="1" stop-color="#a6ecec"/></linearGradient><linearGradient id="yg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb36b"/><stop offset="1" stop-color="#f7925a"/></linearGradient></defs>
  <rect width="1600" height="620" fill="url(#ysky)"/><circle cx="1430" cy="96" r="120" fill="#fff" opacity=".14"/><circle cx="1430" cy="96" r="62" fill="#ffdb4d"/><circle cx="1418" cy="86" r="44" fill="#ffe88a"/>
  <g class="drift">${cloud(90, 60, 1.1)}${cloud(1130, 150, .8, .9)}${cloud(620, 40, .7, .8)}</g>
  <path d="M0 430q200-150 430-60t420-40 380 20 370-70v330H0z" fill="#7fd6b0"/><path d="M0 470q260-110 560-30t560-20 480-40v240H0z" fill="#4dbd86"/>
  <g transform="translate(1010 190)"><rect x="0" y="80" width="430" height="230" fill="url(#yg)"/><rect x="330" y="80" width="100" height="230" fill="#000" opacity=".07"/><path d="M-16 84l24-44h414l24 44z" fill="#c2452f"/><path d="M-16 84h462v10H-16z" fill="#97301f"/>
  <rect x="150" y="10" width="130" height="300" fill="#ffd08f"/><path d="M136 14l79-62 79 62z" fill="#d9523a"/><path d="M215-48l79 62h-40z" fill="#b23d28"/><circle cx="215" cy="52" r="30" fill="#fff"/><circle cx="215" cy="52" r="24" fill="#eaf7fb"/><path d="M215 52V36M215 52l12 7" stroke="#22303d" stroke-width="4" stroke-linecap="round"/>
  <rect x="172" y="104" width="86" height="28" rx="6" fill="#1b6f93"/><text x="215" y="125" text-anchor="middle" font-family="Baloo 2 Variable,sans-serif" font-weight="800" font-size="20" fill="#fff">OKUL</text>
  <path d="M180 310V216a35 35 0 0 1 70 0v94z" fill="#7a3f22"/><path d="M215 182a35 35 0 0 1 35 34v94h-35z" fill="#935031"/><circle cx="208" cy="252" r="4" fill="#ffd566"/><rect x="162" y="300" width="106" height="12" fill="#e7e2d8"/>
  ${[20, 88].map(x => win(x, 116) + win(x, 206)).join('')}${[298, 366].map(x => win(x, 116) + win(x, 206)).join('')}</g>
  <g><rect x="952" y="180" width="8" height="330" fill="#e8eef2"/><circle cx="956" cy="176" r="8" fill="#ffd566"/><g class="wave">${turkishFlag(960, 190, 96)}</g></g>
  ${tree(900, 508, 1)}${tree(1510, 512, 1.15)}${tree(70, 520, 1.05, ['#2fa866', '#1d8452'])}
  <path d="M0 500q400-26 800-10t800-6v136H0z" fill="#e9b978"/><path d="M0 500q400-26 800-10t800-6v12q-400-10-800 4T0 514z" fill="#5fc98d"/>
  <g fill="none" stroke="#fff" stroke-width="5" opacity=".92" transform="translate(250 548) skewX(-24)">${[0, 1, 2, 4, 5, 7].map((c, i) => c === 2 || c === 5 ? `<path d="M${c * 62} -32h62v32h-62zM${c * 62} 0h62v32h-62z"/>` : `<path d="M${c * 62} -16h62v32h-62z"/>`).join('')}<path d="M186-16h62v32h-62zM372-16h62v32h-62z"/></g>
  <g transform="translate(600 424) scale(.72)">${kid(1, 'cheer')}</g><g transform="translate(740 430) scale(.7)">${kid(0, 'walk')}</g><g transform="translate(1260 420) scale(.8)">${kid(4, 'cheer')}</g><g transform="translate(1150 428) scale(.78)">${kid(3, 'stand')}</g>
  ${svgI('soccer-ball', 846, 520, 44)}</svg>`;
}

// ---------- Oyun arka planları ----------
function backdrop(cat) {
  const wrap = (a, b, body) => `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="1600" height="900" fill="url(#bg)"/>${body}</svg>`;
  const dots = (c, n, o) => range(n, i => `<circle cx="${(i * 397) % 1600}" cy="${(i * 211) % 520}" r="${1.5 + i % 3}" fill="${c}" opacity="${o}"/>`).join('');
  if (cat === 'mat') return wrap('#ff9a62', '#ffd0a1', `<circle cx="1350" cy="170" r="240" fill="#fff" opacity=".13"/><path d="M-40 640L420 190 700 640z" fill="#ff8347" opacity=".55"/><path d="M420 190l280 450H470z" fill="#e8622a" opacity=".35"/><rect x="1010" y="330" width="300" height="330" fill="#ff8347" opacity=".45" transform="rotate(12 1160 500)"/><path d="M0 690q400-90 800-30t800-40v280H0z" fill="#e85d2a"/><path d="M0 760q420-70 860-14t740-30v184H0z" fill="#cc4517"/><g fill="#fff" opacity=".2" font-family="Baloo 2 Variable,sans-serif" font-weight="800"><text x="60" y="260" font-size="190">3</text><text x="1420" y="330" font-size="170">8</text><text x="820" y="230" font-size="120">+</text><text x="1190" y="190" font-size="110">÷</text></g>`);
  if (cat === 'tur') return wrap('#3d9bff', '#b9e2ff', `${cloud(90, 90, 1.5, .8)}${cloud(1240, 130, 1.3, .8)}<g font-family="Andika,sans-serif" font-weight="700" fill="#fff" opacity=".22"><text x="330" y="330" font-size="200">a</text><text x="700" y="220" font-size="130">ğ</text><text x="1060" y="350" font-size="190">ş</text><text x="60" y="520" font-size="150">e</text><text x="1420" y="520" font-size="150">ı</text></g><path d="M0 700Q420 560 800 700 1180 560 1600 700v200H0z" fill="#fff"/><path d="M0 730Q420 600 800 735 1180 600 1600 730v170H0z" fill="#d6ebff"/><path d="M0 762Q420 640 800 770 1180 640 1600 762v138H0z" fill="#1f6fd0"/><path d="M800 700v200" stroke="#9fc9f2" stroke-width="6"/>`);
  if (cat === 'hay') return wrap('#59c9e8', '#d8f5e6', `<circle cx="1380" cy="150" r="70" fill="#ffdf5e"/>${cloud(160, 100, 1.3)}${cloud(900, 70, 1)}<g fill="#9adbc9">${[[60, 420, 130], [230, 340, 110], [380, 460, 150], [980, 380, 120], [1130, 450, 150], [1320, 350, 120], [1470, 430, 140]].map(b => `<rect x="${b[0]}" y="${b[1]}" width="${b[2]}" height="400"/>`).join('')}</g><g fill="#fff" opacity=".5">${range(40, i => `<rect x="${[80, 250, 405, 1000, 1150, 1340, 1490, 120][i % 8] + (i % 2) * 40}" y="${480 + (i % 5) * 42}" width="18" height="22"/>`).join('')}</g>${tree(700, 690, 1.3)}${tree(860, 700, 1)}${tree(1560, 700, 1.1)}<path d="M0 690q400-40 800-10t800-10v230H0z" fill="#3fb57a"/><rect y="780" width="1600" height="120" fill="#4b5a68"/><path d="M0 832h1600" stroke="#fff" stroke-width="7" stroke-dasharray="70 50"/>`);
  if (cat === 'fen') return wrap('#073b52', '#1596a3', `${dots('#fff', 90, .7)}<circle cx="1340" cy="190" r="96" fill="#ffd37a"/><path d="M1340 94a96 96 0 0 1 0 192 130 130 0 0 0 0-192z" fill="#e79f3c"/><ellipse cx="1340" cy="192" rx="168" ry="30" fill="none" stroke="#fff1c9" stroke-width="12" transform="rotate(-14 1340 192)"/><path d="M1244 200a96 96 0 0 1 190-34l-190 50z" fill="#ffd37a"/><circle cx="210" cy="210" r="54" fill="#e9f6f5"/><circle cx="228" cy="196" r="48" fill="#0a465c"/><path d="M0 720q280-120 560-40t520-20 520-20v260H0z" fill="#0c7180"/><path d="M0 780q360-90 760-20t840-30v170H0z" fill="#07505f"/>`);
  if (cat === 'ing') return wrap('#ff7f9f', '#ffe0cf', `<circle cx="820" cy="420" r="210" fill="#fff" opacity=".35"/>${cloud(120, 110, 1.4, .8)}${cloud(1060, 90, 1.1, .8)}<g fill="#d94a78"><path d="M1300 740V300l40-90 40 90v440z"/><path d="M1290 300h100v90h-100z"/><path d="M0 740V610h210V560h40v50h180v130z"/><path d="M470 740V520l24-40 24 40v60h140v-60l24-40 24 40v220z"/></g><circle cx="1340" cy="346" r="32" fill="#fff"/><path d="M1340 346v-20M1340 346l13 8" stroke="#a32a55" stroke-width="5" stroke-linecap="round"/><path d="M470 610h236v16H470z" fill="#b83361"/><path d="M0 720q400-30 800 0t800 0v180H0z" fill="#b83361"/><path d="M0 790q400-30 800 0t800 0v110H0z" fill="#8f2049"/>`);
  return wrap('#ffc531', '#ffe9a3', `<g fill="#fff" opacity=".3"><path d="M120 120h130a34 34 0 1 1 60 0h130v130a34 34 0 1 0 0 60v130H310a34 34 0 1 0-60 0H120z"/><path d="M1160 220h110a30 30 0 1 1 54 0h110v110a30 30 0 1 0 0 54v110h-110a30 30 0 1 0-54 0h-110z" transform="rotate(14 1300 360)"/></g><path d="M0 700q260-80 520-30t560-20 520 0v250H0z" fill="#f59a1b"/><path d="M0 770q360-70 760-20t840-20v170H0z" fill="#dd7a08"/>`);
}

// ---------- Trafik levhaları (100x100) ----------
const tri = b => `<path d="M50 6L96 88H4z" fill="#fff" stroke="#d8202a" stroke-width="10" stroke-linejoin="round"/>${b}`;
const redC = b => `<circle cx="50" cy="50" r="42" fill="#fff" stroke="#d8202a" stroke-width="10"/>${b}`;
const blueC = b => `<circle cx="50" cy="50" r="47" fill="#1560b8"/>${b}`;
const walker = (x, s, c) => `<g transform="translate(${x} 0) scale(${s})" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><circle cx="0" cy="0" r="5" fill="${c}" stroke="none"/><path d="M0 9v17l-8 18M0 26l9 17M0 12l-9 9M0 12l10 8"/></g>`;
const SIGNS = {
  dur: `<path d="M31 4h38l27 27v38L69 96H31L4 69V31z" fill="#d8202a" stroke="#fff" stroke-width="3"/><text x="50" y="61" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="31" fill="#fff">DUR</text>`,
  yolver: `<path d="M6 12h88L50 92z" fill="#fff" stroke="#d8202a" stroke-width="10" stroke-linejoin="round"/>`,
  okul: tri(`<g transform="translate(0 40)">${walker(40, .85, '#111')}${walker(62, .72, '#111')}</g>`),
  yaya: `<rect x="4" y="4" width="92" height="92" rx="8" fill="#1560b8"/><path d="M50 14l36 64H14z" fill="#fff"/><g transform="translate(0 32)">${walker(50, .8, '#111')}</g><path d="M30 74h8M46 74h8M62 74h8" stroke="#111" stroke-width="5"/>`,
  girilmez: `<circle cx="50" cy="50" r="47" fill="#d8202a"/><rect x="18" y="41" width="64" height="18" fill="#fff"/>`,
  park: `<circle cx="50" cy="50" r="43" fill="#1560b8" stroke="#d8202a" stroke-width="9"/><path d="M20 20l60 60M80 20L20 80" stroke="#d8202a" stroke-width="9"/>`,
  isik: tri(`<rect x="40" y="30" width="20" height="50" rx="6" fill="#111"/><circle cx="50" cy="40" r="6" fill="#e5202a"/><circle cx="50" cy="55" r="6" fill="#f7c21f"/><circle cx="50" cy="70" r="6" fill="#23a455"/>`),
  bisiklet: blueC(`<g fill="none" stroke="#fff" stroke-width="5"><circle cx="30" cy="60" r="13"/><circle cx="70" cy="60" r="13"/><path d="M30 60l12-22h22l6 22M42 38l10 22h-22M52 60l12-22M38 34h9M64 38l-3-8h9" stroke-linecap="round" stroke-linejoin="round"/></g>`),
  hastane: `<rect x="4" y="4" width="92" height="92" rx="8" fill="#1560b8"/><path d="M32 22v56M68 22v56M32 50h36" stroke="#fff" stroke-width="12"/>`,
  hiz: redC(`<text x="50" y="65" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="42" fill="#111">50</text>`),
  sagadon: redC(`<path d="M42 76V50q0-8 8-8h14" fill="none" stroke="#111" stroke-width="9"/><path d="M62 28l18 14-18 14z" fill="#111"/><path d="M22 22l56 56" stroke="#d8202a" stroke-width="9"/>`),
  yayayasak: redC(`<g transform="translate(0 24)">${walker(50, 1.15, '#111')}</g><path d="M22 22l56 56" stroke="#d8202a" stroke-width="8"/>`),
  viraj: tri(`<path d="M42 80V64q0-8 10-14t6-14" fill="none" stroke="#111" stroke-width="8"/><path d="M46 40l14-14 8 18z" fill="#111"/>`)
};
const signSvg = (k, s) => `<svg width="${s}" height="${s}" viewBox="0 0 100 100">${SIGNS[k]}</svg>`;
