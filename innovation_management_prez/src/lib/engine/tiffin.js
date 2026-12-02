import * as THREE from 'three';

// 3D version of the hand-drawn "Homemade Breakfast & Tiffin" box (18 x 10 x 6 cm).
const PAPER = '#f3efe6';
const INK = '#2f7d32';
const S = 0.2; // world units per cm

function canvasTex(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const x = c.getContext('2d');
  x.fillStyle = PAPER;
  x.fillRect(0, 0, w, h);
  draw(x, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function leaf(x, cx, cy, r, rot) {
  x.save();
  x.translate(cx, cy);
  x.rotate(rot);
  x.fillStyle = '#5aa356';
  x.beginPath();
  x.ellipse(0, 0, r, r * 0.45, 0, 0, Math.PI * 2);
  x.fill();
  x.strokeStyle = '#2f6b2c';
  x.lineWidth = 2;
  x.beginPath();
  x.moveTo(-r, 0);
  x.lineTo(r, 0);
  x.stroke();
  x.restore();
}

const lidTop = () => canvasTex(900, 500, (x, w, h) => {
  x.strokeStyle = '#999';
  x.lineWidth = 6;
  x.strokeRect(3, 3, w - 6, h - 6);
  // house logo
  x.strokeStyle = INK;
  x.fillStyle = INK;
  x.lineWidth = 14;
  x.beginPath();
  x.moveTo(330, 150); x.lineTo(450, 60); x.lineTo(570, 150);
  x.stroke();
  x.fillRect(360, 145, 14, 60);
  x.fillRect(526, 145, 14, 60);
  x.font = '900 46px sans-serif';
  x.textAlign = 'center';
  x.fillText('🍴', 450, 170);
  x.font = 'italic 700 76px Georgia, serif';
  x.fillText('Homemade', w / 2, 280);
  x.fillText('Breakfast & Tiffin', w / 2, 370);
  x.font = '700 40px sans-serif';
  x.fillText('♡', w / 2, 440);
  leaf(x, 90, 80, 34, 0.8); leaf(x, 130, 120, 26, -0.4);
  leaf(x, 810, 80, 34, -0.8); leaf(x, 780, 130, 26, 0.5);
});

const front = () => canvasTex(900, 300, (x, w, h) => {
  x.strokeStyle = '#999';
  x.lineWidth = 6;
  x.strokeRect(3, 3, w - 6, h - 6);
  const labels = [['🌿', 'VEG'], ['🍗', 'NON-VEG'], ['🕌', 'HALAL'], ['🥜', 'NUTS'], ['🕒', 'PREP DATE']];
  labels.forEach(([icon, t], i) => {
    const cx = 90 + i * 180;
    x.font = '64px sans-serif';
    x.textAlign = 'center';
    x.fillText(icon, cx, 140);
    x.fillStyle = '#222';
    x.font = '800 30px sans-serif';
    x.fillText(t, cx, 210);
    if (i) {
      x.strokeStyle = '#bbb';
      x.lineWidth = 3;
      x.beginPath();
      x.moveTo(cx - 90, 40);
      x.lineTo(cx - 90, 260);
      x.stroke();
    }
  });
});

const lidInside = () => canvasTex(900, 500, (x, w) => {
  const boxes = [['🔥', 'HOT FOOD', '#c92a2a'], ['🧊', 'COLD FOOD', '#1c7ed6'], ['🥣', 'SAUCES', '#862e9c']];
  boxes.forEach(([icon, t, col], i) => {
    const cx = 150 + i * 300;
    x.font = '70px sans-serif';
    x.textAlign = 'center';
    x.fillText(icon, cx, 200);
    x.strokeStyle = col;
    x.lineWidth = 6;
    x.strokeRect(cx - 110, 230, 220, 80);
    x.fillStyle = '#222';
    x.font = '800 36px sans-serif';
    x.fillText(t, cx, 285);
  });
});

const sideTex = () => canvasTex(300, 200, (x, w, h) => {
  x.strokeStyle = '#999';
  x.lineWidth = 6;
  x.strokeRect(3, 3, w - 6, h - 6);
});

export function buildTiffin(mats) {
  const W = 18 * S, H = 6 * S, D = 10 * S, T = 0.05;
  const root = new THREE.Group();
  const mk = (opts) => {
    const m = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.9, transparent: true, ...opts });
    m.userData.base = 1;
    mats.push(m);
    return m;
  };
  const paper = mk({ map: sideTex() });
  const inside = mk({ color: '#e7e0d0' });
  const box = (w, h, d, mat, x, y, z) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    root.add(m);
    return m;
  };
  // base (open box)
  box(W, T, D, inside, 0, T / 2, 0);
  box(W, H, T, [paper, paper, paper, paper, mk({ map: front() }), inside], 0, H / 2, D / 2); // front
  box(W, H, T, [paper, paper, paper, paper, inside, paper], 0, H / 2, -D / 2); // back
  box(T, H, D, paper, -W / 2, H / 2, 0);
  box(T, H, D, paper, W / 2, H / 2, 0);
  // dividers -> 3 compartments
  box(T, H * 0.9, D, inside, -W / 6, H * 0.45, 0);
  box(T, H * 0.9, D, inside, W / 6, H * 0.45, 0);
  // handle on the right
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.05, 8, 20, Math.PI), mk({ color: '#cfc6b3' }));
  handle.rotation.set(0, Math.PI / 2, -Math.PI / 2);
  handle.position.set(W / 2 + 0.02, H * 0.6, 0);
  root.add(handle);
  // food in the compartments
  const foods = [];
  for (const [i, ch] of ['🍳', '🥗', '🥣'].entries()) {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const x = c.getContext('2d');
    x.font = '110px sans-serif';
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.fillText(ch, 64, 70);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.9), (() => {
      const mm = new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false });
      mm.userData.base = 1;
      mats.push(mm);
      return mm;
    })());
    m.position.set((i - 1) * (W / 3), H * 0.75, 0);
    root.add(m);
    foods.push(m);
  }
  // lid, hinged on the back top edge
  const hinge = new THREE.Group();
  hinge.position.set(0, H, -D / 2);
  const lid = new THREE.Mesh(
    new THREE.BoxGeometry(W + 0.08, 0.08, D + 0.08),
    [paper, paper, mk({ map: lidTop() }), mk({ map: lidInside() }), paper, paper]
  );
  lid.position.set(0, 0.04, D / 2);
  hinge.add(lid);
  root.add(hinge);
  root.position.y = -H / 2;

  const group = new THREE.Group();
  group.add(root);
  return {
    group,
    update(dt, t, spec) {
      const e = 1 - Math.exp(-dt * 2.5);
      const target = spec.open ? -1.95 : 0;
      hinge.rotation.x += (target - hinge.rotation.x) * e;
      if (spec.spin) group.rotation.y += dt * spec.spin;
      else group.rotation.y += ((spec.ry ?? -0.5) - group.rotation.y) * e;
      group.rotation.x += ((spec.rx ?? 0.35) - group.rotation.x) * e;
      foods.forEach((f, i) => {
        f.visible = hinge.rotation.x < -0.6;
        f.position.y = H * 0.75 + Math.sin(t * 3 + i) * 0.05;
        f.quaternion.copy(group.quaternion).invert(); // face the camera
      });
    }
  };
}
