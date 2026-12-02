import * as THREE from 'three';
import { textTexture } from './textures.js';
import { DiamondMap } from './map.js';
import { buildTiffin } from './tiffin.js';

const PLANE = new THREE.PlaneGeometry(1, 1);
const loader = new THREE.TextureLoader();

/**
 * A prop is a flat cut-out (emoji, text, image, bed, door, map) or a real 3D object (tiffin box).
 * spec.depth = real distance in the scene (negative = further away, gives parallax).
 * spec.z     = small layering offset for things at the same depth.
 * spec.delay = seconds before it appears.
 */
export class Prop {
  constructor(stage) {
    this.stage = stage;
    this.group = new THREE.Group();
    stage.scene.add(this.group);
    this.cur = { x: 0, y: 0, z: 0, s: 1, rot: 0, o: 0 };
    this.tgt = { ...this.cur, speed: 5 };
    this.key = null;
    this.mats = [];
    this.seed = Math.random() * 10;
    this.age = 0;
    this.map = null;
    this.door = null;
    this.obj3d = null;
    this.spec = {};
  }

  mesh(color, w, h, x = 0, y = 0, z = 0, map = null) {
    const mat = new THREE.MeshBasicMaterial({ color, map, transparent: true, depthWrite: false });
    mat.userData.base = 1;
    this.mats.push(mat);
    const m = new THREE.Mesh(PLANE, mat);
    m.scale.set(w, h, 1);
    m.position.set(x, y, z);
    return m;
  }

  build(spec) {
    for (const c of [...this.group.children]) this.group.remove(c);
    this.mats.forEach((m) => m.dispose());
    this.mats = [];
    this.map = this.door = this.obj3d = null;
    const g = this.group;
    const type = spec.type ?? 'emoji';
    if (type === 'emoji' || type === 'text') {
      const { tex, aspect } = textTexture(spec.char ?? spec.text, {
        px: spec.px ?? 160, color: spec.color, bg: spec.bg, border: spec.border, stroke: spec.stroke,
        font: spec.font, weight: spec.weight
      });
      const h = spec.size ?? 1;
      g.add(this.mesh('#ffffff', h * aspect, h, 0, 0, 0, tex));
    } else if (type === 'image') {
      const h = spec.size ?? 3;
      const frame = this.mesh('#ffffff', h * 1.37 + 0.2, h + 0.2, 0, 0, -0.01);
      const pic = this.mesh('#ffffff', h * 1.37, h, 0, 0, 0);
      g.add(frame, pic);
      loader.load(`${this.stage.base}/${spec.src}`, (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 8;
        pic.material.map = tex;
        pic.material.needsUpdate = true;
        const a = tex.image.width / tex.image.height;
        pic.scale.set(h * a, h, 1);
        frame.scale.set(h * a + 0.2, h + 0.2, 1);
      });
    } else if (type === 'rect') {
      g.add(this.mesh(spec.color ?? '#fff', spec.w ?? 1, spec.h ?? 1));
    } else if (type === 'bed') {
      const blanket = spec.color ?? '#5c7cfa';
      g.add(this.mesh('#6b4226', 0.14, 1.3, -1.35, 0.65, -0.12)); // headboard
      g.add(this.mesh('#6b4226', 2.84, 0.3, 0, 0.32, -0.1)); // frame
      g.add(this.mesh('#6b4226', 0.14, 0.25, -1.3, 0.08, -0.1));
      g.add(this.mesh('#6b4226', 0.14, 0.25, 1.3, 0.08, -0.1));
      g.add(this.mesh('#f1f3f5', 2.7, 0.22, 0, 0.58, -0.08)); // mattress
      g.add(this.mesh('#ffffff', 0.7, 0.3, -0.9, 0.82, -0.06)); // pillow
      g.add(this.mesh(blanket, 1.85, 0.42, 0.45, 0.8, 0.25)); // blanket in front of the sleeper
      g.add(this.mesh('#ffffff', 1.85, 0.07, 0.45, 1.0, 0.26));
    } else if (type === 'door') {
      const h = 3.9, w = 2.5;
      g.add(this.mesh('#fff3bf', w, h, 0, h / 2, -0.05));
      g.add(this.mesh('#3b2a20', w + 0.4, 0.3, 0, h + 0.1, 0.06));
      g.add(this.mesh('#3b2a20', 0.22, h, -w / 2 - 0.1, h / 2, 0.06));
      g.add(this.mesh('#3b2a20', 0.22, h, w / 2 + 0.1, h / 2, 0.06));
      const pivot = new THREE.Group();
      pivot.position.set(-w / 2, 0, 0.03);
      pivot.add(this.mesh('#8b5e3c', w, h, w / 2, h / 2, 0));
      pivot.add(this.mesh('#6f4a2f', w * 0.75, h * 0.35, w / 2, h * 0.72, 0.005));
      pivot.add(this.mesh('#6f4a2f', w * 0.75, h * 0.35, w / 2, h * 0.3, 0.005));
      const t1 = textTexture('HMW?', { px: 120, color: '#ffe066', font: '"Press Start 2P", monospace', weight: 400 });
      pivot.add(this.mesh('#ffffff', 0.4 * t1.aspect, 0.4, w / 2, h * 0.72, 0.01, t1.tex));
      const kh = textTexture('🔒', { px: 140 });
      pivot.add(this.mesh('#ffffff', 0.5 * kh.aspect, 0.5, w * 0.85, h * 0.47, 0.01, kh.tex));
      g.add(pivot);
      this.door = pivot;
    } else if (type === 'map') {
      this.map = new DiamondMap(g);
    } else if (type === 'tiffin') {
      this.obj3d = buildTiffin(this.mats);
      g.add(this.obj3d.group);
    }
  }

