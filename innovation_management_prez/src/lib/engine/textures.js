import * as THREE from 'three';

const cache = new Map();

function finish(canvas) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return { tex, aspect: canvas.width / canvas.height };
}

/** Text or emoji drawn to a canvas texture. Returns {tex, aspect}. */
export function textTexture(text, o = {}) {
  const px = o.px ?? 160;
  const font = `${o.italic ? "italic " : ""}${o.weight ?? 900} ${px}px ${o.font ?? 'Nunito, "Noto Color Emoji", "Apple Color Emoji", "Segoe UI Emoji", sans-serif'}`;
  const key = JSON.stringify([text, font, o.color, o.bg, o.stroke, o.pad]);
  if (o.cache !== false && cache.has(key)) return cache.get(key);

  const c = document.createElement('canvas');
  const ctx = c.getContext('2d');
  ctx.font = font;
  const lines = String(text).split('\n');
  const w = Math.max(...lines.map((l) => ctx.measureText(l).width), 1);
  const lh = px * 1.18;
  const P = px * (o.pad ?? 0.22);
  c.width = Math.ceil(w + 2 * P);
  c.height = Math.ceil(lh * lines.length + 2 * P);
  ctx.font = font;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  if (o.bg) {
    ctx.fillStyle = o.bg;
    ctx.beginPath();
    ctx.roundRect(0, 0, c.width, c.height, px * 0.35);
    ctx.fill();
    if (o.border) {
      ctx.lineWidth = px * 0.08;
      ctx.strokeStyle = o.border;
      ctx.stroke();
    }
  }
  lines.forEach((l, i) => {
    const y = P + lh * (i + 0.5) + px * 0.04;
    if (o.stroke) {
      ctx.lineJoin = 'round';
      ctx.lineWidth = px * 0.16;
      ctx.strokeStyle = o.stroke;
      ctx.strokeText(l, c.width / 2, y);
    }
    ctx.fillStyle = o.color ?? '#fff';
    ctx.fillText(l, c.width / 2, y);
  });
  const r = finish(c);
  if (o.cache !== false) cache.set(key, r);
  return r;
}

/** Placeholder face until a real photo is dropped into static/faces/. */
export function placeholderFace(name, color) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 296;
  const x = c.getContext('2d');
  x.fillStyle = color;
  x.beginPath();
  x.roundRect(8, 8, 240, 280, 40);
  x.fill();
  x.lineWidth = 10;
  x.strokeStyle = '#111';
  x.stroke();
  // eyes
  x.fillStyle = '#111';
  x.beginPath();
  x.arc(88, 110, 16, 0, Math.PI * 2);
  x.arc(168, 110, 16, 0, Math.PI * 2);
  x.fill();
  // smile
  x.lineWidth = 12;
  x.lineCap = 'round';
  x.beginPath();
  x.arc(128, 150, 50, 0.2 * Math.PI, 0.8 * Math.PI);
  x.stroke();
  // name
  x.font = '900 46px Nunito, sans-serif';
  x.textAlign = 'center';
  x.fillText(name.toUpperCase(), 128, 262);
  return finish(c);
}

/** Sarah's drawn face, changes with her mood. */
export function sarahFace(mood = 'neutral') {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const x = c.getContext('2d');
  // hair back
  x.fillStyle = '#5c3a21';
  x.beginPath();
  x.ellipse(128, 120, 118, 118, 0, 0, Math.PI * 2);
  x.fill();
  x.fillRect(14, 120, 228, 110);
  // face
  x.fillStyle = '#f6c9a0';
  x.beginPath();
  x.arc(128, 136, 92, 0, Math.PI * 2);
  x.fill();
  // bangs
  x.fillStyle = '#5c3a21';
  x.beginPath();
  x.ellipse(110, 62, 92, 40, -0.25, 0, Math.PI * 2);
  x.fill();
  // eyes
  x.fillStyle = '#222';
  const eyeY = mood === 'sad' ? 132 : 128;
  x.beginPath();
  x.arc(96, eyeY, 10, 0, Math.PI * 2);
  x.arc(160, eyeY, 10, 0, Math.PI * 2);
  x.fill();
  x.strokeStyle = '#222';
  x.lineWidth = 7;
  x.lineCap = 'round';
  if (mood === 'sad') {
    // brows
    x.beginPath();
    x.moveTo(78, 108); x.lineTo(108, 100);
    x.moveTo(178, 108); x.lineTo(148, 100);
    x.stroke();
  }
  // mouth
  x.lineWidth = 8;
  x.beginPath();
  if (mood === 'happy') x.arc(128, 160, 34, 0.15 * Math.PI, 0.85 * Math.PI);
  else if (mood === 'sad') x.arc(128, 200, 30, 1.2 * Math.PI, 1.8 * Math.PI);
  else { x.moveTo(104, 182); x.lineTo(152, 182); }
  x.stroke();
  // cheeks
  if (mood === 'happy') {
    x.fillStyle = 'rgba(255,100,100,0.35)';
    x.beginPath();
    x.arc(70, 165, 16, 0, Math.PI * 2);
    x.arc(186, 165, 16, 0, Math.PI * 2);
    x.fill();
  }
  return finish(c);
}

/** Simple grey NPC head. */
export function npcFace(shade = '#adb5bd') {
  const key = 'npc' + shade;
  if (cache.has(key)) return cache.get(key);
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const x = c.getContext('2d');
  x.fillStyle = shade;
  x.beginPath();
  x.arc(64, 64, 58, 0, Math.PI * 2);
  x.fill();
  x.lineWidth = 6;
  x.strokeStyle = '#495057';
  x.stroke();
  x.fillStyle = '#343a40';
  x.beginPath();
  x.arc(46, 58, 7, 0, Math.PI * 2);
  x.arc(82, 58, 7, 0, Math.PI * 2);
  x.fill();
  const r = finish(c);
  cache.set(key, r);
  return r;
}
