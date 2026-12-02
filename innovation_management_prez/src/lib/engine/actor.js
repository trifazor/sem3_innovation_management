import * as THREE from 'three';
import { textTexture, npcFace } from './textures.js';

export const GROUND = -3.8;
const L = { torso: 1.0, up: 0.6, lo: 0.58, th: 0.72, sh: 0.7 };
const HIP = L.th + L.sh;

// pose = [torso, lArm1, lArm2, rArm1, rArm2, lLeg1, lLeg2, rLeg1, rLeg2]
// limb angles: 0 = hanging down, + = swings to screen-right. Second value is relative.
export const POSES = {
  stand: [0, -0.18, 0.05, 0.18, -0.05, -0.1, 0, 0.1, 0],
  wave: [0, -0.18, 0.05, 2.5, 0.5, -0.1, 0, 0.1, 0],
  cheer: [0, -2.5, -0.3, 2.5, 0.3, -0.25, 0, 0.25, 0],
  point: [0, -0.18, 0.05, 1.55, 0.1, -0.1, 0, 0.1, 0],
  pointL: [0, -1.55, -0.1, 0.18, -0.05, -0.1, 0, 0.1, 0],
  present: [0, -0.3, -0.9, 1.3, 0.6, -0.12, 0, 0.12, 0],
  think: [0, -0.18, 0.05, 0.35, 2.5, -0.1, 0, 0.1, 0],
  shock: [0, -2.2, -0.6, 2.2, 0.6, -0.4, 0.1, 0.4, -0.1],
  hold: [0, -0.6, -1.4, 0.6, 1.4, -0.1, 0, 0.1, 0],
  raise: [0, -0.18, 0.05, 2.95, 0.05, -0.1, 0, 0.1, 0],
  sad: [0.05, -0.04, 0, 0.04, 0, -0.05, 0, 0.05, 0],
  sit: [0, -0.5, -0.5, 0.5, 0.5, -1.45, 1.55, 1.45, -1.55],
  dance: [0.12, -1.6, 0.15, 2.1, 1.3, -0.7, 0.4, 0.55, -0.35],
  sleep: [0, -0.08, 0, 0.08, 0, -0.03, 0, 0.03, 0],
  stretch: [0, -2.85, 0, 2.85, 0, -0.15, 0, 0.15, 0],
  back: [-0.18, -1.1, -1.4, 1.1, 1.4, -0.25, 0, 0.15, 0],
  offer: [0, -0.18, 0.05, 1.2, 0.3, -0.1, 0, 0.1, 0],
  run: [0.1, -0.6, -1.2, 0.6, 1.2, -0.1, 0, 0.1, 0]
};

// default facial expression per pose (override with spec.face)
const POSE_FACE = {
  sleep: 'sleeping', shock: 'scared', think: 'thinking', cheer: 'happy', dance: 'happy', stretch: 'happy',
  wave: 'happy', present: 'talking', point: 'talking', sad: 'sad', back: 'scared', raise: 'happy'
};
export const EXPRESSIONS = ['neutral', 'happy', 'talking', 'thinking', 'sleeping', 'scared', 'surprised', 'sad'];

const PLANE = new THREE.PlaneGeometry(1, 1);
const CIRC = new THREE.CircleGeometry(0.5, 20);
const SHADOW_MAT = new THREE.MeshBasicMaterial({ color: '#000', transparent: true, opacity: 0.22, depthWrite: false });
const up = (a) => [-Math.sin(a), Math.cos(a)];
const dn = (a) => [Math.sin(a), -Math.cos(a)];
const add = (p, d, l) => [p[0] + d[0] * l, p[1] + d[1] * l];

const spriteCache = new Map();
function loadSprite(base, name) {
  if (spriteCache.has(name)) return spriteCache.get(name);
  const entry = { tex: null, aspect: 1 };
  spriteCache.set(name, entry);
  const exts = ['png', 'jpg', 'webp', 'svg'];
  const loader = new THREE.TextureLoader();
  const tryNext = (i) => {
    if (i >= exts.length) return;
    loader.load(`${base}/faces/${name}.${exts[i]}`, (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 4;
      entry.tex = tex;
      entry.aspect = tex.image.width / tex.image.height;
    }, undefined, () => tryNext(i + 1));
  };
  tryNext(0);
  return entry;
}

let zCounter = 0;

