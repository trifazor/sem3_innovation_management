// Generates cartoon face sprites:  static/faces/<id>_<expression>.svg
// Run:  node scripts/gen-faces.mjs
//
// Edit CHARACTERS so each sprite looks a bit more like the real person.
// To use a real photo-based sprite instead, drop e.g. static/faces/endri_happy.png:
// a .png/.jpg/.webp with the same name always wins over the generated .svg.
import { mkdirSync, writeFileSync } from 'node:fs';

const CHARACTERS = [
  // hair: short | spiky | curly | long | bun | wavy | buzz     accent = team colour (ring)
  { id: 'endri', skin: '#f1c7a1', hair: '#3b2a20', style: 'spiky', accent: '#ffa94d', glasses: false },
  { id: 'iaroslav', skin: '#f1c7a1', hair: '#8a6a45', style: 'short', accent: '#4dabf7', glasses: false },
  { id: 'ansh', skin: '#f1c7a1', hair: '#1f1a17', style: 'wavy', accent: '#b197fc', glasses: false },
  { id: 'mysha', skin: '#f1c7a1', hair: '#2a1d16', style: 'long', accent: '#ffd43b', glasses: false },
  { id: 'ashal', skin: '#f1c7a1', hair: '#1f1a17', style: 'bun', accent: '#f783ac', glasses: false },
  { id: 'arham', skin: '#f1c7a1', hair: '#1f1a17', style: 'curly', accent: '#69db7c', glasses: true },
  { id: 'sarah', skin: '#f6c9a0', hair: '#5c3a21', style: 'long', accent: '#e8590c', glasses: false }
];

const EXPRESSIONS = ['neutral', 'happy', 'talking', 'thinking', 'sleeping', 'scared', 'surprised', 'sad'];

const INK = '#1d1d1f';

function hairBack(c) {
  const h = c.hair;
  if (c.style === 'long') return `<path d="M96 210 Q90 90 256 80 Q422 90 416 210 L430 430 Q256 470 82 430 Z" fill="${h}"/>`;
  if (c.style === 'bun') return `<circle cx="256" cy="78" r="62" fill="${h}"/>`;
  if (c.style === 'wavy') return `<path d="M110 250 Q96 100 256 92 Q416 100 402 250 L410 320 Q380 300 384 260 L128 260 Q132 300 102 320 Z" fill="${h}"/>`;
  return '';
}

function hairFront(c) {
  const h = c.hair;
  switch (c.style) {
    case 'spiky':
      return `<path d="M118 200 L130 120 L170 150 L190 86 L232 132 L262 72 L292 130 L330 84 L346 146 L388 116 L396 200 Q256 150 118 200 Z" fill="${h}"/>`;
    case 'short':
      return `<path d="M120 210 Q118 100 256 96 Q394 100 392 210 Q330 150 256 160 Q170 150 120 210 Z" fill="${h}"/>`;
    case 'curly':
      return Array.from({ length: 11 }, (_, i) => {
        const a = Math.PI * (0.95 + i * 0.11);
        return `<circle cx="${256 + Math.cos(a) * 140}" cy="${215 + Math.sin(a) * 120}" r="44" fill="${h}"/>`;
      }).join('');
    case 'long':
      return `<path d="M118 230 Q110 100 256 96 Q402 100 394 230 Q340 150 270 150 Q200 170 118 230 Z" fill="${h}"/>`;
    case 'bun':
      return `<path d="M120 215 Q120 110 256 104 Q392 110 392 215 Q256 150 120 215 Z" fill="${h}"/>`;
    case 'wavy':
      return `<path d="M116 220 Q110 110 256 100 Q402 110 396 220 Q372 170 330 180 Q300 150 256 170 Q210 150 180 180 Q140 170 116 220 Z" fill="${h}"/>`;
    case 'buzz':
      return `<path d="M124 200 Q124 112 256 108 Q388 112 388 200 Q256 168 124 200 Z" fill="${h}" opacity="0.85"/>`;
  }
  return '';
}

