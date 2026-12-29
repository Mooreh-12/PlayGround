import {
  geoOrthographic, geoPath, geoGraticule10, geoDistance, geoInterpolate,
} from 'd3-geo';
import { feature } from 'topojson-client';
import world110 from 'world-atlas/countries-110m.json';
import world50 from 'world-atlas/countries-50m.json';
import {
  icon, flagHtml, escapeHtml, conflictStartPhrase, conflictCountLabel,
  conflictBadgeLabel, plural, prefersReducedMotion,
} from './utils.js';
import {
  RISK_LEVELS, RISK_CONTEXT, RISK_NEUTRAL, buildRiskIndex, riskFill,
} from './risk.js';

const DEG = Math.PI / 180;
const MIN_ZOOM = 0.82;
const MAX_ZOOM = 4.2;
const HOME_ROTATION = [-19, -52];

export const RELIGION_COLORS = {
  christianity: '#4f9fbd',
  islam: '#45b48b',
  hinduism: '#e29a54',
  buddhism: '#e2bf5a',
  judaism: '#8e9bea',
  folk: '#cc7c6f',
  sikhism: '#eda94f',
  none: '#6d8084',
  unknown: '#4d5e62',
  other: '#a087df',
};

export const CONFLICT_FILL = {
  major: '#984538',
  minor: '#8b643f',
  low: '#77713e',
};

const POLITICAL_FILL = '#2c5d62';
const POLITICAL_HOVER = '#3a7076';
const UNLISTED_FILL = '#142f34';
const CONFLICT_NEUTRAL = '#1b3d42';
const SELECTED_FILL = '#ffb25c';

const INTENSITY_RANK = { major: 0, minor: 1, low: 2 };
const INTENSITY_PL = { major: 'Wysoka intensywność', minor: 'Średnia intensywność', low: 'Niska intensywność' };

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

export class AtlasWarGlobe {
  constructor({ stageEl, wrapEl, svgEl, tooltipEl, countries, conflicts, riskZones = [], onCountrySelect, onConflictSelect, onRiskSelect, onAutoRotateChange, onViewChange, onZoomChange }) {
    this.stageEl = stageEl;
    this.wrapEl = wrapEl;
    this.svgEl = svgEl;
    this.tooltipEl = tooltipEl;
    this.countries = countries;
    this.conflicts = conflicts;
    this.riskZones = riskZones;
    this.byCode = new Map(countries.map((c) => [c.cca3, c]));
    this.conflictById = new Map(conflicts.map((c) => [c.id, c]));
    this.riskIndex = buildRiskIndex(riskZones);
    this.riskById = new Map(riskZones.map((z) => [z.id, z]));
    this.cb = { onCountrySelect, onConflictSelect, onRiskSelect, onAutoRotateChange, onViewChange, onZoomChange };

    this.mode = 'religion';
    this.selectedCode = 'POL';
    this.activeConflictId = null;
    this.activeRiskId = null;
    this.rotation = [...HOME_ROTATION];
    this.zoom = 1;
    this.zoomTarget = 1;
    this.width = 0;
    this.height = 0;
    this.R = 280;
    this.cx = 0;
    this.cy = 0;
    this.dragging = false;
    this.drag = null;
    this.pinch = null;
    this.pointers = new Map();
    this.hoverInfo = null;
    this.anim = null;
    this.zoomAnim = null;
    this.autoRotate = false;
    this.autoRaf = null;
    this.autoLast = 0;
    this.renderRaf = 0;
    this.destroyed = false;

    // Mapa identyfikatorów atlasu (ccn3) na kody ISO alpha-3.
    this.ccn3ToCode = new Map();
    for (const c of countries) {
      if (/^\d+$/.test(c.ccn3)) this.ccn3ToCode.set(String(Number(c.ccn3)), c.cca3);
    }

    this._buildFeatures();
    this._buildShell();
    this._buildGeometry();
    this._bindEvents();

    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(this.wrapEl);
    this.resize();
  }

  _buildFeatures() {
    const codeFor = (f) => {
      let code = null;
      if (f.id != null) code = this.ccn3ToCode.get(String(Number(f.id))) || null;
      if (!code && f.properties?.name === 'Kosovo') code = 'XK';
      if (code && !this.byCode.has(code)) code = null;
      return code;
    };

    // Szybka baza: uproszczona geometria 1:110 m (kilkanaście razy mniej punktów niż 1:50 m).
    const base = feature(world110, world110.objects.countries);
    this.features = base.features.map((f) => ({
      type: 'Feature',
      properties: { code: codeFor(f), atlasName: f.properties?.name || '' },
      geometry: f.geometry,
    }));
    this.selectableFeatures = this.features.filter((f) => f.properties.code);
    this.selectableByCode = new Map();
    for (const f of this.selectableFeatures) {
      const list = this.selectableByCode.get(f.properties.code) || [];
      list.push(f);
      this.selectableByCode.set(f.properties.code, list);
    }

    // Państwa, których nie ma w bazie 1:110 m – na globusie dostają klikalny punkt.
    this.missingCodes = new Set(
      this.countries.map((c) => c.cca3).filter((code) => !this.selectableByCode.has(code)),
    );

    // Szczegółowa geometria 1:50 m tylko dla aktualnie wybranego kraju.
    this.detailByCode = new Map();
    const detailed = feature(world50, world50.objects.countries);
    for (const f of detailed.features) {
      const code = codeFor(f);
      if (!code) continue;
      const list = this.detailByCode.get(code) || [];
      list.push(f.geometry);
      this.detailByCode.set(code, list);
    }
  }

