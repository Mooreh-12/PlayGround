"use strict";

// ---------------------------------------------------------------------------
// Eivor i Reks: Ucieczka z Sosnowca – logika gry
// ---------------------------------------------------------------------------

const BASE_SPEED = 300;
const IDLE_SPEED = 86;
const SPEED_GROWTH = 1.12;
const SPEED_STEP_TIME = 30;
const GRAVITY = 2300;
const JUMP_VELOCITY = 860;
const REKS_JUMP_DELAY = 0.12;
const INVULN_TIME = 1.25;
const MAX_LIVES = 3;
const POINTS_PER_TREAT = 10;
const TREAT_HEIGHT = 24;

const startScreen = document.getElementById("start-screen");
const gameoverScreen = document.getElementById("gameover-screen");
const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");
const hud = document.getElementById("hud");
const scoreEl = document.getElementById("score");
const scoreCard = scoreEl.closest(".hud-card");
const livesEl = document.getElementById("lives");
const livesCard = livesEl.closest(".hud-card");
const heartEls = Array.from(livesEl.querySelectorAll(".heart"));
const toastEl = document.getElementById("speed-toast");
const finalScoreEl = document.getElementById("final-score");

let mode = "start";
let score = 0;
let lives = MAX_LIVES;
let runTime = 0;
let speedLevel = 0;
let speed = BASE_SPEED;
let runPhase = 0;
let nextEncounterTime = 1.85;
let binCounter = 0;

const dog = { jumpY: 0, vy: 0, onGround: true };
const reks = { jumpY: 0, vy: 0, onGround: true, phase: 0, pendingJump: 0 };

let obstacles = [];
let treats = [];
let particles = [];

let invuln = 0;
let hitFlash = 0;
let shake = 0;
let speedFx = 0;
let dustTimer = 0;
let lastTs = performance.now();
let toastTimer = 0;

const PLAY_OFFSET = 4; // psy i przeszkody stoją 4 px w głąb jezdni

function playBase() {
  return groundY + PLAY_OFFSET;
}

// ---------------------------------------------------------------------------
// Interfejs: punkty, życia, komunikaty
// ---------------------------------------------------------------------------

function bumpElement(el) {
  if (!el || typeof el.animate !== "function") return;
  el.animate(
    [
      { transform: "scale(1)" },
      { transform: "scale(1.13) rotate(-1.5deg)" },
      { transform: "scale(1)" },
    ],
    { duration: 300, easing: "ease-out" }
  );
}

function updateScoreUI(withBump = false) {
  scoreEl.textContent = String(score);
  if (withBump) bumpElement(scoreCard);
}

function updateLivesUI(lostIndex = -1) {
  heartEls.forEach((el, i) => el.classList.toggle("lost", i >= lives));
  livesEl.setAttribute("aria-label", `Życia: ${lives} z ${MAX_LIVES}`);
  if (lostIndex >= 0 && heartEls[lostIndex] && typeof heartEls[lostIndex].animate === "function") {
    heartEls[lostIndex].animate(
      [
        { transform: "scale(1.25) rotate(-10deg)" },
        { transform: "scale(0.78) rotate(8deg)" },
        { transform: "scale(1) rotate(0)" },
      ],
      { duration: 420, easing: "ease-out" }
    );
    if (livesCard && typeof livesCard.animate === "function") {
      livesCard.animate(
        [
          { transform: "translateX(0) rotate(0)" },
          { transform: "translateX(-7px) rotate(-2deg)" },
          { transform: "translateX(7px) rotate(2deg)" },
          { transform: "translateX(-4px) rotate(-1deg)" },
          { transform: "translateX(0) rotate(0)" },
        ],
        { duration: 420, easing: "ease-in-out" }
      );
    }
  }
}

function showSpeedToast() {
  clearTimeout(toastTimer);
  toastEl.textContent = "Szybciej!";
  toastEl.classList.remove("is-visible");
  void toastEl.offsetWidth;
  toastEl.classList.add("is-visible");
  toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 1600);
}

function hideSpeedToast() {
  clearTimeout(toastTimer);
  toastEl.classList.remove("is-visible");
}

// ---------------------------------------------------------------------------
// Cząsteczki i efekty
// ---------------------------------------------------------------------------

