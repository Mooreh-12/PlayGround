// ---------------------------------------------------------------------------
// Kroniki Aetherii — efekty świata, pociski i liczby obrażeń
// ---------------------------------------------------------------------------
import * as THREE from 'three';
import { glowTexture } from './textures.js';
import { $ } from './dom.js';

const _v = new THREE.Vector3();
const _up = new THREE.Vector3(0, 1, 0);
const _d = new THREE.Vector3();
const _q = new THREE.Quaternion();

export function createFX(game) {
  const fades = [];
  const projectiles = [];
  const bursts = [];
  const floatLayer = $('#float-layer');

  function projectXYZ(x, y, z) {
    const cam = game.camera;
    const el = game.renderer.domElement;
    _v.set(x, y, z).project(cam);
    return {
      x: (_v.x * 0.5 + 0.5) * el.clientWidth,
      y: (-_v.y * 0.5 + 0.5) * el.clientHeight,
      visible: _v.z > -1 && _v.z < 1,
      depth: _v.z,
    };
  }

  function floatXYZ(x, y, z, text, cls = '') {
    if (!floatLayer) return;
    const p = projectXYZ(x, y, z);
    if (!p.visible) return;
    if (p.x < -40 || p.x > window.innerWidth + 40 || p.y < -40 || p.y > window.innerHeight + 40) return;
    const el = document.createElement('div');
    el.className = `float-text ${cls}`.trim();
    el.textContent = text;
    el.style.left = `${p.x + (Math.random() - 0.5) * 26}px`;
    el.style.top = `${p.y}px`;
    floatLayer.appendChild(el);
    const kill = () => el.remove();
    el.addEventListener('animationend', kill, { once: true });
    setTimeout(kill, 1300);
  }

  function floatAt(vec, text, cls = '') {
    floatXYZ(vec.x, vec.y, vec.z, text, cls);
  }

  function flatMat(color, opacity = 0.8) {
    return new THREE.MeshBasicMaterial({
      color, transparent: true, opacity, blending: THREE.AdditiveBlending,
      depthWrite: false, side: THREE.DoubleSide, fog: false,
    });
  }

  function flatRing(radius, color, inner = 0.82) {
    const geo = new THREE.RingGeometry(radius * inner, radius, 48);
    const mesh = new THREE.Mesh(geo, flatMat(color, 0.85));
    mesh.rotation.x = -Math.PI / 2;
    return mesh;
  }

  function addFade(mesh, { life = 0.45, grow = 0, from = 0.85, hold = 0, fadeRatio = 0.5, onDone = null } = {}) {
    game.scene.add(mesh);
    fades.push({ mesh, life, maxLife: life + hold, age: 0, grow, from, hold, fadeRatio, baseOpacity: mesh.material.opacity, onDone });
    return mesh;
  }

  function disposeObj(obj) {
    obj.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) {
        if (Array.isArray(o.material)) o.material.forEach((m) => m.dispose());
        else o.material.dispose();
      }
    });
    if (obj.parent) obj.parent.remove(obj);
  }

  function slash(pos, facing, color = '#ffe2a8', scale = 1) {
    const geo = new THREE.TorusGeometry(1.5 * scale, 0.16 * scale, 6, 24, Math.PI * 1.15);
    const mesh = new THREE.Mesh(geo, flatMat(color, 0.95));
    mesh.position.set(pos.x + Math.sin(facing) * 1.1, pos.y + 1.25, pos.z + Math.cos(facing) * 1.1);
    mesh.rotation.x = Math.PI / 2 - 0.35;
    mesh.rotation.z = -facing - Math.PI * 0.2;
    addFade(mesh, { life: 0.22, grow: 2.2, from: 0.7, fadeRatio: 0.8 });
  }

  function ring(pos, color = '#ffe4a6', radius = 4, life = 0.45, yOff = 0.1) {
    const mesh = flatRing(radius, color);
    mesh.position.set(pos.x, pos.y + yOff, pos.z);
    addFade(mesh, { life, grow: 0.25, from: 0.82, fadeRatio: 0.7 });
  }

  function telegraph(pos, radius, color = '#ff8a3c', delay = 0.7) {
    const g = new THREE.Group();
    const outer = flatRing(radius, color, 0.9);
    const inner = new THREE.Mesh(new THREE.CircleGeometry(radius * 0.9, 40), flatMat(color, 0.16));
    inner.rotation.x = -Math.PI / 2;
    g.add(inner, outer);
    g.position.set(pos.x, pos.y + 0.12, pos.z);
    game.scene.add(g);
    fades.push({ mesh: g, life: delay, maxLife: delay, age: 0, grow: 0, from: 1, hold: delay, fadeRatio: 1, baseOpacity: 1, isGroup: true, onDone: () => disposeObj(g) });
    return g;
  }

  function burst(pos, color = '#ffd27a', count = 10, speed = 4.5) {
    const tex = glowTexture(color);
    const parts = [];
    for (let i = 0; i < count; i++) {
      const m = new THREE.SpriteMaterial({ map: tex, color: 0xffffff, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false });
      const s = new THREE.Sprite(m);
      const a = Math.random() * Math.PI * 2;
      const el = Math.random() * Math.PI * 0.55;
      const sp = speed * (0.4 + Math.random() * 0.8);
      s.position.set(pos.x, pos.y + 0.9, pos.z);
      const sc = 0.3 + Math.random() * 0.35;
      s.scale.set(sc, sc, 1);
      game.scene.add(s);
      parts.push({ sprite: s, mat: m, vx: Math.cos(a) * Math.cos(el) * sp, vy: Math.sin(el) * sp + 1.4, vz: Math.sin(a) * Math.cos(el) * sp, age: 0, life: 0.45 + Math.random() * 0.35 });
    }
    bursts.push(parts);
  }

  function beam(from, to, color = '#9bdcff', life = 0.28, width = 0.09) {
    const a = new THREE.Vector3(from.x, from.y, from.z);
    const b = new THREE.Vector3(to.x, to.y, to.z);
    const len = a.distanceTo(b);
    if (len < 0.05) return;
    const geo = new THREE.CylinderGeometry(width, width * 0.7, len, 6, 1, true);
    const mesh = new THREE.Mesh(geo, flatMat(color, 0.9));
    mesh.position.copy(a).add(b).multiplyScalar(0.5);
    _d.copy(b).sub(a).normalize();
    _q.setFromUnitVectors(_up, _d);
    mesh.quaternion.copy(_q);
    addFade(mesh, { life, from: 1, fadeRatio: 0.9 });
  }

  function lightning(from, to, color = '#ffe46b') {
    const pts = [];
    const a = new THREE.Vector3(from.x, from.y, from.z);
    const b = new THREE.Vector3(to.x, to.y, to.z);
    const segs = 7;
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const p = a.clone().lerp(b, t);
      if (i > 0 && i < segs) {
        p.x += (Math.random() - 0.5) * 1.15;
        p.y += (Math.random() - 0.5) * 0.8;
        p.z += (Math.random() - 0.5) * 1.15;
      }
      pts.push(p);
    }
    for (let i = 0; i < pts.length - 1; i++) beam(pts[i], pts[i + 1], color, 0.22, 0.07);
    burst(b, color, 6, 3.5);
  }

  function projectile({ from, to, color = '#ffb14e', speed = 24, size = 0.5, onHit = null, trail = true, life = 4 }) {
    const tex = glowTexture(color);
    const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.98, fog: false });
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(size, 10, 8), mat);
    const glowMat = new THREE.SpriteMaterial({ map: tex, color: 0xffffff, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false });
    const glow = new THREE.Sprite(glowMat);
    glow.scale.setScalar(size * 5.2);
    mesh.add(glow);
    const pos = new THREE.Vector3(from.x, from.y, from.z);
    mesh.position.copy(pos);
    game.scene.add(mesh);
    const p = { mesh, pos, speed, color, onHit, trail, trailT: 0, age: 0, life, done: false, to: to && typeof to === 'object' ? to : null, getTo: typeof to === 'function' ? to : null };
    projectiles.push(p);
    return p;
  }

  function levelUp(pos, color = '#ffe08a') {
    ring(pos, color, 3.2, 0.75);
    ring(pos, '#ffffff', 1.8, 0.55);
    burst(pos, color, 16, 5.5);
    beam({ x: pos.x, y: pos.y + 0.2, z: pos.z }, { x: pos.x, y: pos.y + 10, z: pos.z }, color, 0.8, 0.5);
  }

  function update(dt, time) {
    // zanikanie
    for (let i = fades.length - 1; i >= 0; i--) {
      const f = fades[i];
      f.age += dt;
      const t = Math.min(1, f.age / f.life);
      if (f.grow) {
        const s = f.from + f.grow * t;
        f.mesh.scale.setScalar(s);
      }
      if (f.isGroup) {
        f.mesh.traverse((o) => { if (o.material && 'opacity' in o.material) o.material.opacity = (1 - t) * 0.7 + 0.15; });
      } else if (f.age > f.life - f.life * f.fadeRatio) {
        f.mesh.material.opacity = Math.max(0, f.baseOpacity * (1 - (f.age - (f.life - f.life * f.fadeRatio)) / Math.max(0.01, f.life * f.fadeRatio)));
      }
      if (f.age >= f.maxLife) {
        if (f.onDone) f.onDone();
        disposeObj(f.mesh);
        fades.splice(i, 1);
      }
    }
    // pociski
    for (let i = projectiles.length - 1; i >= 0; i--) {
      const p = projectiles[i];
      p.age += dt;
      let target = p.to;
      if (p.getTo) target = p.getTo();
      if (!target) { disposeObj(p.mesh); projectiles.splice(i, 1); continue; }
      _d.set(target.x, target.y, target.z).sub(p.pos);
      const dist = _d.length();
      const step = p.speed * dt;
      if (dist <= Math.max(step, 0.45) || p.age > p.life) {
        if (!p.done) {
          p.done = true;
          if (p.onHit) { try { p.onHit({ x: target.x, y: target.y, z: target.z }); } catch (err) { console.warn(err); } }
        }
        burst(target, p.color, 5, 2.4);
        disposeObj(p.mesh);
        projectiles.splice(i, 1);
        continue;
      }
      _d.multiplyScalar(step / dist);
      p.pos.add(_d);
      p.mesh.position.copy(p.pos);
      if (p.trail) {
        p.trailT -= dt;
        if (p.trailT <= 0) {
          p.trailT = 0.035;
          const tm = new THREE.SpriteMaterial({ map: glowTexture(p.color), color: 0xffffff, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false });
          const ts = new THREE.Sprite(tm);
          ts.position.copy(p.pos);
          ts.scale.setScalar(0.7);
          game.scene.add(ts);
          fades.push({ mesh: ts, life: 0.28, maxLife: 0.28, age: 0, grow: 0, from: 1, hold: 0, fadeRatio: 1, baseOpacity: 0.55 });
        }
      }
    }
    // cząstki
    for (let i = bursts.length - 1; i >= 0; i--) {
      const arr = bursts[i];
      let alive = false;
      for (const s of arr) {
        if (s.age >= s.life) continue;
        s.age += dt;
        alive = true;
        const t = s.age / s.life;
        s.vy -= 9 * dt;
        s.sprite.position.x += s.vx * dt;
        s.sprite.position.y += s.vy * dt;
        s.sprite.position.z += s.vz * dt;
        s.mat.opacity = Math.max(0, 0.95 * (1 - t));
        const sc = 0.5 * (1 - t * 0.6);
        s.sprite.scale.set(sc, sc, 1);
      }
      if (!alive) {
        for (const s of arr) { s.mat.dispose(); if (s.sprite.parent) s.sprite.parent.remove(s.sprite); }
        bursts.splice(i, 1);
      }
    }
  }

  return {
    projectXYZ, floatXYZ, floatAt, slash, ring, telegraph, burst, beam, lightning, projectile, levelUp, update,
    clear() {
      for (const f of fades) { if (f.onDone) f.onDone(); disposeObj(f.mesh); }
      fades.length = 0;
      for (const p of projectiles) disposeObj(p.mesh);
      projectiles.length = 0;
      for (const arr of bursts) for (const s of arr) { s.mat.dispose(); if (s.sprite.parent) s.sprite.parent.remove(s.sprite); }
      bursts.length = 0;
    },
  };
}
