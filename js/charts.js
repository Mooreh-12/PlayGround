// ─────────────────────────────────────────────────────────────
//  Miniaturowe wykresy SVG (bez zewnętrznych bibliotek)
// ─────────────────────────────────────────────────────────────

function normalize(values) {
  const vals = values.filter((v) => Number.isFinite(v)).map(Number);
  if (vals.length < 2) return { vals: [0, 0], min: 0, max: 1 };
  let min = Math.min(...vals);
  let max = Math.max(...vals);
  if (max - min < 1e-9) {
    max += Math.abs(max) * 0.01 + 0.01;
    min -= Math.abs(min) * 0.01 + 0.01;
  }
  return { vals, min, max };
}

export function sparklineSVG(values, color = '#0E9F6E', { width = 120, height = 36 } = {}) {
  const { vals, min, max } = normalize(values);
  const n = vals.length;
  const padX = 2;
  const padY = 3;
  const innerW = width - padX * 2;
  const innerH = height - padY * 2;
  const points = vals.map((v, i) => {
    const x = padX + (i / (n - 1)) * innerW;
    const y = padY + innerH - ((v - min) / (max - min)) * innerH;
    return [Number(x.toFixed(2)), Number(y.toFixed(2))];
  });
  const d = points.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x} ${y}`).join(' ');
  return `<svg class="spark" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>`;
}

export function areaChartHTML(values, color, formatY, { height = 220, width = 720 } = {}) {
  const { vals, min, max } = normalize(values);
  const n = vals.length;
  const padTop = 10;
  const padBottom = 10;
  const innerH = height - padTop - padBottom;
  const pts = vals.map((v, i) => {
    const x = (i / (n - 1)) * width;
    const y = padTop + innerH - ((v - min) / (max - min)) * innerH;
    return [Number(x.toFixed(2)), Number(y.toFixed(2))];
  });
  const line = pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x} ${y}`).join(' ');
  const area = `${line} L ${width} ${height} L 0 ${height} Z`;
  const grid = [0.25, 0.5, 0.75]
    .map((p) => `<line x1="0" y1="${(height * p).toFixed(1)}" x2="${width}" y2="${(height * p).toFixed(1)}" stroke="currentColor" stroke-opacity="0.08" stroke-width="1" stroke-dasharray="4 6" vector-effect="non-scaling-stroke"/>`)
    .join('');
  const last = pts[pts.length - 1];
  const gid = `grad-${Math.random().toString(36).slice(2, 8)}`;
  const svg = `
    <svg class="chart-svg" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" role="img" aria-label="Wykres ceny">
      <defs>
        <linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${color}" stop-opacity="0.34"/>
          <stop offset="70%" stop-color="${color}" stop-opacity="0.08"/>
          <stop offset="100%" stop-color="${color}" stop-opacity="0"/>
        </linearGradient>
      </defs>
      ${grid}
      <path d="${area}" fill="url(#${gid})"/>
      <path d="${line}" fill="none" stroke="${color}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
      <circle cx="${last[0]}" cy="${last[1]}" r="4" fill="${color}" stroke="#fff" stroke-width="2" vector-effect="non-scaling-stroke"/>
    </svg>`;
  const mid = (min + max) / 2;
  return `
    <div class="chart-box">
      ${svg}
      <div class="chart-axis" aria-hidden="true">
        <span>${formatY(max)}</span>
        <span>${formatY(mid)}</span>
        <span>${formatY(min)}</span>
      </div>
      <div class="chart-foot" aria-hidden="true"><span>${n} odczytów temu</span><span>teraz</span></div>
    </div>`;
}

export function ringStyle(pct, color) {
  const p = Math.max(0, Math.min(100, pct));
  return `conic-gradient(${color} ${p * 3.6}deg, rgba(18,39,30,0.08) 0deg)`;
}