  _buildShell() {
    this.svgEl.setAttribute('role', 'img');
    this.svgEl.setAttribute('aria-label', 'Interaktywny globus świata. Przeciągnij, aby obrócić, użyj kółka myszy lub przycisków, aby przybliżyć.');
    this.svgEl.innerHTML = `
      <defs>
        <radialGradient id="oceanGrad" cx="32%" cy="26%" r="86%">
          <stop offset="0%" stop-color="#23555b"/>
          <stop offset="34%" stop-color="#143b41"/>
          <stop offset="70%" stop-color="#0b272c"/>
          <stop offset="100%" stop-color="#06171b"/>
        </radialGradient>
        <radialGradient id="shadeGrad" cx="36%" cy="30%" r="78%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.10"/>
          <stop offset="38%" stop-color="#ffffff" stop-opacity="0"/>
          <stop offset="72%" stop-color="#02090b" stop-opacity="0.18"/>
          <stop offset="100%" stop-color="#010607" stop-opacity="0.72"/>
        </radialGradient>
        <radialGradient id="rimGrad" cx="50%" cy="50%" r="50%">
          <stop offset="88%" stop-color="#8fe6d7" stop-opacity="0"/>
          <stop offset="96%" stop-color="#8fe6d7" stop-opacity="0.23"/>
          <stop offset="100%" stop-color="#c4fff4" stop-opacity="0.42"/>
        </radialGradient>
        <pattern id="oceanDots" width="11" height="11" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="0.65" fill="#b9f1e6" fill-opacity="0.14"/>
        </pattern>
        <filter id="atmoBlur" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="13"/>
        </filter>
        <filter id="markerGlow" x="-120%" y="-120%" width="340%" height="340%">
          <feGaussianBlur stdDeviation="3.4" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id="calloutShadow" x="-30%" y="-40%" width="160%" height="190%">
          <feDropShadow dx="0" dy="5" stdDeviation="5" flood-color="#020a0c" flood-opacity="0.55"/>
        </filter>
        <filter id="selectedGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="0" stdDeviation="4" flood-color="#ffb25c" flood-opacity="0.4"/>
        </filter>
      </defs>
      <g class="globe-root">
        <circle class="atmosphere" fill="none" stroke="#58c7b9" stroke-opacity="0.24" stroke-width="30" filter="url(#atmoBlur)"/>
        <g class="globe-viewport">
          <circle class="ocean" fill="url(#oceanGrad)"/>
          <circle class="ocean-dots" fill="url(#oceanDots)"/>
          <path class="graticule-path" fill="none"/>
          <g class="countries"></g>
          <g class="country-details" pointer-events="none"></g>
          <circle class="ocean-shade" fill="url(#shadeGrad)" pointer-events="none"/>
          <circle class="ocean-rim" fill="url(#rimGrad)" pointer-events="none"/>
        </g>
        <circle class="limb" fill="none" stroke="rgba(188,248,236,0.5)" stroke-width="1.1" pointer-events="none"/>
        <g class="microstates"></g>
        <g class="markers"></g>
        <g class="risk-markers"></g>
        <g class="user-location" pointer-events="none" style="display:none">
          <circle class="user-pulse" r="11"/>
          <circle class="user-ring" r="6"/>
          <circle class="user-dot" r="2.8"/>
        </g>
        <g class="callout-layer" pointer-events="none"></g>
      </g>
    `;
    this.svg = this.svgEl;
    this.atmosphereEl = this.svg.querySelector('.atmosphere');
    this.oceanEl = this.svg.querySelector('.ocean');
    this.oceanDotsEl = this.svg.querySelector('.ocean-dots');
    this.graticuleEl = this.svg.querySelector('.graticule-path');
    this.countriesGroup = this.svg.querySelector('.countries');
    this.detailGroup = this.svg.querySelector('.country-details');
    this.shadeEl = this.svg.querySelector('.ocean-shade');
    this.rimEl = this.svg.querySelector('.ocean-rim');
    this.limbEl = this.svg.querySelector('.limb');
    this.microGroup = this.svg.querySelector('.microstates');
    this.markersGroup = this.svg.querySelector('.markers');
    this.riskMarkersGroup = this.svg.querySelector('.risk-markers');
    this.userLocationGroup = this.svg.querySelector('.user-location');
    this.calloutLayer = this.svg.querySelector('.callout-layer');

    // Globus + siatka kartograficzna
    this.projection = geoOrthographic().clipAngle(90).precision(0.6);
    this.path = geoPath(this.projection);
    this.detailPath = geoPath(this.projection);
    this.detailPath.digits(1);
    this.graticule = geoGraticule10();
  }

