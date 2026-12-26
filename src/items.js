import * as THREE from 'three';

export const ITEM_TYPES = ['bottle', 'can'];

function makeLabelTexture(kind) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (kind === 'bottle') {
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, '#f7fdff');
    grad.addColorStop(1, '#c9f0ff');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 256);
    ctx.fillStyle = '#1388c9';
    ctx.beginPath();
    ctx.moveTo(0, 150);
    ctx.bezierCurveTo(90, 110, 150, 190, 250, 150);
    ctx.bezierCurveTo(350, 110, 420, 180, 512, 140);
    ctx.lineTo(512, 256);
    ctx.lineTo(0, 256);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#0b6a9c';
    ctx.beginPath();
    ctx.moveTo(0, 182);
    ctx.bezierCurveTo(110, 150, 170, 220, 280, 180);
    ctx.bezierCurveTo(380, 146, 440, 210, 512, 176);
    ctx.lineTo(512, 256);
    ctx.lineTo(0, 256);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#0a5d86';
    ctx.font = '900 62px "DejaVu Sans", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('WODA', 256, 88);
    ctx.font = '900 40px "DejaVu Sans", Arial, sans-serif';
    ctx.fillStyle = '#ffd23f';
    ctx.fillText('50 gr', 256, 134);
  } else {
    const grad = ctx.createLinearGradient(0, 0, 512, 0);
    grad.addColorStop(0, '#ff7a4f');
    grad.addColorStop(0.5, '#ff4d4d');
    grad.addColorStop(1, '#ff7a4f');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 256);
    ctx.fillStyle = '#fff7e6';
    ctx.beginPath();
    ctx.moveTo(0, 84);
    ctx.bezierCurveTo(140, 40, 200, 120, 330, 78);
    ctx.bezierCurveTo(410, 52, 460, 78, 512, 62);
    ctx.lineTo(512, 114);
    ctx.bezierCurveTo(420, 140, 340, 100, 230, 136);
    ctx.bezierCurveTo(130, 168, 60, 120, 0, 142);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 70px "DejaVu Sans", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('ORANŻADA', 256, 196);
    ctx.fillStyle = '#ffd23f';
    ctx.font = '900 34px "DejaVu Sans", Arial, sans-serif';
    ctx.fillText('50 gr', 256, 236);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

let assetCache = null;

function getAssets() {
  if (assetCache) return assetCache;

  const bottleBody = new THREE.MeshStandardMaterial({
    color: 0x86e3ff,
    roughness: 0.12,
    metalness: 0.08,
    transparent: true,
    opacity: 0.9,
    emissive: 0x0d5f92,
    emissiveIntensity: 0.32,
  });
  const bottleCap = new THREE.MeshStandardMaterial({ color: 0x1769d8, roughness: 0.35, metalness: 0.25 });
  const bottleLabel = new THREE.MeshStandardMaterial({ map: makeLabelTexture('bottle'), roughness: 0.55 });

  const canLabel = new THREE.MeshStandardMaterial({ map: makeLabelTexture('can'), roughness: 0.3, metalness: 0.35 });
  const canMetal = new THREE.MeshStandardMaterial({ color: 0xe9eef2, roughness: 0.22, metalness: 0.85 });
  const canDark = new THREE.MeshStandardMaterial({ color: 0x263238, roughness: 0.5, metalness: 0.4 });

  assetCache = {
    bottle: {
      bodyGeo: new THREE.CylinderGeometry(0.195, 0.225, 0.54, 18),
      shoulderGeo: new THREE.CylinderGeometry(0.095, 0.2, 0.17, 18),
      neckGeo: new THREE.CylinderGeometry(0.092, 0.092, 0.2, 14),
      capGeo: new THREE.CylinderGeometry(0.115, 0.115, 0.1, 16),
      labelGeo: new THREE.CylinderGeometry(0.231, 0.231, 0.27, 20, 1, true),
      body: bottleBody,
      cap: bottleCap,
      label: bottleLabel,
    },
    can: {
      bodyGeo: new THREE.CylinderGeometry(0.208, 0.208, 0.56, 20, 1, true),
      labelGeo: new THREE.CylinderGeometry(0.212, 0.212, 0.44, 20, 1, true),
      rimGeo: new THREE.CylinderGeometry(0.197, 0.197, 0.05, 20),
      topGeo: new THREE.CylinderGeometry(0.168, 0.168, 0.014, 20),
      holeGeo: new THREE.CylinderGeometry(0.055, 0.055, 0.017, 14),
      label: canLabel,
      metal: canMetal,
      dark: canDark,
    },
  };
  return assetCache;
}

/**
 * Builds a collectible bottle or can. The base sits at y = 0.
 */
export function createPackagingMesh(type = 'bottle', scale = 1) {
  const assets = getAssets();
  const group = new THREE.Group();
  group.name = `packaging-${type}`;
  group.userData.type = type;

  if (type === 'bottle') {
    const b = assets.bottle;
    const body = new THREE.Mesh(b.bodyGeo, b.body);
    body.position.y = 0.33;
    const shoulder = new THREE.Mesh(b.shoulderGeo, b.body);
    shoulder.position.y = 0.685;
    const neck = new THREE.Mesh(b.neckGeo, b.body);
    neck.position.y = 0.855;
    const cap = new THREE.Mesh(b.capGeo, b.cap);
    cap.position.y = 0.995;
    const label = new THREE.Mesh(b.labelGeo, b.label);
    label.position.y = 0.34;
    for (const mesh of [body, shoulder, neck, cap, label]) {
      mesh.castShadow = true;
      group.add(mesh);
    }
  } else {
    const c = assets.can;
    const body = new THREE.Mesh(c.bodyGeo, c.label);
    body.position.y = 0.33;
    const label = new THREE.Mesh(c.labelGeo, c.label);
    label.position.y = 0.33;
    const rimBottom = new THREE.Mesh(c.rimGeo, c.metal);
    rimBottom.position.y = 0.035;
    const rimTop = new THREE.Mesh(c.rimGeo, c.metal);
    rimTop.position.y = 0.615;
    const top = new THREE.Mesh(c.topGeo, c.metal);
    top.position.y = 0.645;
    const hole = new THREE.Mesh(c.holeGeo, c.dark);
    hole.position.set(0.045, 0.648, 0.02);
    for (const mesh of [body, rimBottom, rimTop, top, hole]) {
      mesh.castShadow = true;
      group.add(mesh);
    }
    // The label slightly overlaps the upper rim for a crisp printed band.
    label.scale.set(1.005, 1, 1.005);
    group.add(label);
  }

  group.scale.setScalar(scale);
  return group;
}

/**
 * Small, cheap icon-style model used for the stack on the player's back.
 */
export function createBagItemMesh(type = 'bottle', scale = 0.6) {
  return createPackagingMesh(type, scale);
}
