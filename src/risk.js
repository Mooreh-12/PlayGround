export const RISK_LEVELS = {
  high: {
    key: 'high',
    rank: 0,
    label: 'Wysokie',
    full: 'Wysokie zagrożenie',
    short: 'Wysokie',
    color: '#ff8a72',
    fill: '#9c4137',
    soft: 'rgba(255, 107, 87, 0.14)',
  },
  elevated: {
    key: 'elevated',
    rank: 1,
    label: 'Podwyższone',
    full: 'Podwyższone zagrożenie',
    short: 'Podwyższone',
    color: '#ffb05c',
    fill: '#8b6336',
    soft: 'rgba(255, 154, 98, 0.12)',
  },
  watch: {
    key: 'watch',
    rank: 2,
    label: 'Obserwowane',
    full: 'Do obserwacji',
    short: 'Obserwowane',
    color: '#ead27c',
    fill: '#6f6b3c',
    soft: 'rgba(215, 183, 106, 0.1)',
  },
};

export const RISK_LEVEL_ORDER = ['high', 'elevated', 'watch'];

export const RISK_CONTEXT = {
  outbreak: 'Ryzyko nowego konfliktu',
  escalation: 'Ryzyko eskalacji',
};

export const RISK_NEUTRAL = '#1b3d42';

export const riskFill = (level) => RISK_LEVELS[level]?.fill || RISK_NEUTRAL;

/** Indeks stref ryzyka: po identyfikatorze i po kraju (najwyższy poziom kraju). */
export function buildRiskIndex(zones) {
  const sorted = [...zones].sort((a, b) => (
    (RISK_LEVELS[a.level]?.rank ?? 9) - (RISK_LEVELS[b.level]?.rank ?? 9)
    || (b.score || 0) - (a.score || 0)
    || a.name.localeCompare(b.name, 'pl')
  ));
  const byId = new Map(sorted.map((z) => [z.id, z]));
  const byCountry = new Map();

  for (const zone of sorted) {
    const codes = new Set([zone.primary, ...(zone.countries || [])].filter(Boolean));
    for (const code of codes) {
      let entry = byCountry.get(code);
      if (!entry) {
        entry = { code, zones: [], level: zone.level, score: zone.score || 0, topZone: zone };
        byCountry.set(code, entry);
      }
      entry.zones.push(zone);
      const rank = RISK_LEVELS[zone.level]?.rank ?? 9;
      const entryRank = RISK_LEVELS[entry.level]?.rank ?? 9;
      if (rank < entryRank || (rank === entryRank && (zone.score || 0) > entry.score)) {
        entry.level = zone.level;
        entry.score = zone.score || 0;
        entry.topZone = zone;
      }
    }
  }

  return { zones: sorted, byId, byCountry };
}

/** Wszystkie strefy, w których kraj występuje (jako główny lub współwystępujący). */
export function zonesForCountry(riskIndex, code) {
  return riskIndex.byCountry.get(code)?.zones || [];
}

export function riskLevel(level) {
  return RISK_LEVELS[level] || RISK_LEVELS.watch;
}