function addParticle(p) {
  if (p.maxLife === undefined) p.maxLife = p.life;
  particles.push(p);
  if (particles.length > 180) particles.shift();
}

function spawnDust(count, power = 1, offsetX = -30) {
  for (let i = 0; i < count; i++) {
    addParticle({
      kind: "dust",
      x: dogX + offsetX + (Math.random() - 0.5) * 18,
      y: groundY + 3 - Math.random() * 4,
      vx: -28 - Math.random() * 46,
      vy: -10 - Math.random() * 38 * power,
      g: 18,
      drag: 0.55,
      life: 0.3 + Math.random() * 0.28,
      size: 5 + Math.random() * 6,
      color: Math.random() < 0.5 ? "#f7ead2" : "#fff8ea",
      rot: Math.random() * TAU,
      vr: (Math.random() - 0.5) * 2,
    });
  }
}

function spawnSplash(x) {
  for (let i = 0; i < 10; i++) {
    addParticle({
      kind: "drop",
      x: x + (Math.random() - 0.5) * 38,
      y: groundY + 7,
      vx: (Math.random() - 0.5) * 185,
      vy: -130 - Math.random() * 155,
      g: 700,
      drag: 0.55,
      life: 0.45 + Math.random() * 0.25,
      size: 3.5 + Math.random() * 3.5,
    });
  }
}

function spawnImpact(x, y) {
  const colors = ["#ffe066", "#ffffff", "#ff9f1c", "#ff6b6b"];
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI * (0.12 + Math.random() * 0.76);
    const sp = 120 + Math.random() * 190;
    addParticle({
      kind: "star",
      x,
      y,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp - 40,
      g: 480,
      drag: 0.7,
      life: 0.45 + Math.random() * 0.25,
      size: 6 + Math.random() * 6,
      rot: Math.random() * TAU,
      vr: (Math.random() - 0.5) * 12,
      color: colors[i % colors.length],
    });
  }
  if (typeof spawnSplash === "function") {
    // delikatny pył przy uderzeniu w śmietnik
    for (let i = 0; i < 4; i++) {
      addParticle({
        kind: "dust",
        x: x + (Math.random() - 0.5) * 22,
        y: groundY + 2,
        vx: -35 + (Math.random() - 0.5) * 90,
        vy: -25 - Math.random() * 35,
        g: 20,
        drag: 0.6,
        life: 0.35 + Math.random() * 0.2,
        size: 6 + Math.random() * 5,
        color: "#e8e2d8",
        rot: Math.random() * TAU,
        vr: 0,
      });
    }
  }
}

function spawnCollectFx(x, y) {
  const colors = ["#ffe15a", "#fff7c2", "#ffb347", "#ffffff"];
  for (let i = 0; i < 6; i++) {
    const a = Math.random() * TAU;
    const sp = 45 + Math.random() * 95;
    addParticle({
      kind: "star",
      x,
      y,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp - 75,
      g: 240,
      drag: 0.75,
      life: 0.38 + Math.random() * 0.22,
      size: 4.5 + Math.random() * 4,
      rot: Math.random() * TAU,
      vr: (Math.random() - 0.5) * 10,
      color: colors[i % colors.length],
    });
  }
  addParticle({
    kind: "text",
    text: "+10",
    x: x + 6,
    y: y - 14,
    vx: 8,
    vy: -65,
    g: -12,
    drag: 0.2,
    life: 0.9,
    size: 25,
  });
}

function updateParticles(dt, moveSpeed) {
  if (particles.length === 0) return;
  for (const p of particles) {
    p.life -= dt;
    p.vy += (p.g || 0) * dt;
    p.x += (p.vx - moveSpeed * (p.drag || 0)) * dt;
    p.y += p.vy * dt;
    p.rot = (p.rot || 0) + (p.vr || 0) * dt;
  }
  particles = particles.filter((p) => p.life > 0 && p.x > -160 && p.y < H + 120);
}