  setTarget(spec, instant) {
    this.spec = spec;
    const key = [spec.type ?? 'emoji', spec.char, spec.text, spec.size, spec.color, spec.bg, spec.src].join('|');
    const wasVisible = this.cur.o > 0.03;
    if (key !== this.key) {
      this.build(spec);
      this.key = key;
      if (wasVisible) this.cur.s *= 0.6; // pop on swap
    }
    const T = this.tgt;
    T.x = spec.x ?? 0;
    T.y = spec.y ?? 0;
    T.z = (spec.depth ?? 0.2) + (spec.z ?? 1) * 0.01;
    T.s = spec.s ?? 1;
    T.rot = spec.rot ?? 0;
    T.o = spec.o ?? 1;
    T.speed = spec.speed ?? 5;
    T.shake = !!spec.shake;
    T.bob = spec.bob ?? 0;
    T.spin = spec.spin ?? 0;
    T.life = spec.life ?? 0;
    T.delay = spec.delay ?? 0;
    T.open = !!spec.open;
    T.openAt = spec.openAt ?? 0;
    this.age = 0;
    if (!wasVisible || instant) {
      const f = spec.from ?? T;
      this.cur.x = f.x;
      this.cur.y = f.y;
      this.cur.z = T.z;
      this.cur.s = instant ? T.s : T.s * 0.3;
      this.cur.rot = T.rot;
      if (instant) this.cur.o = T.o;
    }
    if (this.map) this.map.setSpec(spec);
  }

  hide() {
    this.tgt.o = 0;
    this.tgt.delay = 0;
  }

  update(dt, t) {
    const c = this.cur, T = this.tgt;
    const e = (r) => 1 - Math.exp(-dt * r);
    this.age += dt;
    const waiting = this.age < T.delay;
    const targetO = waiting || (T.life && this.age > T.life + T.delay) ? 0 : T.o;
    if (!waiting) {
      c.x += (T.x - c.x) * e(T.speed);
      c.y += (T.y - c.y) * e(T.speed);
      c.z += (T.z - c.z) * e(T.speed);
      c.s += (T.s - c.s) * e(8);
    }
    c.o += (targetO - c.o) * e(6);
    if (T.spin && !this.obj3d) c.rot += T.spin * dt;
    else c.rot += (T.rot - c.rot) * e(6);
    let jx = 0, jy = 0, jr = 0;
    if (T.shake) { jx = (Math.random() - 0.5) * 0.12; jy = (Math.random() - 0.5) * 0.12; jr = (Math.random() - 0.5) * 0.15; }
    if (T.bob) jy += Math.sin(t * 2 + this.seed) * T.bob;
    this.group.position.set(c.x + jx, c.y + jy, c.z);
    this.group.rotation.z = c.rot + jr;
    this.group.scale.setScalar(Math.max(c.s, 0.0001));
    for (const m of this.mats) m.opacity = m.userData.base * c.o;
    if (this.map) this.map.update(dt, t, c.o);
    if (this.door) this.door.scale.x += ((T.open && this.age >= T.openAt ? 0.05 : 1) - this.door.scale.x) * e(3);
    if (this.obj3d) this.obj3d.update(dt, t, this.spec);
    this.group.visible = c.o > 0.01;
  }
}
