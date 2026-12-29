"use strict";

// ---------------------------------------------------------------------------
// Buforowanie tła i dekoracji (wydajność na telefonach i słabszych komputerach)
// ---------------------------------------------------------------------------

let skyCache = null;
let farCache = null;
let midCache = null;
let nearCache = null;
let streetCache = null;

const LAYER_H = 324;
const LAYER_BASE = 310;

function renderToCanvas(wLogical, hLogical, resolution, drawFn, offsetY = 0) {
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(wLogical * resolution));
  c.height = Math.max(1, Math.round(hLogical * resolution));
  const tctx = c.getContext("2d");
  tctx.setTransform(resolution, 0, 0, resolution, 0, 0);
  if (offsetY) tctx.translate(0, -offsetY);

  const previous = ctx;
  ctx = tctx;
  try {
    drawFn();
  } finally {
    ctx = previous;
  }
  return c;
}

function drawCachedTile(cache, tileWidth, parallax, baseY) {
  const off = mod(travel * parallax, tileWidth);
  const destY = baseY - LAYER_BASE;
  for (let x = -off; x < W; x += tileWidth) {
    ctx.drawImage(cache, x, destY, tileWidth, LAYER_H);
  }
}

function buildWorldCaches() {
  const res = Math.min(3, Math.max(1, DPR * SCALE));

  // Niebo (sam gradient – słońce, chmury i ptaki są rysowane dynamicznie)
  skyCache = renderToCanvas(W, groundY, res, () => {
    const sky = ctx.createLinearGradient(0, 0, 0, groundY);
    sky.addColorStop(0, "#45aeee");
    sky.addColorStop(0.5, "#7fd3ff");
    sky.addColorStop(0.82, "#c2efff");
    sky.addColorStop(1, "#ffebcd");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, groundY);
  });

  // Odległe bloki
  farCache = renderToCanvas(FAR_TILE, LAYER_H, res, () => {
    for (const b of FAR_BUILDINGS) {
      for (let k = -1; k <= 1; k++) {
        drawFarBuilding(b, b.x + k * FAR_TILE, LAYER_BASE);
      }
    }
    const haze = ctx.createLinearGradient(0, LAYER_BASE - 170, 0, LAYER_BASE);
    haze.addColorStop(0, "rgba(222,244,255,0)");
    haze.addColorStop(1, "rgba(226,245,255,0.32)");
    ctx.fillStyle = haze;
    ctx.fillRect(0, LAYER_BASE - 170, FAR_TILE, 170);
  });

  // Kamienice, drzewa, krzewy
  midCache = renderToCanvas(MID_TILE, LAYER_H, res, () => {
    for (const h of MID_HOUSES) {
      for (let k = -1; k <= 1; k++) drawHouse(h, h.x + k * MID_TILE, LAYER_BASE);
    }
    for (const t of MID_TREES) {
      for (let k = -1; k <= 1; k++) drawTree(t, t.x + k * MID_TILE, LAYER_BASE);
    }
    for (const b of MID_BUSHES) {
      for (let k = -1; k <= 1; k++) drawBushShape(b, b.x + k * MID_TILE, LAYER_BASE);
    }
  });

  // Bliska dekoracja
  nearCache = renderToCanvas(NEAR_TILE, LAYER_H, res, () => {
    for (const item of NEAR_ITEMS) {
      for (let k = -1; k <= 1; k++) {
        const x = item.x + k * NEAR_TILE;
        if (item.type === "lamp") drawLamp(x, LAYER_BASE);
        else if (item.type === "fence") drawFence(x, LAYER_BASE, item.w);
        else if (item.type === "hydrant") drawHydrant(x, LAYER_BASE);
        else if (item.type === "bush") drawBushShape(item.data, x, LAYER_BASE);
      }
    }
  });

  // Krawężnik i asfalt (statyczne tło ulicy)
  const streetH = H - bgBase;
  streetCache = renderToCanvas(W, streetH, res, () => {
    paintStreetBase();
  }, bgBase);
}

generateScene();