  _buildGeometry() {
    // Kraje
    const frag = document.createDocumentFragment();
    this.countryEls = [];
    this.elsByCode = new Map();
    for (const f of this.features) {
      const el = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      const code = f.properties.code;
      el.setAttribute('class', `country${code ? '' : ' country--none'}`);
      el.dataset.featureIndex = String(this.countryEls.length);
      if (code) {
        el.dataset.code = code;
        const list = this.elsByCode.get(code) || [];
        list.push(el);
        this.elsByCode.set(code, list);
      }
      frag.appendChild(el);
      this.countryEls.push({ el, feature: f });
    }
    this.countriesGroup.appendChild(frag);

    // Warstwa detaliczna wybranego kraju (geometria 1:50 m), ukryta do czasu wyboru.
    this.detailElsByCode = new Map();
    this.shownDetailCode = null;
    for (const [code, geometries] of this.detailByCode) {
      const list = geometries.map((geometry) => {
        const el = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        el.setAttribute('class', 'country-detail');
        el.setAttribute('fill', SELECTED_FILL);
        el.style.display = 'none';
        this.detailGroup.appendChild(el);
        return { el, geometry };
      });
      this.detailElsByCode.set(code, list);
    }

    // Mikropaństwa – osobne punkty, bo ich terytorium jest zbyt małe na globusie.
    this.microCountries = this.countries.filter((c) => c.area < 3500 || this.missingCodes.has(c.cca3));
    this.microGroup.innerHTML = this.microCountries
      .map((c) => `
        <g class="micro" data-micro="${c.cca3}">
          <circle class="micro-hit" r="7" fill="transparent" data-code="${c.cca3}"/>
          <circle class="micro-dot" r="2.25" pointer-events="none"/>
        </g>`)
      .join('');
    this.microEls = new Map();
    for (const g of this.microGroup.querySelectorAll('.micro')) {
      const code = g.dataset.micro;
      this.microEls.set(code, { group: g, dot: g.querySelector('.micro-dot'), country: this.byCode.get(code) });
    }

    // Znaczniki konfliktów – sortowane od najniższej wagi, by wojny były na wierzchu.
    const sortedMarkers = [...this.conflicts].sort((a, b) => INTENSITY_RANK[b.intensity] - INTENSITY_RANK[a.intensity]);
    this.markersGroup.innerHTML = sortedMarkers
      .map((c) => {
        const r = c.intensity === 'major' ? 4.3 : c.intensity === 'minor' ? 3.5 : 2.9;
        return `
          <g class="marker marker--${c.intensity}" data-marker="${c.id}" style="--mc:${c.intensity === 'major' ? '#ff6b57' : c.intensity === 'minor' ? '#ff9a62' : '#ffc46b'}">
            <circle class="marker-pulse" r="${r}" pointer-events="none"/>
            <circle class="marker-dot" r="${r}" pointer-events="none"/>
            <circle class="marker-hit" r="13" fill="transparent" data-conflict="${c.id}"/>
          </g>`;
      })
      .join('');
    this.markerEls = new Map();
    for (const g of this.markersGroup.querySelectorAll('.marker')) {
      this.markerEls.set(g.dataset.marker, { group: g, conflict: this.conflictById.get(g.dataset.marker) });
    }

    // Znaczniki stref ryzyka – widoczne w trybie „Zagrożenia”.
    const sortedRisk = [...this.riskZones].sort((a, b) => (
      (RISK_LEVELS[b.level]?.rank ?? 9) - (RISK_LEVELS[a.level]?.rank ?? 9)
      || (a.score || 0) - (b.score || 0)
    ));
    this.riskMarkersGroup.innerHTML = sortedRisk
      .map((z) => {
        const level = RISK_LEVELS[z.level] || RISK_LEVELS.watch;
        const r = z.level === 'high' ? 5.4 : z.level === 'elevated' ? 4.5 : 3.7;
        return `
          <g class="risk-marker risk-marker--${z.level}" data-risk-marker="${z.id}" style="--rc:${level.color}">
            <circle class="risk-pulse" r="${r + 1}" pointer-events="none"/>
            <path class="risk-dot" d="M0,${-r} L${r},0 L0,${r} L${-r},0 Z" pointer-events="none"/>
            <circle class="risk-hit" r="15" fill="transparent" data-risk="${z.id}"/>
          </g>`;
      })
      .join('');
    this.riskMarkerEls = new Map();
    for (const g of this.riskMarkersGroup.querySelectorAll('.risk-marker')) {
      this.riskMarkerEls.set(g.dataset.riskMarker, { group: g, zone: this.riskById.get(g.dataset.riskMarker) });
    }
    this.riskMarkersGroup.style.display = 'none';

    // Etykieta wybranego kraju
    this.calloutLayer.innerHTML = `
      <g class="callout" style="display:none">
        <line class="callout-line"/>
        <circle class="callout-pin" r="3.3"/>
        <circle class="callout-pin-inner" r="1.35"/>
        <rect class="callout-bg" rx="8" height="27" filter="url(#calloutShadow)"/>
        <circle class="callout-dot" r="2.4"/>
        <text class="callout-text" x="0" y="0"></text>
      </g>`;
    this.calloutEl = this.calloutLayer.querySelector('.callout');
    this.calloutLine = this.calloutEl.querySelector('.callout-line');
    this.calloutPin = this.calloutEl.querySelector('.callout-pin');
    this.calloutPinInner = this.calloutEl.querySelector('.callout-pin-inner');
    this.calloutBg = this.calloutEl.querySelector('.callout-bg');
    this.calloutDot = this.calloutEl.querySelector('.callout-dot');
    this.calloutText = this.calloutEl.querySelector('.callout-text');
  }

  _bindEvents() {
    this._onPointerDown = (e) => this.onPointerDown(e);
    this._onPointerMove = (e) => this.onPointerMove(e);
    this._onPointerUp = (e) => this.onPointerUp(e);
    this._onPointerLeave = () => { if (this.pointers.size === 0) this.clearHover(); };
    this._onWheel = (e) => this.onWheel(e);
    this._onKeyDown = (e) => this.onKeyDown(e);
    this.svg.addEventListener('pointerdown', this._onPointerDown);
    this.svg.addEventListener('pointermove', this._onPointerMove);
    this.svg.addEventListener('pointerup', this._onPointerUp);
    this.svg.addEventListener('pointercancel', this._onPointerUp);
    this.svg.addEventListener('pointerleave', this._onPointerLeave);
    this.wrapEl.addEventListener('wheel', this._onWheel, { passive: false });
    this.svg.addEventListener('keydown', this._onKeyDown);
  }