export class Actor {
  constructor(def, base = '', scene) {
    this.def = def;
    this.base = base;
    this.group = new THREE.Group();
    this.body = new THREE.Group();
    this.group.add(this.body);
    this.layer = (zCounter++ % 30) * 0.004;
    this.mat = new THREE.MeshBasicMaterial({ color: def.color ?? '#111', transparent: true });
    this.thick = def.thick ?? 0.2;
    this.segs = Array.from({ length: 9 }, () => {
      const m = new THREE.Mesh(PLANE, this.mat);
      this.body.add(m);
      return m;
    });
    this.caps = Array.from({ length: 11 }, () => {
      const m = new THREE.Mesh(CIRC, this.mat);
      m.scale.setScalar(this.thick);
      this.body.add(m);
      return m;
    });
    this.faceMat = new THREE.MeshBasicMaterial({ transparent: true });
    this.face = new THREE.Mesh(PLANE, this.faceMat);
    this.body.add(this.face);
    this.faceW = 1.3;
    this.faceH = 1.3;
    this.tilt = def.tilt ?? (Math.random() - 0.5) * 0.25;
    this.expr = 'neutral';

    if (def.face.kind === 'sprite') {
      this.sprites = Object.fromEntries(EXPRESSIONS.map((e) => [e, loadSprite(base, `${def.face.id}_${e}`)]));
    } else if (def.face.kind === 'npc') this.setFace(npcFace(def.face.shade), 0.9);
    else if (def.face.kind === 'emoji') this.setFace(textTexture(def.face.char, { px: 180 }), 1.1);

    this.shadow = new THREE.Mesh(CIRC, SHADOW_MAT.clone());
    this.shadow.rotation.x = -Math.PI / 2;
    scene.add(this.shadow);

    this.cur = { x: 0, y: GROUND, z: 0, s: 0.75, rot: 0, o: 0 };
    this.tgt = { ...this.cur, speed: 4.5, delay: 0 };
    this.pose = POSES.stand.slice();
    this.poseT = POSES.stand.slice();
    this.walk = 0;
    this.phase = 0;
    this.age = 0;
    this.seed = Math.random() * 10;
    this.head = new THREE.Vector3();
    this.group.visible = false;
  }

  setFace({ tex, aspect }, h = 1.3) {
    this.faceMat.map = tex;
    this.faceMat.needsUpdate = true;
    this.faceH = h;
    this.faceW = h * aspect;
  }

  setTarget(spec, instant) {
    const T = this.tgt;
    T.x = spec.x ?? 0;
    T.y = spec.y ?? GROUND;
    T.z = spec.depth ?? 0;
    T.s = spec.s ?? 0.75;
    T.rot = spec.rot ?? 0;
    T.o = spec.o ?? 1;
    T.speed = spec.speed ?? 4.5;
    T.shake = !!spec.shake;
    T.hop = !!spec.hop;
    T.delay = spec.delay ?? 0;
    this.poseT = (POSES[spec.pose] ?? POSES.stand).slice();
    this.expr = spec.face ?? POSE_FACE[spec.pose] ?? 'neutral';
    this.age = 0;
    if (instant || this.cur.o < 0.03 || spec.snap) {
      Object.assign(this.cur, { x: T.x, y: T.y, z: T.z, s: T.s, rot: T.rot });
      this.pose = this.poseT.slice();
      if (instant) this.cur.o = T.o;
    }
    // start somewhere else and walk to the target (after `delay`)
    if (spec.from && !instant) Object.assign(this.cur, { x: spec.from.x ?? T.x, y: spec.from.y ?? T.y });
  }

  hide() {
    this.tgt.o = 0;
  }

  headWorld() {
    this.group.updateMatrixWorld();
    return this.body.localToWorld(this.head.clone());
  }

