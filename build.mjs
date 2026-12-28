// Tek dosyalık, internetsiz de çalışan index.html üretir: node build.mjs
import { readFileSync as r, writeFileSync as w, mkdirSync } from 'node:fs';
const set = JSON.parse(r('node_modules/@iconify-json/fluent-emoji/icons.json', 'utf8'));
const js = ['core', 'art', 'data', 'engines', 'special', 'games', 'app'].map(f => r(`src/${f}.js`, 'utf8')).join('\n');
const used = {};
const body = n => set.icons[n]?.body ?? (set.aliases?.[n] ? body(set.aliases[n].parent) : null);
for (const m of js.matchAll(/'([a-z][a-z0-9-]+)'/g)) { const b = body(m[1]); if (b) used[m[1]] = b; }
const font = (fam, f, wt, range) => `@font-face{font-family:"${fam}";font-weight:${wt};font-display:swap;src:url(data:font/woff2;base64,${r('node_modules/' + f).toString('base64')}) format("woff2");unicode-range:${range}}`;
const LAT = 'U+0000-00FF,U+0131,U+0152-0153,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2212', EXT = 'U+0100-0130,U+0132-0151,U+0154-02BA,U+1E00-1E9F';
const fonts = [font('Baloo 2 Variable', '@fontsource-variable/baloo-2/files/baloo-2-latin-wght-normal.woff2', '400 800', LAT), font('Baloo 2 Variable', '@fontsource-variable/baloo-2/files/baloo-2-latin-ext-wght-normal.woff2', '400 800', EXT), font('Andika', '@fontsource/andika/files/andika-latin-700-normal.woff2', 700, LAT), font('Andika', '@fontsource/andika/files/andika-latin-ext-700-normal.woff2', 700, EXT)].join('\n');
const html = `<!DOCTYPE html>
<html lang="tr"><head><meta charset="utf-8"><title>Teneffüs</title>
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#19a7d8">
<meta name="description" content="1-4. sınıflar için 6 derste 48 ücretsiz akıllı tahta oyunu. Üyelik ve reklam yok, 12 oyun iki kişilik.">
<link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icon.svg">
<style>${fonts}\n${r('src/style.css', 'utf8')}</style></head>
<body><div id="app"></div><div id="back" hidden></div><div id="stage" hidden></div>
<script>{\nconst ICONS = ${JSON.stringify(used).replace(/<\//g, '<\\/')};\n${js}\n}</script></body></html>`;
mkdirSync('docs', { recursive: true });
w('docs/index.html', html);
console.log(Object.keys(used).length + ' resim', (html.length / 1e6).toFixed(2) + ' MB');

// node build.mjs test -> oyunları kendi oynayan docs/_test.html (yayınlanmaz)
if (process.argv[2] === 'test') w('docs/_test.html', html.replace('\n}</script></body>', () => '\n' + r('test/bot.js', 'utf8') + '\n}</script></body>'));