  resize() {
    const rect = this.wrapEl.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width));
    const h = Math.max(1, Math.round(rect.height));
    if (w === this.width && h === this.height) return;
    this.width = w;
    this.height = h;
    this.svgEl.setAttribute('viewBox', `0 0 ${w} ${h}`);
    this.svgEl.setAttribute('width', w);
    this.svgEl.setAttribute('height', h);
    this.R = Math.min(w * 0.445, h * 0.405, 430);
    this.cx = w / 2;
    this.cy = h / 2 + 2;
    this.render(true);
  }

  setMode(mode) {
    this.mode = mode;
    const riskMode = mode === 'risk';
    this.markersGroup.style.display = riskMode ? 'none' : '';
    this.riskMarkersGroup.style.display = riskMode ? '' : 'none';
    this.updateFills();
    this.render();
  }

  setSelected(code, { moveToTop = true } = {}) {
    this.selectedCode = code;
    if (moveToTop) this._raiseSelected();
    this._syncDetail();
    this.updateFills();
    this.render();
  }

  _syncDetail() {
    const code = this.selectedCode;
    if (this.shownDetailCode === code) return;
    const prev = this.detailElsByCode.get(this.shownDetailCode);
    if (prev) for (const { el } of prev) el.style.display = 'none';
    const next = this.detailElsByCode.get(code);
    if (next) for (const { el } of next) el.style.display = '';
    this.shownDetailCode = code;
  }

  setActiveConflict(id) {
    this.activeConflictId = id;
    for (const [markerId, m] of this.markerEls) {
      m.group.classList.toggle('is-active', markerId === id);
    }
  }

  setActiveRisk(id) {
    this.activeRiskId = id;
    for (const [markerId, m] of this.riskMarkerEls) {
      m.group.classList.toggle('is-active', markerId === id);
    }
  }

  /** Znacznik lokalizacji użytkownika na globusie. */
  setUserLocation(lng, lat) {
    if (!Number.isFinite(lng) || !Number.isFinite(lat)) return;
    this.userLocation = [lng, lat];
    this.userLocationGroup.style.display = '';
    this.render();
  }

  _raiseSelected() {
    const els = this.elsByCode.get(this.selectedCode);
    if (!els) return;
    for (const el of els) this.countriesGroup.appendChild(el);
  }

  colorFor(code) {
    if (!code) return UNLISTED_FILL;
    const c = this.byCode.get(code);
    if (!c) return UNLISTED_FILL;
    if (code === this.selectedCode) return SELECTED_FILL;
    if (this.mode === 'religion') {
      return RELIGION_COLORS[c.religion.dominant] || RELIGION_COLORS.other;
    }
    if (this.mode === 'political') return POLITICAL_FILL;
    if (this.mode === 'risk') {
      const risk = this.riskIndex.byCountry.get(code);
      return risk ? riskFill(risk.level) : RISK_NEUTRAL;
    }
    if (c.conflicts.length) {
      let best = 'low';
      for (const id of c.conflicts) {
        const conf = this.conflictById.get(id);
        if (conf && INTENSITY_RANK[conf.intensity] < INTENSITY_RANK[best]) best = conf.intensity;
      }
      return CONFLICT_FILL[best];
    }
    return CONFLICT_NEUTRAL;
  }

  updateFills() {
    for (const { el, feature } of this.countryEls) {
      const code = feature.properties.code;
      const selected = !!code && code === this.selectedCode;
      el.setAttribute('fill', this.colorFor(code));
      el.classList.toggle('is-selected', selected);
    }
    for (const [code, micro] of this.microEls) {
      const selected = code === this.selectedCode;
      micro.dot.classList.toggle('is-selected', selected);
      micro.dot.setAttribute('r', selected ? '3.5' : '2.25');
    }
    for (const [id, m] of this.markerEls) {
      m.group.classList.toggle('is-active', id === this.activeConflictId);
    }
    for (const [id, m] of this.riskMarkerEls) {
      m.group.classList.toggle('is-active', id === this.activeRiskId);
    }
  }

  isVisible(lngLat, margin = 0.035) {
    const center = [-this.rotation[0], -this.rotation[1]];
    return geoDistance(lngLat, center) <= Math.PI / 2 - margin;
  }

  scheduleRender() {
    if (this.destroyed || this.renderRaf) return;
    this.renderRaf = requestAnimationFrame(() => {
      this.renderRaf = 0;
      this.render();
    });
  }

  _canShowDetail() {
    return !this.dragging && !this.autoRotate && !this.anim && !this.zoomAnim && this.pointers.size < 2;
  }

  render(force = false) {
    if (this.destroyed || !this.width) return;
    const Rz = this.R * this.zoom;
    this.projection
      .scale(Rz)
      .translate([this.cx, this.cy])
      .rotate(this.rotation);
    // Przy oddaleniu wystarczy zaokrąglenie do pełnych pikseli (mniej pracy i mniejszy DOM).
    this.path.digits(this.zoom >= 1.8 ? 1 : 0);

    // Sfera
    for (const el of [this.oceanEl, this.oceanDotsEl, this.shadeEl, this.rimEl]) {
      el.setAttribute('cx', this.cx);
      el.setAttribute('cy', this.cy);
      el.setAttribute('r', Rz);
    }
    this.limbEl.setAttribute('cx', this.cx);
    this.limbEl.setAttribute('cy', this.cy);
    this.limbEl.setAttribute('r', Rz + 0.6);
    this.atmosphereEl.setAttribute('cx', this.cx);
    this.atmosphereEl.setAttribute('cy', this.cy);
    this.atmosphereEl.setAttribute('r', Rz + 9);
    this.atmosphereEl.setAttribute('stroke-width', String(clamp(Rz * 0.075, 16, 34)));

    // Siatka
    this.graticuleEl.setAttribute('d', this.path(this.graticule) || '');

    // Kraje (szybka baza 1:110 m)
    for (const { el, feature } of this.countryEls) {
      el.setAttribute('d', this.path(feature) || '');
    }

    // Wybrany kraj w wysokiej rozdzielczości (1:50 m) – tylko gdy widok jest nieruchomy,
    // żeby duże kraje (Rosja, Kanada, USA) nie spowalniały przeciągania i obrotu.
    const showDetail = this._canShowDetail();
    const detailDisplay = showDetail ? '' : 'none';
    if (this.detailGroup.style.display !== detailDisplay) {
      this.detailGroup.style.display = detailDisplay;
    }
    if (showDetail) {
      const detail = this.detailElsByCode.get(this.selectedCode);
      if (detail) {
        for (const { el, geometry } of detail) {
          el.setAttribute('d', this.detailPath(geometry) || '');
        }
      }
    }

    // Mikropaństwa
    for (const [code, micro] of this.microEls) {
      const c = micro.country;
      const p = this.projection(c.lngLat);
      const visible = !!p && this.isVisible(c.lngLat, 0.045);
      micro.group.style.display = visible ? '' : 'none';
      if (visible) micro.group.setAttribute('transform', `translate(${p[0].toFixed(2)},${p[1].toFixed(2)})`);
    }

    // Znaczniki konfliktów
    for (const [id, m] of this.markerEls) {
      const p = this.projection(m.conflict.marker);
      const visible = !!p && this.isVisible(m.conflict.marker, 0.04);
      m.group.style.display = visible ? '' : 'none';
      if (visible) m.group.setAttribute('transform', `translate(${p[0].toFixed(2)},${p[1].toFixed(2)})`);
    }

    // Znaczniki stref ryzyka
    for (const [id, m] of this.riskMarkerEls) {
      const p = this.projection(m.zone.marker);
      const visible = !!p && this.isVisible(m.zone.marker, 0.04);
      m.group.style.display = visible ? '' : 'none';
      if (visible) m.group.setAttribute('transform', `translate(${p[0].toFixed(2)},${p[1].toFixed(2)})`);
    }

    // Lokalizacja użytkownika
    if (this.userLocation) {
      const p = this.projection(this.userLocation);
      const visible = !!p && this.isVisible(this.userLocation, 0.02);
      this.userLocationGroup.style.display = visible ? '' : 'none';
      if (visible) this.userLocationGroup.setAttribute('transform', `translate(${p[0].toFixed(2)},${p[1].toFixed(2)})`);
    } else {
      this.userLocationGroup.style.display = 'none';
    }

    // Etykieta wybranego kraju
    this._renderCallout();

    // Informacja o widoku
    let lng = ((-this.rotation[0] + 180) % 360 + 360) % 360 - 180;
    const lat = -this.rotation[1];
    this.cb.onViewChange?.({ lng, lat, zoom: this.zoom });
    if (force) this.cb.onZoomChange?.(this.zoom);
  }

  _renderCallout() {
    const c = this.byCode.get(this.selectedCode);
    if (!c) {
      this.calloutEl.style.display = 'none';
      return;
    }
    const p = this.projection(c.lngLat);
    const visible = !!p && this.isVisible(c.lngLat, 0.05);
    if (!visible) {
      this.calloutEl.style.display = 'none';
      return;
    }
    this.calloutEl.style.display = '';
    const fullName = c.name;
    const label = (fullName.length > 25 ? `${fullName.slice(0, 24).trimEnd()}…` : fullName).toUpperCase();
    this.calloutText.textContent = label;
    const textWidth = label.length * 6.35;
    const w = textWidth + 38;
    const h = 27;
    const x = p[0];
    const y = p[1];
    let left = x + 17;
    let top = y - 42;
    let flip = false;
    let below = false;
    if (left + w > this.width - 10) {
      left = x - 17 - w;
      flip = true;
    }
    if (top < 66) {
      top = y + 18;
      below = true;
    }
    const attachX = flip ? left + w : left;
    const attachY = below ? top : top + h;
    const endX = clamp(attachX, 8, this.width - 8);
    this.calloutLine.setAttribute('x1', x.toFixed(1));
    this.calloutLine.setAttribute('y1', y.toFixed(1));
    this.calloutLine.setAttribute('x2', endX.toFixed(1));
    this.calloutLine.setAttribute('y2', attachY.toFixed(1));
    this.calloutPin.setAttribute('cx', x.toFixed(1));
    this.calloutPin.setAttribute('cy', y.toFixed(1));
    this.calloutPinInner.setAttribute('cx', x.toFixed(1));
    this.calloutPinInner.setAttribute('cy', y.toFixed(1));
    this.calloutBg.setAttribute('x', left.toFixed(1));
    this.calloutBg.setAttribute('y', top.toFixed(1));
    this.calloutBg.setAttribute('width', w.toFixed(1));
    this.calloutBg.setAttribute('height', h);
    this.calloutDot.setAttribute('cx', (left + 13).toFixed(1));
    this.calloutDot.setAttribute('cy', (top + 13.5).toFixed(1));
    this.calloutText.setAttribute('x', (left + 22).toFixed(1));
    this.calloutText.setAttribute('y', (top + 17).toFixed(1));
  }

  // ------------------------------------------------ Interakcje

  infoFromTarget(target) {
    if (!target || typeof target.closest !== 'function') return null;
    const riskEl = target.closest('[data-risk]');
    if (riskEl) return { kind: 'risk', id: riskEl.dataset.risk };
    const conflictEl = target.closest('[data-conflict]');
    if (conflictEl) return { kind: 'conflict', id: conflictEl.dataset.conflict };
    const countryEl = target.closest('[data-code]');
    if (countryEl) return { kind: 'country', code: countryEl.dataset.code };
    return null;
  }

  onPointerDown(e) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    this.svg.focus({ preventScroll: true });
    try { this.svg.setPointerCapture(e.pointerId); } catch { /* ignore */ }
    this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    this.hideTooltip();

    if (this.pointers.size === 1) {
      this.pinch = null;
      this.drag = {
        startX: e.clientX,
        startY: e.clientY,
        lastX: e.clientX,
        lastY: e.clientY,
        moved: 0,
        targetInfo: this.infoFromTarget(e.target),
        startTime: performance.now(),
        wasAnimating: !!this.anim || !!this.zoomAnim,
      };
      this.stopAnim();
      this.stopZoomAnim();
    } else if (this.pointers.size === 2) {
      this.drag = null;
      const pts = [...this.pointers.values()];
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1;
      this.pinch = { startDist: dist, startZoom: this.zoom };
      this.pauseAutoRotate();
      this.setDragging(false);
    }
  }

  onPointerMove(e) {
    if (!this.pointers.has(e.pointerId)) {
      this.handleHover(e);
      return;
    }
    this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (this.pointers.size === 2 && this.pinch) {
      const pts = [...this.pointers.values()];
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      this.zoom = clamp(this.pinch.startZoom * (dist / this.pinch.startDist), MIN_ZOOM, MAX_ZOOM);
      this.zoomTarget = this.zoom;
      this.clearHover();
      this.scheduleRender();
      this.cb.onZoomChange?.(this.zoom);
      return;
    }

    if (!this.drag) return;
    const dx = e.clientX - this.drag.lastX;
    const dy = e.clientY - this.drag.lastY;
    this.drag.lastX = e.clientX;
    this.drag.lastY = e.clientY;
    this.drag.moved = Math.max(this.drag.moved, Math.hypot(e.clientX - this.drag.startX, e.clientY - this.drag.startY));

    if (this.drag.moved > 4) {
      if (!this.dragging) {
        this.setDragging(true);
        this.clearHover();
        this.pauseAutoRotate();
        this.wrapEl.classList.add('is-dragging');
      }
      const k = 64 / (this.R * this.zoom);
      this.rotation = [
        this.rotation[0] + dx * k,
        clamp(this.rotation[1] + dy * k, -88, 88),
      ];
      this.scheduleRender();
    }
  }

  onPointerUp(e) {
    if (!this.pointers.has(e.pointerId)) return;
    this.pointers.delete(e.pointerId);
    try { this.svg.releasePointerCapture(e.pointerId); } catch { /* ignore */ }

    if (this.pinch) {
      if (this.pointers.size < 2) {
        this.pinch = null;
        this.drag = null;
        this.setDragging(false);
        this.cb.onZoomChange?.(this.zoom);
        this.scheduleRender();
      }
      return;
    }

    const drag = this.drag;
    if (!drag) return;
    if (this.pointers.size > 0) return;
    this.drag = null;
    this.setDragging(false);
    this.wrapEl.classList.remove('is-dragging');

    const isTap = drag.moved <= 5 && e.type !== 'pointercancel' && performance.now() - drag.startTime < 700;
    if (isTap) {
      const info = drag.targetInfo || this.infoFromTarget(e.target);
      if (info) {
        if (info.kind === 'risk') this.cb.onRiskSelect?.(info.id);
        else if (info.kind === 'conflict') this.cb.onConflictSelect?.(info.id);
        else if (info.kind === 'country') this.cb.onCountrySelect?.(info.code);
      }
    }
  }

  setDragging(v) {
    if (this.dragging === v) return;
    this.dragging = v;
    this.wrapEl.classList.toggle('is-grabbing', v);
    // Po puszczeniu wskaźnika dorysuj szczegółową geometrię wybranego kraju.
    if (!v) this.scheduleRender();
  }

  handleHover(e) {
    if (this.dragging || this.pinch) return;
    const info = this.infoFromTarget(e.target);
    if (!info) {
      this.clearHover();
      return;
    }
    const key = info.kind === 'country' ? `c:${info.code}` : `${info.kind === 'risk' ? 'r' : 'k'}:${info.id}`;
    if (this.hoverInfo?.key === key) {
      this.positionTooltip(e);
      return;
    }
    this.hoverInfo = { ...info, key };
    this.wrapEl.classList.add('is-pointer');
    this.tooltipEl.innerHTML = this.tooltipHtml(info);
    this.tooltipEl.classList.add('is-visible');
    this.positionTooltip(e);
  }

  clearHover() {
    if (!this.hoverInfo) return;
    this.hoverInfo = null;
    this.wrapEl.classList.remove('is-pointer');
    this.hideTooltip();
  }

  hideTooltip() {
    this.tooltipEl.classList.remove('is-visible');
  }

  positionTooltip(e) {
    const wrapRect = this.wrapEl.getBoundingClientRect();
    const x = e.clientX - wrapRect.left;
    const y = e.clientY - wrapRect.top;
    const tw = this.tooltipEl.offsetWidth || 240;
    const th = this.tooltipEl.offsetHeight || 80;
    let left = x + 18;
    if (left + tw > wrapRect.width - 8) left = x - tw - 18;
    left = clamp(left, 8, Math.max(8, wrapRect.width - tw - 8));
    let top = y - th - 16;
    if (top < 8) top = y + 22;
    top = clamp(top, 8, Math.max(8, wrapRect.height - th - 8));
    this.tooltipEl.style.left = `${left}px`;
    this.tooltipEl.style.top = `${top}px`;
  }

  tooltipHtml(info) {
    if (info.kind === 'risk') {
      const z = this.riskById.get(info.id);
      if (!z) return '';
      const level = RISK_LEVELS[z.level] || RISK_LEVELS.watch;
      const primary = this.byCode.get(z.primary);
      return `
        <div class="tt-head">
          <span class="tt-flag">${flagHtml(primary?.cca2 || 'un')}</span>
          <span class="tt-kicker">${escapeHtml(RISK_CONTEXT[z.context] || 'Strefa ryzyka')}</span>
          <span class="tt-intensity risk-badge risk-badge--${z.level}"><i></i>${escapeHtml(level.short)}</span>
        </div>
        <div class="tt-title">${escapeHtml(z.name)}</div>
        <div class="tt-meta">${escapeHtml(primary?.name || '')} · ocena ${z.score}/100</div>
        <div class="tt-hint">Kliknij, aby otworzyć strefę ryzyka ${icon('arrowUpRight', 12)}</div>`;
    }
    if (info.kind === 'conflict') {
      const c = this.conflictById.get(info.id);
      if (!c) return '';
      const primary = this.byCode.get(c.primary);
      const intensity = { major: 'Wysoka intensywność', minor: 'Średnia intensywność', low: 'Niska intensywność' }[c.intensity];
      return `
        <div class="tt-head">
          <span class="tt-flag">${flagHtml(primary.cca2)}</span>
          <span class="tt-kicker">${escapeHtml(primary.name)}</span>
          <span class="tt-intensity tt-intensity--${c.intensity}"><i></i>${intensity}</span>
        </div>
        <div class="tt-title">${escapeHtml(c.title)}</div>
        <div class="tt-meta">${escapeHtml(conflictStartPhrase(c))} · ${escapeHtml(primary.name)}</div>
        <div class="tt-hint">Kliknij, aby otworzyć konflikt ${icon('arrowUpRight', 12)}</div>`;
    }
    const c = this.byCode.get(info.code);
    if (!c) return '';
    let meta = '';
    if (this.mode === 'religion') {
      const top = c.religion.segments[0];
      meta = `Dominująca religia: ${top.label} (${String(top.value).replace('.', ',')}%)`;
    } else if (this.mode === 'political') {
      meta = `Stolica: ${c.capital}`;
    } else if (this.mode === 'risk') {
      const r = this.riskIndex.byCountry.get(c.cca3);
      meta = r
        ? `${RISK_LEVELS[r.level].full} (${r.score}/100) · ${plural(r.zones.length, 'strefa', 'strefy', 'stref')} ryzyka`
        : 'Poza oceną ryzyka w tym zestawieniu';
    } else {
      meta = c.conflicts.length ? conflictBadgeLabel(c.conflicts.length) : 'Brak aktywnych konfliktów';
    }
    return `
      <div class="tt-head">
        <span class="tt-flag">${flagHtml(c.cca2)}</span>
        <span class="tt-kicker">${escapeHtml(c.subregionPl)}</span>
      </div>
      <div class="tt-title">${escapeHtml(c.name)}</div>
      <div class="tt-meta">${escapeHtml(meta)}</div>
      <div class="tt-hint">Kliknij, aby wybrać kraj ${icon('arrowUpRight', 12)}</div>`;
  }

  onWheel(e) {
    e.preventDefault();
    const delta = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY;
    const factor = Math.exp(-delta * (e.ctrlKey ? 0.01 : 0.00125));
    const next = clamp(this.zoomTarget * factor, MIN_ZOOM, MAX_ZOOM);
    this.clearHover();
    this.pauseAutoRotate();
    this.flyZoom(next, 0.18);
  }

  onKeyDown(e) {
    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', '+', '=', '-', '_', '0'].includes(e.key)) {
      e.preventDefault();
      this.clearHover();
      this.pauseAutoRotate();
      const step = 8;
      if (e.key === 'ArrowLeft') this.rotation[0] -= step;
      else if (e.key === 'ArrowRight') this.rotation[0] += step;
      else if (e.key === 'ArrowUp') this.rotation[1] += step;
      else if (e.key === 'ArrowDown') this.rotation[1] -= step;
      else if (e.key === '+' || e.key === '=') { this.flyZoom(this.zoomTarget * 1.25, 0.2); return; }
      else if (e.key === '-' || e.key === '_') { this.flyZoom(this.zoomTarget / 1.25, 0.2); return; }
      else if (e.key === '0') { this.resetView(); return; }
      this.rotation[1] = clamp(this.rotation[1], -88, 88);
      this.stopAnim();
      this.stopZoomAnim();
      this.render();
    }
  }

  // ------------------------------------------------ Animacje

  stopAnim() {
    if (this.anim?.raf) cancelAnimationFrame(this.anim.raf);
    this.anim = null;
  }

  stopZoomAnim() {
    if (this.zoomAnim?.raf) cancelAnimationFrame(this.zoomAnim.raf);
    this.zoomAnim = null;
  }

  stopAllAnimations() {
    this.stopAnim();
    this.stopZoomAnim();
  }

  /** Płynny obrót (i opcjonalnie zoom) do punktu [lng, lat]. */
  flyTo(lngLat, { zoom = undefined, duration = 900 } = {}) {
    this.stopAllAnimations();
    this.setAutoRotate(false);
    const [lng, lat] = lngLat;
    const fromRot = [...this.rotation];
    let targetLambda = -lng;
    while (targetLambda - fromRot[0] > 180) targetLambda -= 360;
    while (targetLambda - fromRot[0] < -180) targetLambda += 360;
    const toRot = [targetLambda, clamp(-lat, -85, 85)];
    const fromZoom = this.zoom;
    const toZoom = clamp(zoom == null ? this.zoom : zoom, MIN_ZOOM, MAX_ZOOM);
    this.zoomTarget = toZoom;

    if (prefersReducedMotion() || duration <= 0) {
      this.rotation = toRot;
      this.zoom = toZoom;
      this.render();
      this.cb.onZoomChange?.(this.zoom);
      return;
    }

    const start = performance.now();
    const anim = { raf: 0, kind: 'fly' };
    const tick = (now) => {
      if (this.anim !== anim) return;
      const t = clamp((now - start) / duration, 0, 1);
      const e = easeInOutCubic(t);
      this.rotation = [
        fromRot[0] + (toRot[0] - fromRot[0]) * e,
        fromRot[1] + (toRot[1] - fromRot[1]) * e,
      ];
      this.zoom = fromZoom + (toZoom - fromZoom) * e;
      this.render();
      this.cb.onZoomChange?.(this.zoom);
      if (t < 1) anim.raf = requestAnimationFrame(tick);
      else {
        this.anim = null;
        this.rotation = toRot;
        this.zoom = toZoom;
        this.render();
      }
    };
    this.anim = anim;
    anim.raf = requestAnimationFrame(tick);
  }

  flyZoom(target, duration = 260) {
    this.stopZoomAnim();
    const to = clamp(target, MIN_ZOOM, MAX_ZOOM);
    const from = this.zoom;
    if (Math.abs(to - from) < 0.0005) return;
    this.zoomTarget = to;
    if (prefersReducedMotion() || duration <= 0) {
      this.zoom = to;
      this.render();
      this.cb.onZoomChange?.(this.zoom);
      return;
    }
    const start = performance.now();
    const anim = { raf: 0 };
    const tick = (now) => {
      if (this.zoomAnim !== anim) return;
      const t = clamp((now - start) / duration, 0, 1);
      this.zoom = from + (to - from) * easeOutCubic(t);
      this.render();
      this.cb.onZoomChange?.(this.zoom);
      if (t < 1) anim.raf = requestAnimationFrame(tick);
      else {
        this.zoomAnim = null;
        this.zoom = to;
        this.zoomTarget = to;
        this.render();
        this.cb.onZoomChange?.(this.zoom);
      }
    };
    this.zoomAnim = anim;
    anim.raf = requestAnimationFrame(tick);
  }

  zoomBy(delta) {
    this.pauseAutoRotate();
    this.flyZoom(this.zoomTarget + delta, 240);
  }

  resetView() {
    const c = this.byCode.get(this.selectedCode);
    this.flyTo(c ? c.lngLat : [-19, 52], { zoom: 1, duration: 800 });
  }

  focusOn(code, { zoom = undefined } = {}) {
    const c = this.byCode.get(code);
    if (!c) return;
    this.flyTo(c.lngLat, { zoom: zoom ?? Math.max(this.zoom, 1), duration: 900 });
  }

  focusConflict(conflict) {
    if (!conflict) return;
    this.flyTo(conflict.marker, { zoom: Math.max(this.zoom, 1.32), duration: 900 });
  }

  focusRisk(zone) {
    if (!zone) return;
    this.flyTo(zone.marker, { zoom: Math.max(this.zoom, 1.32), duration: 900 });
  }

  setAutoRotate(enabled) {
    if (enabled === this.autoRotate) return;
    this.autoRotate = enabled;
    if (enabled) {
      this.stopAllAnimations();
      this.autoLast = performance.now();
      let lastPaint = this.autoLast;
      const tick = (now) => {
        if (!this.autoRotate) return;
        // Obrót odświeżamy ~30 razy na sekundę – płynnie, a o połowę mniej pracy niż przy 60 fps.
        if (now - lastPaint >= 30) {
          const dt = Math.min(120, now - this.autoLast);
          this.autoLast = now;
          lastPaint = now;
          this.rotation[0] += 0.0024 * dt;
          this.render();
        }
        this.autoRaf = requestAnimationFrame(tick);
      };
      this.autoRaf = requestAnimationFrame(tick);
    } else {
      if (this.autoRaf) cancelAnimationFrame(this.autoRaf);
      this.autoRaf = null;
      this.scheduleRender();
    }
    this.cb.onAutoRotateChange?.(enabled);
  }

  pauseAutoRotate() {
    if (this.autoRotate) this.setAutoRotate(false);
  }

  destroy() {
    this.destroyed = true;
    this.setAutoRotate(false);
    this.stopAllAnimations();
    if (this.renderRaf) cancelAnimationFrame(this.renderRaf);
    this.renderRaf = 0;
    if (this.autoRaf) cancelAnimationFrame(this.autoRaf);
    this.resizeObserver?.disconnect();
    this.svg.removeEventListener('pointerdown', this._onPointerDown);
    this.svg.removeEventListener('pointermove', this._onPointerMove);
    this.svg.removeEventListener('pointerup', this._onPointerUp);
    this.svg.removeEventListener('pointercancel', this._onPointerUp);
    this.svg.removeEventListener('pointerleave', this._onPointerLeave);
    this.wrapEl.removeEventListener('wheel', this._onWheel);
    this.svg.removeEventListener('keydown', this._onKeyDown);
  }
}