  update(dt, t) {
    const c = this.cur, T = this.tgt;
    const e = (r) => 1 - Math.exp(-dt * r);
    this.age += dt;
    const moving = this.age >= T.delay;

    if (this.sprites) {
      const sp = this.sprites[this.expr] ?? this.sprites.neutral;
      if (sp.tex && this.faceMat.map !== sp.tex) this.setFace(sp, 1.75);
    }

    // constant-speed travel (so walking looks like walking)
    const dx = T.x - c.x, dy = T.y - c.y, d = Math.hypot(dx, dy);
    let moved = 0;
    if (moving) {
      if (d > 16) { c.x = T.x; c.y = T.y; }
      else if (d > 1e-4) {
        const step = Math.min(d, T.speed * Math.max(c.s / 0.75, 0.35) * dt);
        c.x += (dx / d) * step;
        c.y += (dy / d) * step;
        moved = Math.abs((dx / d) * step);
      }
      c.z += (T.z - c.z) * e(4);
    }
    this.walk += ((moving && Math.abs(dx) > 0.03 ? 1 : 0) - this.walk) * e(10);
    this.phase += (moved / Math.max(c.s, 0.1)) * 3.4;
    c.s += (T.s - c.s) * e(6);
    c.rot += (T.rot - c.rot) * e(6);
    c.o += (T.o - c.o) * e(6);
    for (let i = 0; i < 9; i++) this.pose[i] += (this.poseT[i] - this.pose[i]) * e(8);

    const P = this.pose.slice();
    const w = this.walk, sw = Math.sin(this.phase);
    P[5] += sw * 0.5 * w; P[7] -= sw * 0.5 * w;
    P[6] += Math.max(0, -sw) * 0.5 * w; P[8] -= Math.max(0, sw) * 0.5 * w;
    P[1] += sw * 0.35 * w; P[3] += sw * 0.35 * w;
    const breathe = Math.sin(t * 2.2 + this.seed);
    P[1] -= breathe * 0.04; P[3] += breathe * 0.04;

    const hip = [0, HIP], tu = up(P[0]);
    const neck = add(hip, tu, L.torso);
    const sh = add(neck, tu, -0.1);
    const elL = add(sh, dn(P[0] + P[1]), L.up), haL = add(elL, dn(P[0] + P[1] + P[2]), L.lo);
    const elR = add(sh, dn(P[0] + P[3]), L.up), haR = add(elR, dn(P[0] + P[3] + P[4]), L.lo);
    const knL = add(hip, dn(P[5]), L.th), ftL = add(knL, dn(P[5] + P[6]), L.sh);
    const knR = add(hip, dn(P[7]), L.th), ftR = add(knR, dn(P[7] + P[8]), L.sh);
    const head = add(neck, tu, this.faceH * 0.42);

    const pairs = [[hip, neck], [sh, elL], [elL, haL], [sh, elR], [elR, haR], [hip, knL], [knL, ftL], [hip, knR], [knR, ftR]];
    pairs.forEach(([a, b], i) => {
      const m = this.segs[i];
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
      m.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0);
      m.rotation.z = Math.atan2(b[1] - a[1], b[0] - a[0]);
      m.scale.set(len, this.thick, 1);
    });
    [hip, neck, sh, elL, haL, elR, haR, knL, ftL, knR, ftR].forEach((p, i) => this.caps[i].position.set(p[0], p[1], 0.002));
    this.face.position.set(head[0], head[1], 0.006);
    this.face.rotation.z = P[0] + this.tilt + Math.sin(t * 1.6 + this.seed) * 0.06;
    this.face.scale.set(this.faceW, this.faceH, 1);
    this.head.set(head[0], head[1] + this.faceH * 0.5, 0);

    // keep the lowest foot on the floor
    const minY = Math.min(ftL[1], ftR[1], knL[1], knR[1]) - this.thick / 2;
    this.body.position.y = -minY + Math.abs(sw) * 0.06 * w + breathe * 0.01;

    let jx = 0, jy = 0, jr = 0;
    if (T.shake) { jx = (Math.random() - 0.5) * 0.08; jy = (Math.random() - 0.5) * 0.08; jr = (Math.random() - 0.5) * 0.06; }
    let hop = 0;
    if (T.hop) hop = Math.abs(Math.sin(t * 8 + this.seed)) * 0.55 * c.s;
    this.group.position.set(c.x + jx, c.y + jy + hop, c.z + this.layer);
    this.group.rotation.z = c.rot + jr;
    this.group.scale.setScalar(c.s);
    this.mat.opacity = c.o;
    this.faceMat.opacity = c.o;
    this.group.visible = c.o > 0.01;

    // soft floor shadow (only when standing near the floor)
    const lying = Math.abs(Math.sin(c.rot)) > 0.5;
    const nearFloor = c.y < GROUND + 1.2;
    this.shadow.visible = this.group.visible && nearFloor;
    this.shadow.position.set(c.x + (lying ? -Math.sin(c.rot) * 1.4 * c.s : 0), GROUND + 0.01, c.z + 0.05);
    const sw2 = (lying ? 2.6 : 1.1) * c.s / (1 + hop);
    this.shadow.scale.set(sw2, 0.45 * c.s, 1);
    this.shadow.material.opacity = 0.22 * c.o;
  }
}
