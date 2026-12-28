import * as THREE from 'three';
import { G, mat, part, group as makeGroup, glowSprite } from '../models/shared.js';
import { bannerTexture, glowTexture, woodTexture } from '../textures.js';
import { heightAt, terrainColorCss } from '../terrain.js';

const texCache = new Map();

export function textTexture(text, opts = {}) {
  const { bg = '#e7d7b2', fg = '#3c2515', border = '#5f3d22', font = '700 64px Georgia, serif', width = 512, height = 160, sub = null, subColor = null } = opts;
  const key = `${text}|${bg}|${fg}|${border}|${font}|${width}x${height}|${sub || ''}`;
  if (texCache.has(key)) return texCache.get(key);
  const c = document.createElement('canvas');
  c.width = width; c.height = height;
  const ctx = c.getContext('2d');
  // tło z fakturą pergaminu / drewna
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);
  for (let i = 0; i < 140; i++) {
    ctx.fillStyle = `rgba(${Math.random() > 0.5 ? 255 : 0},${Math.random() > 0.5 ? 255 : 0},${Math.random() > 0.5 ? 255 : 0},${Math.random() * 0.035})`;
    const w = 20 + Math.random() * 120, h = 2 + Math.random() * 10;
    ctx.fillRect(Math.random() * width, Math.random() * height, w, h);
  }
  // ramka
  ctx.strokeStyle = border;
  ctx.lineWidth = 10;
  ctx.strokeRect(8, 8, width - 16, height - 16);
  ctx.lineWidth = 3;
  ctx.strokeRect(20, 20, width - 40, height - 40);
  // tekst
  ctx.fillStyle = fg;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = font;
  const lines = Array.isArray(text) ? text : [text];
  const subH = sub ? height * 0.22 : 0;
  const lineH = lines.length > 1 ? (height - subH - 36) / lines.length : height - subH - 28;
  const startY = (height - subH) / 2 + (lines.length > 1 ? 8 : 4);
  ctx.shadowColor = 'rgba(0,0,0,0.25)'; ctx.shadowBlur = 3; ctx.shadowOffsetY = 2;
  lines.forEach((line, i) => {
    ctx.fillText(line, width / 2, startY + (i - (lines.length - 1) / 2) * lineH);
  });
  ctx.shadowColor = 'transparent';
  if (sub) {
    ctx.font = `600 ${Math.round(height * 0.13)}px Georgia, serif`;
    ctx.fillStyle = subColor || fg;
    ctx.fillText(sub, width / 2, height - subH / 2 - 14);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  texCache.set(key, tex);
  return tex;
}

export function textBoard(text, width, height, opts = {}) {
  const tex = textTexture(text, opts);
  const material = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85, metalness: 0, side: opts.doubleSide ? THREE.DoubleSide : THREE.FrontSide });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, height), material);
  mesh.castShadow = false;
  return mesh;
}

export function createPlaque(text, opts = {}) {
  const group = new THREE.Group();
  const w = opts.width || 2.6, h = opts.height || 0.8;
  const wood = mat(0x3b2717, { rough: 0.9 });
  const frame = part(group, G.box, wood, [0, 0, -0.02], [w + 0.16, h + 0.14, 0.12]);
  if (opts.chain !== false) {
    const chainMat = mat(0x3a3632, { metal: 0.7, rough: 0.4 });
    part(group, G.cyl, chainMat, [-w * 0.34, h * 0.5 + 0.2, 0], [0.025, 0.42, 0.025], [0, 0, 0.14], false);
    part(group, G.cyl, chainMat, [w * 0.34, h * 0.5 + 0.2, 0], [0.025, 0.42, 0.025], [0, 0, -0.14], false);
  }
  const board = textBoard(text, w, h, { bg: opts.bg || '#d9c295', fg: opts.fg || '#3e2616', border: opts.border || '#5c3c20', font: opts.font || `700 ${Math.round(h * 62)}px Georgia, serif`, sub: opts.sub || null });
  board.position.z = 0.045;
  group.add(board);
  return group;
}

