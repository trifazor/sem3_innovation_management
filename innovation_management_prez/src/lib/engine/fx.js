import * as THREE from 'three';
import { textTexture } from './textures.js';
import { GROUND } from './actor.js';
import { IDEA_WORDS, PROBLEMS } from '../content.js';

const PLANE = new THREE.PlaneGeometry(1, 1);
const CONF_COLORS = ['#ff6b6b', '#ffd43b', '#69db7c', '#4dabf7', '#b197fc', '#f783ac', '#ffa94d'];

export class Fx {
  constructor(stage) {
    this.stage = stage;
    this.scene = stage.scene;
    this.state = {};
    this.sprites = [];
    this.bolts = [];
    this.timers = { idea: 0, zzz: {}, storm: 1 };

    // rain
    this.RN = 450;
    this.rainPos = new Float32Array(this.RN * 6);
    this.drops = Array.from({ length: this.RN }, () => [Math.random() * 26 - 13, Math.random() * 12 - 5]);
    const rg = new THREE.BufferGeometry();
    rg.setAttribute('position', new THREE.BufferAttribute(this.rainPos, 3));
    this.rainMat = new THREE.LineBasicMaterial({ color: '#a5d8ff', transparent: true, opacity: 0 });
    this.rain = new THREE.LineSegments(rg, this.rainMat);
    this.rain.position.z = 1.5;
    this.rain.frustumCulled = false;
    this.scene.add(this.rain);

    // screen flash
    this.flashMat = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, depthTest: false });
    this.flashMesh = new THREE.Mesh(PLANE, this.flashMat);
    this.flashMesh.scale.set(10, 10, 1);
    this.flashMesh.position.z = -1;
    this.flashMesh.renderOrder = 999;
    stage.camera.add(this.flashMesh);

    // confetti
    this.CN = 260;
    this.conf = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.14, 0.24), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), this.CN);
    this.conf.position.z = 1.5;
    this.conf.frustumCulled = false;
    this.confData = Array.from({ length: this.CN }, (_, i) => {
      this.conf.setColorAt(i, new THREE.Color(CONF_COLORS[i % CONF_COLORS.length]));
      return { x: 0, y: -99, vx: 0, vy: 0, r: 0, vr: 0 };
    });
    this.conf.visible = false;
    this.scene.add(this.conf);
    this.dummy = new THREE.Object3D();
  }

  set(fx = {}, state = {}) {
    this.state = fx;
    if (fx.strike) this.strike(fx.strike);
    if (state.flash) this.flash(state.flash);
    clearTimeout(this.confTimer);
    if (fx.confetti && !this.conf.visible) {
      const start = () => {
        if (!this.state.confetti) return;
        this.conf.visible = true;
        this.confData.forEach((d) => this.respawnConf(d, true));
      };
      const delay = typeof fx.confetti === "number" ? fx.confetti : 0;
      if (delay) this.confTimer = setTimeout(start, delay * 1000); else start();
    }
    if (!fx.ideas) for (const s of this.sprites) if (s.kind === 'idea' && !s.life) { s.life = 1.2; s.max = 1.2; }
  }

  flash(a = 0.6) {
    this.flashMat.opacity = Math.max(this.flashMat.opacity, a);
  }

  respawnConf(d, initial) {
    d.x = Math.random() * 20 - 10;
    d.y = 5.5 + Math.random() * (initial ? 8 : 2);
    d.vx = (Math.random() - 0.5) * 1.5;
    d.vy = -1.5 - Math.random() * 2;
    d.r = Math.random() * 6;
    d.vr = (Math.random() - 0.5) * 8;
  }

  sprite(text, opts, x, y, kind, extra = {}) {
    const { tex, aspect } = textTexture(text, opts);
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false });
    const m = new THREE.Mesh(PLANE, mat);
    const h = extra.size ?? 0.5;
    m.scale.set(h * aspect, h, 1);
    m.position.set(x, y, 0.8);
    this.scene.add(m);
    const s = { m, kind, vx: 0, vy: 0, life: 0, max: 0, land: null, ...extra };
    this.sprites.push(s);
    return s;
  }

  bolt(x0, y0, x1, y1) {
    const g = new THREE.Group();
    const pts = [[x0, y0]];
    const n = 9;
    for (let i = 1; i < n; i++) {
      const k = i / n;
      pts.push([x0 + (x1 - x0) * k + (Math.random() - 0.5) * 0.9, y0 + (y1 - y0) * k]);
    }
    pts.push([x1, y1]);
    const mats = [];
    for (const [w, color, op] of [[0.32, '#74c0fc', 0.45], [0.09, '#ffffff', 1]]) {
      const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: op, depthWrite: false });
      mat.userData.base = op;
      mats.push(mat);
      for (let i = 0; i < pts.length - 1; i++) {
        const [a, b] = [pts[i], pts[i + 1]];
        const m = new THREE.Mesh(PLANE, mat);
        const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
        m.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0);
        m.rotation.z = Math.atan2(b[1] - a[1], b[0] - a[0]);
        m.scale.set(len + w * 0.5, w, 1);
        g.add(m);
      }
    }
    g.position.z = -0.5;
    this.scene.add(g);
    this.bolts.push({ g, mats, life: 0.35 });
    this.flash(0.45);
    this.stage.opts.onThunder?.();
  }

  strike(id) {
    const a = this.stage.actors.get(id);
    if (!a) return;
    setTimeout(() => {
      const h = a.headWorld();
      this.bolt(h.x + 0.6, 5.2, h.x, h.y);
      this.flash(0.8);
    }, 450);
  }

  update(dt) {
    const st = this.state;

    // rain
    const rTarget = st.rain ? 0.55 : 0;
    this.rainMat.opacity += (rTarget - this.rainMat.opacity) * (1 - Math.exp(-dt * 3));
    this.rain.visible = this.rainMat.opacity > 0.01;
    if (this.rain.visible) {
      const p = this.rainPos;
      this.drops.forEach((d, i) => {
        d[1] -= 15 * dt;
        d[0] -= 3 * dt;
        if (d[1] < GROUND) { d[1] = 6 + Math.random() * 2; d[0] = Math.random() * 26 - 11; }
        p.set([d[0], d[1], 0, d[0] + 0.1, d[1] + 0.5, 0], i * 6);
      });
      this.rain.geometry.attributes.position.needsUpdate = true;
    }

    // falling idea cards
    if (st.ideas) {
      this.timers.idea -= dt;
      if (this.timers.idea <= 0) {
        this.timers.idea = 0.22 + Math.random() * 0.2;
        const list = st.ideas === 'problems' ? PROBLEMS : IDEA_WORDS;
        const w = list[Math.floor(Math.random() * list.length)];
        const landed = this.sprites.filter((s) => s.kind === 'idea').length;
        if (landed < 45) {
          this.sprite(`${st.ideas === 'problems' ? '❗' : '💡'} ${w}`, { px: 64, color: '#212529', bg: st.ideas === 'problems' ? '#ffe3e3' : '#fff9db', border: '#212529', weight: 800 },
            Math.random() * 15 - 7.5, 6, 'idea',
            { size: 0.42, vy: -2.4 - Math.random() * 1.5, land: GROUND + 0.25 + Math.random() * 0.6, rv: (Math.random() - 0.5) * 2 });
        }
      }
    }

    // Zzz
    for (const id of st.zzz ?? []) {
      const a = this.stage.actors.get(id);
      if (!a || a.cur.o < 0.5) continue;
      this.timers.zzz[id] = (this.timers.zzz[id] ?? Math.random()) - dt;
      if (this.timers.zzz[id] <= 0) {
        this.timers.zzz[id] = 0.9 + Math.random() * 0.5;
        const h = a.headWorld();
        this.sprite('Z', { px: 120, color: '#d0d8ff', stroke: '#1b1f3b' }, h.x - 0.4, h.y + 0.1, 'zzz',
          { size: 0.3 + Math.random() * 0.2, vy: 0.55, vx: -0.25, life: 2.6, max: 2.6, wob: Math.random() * 6 });
      }
    }

    // lightning
    if (st.storm) {
      this.timers.storm -= dt;
      if (this.timers.storm <= 0) {
        this.timers.storm = 0.9 + Math.random() * 2.2;
        const x = Math.random() * 12 - 6;
        this.bolt(x, 3.4, x + (Math.random() - 0.5) * 2, GROUND + Math.random() * 1.5);
      }
    }
    this.bolts = this.bolts.filter((b) => {
      b.life -= dt;
      b.mats.forEach((m) => (m.opacity = m.userData.base * Math.max(0, b.life / 0.35) * (Math.random() > 0.2 ? 1 : 0.3)));
      if (b.life <= 0) { this.scene.remove(b.g); b.mats.forEach((m) => m.dispose()); return false; }
      return true;
    });
    this.flashMat.opacity *= Math.exp(-dt * 7);

    // sprites
    this.sprites = this.sprites.filter((s) => {
      if (s.land != null && s.m.position.y <= s.land) { s.vy = 0; s.vx = 0; s.rv = 0; }
      s.m.position.x += (s.vx + (s.wob != null ? Math.sin(s.m.position.y * 4 + s.wob) * 0.3 : 0)) * dt;
      s.m.position.y += s.vy * dt;
      if (s.rv) s.m.rotation.z += s.rv * dt;
      if (s.max) {
        s.life -= dt;
        s.m.material.opacity = Math.max(0, Math.min(1, s.life / (s.max * 0.5)));
        if (s.life <= 0) { this.scene.remove(s.m); s.m.material.dispose(); return false; }
      }
      return true;
    });

    // confetti
    if (this.conf.visible) {
      let alive = 0;
      this.confData.forEach((d, i) => {
        d.vy -= 0.5 * dt;
        d.vy = Math.max(d.vy, -3);
        d.x += (d.vx + Math.sin(d.r) * 0.6) * dt;
        d.y += d.vy * dt;
        d.r += d.vr * dt;
        if (d.y < GROUND - 1.5) { if (st.confetti) this.respawnConf(d); }
        if (d.y > GROUND - 1.5) alive++;
        this.dummy.position.set(d.x, d.y, 0);
        this.dummy.rotation.set(d.r, d.r * 0.7, d.r * 0.3);
        this.dummy.updateMatrix();
        this.conf.setMatrixAt(i, this.dummy.matrix);
      });
      this.conf.instanceMatrix.needsUpdate = true;
      if (!alive && !st.confetti) this.conf.visible = false;
    }
  }
}