const eye = (x, y, r = 15) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/><circle cx="${x + 5}" cy="${y - 5}" r="${r * 0.3}" fill="#fff"/>`;

function face(expr) {
  const L = 205, R = 307, Y = 262;
  let eyes = '', brows = '', mouth = '', extra = '';
  const browsAt = (dy = 0, tiltL = 0, tiltR = 0) =>
    `<path d="M${L - 30} ${Y - 46 + dy + tiltL} L${L + 28} ${Y - 50 + dy - tiltL}" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>` +
    `<path d="M${R - 28} ${Y - 50 + dy - tiltR} L${R + 30} ${Y - 46 + dy + tiltR}" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>`;
  switch (expr) {
    case 'neutral':
      eyes = eye(L, Y) + eye(R, Y);
      brows = browsAt();
      mouth = `<path d="M222 345 Q256 360 290 345" stroke="${INK}" stroke-width="10" fill="none" stroke-linecap="round"/>`;
      break;
    case 'happy':
      eyes = `<path d="M${L - 22} ${Y + 6} Q${L} ${Y - 22} ${L + 22} ${Y + 6}" stroke="${INK}" stroke-width="11" fill="none" stroke-linecap="round"/>` +
        `<path d="M${R - 22} ${Y + 6} Q${R} ${Y - 22} ${R + 22} ${Y + 6}" stroke="${INK}" stroke-width="11" fill="none" stroke-linecap="round"/>`;
      brows = browsAt(-8);
      mouth = `<path d="M200 330 Q256 410 312 330 Z" fill="${INK}"/><path d="M222 368 Q256 392 290 368 Q256 378 222 368" fill="#ff8787"/>`;
      extra = `<circle cx="168" cy="318" r="20" fill="#ff8787" opacity="0.45"/><circle cx="344" cy="318" r="20" fill="#ff8787" opacity="0.45"/>`;
      break;
    case 'talking':
      eyes = eye(L, Y) + eye(R, Y);
      brows = browsAt(-6);
      mouth = `<ellipse cx="256" cy="350" rx="34" ry="24" fill="${INK}"/><ellipse cx="256" cy="360" rx="18" ry="9" fill="#ff8787"/>`;
      break;
    case 'thinking':
      eyes = eye(L + 8, Y - 10, 13) + eye(R + 8, Y - 10, 13);
      brows = browsAt(-4, 0, -12);
      mouth = `<path d="M236 350 L292 340" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>`;
      extra = `<g transform="translate(380 120)"><circle r="16" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="34" cy="-30" r="24" fill="#fff" stroke="${INK}" stroke-width="5"/><text x="34" y="-20" font-size="30" font-family="sans-serif" font-weight="900" text-anchor="middle" fill="${INK}">?</text></g>`;
      break;
    case 'sleeping':
      eyes = `<path d="M${L - 22} ${Y} Q${L} ${Y + 20} ${L + 22} ${Y}" stroke="${INK}" stroke-width="10" fill="none" stroke-linecap="round"/>` +
        `<path d="M${R - 22} ${Y} Q${R} ${Y + 20} ${R + 22} ${Y}" stroke="${INK}" stroke-width="10" fill="none" stroke-linecap="round"/>`;
      mouth = `<ellipse cx="256" cy="350" rx="16" ry="12" fill="${INK}"/>`;
      extra = `<path d="M300 352 Q320 380 300 392 Q284 380 300 352" fill="#74c0fc"/>`;
      break;
    case 'scared':
      eyes = `<circle cx="${L}" cy="${Y}" r="28" fill="#fff" stroke="${INK}" stroke-width="7"/><circle cx="${L}" cy="${Y}" r="9" fill="${INK}"/>` +
        `<circle cx="${R}" cy="${Y}" r="28" fill="#fff" stroke="${INK}" stroke-width="7"/><circle cx="${R}" cy="${Y}" r="9" fill="${INK}"/>`;
      brows = browsAt(-16, 14, 14);
      mouth = `<path d="M206 358 L226 340 L246 358 L266 340 L286 358 L306 340" stroke="${INK}" stroke-width="9" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;
      extra = `<path d="M380 170 Q402 210 380 226 Q358 210 380 170" fill="#74c0fc" stroke="${INK}" stroke-width="4"/>`;
      break;
    case 'surprised':
      eyes = eye(L, Y, 19) + eye(R, Y, 19);
      brows = browsAt(-22);
      mouth = `<ellipse cx="256" cy="355" rx="24" ry="30" fill="${INK}"/>`;
      break;
    case 'sad':
      eyes = eye(L, Y + 6, 13) + eye(R, Y + 6, 13);
      brows = browsAt(-4, 12, 12);
      mouth = `<path d="M218 362 Q256 330 294 362" stroke="${INK}" stroke-width="10" fill="none" stroke-linecap="round"/>`;
      extra = `<path d="M${L + 4} ${Y + 30} Q${L + 16} ${Y + 56} ${L + 4} ${Y + 66} Q${L - 8} ${Y + 56} ${L + 4} ${Y + 30}" fill="#74c0fc"/>`;
      break;
  }
  return { eyes, brows, mouth, extra };
}

function svg(c, expr) {
  const f = face(expr);
  const glasses = c.glasses
    ? `<g fill="none" stroke="${INK}" stroke-width="7"><circle cx="205" cy="262" r="38"/><circle cx="307" cy="262" r="38"/><path d="M243 258 L269 258"/></g>`
    : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <circle cx="256" cy="262" r="210" fill="${c.accent}" stroke="${INK}" stroke-width="10"/>
  ${hairBack(c)}
  <ellipse cx="114" cy="280" rx="26" ry="36" fill="${c.skin}" stroke="${INK}" stroke-width="7"/>
  <ellipse cx="398" cy="280" rx="26" ry="36" fill="${c.skin}" stroke="${INK}" stroke-width="7"/>
  <ellipse cx="256" cy="270" rx="146" ry="160" fill="${c.skin}" stroke="${INK}" stroke-width="8"/>
  ${hairFront(c)}
  ${f.brows}${f.eyes}${glasses}
  <path d="M250 290 Q240 318 258 318" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.6"/>
  ${f.mouth}${f.extra}
</svg>`;
}

const out = new URL('../static/faces/', import.meta.url);
mkdirSync(out, { recursive: true });
let n = 0;
for (const c of CHARACTERS) for (const e of EXPRESSIONS) {
  writeFileSync(new URL(`${c.id}_${e}.svg`, out), svg(c, e));
  n++;
}
console.log(`wrote ${n} face sprites to static/faces/`);