function drawParticles() {
  for (const p of particles) {
    const ratio = clamp(p.life / p.maxLife, 0, 1);
    if (p.kind === "dust") {
      ctx.save();
      ctx.globalAlpha = clamp(ratio * 1.5, 0, 1) * 0.56;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      const r = p.size * (1.35 - ratio * 0.45);
      ellipsePath(-r * 0.65, r * 0.15, r * 0.72, r * 0.58);
      ctx.fill();
      ellipsePath(r * 0.55, -r * 0.1, r * 0.82, r * 0.66);
      ctx.fill();
      ellipsePath(0, -r * 0.4, r * 0.68, r * 0.56);
      ctx.fill();
      ctx.restore();
    } else if (p.kind === "drop") {
      ctx.save();
      ctx.globalAlpha = clamp(ratio * 1.7, 0, 1);
      ctx.translate(p.x, p.y);
      ellipsePath(0, 0, p.size, p.size * 1.1);
      ctx.fillStyle = "#80dcff";
      ctx.fill();
      ctx.strokeStyle = "#1f5f9c";
      ctx.lineWidth = 1.8;
      ctx.stroke();
      ellipsePath(-p.size * 0.3, -p.size * 0.35, p.size * 0.32, p.size * 0.28);
      ctx.fillStyle = "rgba(255,255,255,0.8)";
      ctx.fill();
      ctx.restore();
    } else if (p.kind === "star") {
      ctx.save();
      ctx.globalAlpha = clamp(ratio * 1.8, 0, 1);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      starPath(0, 0, p.size, p.size * 0.42, 4, 0);
      ctx.fillStyle = p.color;
      ctx.fill();
      ctx.strokeStyle = "rgba(65,42,38,0.4)";
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();
    } else if (p.kind === "text") {
      ctx.save();
      ctx.globalAlpha = clamp(ratio * 2.2, 0, 1);
      ctx.font = `800 ${p.size}px "Baloo 2", "Trebuchet MS", sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.lineJoin = "round";
      ctx.strokeStyle = "#17384c";
      ctx.lineWidth = 6.5;
      ctx.strokeText(p.text, p.x, p.y);
      ctx.fillStyle = "#ffe15a";
      ctx.fillText(p.text, p.x, p.y);
      ctx.restore();
    }
  }
}

// ---------------------------------------------------------------------------
// Świat: przeszkody i smaczki
// ---------------------------------------------------------------------------

function travelTimeToDog() {
  return Math.max(0.05, (W + 72 - dogX) / speed);
}

function nextGapTime() {
  const lvl = speedLevel;
  const minT = Math.max(1.02, 1.32 - lvl * 0.025);
  const maxT = Math.max(1.58, 2.1 - lvl * 0.045);
  return minT + Math.random() * (maxT - minT);
}

function spawnTreatRow(x) {
  const count = 3 + (Math.random() < 0.45 ? 1 : 0);
  for (let i = 0; i < count; i++) {
    treats.push({
      x: x + i * 46,
      height: TREAT_HEIGHT,
      rot: (Math.random() - 0.5) * 0.22,
      phase: Math.random() * TAU,
      taken: false,
    });
  }
}

function spawnObstacle(x) {
  if (Math.random() < 0.36) {
    obstacles.push({
      type: "puddle",
      x,
      w: 92 + Math.random() * 14,
      hw: 41,
      h: 8,
      hit: false,
      wobble: 0,
      seed: Math.random() * TAU,
    });
  } else {
    const style = [0, 1, 0, 2, 1][binCounter++ % 5];
    obstacles.push({
      type: "bin",
      x,
      hw: 27,
      h: 72,
      hit: false,
      wobble: 0,
      style,
      seed: Math.random() * TAU,
    });
  }
}

function spawnEventAt(x) {
  if (Math.random() < 0.32) {
    spawnTreatRow(x + 14);
  } else {
    spawnObstacle(x);
  }
}

function spawnDueEvents() {
  const travelToEdge = travelTimeToDog();
  let guard = 0;
  while (runTime >= nextEncounterTime - travelToEdge && guard < 6) {
    const x = dogX + Math.max(0.05, nextEncounterTime - runTime) * speed;
    spawnEventAt(x);
    nextEncounterTime += nextGapTime();
    guard++;
  }
}

function treatCenterY(t) {
  return groundY - t.height - 3;
}

function getDogHitBox() {
  const base = playBase();
  const bottom = base - dog.jumpY - 7;
  return { x: dogX - 33, y: bottom - 53, w: 67, h: 53 };
}

function getDogCollectBox() {
  const base = playBase();
  const bottom = base - dog.jumpY - 18;
  return { x: dogX - 38, y: bottom - 80, w: 82, h: 80 };
}

function circleHitsRect(cx, cy, r, rect) {
  const nx = clamp(cx, rect.x, rect.x + rect.w);
  const ny = clamp(cy, rect.y, rect.y + rect.h);
  const dx = cx - nx;
  const dy = cy - ny;
  return dx * dx + dy * dy <= r * r;
}

function loseLife(o) {
  if (mode !== "playing") return;
  lives--;
  const lostIndex = lives;
  updateLivesUI(lostIndex);
  invuln = INVULN_TIME;
  shake = 1;
  hitFlash = 1;
  if (o.type === "puddle") {
    spawnSplash(o.x);
  } else {
    o.wobble = 1;
    spawnImpact(o.x, groundY - 42);
  }
  if (lives <= 0) endGame();
}

function checkCollisions() {
  if (mode !== "playing") return;
  const base = playBase();
  const box = getDogHitBox();

  for (const o of obstacles) {
    if (o.hit) continue;
    const oTop = base - o.h;
    const intersects =
      box.x < o.x + o.hw &&
      box.x + box.w > o.x - o.hw &&
      box.y < base + 14 &&
      box.y + box.h > oTop;
    if (intersects) {
      o.hit = true;
      if (invuln <= 0) {
        loseLife(o);
        if (mode !== "playing") return;
      }
    }
  }

  const collect = getDogCollectBox();
  let collected = false;
  for (const t of treats) {
    if (t.taken) continue;
    const ty = treatCenterY(t);
    if (circleHitsRect(t.x, ty, 21, collect)) {
      t.taken = true;
      score += POINTS_PER_TREAT;
      collected = true;
      spawnCollectFx(t.x, ty);
    }
  }
  if (collected) {
    updateScoreUI(true);
    treats = treats.filter((t) => !t.taken);
  }
}

// ---------------------------------------------------------------------------
// Sterowanie i przebieg gry
// ---------------------------------------------------------------------------

function requestJump() {
  if (mode !== "playing" || !dog.onGround) return;
  dog.vy = JUMP_VELOCITY;
  dog.jumpY = 0.001;
  dog.onGround = false;
  if (reks.onGround) reks.pendingJump = REKS_JUMP_DELAY;
  spawnDust(5, 0.9, -26);
}

function resetRun() {
  score = 0;
  lives = MAX_LIVES;
  runTime = 0;
  speedLevel = 0;
  speed = BASE_SPEED;
  runPhase = 0;
  nextEncounterTime = 1.85;
  binCounter = 0;
  dog.jumpY = 0;
  dog.vy = 0;
  dog.onGround = true;
  reks.jumpY = 0;
  reks.vy = 0;
  reks.onGround = true;
  reks.phase = 0;
  reks.pendingJump = 0;
  obstacles = [];
  treats = [];
  particles = [];
  invuln = 0;
  hitFlash = 0;
  shake = 0;
  speedFx = 0;
  dustTimer = 0.12;
}

function startGame() {
  hideSpeedToast();
  resetRun();
  mode = "playing";
  startScreen.hidden = true;
  gameoverScreen.hidden = true;
  hud.hidden = false;
  updateScoreUI(false);
  updateLivesUI();
  if (document.activeElement && typeof document.activeElement.blur === "function") {
    document.activeElement.blur();
  }
  spawnDueEvents();
  lastTs = performance.now();
}

function endGame() {
  if (mode === "over") return;
  mode = "over";
  hideSpeedToast();
  dog.jumpY = 0;
  dog.vy = 0;
  dog.onGround = true;
  reks.jumpY = 0;
  reks.vy = 0;
  reks.onGround = true;
  reks.pendingJump = 0;
  invuln = 0;
  hud.hidden = true;
  finalScoreEl.textContent = String(score);
  startScreen.hidden = true;
  gameoverScreen.hidden = false;
  if (restartBtn && typeof restartBtn.focus === "function") {
    restartBtn.focus({ preventScroll: true });
  }
}

function updateIdle(dt) {
  travel += IDLE_SPEED * dt;
  runPhase += dt * (5.4 + IDLE_SPEED * 0.031);
  reks.phase += dt * (8.4 + IDLE_SPEED * 0.037);
  dog.jumpY = 0;
  dog.vy = 0;
  dog.onGround = true;
  reks.jumpY = 0;
  reks.vy = 0;
  reks.onGround = true;
}

function updateGame(dt) {
  runTime += dt;

  const newLevel = Math.floor(runTime / SPEED_STEP_TIME);
  if (newLevel > speedLevel) {
    speedLevel = newLevel;
    speed = BASE_SPEED * Math.pow(SPEED_GROWTH, speedLevel);
    speedFx = 1;
    showSpeedToast();
  }

  travel += speed * dt;
  runPhase += dt * (5.3 + speed * 0.031);
  reks.phase += dt * (8.2 + speed * 0.037);

  // Skok Eivora
  if (!dog.onGround) {
    dog.jumpY += dog.vy * dt - 0.5 * GRAVITY * dt * dt;
    dog.vy -= GRAVITY * dt;
    if (dog.jumpY <= 0 && dog.vy < 0) {
      dog.jumpY = 0;
      dog.vy = 0;
      dog.onGround = true;
      spawnDust(6, 0.75, -14);
    }
  }

  // Opóźniony skok Reksa
  if (reks.pendingJump > 0) {
    reks.pendingJump -= dt;
    if (reks.pendingJump <= 0) {
      reks.pendingJump = 0;
      if (reks.onGround) {
        reks.vy = JUMP_VELOCITY * 0.94;
        reks.jumpY = 0.001;
        reks.onGround = false;
      }
    }
  }
  if (!reks.onGround) {
    reks.jumpY += reks.vy * dt - 0.5 * GRAVITY * dt * dt;
    reks.vy -= GRAVITY * dt;
    if (reks.jumpY <= 0 && reks.vy < 0) {
      reks.jumpY = 0;
      reks.vy = 0;
      reks.onGround = true;
    }
  }

  invuln = Math.max(0, invuln - dt);
  hitFlash = Math.max(0, hitFlash - dt * 2.8);
  shake = Math.max(0, shake - dt * 4.6);
  speedFx = Math.max(0, speedFx - dt * 1.25);

  // Kurz spod łap
  dustTimer -= dt;
  if (dustTimer <= 0 && dog.onGround) {
    spawnDust(1, 0.5, -32);
    dustTimer = clamp(0.17 - speed * 0.00012, 0.075, 0.17);
  }

  spawnDueEvents();

  const dx = speed * dt;
  for (const o of obstacles) {
    o.x -= dx;
    if (o.wobble > 0) o.wobble = Math.max(0, o.wobble - dt * 2.2);
  }
  obstacles = obstacles.filter((o) => o.x > -140);

  for (const t of treats) {
    t.x -= dx;
  }
  treats = treats.filter((t) => !t.taken && t.x > -90);

  checkCollisions();
}

// ---------------------------------------------------------------------------
// Rysowanie sceny
// ---------------------------------------------------------------------------

function drawDogShadow(x, jumpY, rx) {
  const k = clamp(jumpY / 190, 0, 1);
  ellipsePath(x, groundY + 8, rx * (1 - 0.25 * k), 7.2 * (1 - 0.35 * k));
  ctx.fillStyle = `rgba(15,23,35,${0.3 * (1 - 0.55 * k)})`;
  ctx.fill();
}

function drawGameplay(timeSec) {
  const base = playBase();
  const speedN = mode === "start" ? IDLE_SPEED / BASE_SPEED : speed / BASE_SPEED;

  for (const o of obstacles) {
    if (o.type === "puddle") drawPuddle(o);
  }
  for (const t of treats) {
    if (!t.taken) drawTreat(t, timeSec);
  }
  for (const o of obstacles) {
    if (o.type === "bin") drawBin(o);
  }

  drawDogShadow(dogX, dog.jumpY, 45);
  drawDogShadow(dogX - reksOffset, reks.jumpY, 28);

  drawReks({
    x: dogX - reksOffset,
    baseY: base,
    jumpY: reks.jumpY,
    vy: reks.vy,
    phase: reks.phase,
    air: !reks.onGround,
    speedN,
    timeSec,
  });

  let eivorAlpha = 1;
  if (mode === "playing" && invuln > 0 && Math.floor(visualTime * 18) % 2 === 0) {
    eivorAlpha = 0.35;
  }
  drawEivor({
    x: dogX,
    baseY: base,
    jumpY: dog.jumpY,
    vy: dog.vy,
    phase: runPhase,
    air: !dog.onGround,
    speedN,
    timeSec,
    alpha: eivorAlpha,
  });

  drawParticles();
}

function drawHitVignette(strength) {
  const g = ctx.createRadialGradient(
    W / 2,
    H / 2,
    Math.min(W, H) * 0.32,
    W / 2,
    H / 2,
    Math.max(W, H) * 0.72
  );
  g.addColorStop(0, "rgba(255,55,65,0)");
  g.addColorStop(1, `rgba(255,42,58,${0.42 * clamp(strength, 0, 1)})`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

function render() {
  drawSky(visualTime);
  drawFarCity();
  drawMidCity();
  drawStreet();
  drawNearDecor();
  drawSpeedLines(speedFx);

  ctx.save();
  if (shake > 0 && mode === "playing") {
    const k = shake * shake * 5;
    ctx.translate(Math.sin(visualTime * 93) * k, Math.cos(visualTime * 77) * k * 0.8);
  }
  drawGameplay(visualTime);
  ctx.restore();

  if (hitFlash > 0) drawHitVignette(hitFlash);
}

// ---------------------------------------------------------------------------
// Pętla gry i zdarzenia
// ---------------------------------------------------------------------------

function frame(now) {
  let dt = (now - lastTs) / 1000;
  lastTs = now;
  if (!Number.isFinite(dt)) dt = 0;
  dt = clamp(dt, 0, 0.05);
  visualTime += dt;

  if (mode === "playing") {
    updateGame(dt);
    updateParticles(dt, speed);
  } else if (mode === "start") {
    updateIdle(dt);
    updateParticles(dt, 0);
  } else {
    speedFx = Math.max(0, speedFx - dt * 1.5);
    hitFlash = Math.max(0, hitFlash - dt * 2.8);
    updateParticles(dt, 0);
  }

  render();
  requestAnimationFrame(frame);
}

startBtn.addEventListener("click", startGame);
restartBtn.addEventListener("click", startGame);

window.addEventListener("keydown", (e) => {
  if (e.code === "Space" || e.key === " " || e.key === "Spacebar") {
    if (mode === "playing") {
      e.preventDefault();
      if (!e.repeat) requestJump();
    }
  }
});

window.addEventListener(
  "pointerdown",
  (e) => {
    if (mode !== "playing") return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if (e.target && typeof e.target.closest === "function" && e.target.closest("button")) return;
    e.preventDefault();
    requestJump();
  },
  { passive: false }
);

app.addEventListener("contextmenu", (e) => e.preventDefault());
document.addEventListener("gesturestart", (e) => e.preventDefault());

window.addEventListener("resize", resizeCanvas);
window.addEventListener("orientationchange", () => {
  setTimeout(resizeCanvas, 60);
});
if (window.visualViewport) {
  window.visualViewport.addEventListener("resize", resizeCanvas);
}
document.addEventListener("visibilitychange", () => {
  lastTs = performance.now();
});

resizeCanvas();
updateScoreUI(false);
updateLivesUI();
requestAnimationFrame(frame);

// Stan do automatycznych sprawdzeń (nie wpływa na rozgrywkę).
window.__eivorGame = {
  get state() {
    return {
      mode,
      score,
      lives,
      speed,
      speedLevel,
      runTime,
      jumpY: dog.jumpY,
      onGround: dog.onGround,
      obstacles: obstacles.map((o) => ({ type: o.type, x: o.x, w: o.w || 0, hit: o.hit })),
      treats: treats.map((t) => ({ x: t.x, height: t.height, taken: t.taken })),
      width: W,
      height: H,
      groundY,
      dogX,
      reksX: dogX - reksOffset,
    };
  },
  start: startGame,
  jump: requestJump,
};
