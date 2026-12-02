import * as THREE from 'three';
import { textTexture } from './textures.js';

// Double Diamond in local map coordinates
const P = { l: [-7, 0], t1: [-3.5, 2.3], m: [0, 0], b1: [-3.5, -2.3], t2: [3.5, 2.3], r: [7, 0], b2: [3.5, -2.3] };
export const MAP_NODES = [[-4.7, -0.45], [-2.0, -0.45], [0, -0.45], [2.0, -0.45], [4.7, -0.45]];
const LABELS = ['DISCOVER', 'DEFINE', 'HMW', 'DEVELOP', 'DELIVER'];
const RECAP = ['Desk research\nSurvey (n=10)', 'Persona\nJourney · HMW', '', '6-3-5\nSCAMPER', 'Concept\nPrototype'];
const EDGES = [['l', 't1', 0], ['l', 'b1', 0], ['t1', 'm', 1], ['b1', 'm', 1], ['m', 't2', 2], ['m', 'b2', 2], ['t2', 'r', 3], ['b2', 'r', 3]];
const PATHS = [[P.l, P.t1, P.m, P.t2, P.r], [P.l, P.b1, P.m, P.b2, P.r]];

const PLANE = new THREE.PlaneGeometry(1, 1);
const CIRC = new THREE.CircleGeometry(0.5, 24);

function along(path, u) {
  const n = path.length - 1, f = Math.min(u, 0.9999) * n, i = Math.floor(f), k = f - i;
  return [path[i][0] + (path[i + 1][0] - path[i][0]) * k, path[i][1] + (path[i + 1][1] - path[i][1]) * k];
}

export class DiamondMap {
  constructor(group) {
    this.group = group;
    this.mats = [];
    const mk = (geo, color, op = 1, z = 0) => {
      const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: op, depthWrite: false });
      mat.userData.base = op;
      this.mats.push(mat);
      const m = new THREE.Mesh(geo, mat);
      m.position.z = z;
      group.add(m);
      return m;
    };
    // fills
    for (const pts of [[P.l, P.t1, P.m, P.b1], [P.m, P.t2, P.r, P.b2]]) {
      const s = new THREE.Shape(pts.map((p) => new THREE.Vector2(...p)));
      mk(new THREE.ShapeGeometry(s), '#ffffff', 0.07, -0.1);
    }
    this.edges = EDGES.map(([a, b, step]) => ({ a: P[a], b: P[b], step, m: mk(PLANE, '#ffe8a3', 1, 0) }));
    this.nodes = MAP_NODES.map(([x, y], i) => {
      const n = mk(CIRC, i === 2 ? '#ff8787' : '#ffd43b', 1, 0.2);
      n.position.set(x, y, 0.2);
      n.scale.setScalar(0.32);
      return n;
    });
    this.ring = mk(new THREE.RingGeometry(0.42, 0.5, 32), '#ffffff', 0.9, 0.3);
    this.labels = LABELS.map((t, i) => {
      const { tex, aspect } = textTexture(t, { px: 90, color: '#fff', font: '"Press Start 2P", monospace', weight: 400 });
      const m = mk(PLANE, '#ffffff', 1, 0.2);
      m.material.map = tex;
      const h = i === 2 ? 0.28 : 0.3;
      m.scale.set(h * aspect, h, 1);
      m.position.set(MAP_NODES[i][0], MAP_NODES[i][1] + 0.55, 0.2);
      return m;
    });
    this.recap = RECAP.map((t, i) => {
      if (!t) return null;
      const { tex, aspect } = textTexture(t, { px: 70, color: '#ffe8a3', weight: 700 });
      const m = mk(PLANE, '#ffffff', 0, 0.2);
      m.material.map = tex;
      m.scale.set(0.5 * aspect, 0.5, 1);
      m.position.set(MAP_NODES[i][0], MAP_NODES[i][1] - 0.75, 0.2);
      return m;
    });
    for (const [t, x] of [['THE PROBLEM', -3.5], ['THE SOLUTION', 3.5]]) {
      const { tex, aspect } = textTexture(t, { px: 70, color: '#ffffff', font: '"Press Start 2P", monospace', weight: 400 });
      const m = mk(PLANE, '#ffffff', 0.45, 0.2);
      m.material.map = tex;
      m.scale.set(0.22 * aspect, 0.22, 1);
      m.position.set(x, -2.75, 0.2);
    }
    this.dots = Array.from({ length: 36 }, (_, i) => {
      const d = mk(CIRC, '#ffd43b', 0, 0.15);
      d.scale.setScalar(0.11);
      return { m: d, path: PATHS[i % 2], off: i / 36 };
    });
    this.prog = 0;
    this.spec = {};
  }

  setSpec(spec) {
    this.spec = spec;
    if (spec.draw === false) this.prog = 1;
  }

  update(dt, t, opacity) {
    this.prog = Math.min(1, this.prog + dt * 0.55);
    const steps = this.prog * 4;
    for (const e of this.edges) {
      const f = Math.max(0, Math.min(1, steps - e.step));
      const ex = e.a[0] + (e.b[0] - e.a[0]) * f, ey = e.a[1] + (e.b[1] - e.a[1]) * f;
      const len = Math.hypot(ex - e.a[0], ey - e.a[1]);
      e.m.position.set((e.a[0] + ex) / 2, (e.a[1] + ey) / 2, 0);
      e.m.rotation.z = Math.atan2(e.b[1] - e.a[1], e.b[0] - e.a[0]);
      e.m.scale.set(Math.max(len, 0.0001), 0.1, 1);
    }
    for (const m of this.mats) m.opacity = m.userData.base * opacity;
    const at = this.spec.at;
    if (at != null) {
      const [x, y] = MAP_NODES[at];
      this.ring.position.set(x, y, 0.3);
      this.ring.scale.setScalar(1 + Math.sin(t * 4) * 0.15);
    } else this.ring.material.opacity = 0;
    this.recap.forEach((m) => m && (m.material.opacity = this.spec.recap ? opacity : 0));
    const flow = this.prog >= 1 && this.spec.flow !== false;
    for (const d of this.dots) {
      const u = (t * 0.07 + d.off) % 1;
      const [x, y] = along(d.path, u);
      d.m.position.set(x, y, 0.15);
      d.m.material.opacity = flow ? opacity * Math.sin(u * Math.PI) : 0;
    }
    this.nodes.forEach((n, i) => (n.material.opacity = this.prog > (i + 0.5) / 5 ? opacity : 0));
    this.labels.forEach((n, i) => (n.material.opacity = this.prog > (i + 0.5) / 5 ? opacity : 0));
  }
}
