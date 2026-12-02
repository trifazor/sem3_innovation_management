import * as THREE from 'three';
import { Actor, GROUND } from './actor.js';
import { Prop } from './prop.js';
import { Fx } from './fx.js';
import { TEAM } from '../content.js';

function castDef(id) {
  if (TEAM.some((m) => m.id === id)) return { color: '#111', face: { kind: 'sprite', id } };
  if (id === 'sarah') return { color: '#e8590c', thick: 0.22, tilt: 0, face: { kind: 'sprite', id: 'sarah' } };
  if (id === 'cook') return { color: '#2b8a3e', tilt: 0, face: { kind: 'emoji', char: '🧑‍🍳' } };
  if (id.startsWith('npc')) return { color: '#868e96', tilt: 0, face: { kind: 'npc' } };
  return { color: '#111', face: { kind: 'emoji', char: '🙂' } };
}

function floorTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const x = c.getContext('2d');
  x.fillStyle = '#fff';
  x.fillRect(0, 0, 256, 256);
  x.strokeStyle = 'rgba(0,0,0,0.13)';
  x.lineWidth = 3;
  x.strokeRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(40, 20);
  tex.anisotropy = 8;
  return tex;
}

/**
 * 2.5D stage: flat paper-cutout characters and props standing in a real
 * perspective space (floor, depth, fog, a gently drifting camera).
 */
export class Stage {
  constructor(canvas, opts = {}) {
    this.opts = opts;
    this.base = opts.base ?? '';
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.scene = new THREE.Scene();
    this.bg = new THREE.Color('#1b1f3b');
    this.bgT = this.bg.clone();
    this.scene.background = this.bg;
    this.scene.fog = new THREE.Fog(this.bg, 26, 70);

    this.camera = new THREE.PerspectiveCamera(30, 1, 0.1, 200);
    this.scene.add(this.camera);
    this.camT = { x: 0, y: 0, zoom: 1 };
    this.camCur = { x: 0, y: 0, zoom: 1 };
    this.dist = 20;

    this.scene.add(new THREE.HemisphereLight('#ffffff', '#666677', 2.2));
    const sun = new THREE.DirectionalLight('#ffffff', 2.2);
    sun.position.set(4, 8, 6);
    this.scene.add(sun);

    this.groundCol = new THREE.Color('#0b0d1f');
    this.groundT = this.groundCol.clone();
    this.groundMat = new THREE.MeshBasicMaterial({ color: this.groundCol, map: floorTexture() });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(160, 80), this.groundMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, GROUND, -30);
    this.scene.add(floor);

    this.actors = new Map();
    this.props = new Map();
    this.fx = new Fx(this);

    this.resize = this.resize.bind(this);
    window.addEventListener('resize', this.resize);
    this.resize();
    this.clock = new THREE.Clock();
    const tick = () => {
      this.raf = requestAnimationFrame(tick);
      this.update(Math.min(this.clock.getDelta(), 0.05), this.clock.elapsedTime);
    };
    tick();
  }

  resize() {
    const w = window.innerWidth, h = window.innerHeight;
    this.renderer.setSize(w, h, false);
    const aspect = w / h;
    const tan = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2));
    // keep at least 18.4 x 10.4 world units visible on the z=0 plane
    this.dist = Math.max(5.2 / tan, 9.2 / (tan * aspect));
    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();
  }

  getActor(id) {
    let a = this.actors.get(id);
    if (!a) {
      a = new Actor(castDef(id), this.base, this.scene);
      this.actors.set(id, a);
      this.scene.add(a.group);
    }
    return a;
  }

  apply(state, instant = false) {
    this.bgT.set(state.bg ?? '#1b1f3b');
    this.groundT.set(state.ground ?? '#0b0d1f');
    this.camT = { x: 0, y: 0, zoom: 1, ...(state.cam ?? {}) };
    const seenA = new Set(Object.keys(state.actors ?? {}));
    for (const id of seenA) this.getActor(id).setTarget(state.actors[id], instant);
    for (const [id, a] of this.actors) if (!seenA.has(id)) a.hide();
    const seenP = new Set(Object.keys(state.props ?? {}));
    for (const id of seenP) {
      let p = this.props.get(id);
      if (!p) { p = new Prop(this); this.props.set(id, p); }
      p.setTarget(state.props[id], instant);
    }
    for (const [id, p] of this.props) if (!seenP.has(id)) p.hide();
    this.fx.set(state.fx, state);
    if (instant) {
      this.bg.copy(this.bgT);
      this.groundCol.copy(this.groundT);
      Object.assign(this.camCur, this.camT);
    }
  }

  update(dt, t) {
    const k = 1 - Math.exp(-dt * 2.5);
    this.bg.lerp(this.bgT, k);
    this.groundCol.lerp(this.groundT, k);
    this.groundMat.color.copy(this.groundCol);
    this.scene.fog.color.copy(this.bg);

    const kc = 1 - Math.exp(-dt * 2.2);
    const cc = this.camCur, ct = this.camT;
    cc.x += (ct.x - cc.x) * kc;
    cc.y += (ct.y - cc.y) * kc;
    cc.zoom += (ct.zoom - cc.zoom) * kc;
    // slow drift keeps every slide "alive" and shows the depth (parallax)
    const driftX = Math.sin(t * 0.21) * 0.6, driftY = Math.sin(t * 0.17) * 0.18;
    const d = this.dist / cc.zoom;
    this.camera.position.set(cc.x + driftX, cc.y + 1.6 + driftY, d);
    this.camera.lookAt(cc.x + driftX * 0.3, cc.y - 0.35, 0);

    for (const a of this.actors.values()) a.update(dt, t);
    for (const p of this.props.values()) p.update(dt, t);
    this.fx.update(dt, t);
    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    cancelAnimationFrame(this.raf);
    window.removeEventListener('resize', this.resize);
    this.renderer.dispose();
  }
}
