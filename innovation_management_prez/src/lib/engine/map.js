import * as THREE from 'three';
import { textTexture } from './textures.js';
import { PHASES, PHASE_EDGES } from '../content.js';

// The professor's Double Diamond, in local map coordinates:
//  [ Understand · Define ] [   Ideate · Prototype · Test   ]
//  general problem      specific problem        specific solution
const H = 2.2;
const P = { l: [-7, 0], t1: [-4.2, H], m1: [-1.4, 0], b1: [-4.2, -H], m2: [-1.2, 0], t2: [2.9, H], r: [7, 0], b2: [2.9, -H] };
export const MAP_NODES = [[-5.5, -0.75], [-2.9, -0.75], [0.6, -0.75], [2.9, -0.75], [5.2, -0.75]];
const FILLS = ['#16a8a0', '#3c4ba8'];
const RECAP = ['Desk research\nSurvey (n=10)', 'Persona\nHMW', '6-3-5\nSCAMPER', 'Box + app', 'Assumption\ntesting'];
const EDGES = [['l', 't1', 0], ['l', 'b1', 0], ['t1', 'm1', 1], ['b1', 'm1', 1], ['m2', 't2', 2], ['m2', 'b2', 2], ['t2', 'r', 3], ['b2', 'r', 3]];
const PATHS = [[P.l, P.t1, P.m1, P.m2, P.t2, P.r], [P.l, P.b1, P.m1, P.m2, P.b2, P.r]];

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
    const label = (t, opts, h, x, y, op = 1) => {
      const { tex, aspect } = textTexture(t, opts);
      const m = mk(PLANE, '#ffffff', op, 0.2);
      m.material.map = tex;
      m.scale.set(h * aspect, h, 1);
      m.position.set(x, y, 0.2);
      return m;
    };
    this.fills = [[P.l, P.t1, P.m1, P.b1], [P.m2, P.t2, P.r, P.b2]].map((pts, i) =>
      mk(new THREE.ShapeGeometry(new THREE.Shape(pts.map((p) => new THREE.Vector2(...p)))), FILLS[i], 0.92, -0.1));
    this.edges = EDGES.map(([a, b, step]) => ({ a: P[a], b: P[b], step, m: mk(PLANE, '#ffffff', 0.9, 0) }));
    this.nodes = MAP_NODES.map(([x, y]) => {
      const n = mk(CIRC, '#ffd43b', 1, 0.2);
      n.position.set(x, y, 0.2);
      n.scale.setScalar(0.22);
      return n;
    });
    this.ring = mk(new THREE.RingGeometry(0.42, 0.5, 32), '#ffffff', 0.9, 0.3);
    this.labels = PHASES.map((t, i) =>
      label(t, { px: 90, color: '#fff', font: 'Georgia, "Times New Roman", serif', weight: 800 }, 0.42, MAP_NODES[i][0], 0.05));
    this.recap = RECAP.map((t, i) => {
      const m = label(t, { px: 70, color: '#ffe8a3', weight: 700 }, 0.42, MAP_NODES[i][0], -3.0, 0);
      return m;
    });
    PHASE_EDGES.forEach((t, i) =>
      label(t, { px: 70, color: '#c5cbe8', weight: 800, italic: true }, 0.3, [-6.1, -1.3, 6.1][i], 2.75, 0.85));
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
      e.m.scale.set(Math.max(len, 0.0001), 0.07, 1);
    }
    for (const m of this.mats) m.opacity = m.userData.base * opacity;
    this.fills[0].material.opacity *= Math.min(1, steps / 2);
    this.fills[1].material.opacity *= Math.max(0, Math.min(1, (steps - 2) / 2));
    const at = this.spec.at;
    if (at != null) {
      const [x, y] = MAP_NODES[at];
      this.ring.position.set(x, y, 0.3);
      this.ring.scale.setScalar(0.7 + Math.sin(t * 4) * 0.1);
    } else this.ring.material.opacity = 0;
    this.recap.forEach((m) => (m.material.opacity = this.spec.recap ? opacity : 0));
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