export function addLampPost(parent, x, z, opts = {}) {
  const y = heightAt(x, z);
  const g = makeGroup(parent, [x, y + (opts.yOff || 0), z]);
  const wood = mat(0x3d2a1b, { rough: 0.9 });
  const iron = mat(0x2c2a2c, { rough: 0.5, metal: 0.65 });
  const h = opts.height || 3.5;
  part(g, G.cyl, wood, [0, h / 2, 0], [0.1, h, 0.1]);
  part(g, G.cyl, iron, [0, h * 0.55, 0], [0.125, 0.09, 0.125]);
  part(g, G.box, wood, [0.35, h - 0.15, 0], [0.9, 0.1, 0.1]);
  part(g, G.cone, iron, [0.72, h - 0.5, 0], [0.11, 0.3, 0.11], [Math.PI, 0, 0]);
  part(g, G.cyl, iron, [0.72, h - 0.68, 0], [0.21, 0.07, 0.21]);
  part(g, G.box, mat(0xffd27a, { emissive: 0xffb347, emissiveIntensity: 2.0, rough: 0.4 }), [0.72, h - 0.92, 0], [0.28, 0.38, 0.28], [0, 0, 0], false);
  for (const dx of [-0.15, 0.15]) for (const dz of [-0.15, 0.15]) part(g, G.cyl, iron, [0.72 + dx, h - 0.92, dz], [0.02, 0.44, 0.02], [0, 0, 0], false);
  part(g, G.box, iron, [0.72, h - 1.13, 0], [0.36, 0.05, 0.36]);
  const glow = glowSprite(g, '#ffb347', [0.72, h - 0.95, 0], 2.2, 0.5);
  if (opts.lightColor) {
    const pl = new THREE.PointLight(opts.lightColor, opts.lightIntensity || 10, opts.lightDistance || 16, 2);
    pl.position.set(0.72, h - 0.9, 0);
    g.add(pl);
    g.userData.light = pl;
  }
  return { group: g, glow };
}

export function addBanner(parent, x, z, opts = {}) {
  const y = heightAt(x, z);
  const g = makeGroup(parent, [x, y, z]);
  const wood = mat(opts.wood || 0x3c291b, { rough: 0.9 });
  const gold = mat(0xd9b45a, { metal: 0.65, rough: 0.35 });
  const h = opts.height || 5.2;
  part(g, G.cyl, wood, [0, h / 2, 0], [0.1, h, 0.1]);
  part(g, G.cyl, mat(0x6a6662, { metal: 0.5, rough: 0.5 }), [0, 0.35, 0], [0.2, 0.7, 0.2]);
  part(g, G.sphereLow, gold, [0, h + 0.1, 0], [0.16, 0.16, 0.16]);
  part(g, G.cone, gold, [0, h + 0.34, 0], [0.09, 0.36, 0.09]);
  part(g, G.cyl, wood, [opts.dir || 0.62, h - 0.45, 0], [0.055, 1.6, 0.055], [0, 0, Math.PI / 2]);
  const pivot = makeGroup(g, [(opts.dir || 0.62), h - 0.52, 0]);
  const w = opts.width || 1.26, bh = opts.heightCloth || 2.25;
  // tkanina zakończona szpicem
  const geo = new THREE.BufferGeometry();
  const pts = [
    -w / 2, 0, 0,  w / 2, 0, 0,
    w / 2, -bh, 0,  0, -bh - 0.42, 0,
    -w / 2, -bh, 0,
  ];
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  geo.setIndex([0, 2, 1, 0, 4, 2, 4, 3, 2]);
  geo.setAttribute('uv', new THREE.Float32BufferAttribute([0, 1, 1, 1, 1, 0, 0.5, 0, 0, 0], 2));
  geo.computeVertexNormals();
  const tex = bannerTexture(opts.bg || '#3e2454', opts.accent || '#e7c46a', opts.glyph || '✦');
  const cloth = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, roughness: 0.9 }));
  cloth.castShadow = true;
  pivot.add(cloth);
  // złote frędzle przy dolnym szpicu
  part(pivot, G.cone, gold, [0, -bh - 0.3, 0.01], [0.08, 0.32, 0.05], [0, 0, Math.PI], false);
  return { group: g, pivot, phase: Math.random() * 6, cloth };
}

export function cobbleDisc(parent, x, y, z, radius, colorHex = 0x7d7a74, height = 0.08, seg = 20) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius * 1.015, height, seg), mat(colorHex, { rough: 0.95 }));
  m.position.set(x, y, z);
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

export function createTreeProps(scene, colliders) {
  // dodatkowe pnie, kamienie, grzyby itd. są w world.js (instancing)
  return {};
}

export { heightAt, terrainColorCss, woodTexture, glowTexture, G, mat, part, makeGroup, glowSprite };
