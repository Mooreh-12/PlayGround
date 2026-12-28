// Generator wektorowych ilustracji ryb (inline SVG, spójny styl w całej grze)
import { SPECIES_BY_ID } from './data.js';

function gear(sp) {
  const c = sp.colors;
  const eye = (x, y, r) => `
    <circle cx="${x}" cy="${y}" r="${r}" fill="#fffdf5"/>
    <circle cx="${x + r * 0.22}" cy="${y + r * 0.08}" r="${r * 0.56}" fill="#17242c"/>
    <circle cx="${x + r * 0.42}" cy="${y - r * 0.28}" r="${r * 0.2}" fill="#ffffff"/>`;
  const smile = (x, y, s = 1) => `<path d="M ${x} ${y} q ${5 * s} ${3.6 * s} ${9.5 * s} ${-2.4 * s}" fill="none" stroke="${c.accent}" stroke-width="${2.2 * s}" stroke-linecap="round" opacity=".85"/>`;
  const gill = (x, y1, y2, bend = -5) => `<path d="M ${x} ${y1} q ${bend} ${(y2 - y1) / 2} 0 ${y2 - y1}" fill="none" stroke="#0d2028" stroke-width="2" stroke-linecap="round" opacity=".28"/>`;

  switch (sp.shape) {
    case 'bass':
      return {
        back: `<path d="M 53 26 C 56 12 73 9 89 24 Z" fill="${c.fin}"/>
          <path d="M 60 59 C 64 70 77 71 82 59 Z" fill="${c.fin}" opacity=".85"/>
          <path d="M 34 42 C 24 31 13 22 5 20 C 10 31 10 53 5 64 C 13 62 24 53 34 42 Z" fill="${c.fin}"/>
          <path d="M 29 42 C 21 34 13 28 9 27 C 13 34 13 50 9 57 C 13 56 21 50 29 42 Z" fill="${c.fin2 || c.accent}" opacity=".45"/>`,
        body: `M 30 42 C 38 24 66 20 92 25 C 108 28 120 35 123 42 C 120 48 108 57 89 60 C 64 63 40 56 30 42 Z`,
        front: `<path d="M 78 48 C 86 49 92 57 84 62 C 78 58 74 52 78 48 Z" fill="${c.fin}" opacity=".92"/>
          ${gill(96, 31, 54, -5)}${eye(103.5, 38, 5.2)}${smile(114, 46.5, 0.95)}`,
      };
    case 'catfish': {
      const base = gear({ ...sp, shape: 'bass' });
      base.front += `<g fill="none" stroke="${c.accent}" stroke-width="2.4" stroke-linecap="round" opacity=".95">
          <path d="M 118 46 Q 128 44 137 51"/><path d="M 117 47 Q 131 49 134 61"/><path d="M 116 44 Q 128 37 136 39"/></g>`;
      return base;
    }
    case 'round':
      return {
        back: `<path d="M 52 23 C 60 5 84 6 97 25 C 82 20 66 19 52 23 Z" fill="${c.fin}"/>
          <path d="M 56 63 C 64 76 84 76 93 62 C 80 67 66 67 56 63 Z" fill="${c.fin}" opacity=".9"/>
          <path d="M 37 42 C 28 30 15 20 6 18 C 12 30 12 54 6 66 C 15 64 28 54 37 42 Z" fill="${c.fin}"/>
          <path d="M 31 42 C 24 35 16 29 12 28 C 16 35 16 49 12 56 C 16 55 24 49 31 42 Z" fill="${c.fin2 || c.accent}" opacity=".4"/>`,
        body: `M 34 42 C 34 21 56 13 80 17 C 104 21 121 33 123 42 C 121 52 106 63 82 67 C 58 70 34 62 34 42 Z`,
        front: `<path d="M 84 49 C 92 48 98 56 91 63 C 84 61 80 54 84 49 Z" fill="${c.fin}" opacity=".9"/>
          ${gill(96, 31, 55, -6)}${eye(103, 38.5, 5.3)}${smile(113.5, 48, 0.95)}`,
      };
    case 'sleek':
      return {
        back: `<path d="M 60 30 C 68 16 82 17 88 31 Z" fill="${c.fin}"/>
          <path d="M 43 31 C 46 25 51 26 53 32 Z" fill="${c.fin}" opacity=".8"/>
          <path d="M 73 54 C 78 63 86 62 88 54 Z" fill="${c.fin}" opacity=".85"/>
          <path d="M 25 42 C 18 31 8 21 2 23 C 8 32 8 52 2 61 C 8 63 18 53 25 42 Z" fill="${c.fin}"/>
          <path d="M 20 42 C 15 35 10 30 7 30 C 10 36 10 48 7 54 C 10 54 15 49 20 42 Z" fill="${c.fin2 || c.accent}" opacity=".4"/>`,
        body: `M 22 42 C 34 29 64 26 92 30 C 108 32 120 37 128 42 C 119 47 106 52 90 54 C 62 57 35 53 22 42 Z`,
        front: `<path d="M 86 45 C 92 46 96 52 91 56 C 86 54 83 49 86 45 Z" fill="${c.fin}" opacity=".9"/>
          <path d="M 99 33 Q 95 42 100 52" fill="none" stroke="#0d2028" stroke-width="1.8" opacity=".25" stroke-linecap="round"/>
          ${eye(108, 38.5, 4.6)}${smile(120, 46, 0.8)}`,
      };
    case 'pike':
      return {
        back: `<path d="M 30 35 C 33 24 44 24 47 37 Z" fill="${c.fin}"/>
          <path d="M 39 53 C 43 61 50 60 52 52 Z" fill="${c.fin}" opacity=".85"/>
          <path d="M 21 42 C 14 31 6 21 1 23 C 6 32 6 52 1 61 C 6 63 14 53 21 42 Z" fill="${c.fin}"/>
          <path d="M 17 42 C 12 36 8 31 5 31 C 8 36 8 48 5 53 C 8 53 12 48 17 42 Z" fill="${c.fin2 || c.accent}" opacity=".4"/>`,
        body: `M 16 42 C 34 31 68 28 100 31 C 116 33 128 38 135 42 C 128 46 118 50 104 52 C 72 56 34 53 16 42 Z`,
        front: `<path d="M 93 46 C 99 47 104 53 98 57 C 92 55 89 50 93 46 Z" fill="${c.fin}" opacity=".9"/>
          <path d="M 107 43 L 135 42.5 L 127 47 L 111 48.5 Z" fill="#17242c" opacity=".55"/>
          <path d="M 112 44 l 2.5 4 l 2.5 -4 M 118 43.8 l 2.5 4 l 2.5 -4 M 124 43.5 l 2 3.2 l 2 -3.4" fill="#fff8e8" opacity=".95"/>
          <path d="M 101 33 Q 97 42 103 52" fill="none" stroke="#0d2028" stroke-width="2" opacity=".25" stroke-linecap="round"/>
          ${eye(115, 37.2, 4.2)}`,
      };
    case 'tuna':
      return {
        back: `<path d="M 54 23 C 60 7 75 6 85 22 Z" fill="${c.fin}"/>
          <path d="M 60 60 C 65 70 76 69 81 59 Z" fill="${c.fin}" opacity=".9"/>
          <path d="M 95 24 l 5 -5 l 1 9 Z M 102 27 l 5 -4 l 0 8 Z" fill="${c.accent}" opacity=".85"/>
          <path d="M 86 59 l 5 5 l 1 -9 Z M 94 58 l 5 5 l 0 -9 Z M 102 56 l 4 5 l 1 -8 Z" fill="${c.accent}" opacity=".85"/>
          <path d="M 29 42 C 21 29 10 15 4 18 C 10 29 10 55 4 66 C 10 69 21 55 29 42 Z" fill="${c.fin}"/>
          <path d="M 24 42 C 17 33 11 25 8 25 C 12 33 12 51 8 59 C 12 59 17 51 24 42 Z" fill="${c.fin2 || c.accent}" opacity=".4"/>`,
        body: `M 26 42 C 36 21 68 15 96 23 C 112 28 122 36 127 42 C 121 48 110 56 94 59 C 66 64 36 58 26 42 Z`,
        front: `<path d="M 84 46 C 92 46 98 53 91 58 C 84 56 80 51 84 46 Z" fill="${c.fin}" opacity=".9"/>
          <path d="M 98 31 Q 94 42 100 53" fill="none" stroke="#0d2028" stroke-width="2" opacity=".25" stroke-linecap="round"/>
          ${eye(107, 38, 4.8)}${smile(117.5, 47, 0.85)}`,
      };
    case 'shark':
      return {
        back: `<path d="M 58 25 C 64 4 77 2 87 25 Z" fill="${c.fin}"/>
          <path d="M 96 28 C 99 20 104 22 106 31 Z" fill="${c.fin}"/>
          <path d="M 27 42 C 20 32 12 14 3 10 C 10 26 10 58 3 74 C 14 68 22 52 27 42 Z" fill="${c.fin}"/>
          <path d="M 22 42 C 17 32 11 21 8 19 C 12 30 12 54 8 65 C 12 62 17 52 22 42 Z" fill="${c.fin2 || c.accent}" opacity=".4"/>`,
        body: `M 24 42 C 38 25 72 19 102 27 C 118 31 128 38 132 42 C 126 47 114 54 96 58 C 68 64 36 56 24 42 Z`,
        front: `<path d="M 82 48 C 96 46 108 60 98 68 C 88 60 82 56 82 48 Z" fill="${c.fin}" opacity=".95"/>
          <path d="M 62 61 C 66 72 76 71 81 61 Z" fill="${c.fin}" opacity=".9"/>
          <path d="M 112 48.5 Q 122 50 131 44" fill="none" stroke="#17242c" stroke-width="3" stroke-linecap="round"/>
          <path d="M 116 48 l 2 4 l 2.5 -4 M 122 47.5 l 2 3.6 l 2.5 -4.2" fill="#fff8e8"/>
          <path d="M 95 33 Q 91 43 97 54 M 101 34 Q 97 43 103 52" fill="none" stroke="#0d2028" stroke-width="2" opacity=".28" stroke-linecap="round"/>
          ${eye(111, 37.5, 4.2)}`,
      };
    case 'angler':
      return {
        back: `<path d="M 54 23 C 54 10 67 7 77 19 Z" fill="${c.fin}"/>
          <path d="M 44 30 l 3 -13 l 7 11 Z M 36 37 l 2 -11 l 6 9 Z" fill="${c.fin}" opacity=".85"/>
          <path d="M 33 48 C 24 36 12 26 4 24 C 10 36 10 58 4 70 C 12 68 24 58 33 48 Z" fill="${c.fin}"/>
          <path d="M 28 48 C 21 40 14 34 10 33 C 14 40 14 56 10 62 C 14 61 21 55 28 48 Z" fill="${c.fin2 || c.accent}" opacity=".35"/>`,
        body: `M 30 48 C 32 24 60 14 88 21 C 108 26 122 37 124 47 C 123 60 102 70 74 70 C 50 70 32 62 30 48 Z`,
        front: `<path d="M 80 54 C 88 53 94 60 88 66 C 82 64 77 59 80 54 Z" fill="${c.fin}" opacity=".92"/>
          <path d="M 100 49 Q 115 41 126 47 Q 121 63 96 63 Z" fill="#170d28"/>
          <path d="M 103 48 l 4 7 l 4 -8 M 112 46 l 4 7 l 4 -8" fill="none" stroke="#fff8e8" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>
          ${eye(100, 35, 4.2)}
          <g fill="none" stroke="${c.accent}" stroke-width="2.8" stroke-linecap="round">
            <path d="M 91 24 Q 99 3 121 8"/>
          </g>
          <circle cx="123" cy="9" r="10" fill="${c.accent}" opacity=".22"/>
          <circle cx="123" cy="9" r="5.6" fill="${c.accent}"/>
          <circle cx="121.4" cy="7.4" r="1.8" fill="#ffffff" opacity=".9"/>`,
      };
    case 'puffer': {
      const base = gear({ ...sp, shape: 'round' });
      const spikes = [
        [58, 18, 52, 7, 63, 16], [76, 14, 78, 2, 83, 16], [96, 20, 105, 8, 104, 23],
        [114, 30, 128, 26, 119, 36], [52, 64, 43, 75, 60, 68], [72, 69, 75, 81, 80, 68],
        [94, 65, 104, 75, 99, 62], [38, 52, 24, 59, 40, 45], [38, 30, 25, 23, 43, 28],
      ].map(([x1, y1, x2, y2, x3, y3]) => `<path d="M ${x1} ${y1} L ${x2} ${y2} L ${x3} ${y3} Z" fill="${sp.colors.fin}" opacity=".95"/>`).join('');
      base.back = spikes + base.back;
      base.front += `<path d="M 118 44 Q 121 48 118 52" fill="none" stroke="${c.accent}" stroke-width="2.6" stroke-linecap="round"/>`;
      return base;
    }
    case 'floorpplaceholder':
      return {};
    case 'flat':
      return {
        back: `<path d="M 40 24 C 66 12 102 14 128 35 C 104 20 68 20 40 24 Z" fill="${c.fin}"/>
          <path d="M 42 66 C 68 77 100 74 124 56 C 102 68 68 72 42 66 Z" fill="${c.fin}" opacity=".9"/>
          <path d="M 24 47 C 15 36 7 28 2 29 C 7 39 7 56 2 66 C 7 67 15 58 24 47 Z" fill="${c.fin}"/>
          <path d="M 19 47 C 14 41 10 36 7 36 C 10 41 10 53 7 59 C 10 58 14 53 19 47 Z" fill="${c.fin2 || c.accent}" opacity=".4"/>`,
        body: `M 22 47 C 28 27 56 17 86 20 C 110 23 128 34 132 45 C 126 57 104 68 76 69 C 48 69 28 61 22 47 Z`,
        front: `<path d="M 74 54 C 84 53 90 62 82 67 C 75 63 71 58 74 54 Z" fill="${c.fin}" opacity=".9"/>
          <path d="M 32 48 Q 76 55 122 47" fill="none" stroke="${c.accent}" stroke-width="1.8" opacity=".35" stroke-linecap="round"/>
          ${eye(105, 34, 4.4)}${eye(115, 37, 4.2)}${smile(121, 48, 0.8)}
          <path d="M 96 26 Q 90 44 98 60" fill="none" stroke="#0d2028" stroke-width="2" opacity=".22" stroke-linecap="round"/>`,
      };
    case 'angel':
      return {
        back: `<path d="M 52 27 C 49 8 61 1 74 7 C 71 16 74 22 84 24 Z" fill="${c.fin}"/>
          <path d="M 54 58 C 51 76 64 82 77 76 C 74 66 77 61 86 60 Z" fill="${c.fin}" opacity=".95"/>
          <path d="M 77 61 C 77 72 82 79 87 81" fill="none" stroke="${c.fin}" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M 48 42 C 40 34 26 28 16 26 C 22 35 22 49 16 58 C 26 56 40 50 48 42 Z" fill="${c.fin}" opacity=".92"/>
          <path d="M 54 24 C 55 12 63 7 70 8 C 67 14 68 19 74 22 Z" fill="${c.accent}" opacity=".45"/>
          <path d="M 56 62 C 59 73 65 77 72 76 C 69 69 71 64 76 61 Z" fill="${c.accent}" opacity=".45"/>`,
        body: `M 46 42 C 46 24 60 15 80 20 C 98 24 112 33 118 42 C 112 51 98 60 80 64 C 60 69 46 60 46 42 Z`,
        front: `<path d="M 80 47 C 88 47 93 55 86 61 C 80 58 77 52 80 47 Z" fill="${c.fin}" opacity=".9"/>
          ${gill(96, 30, 55, -5)}${eye(102, 38.5, 4.8)}${smile(109, 46, 0.8)}`,
      };
    case 'whale':
      return {
        back: `<path d="M 64 25 C 66 15 75 15 80 25 Z" fill="${c.fin}"/>
          <path d="M 31 45 C 22 38 12 32 3 22 C 10 36 14 41 19 45 C 14 49 10 54 3 68 C 12 58 22 52 31 45 Z" fill="${c.fin}"/>
          <path d="M 26 45 C 20 41 14 37 9 34 C 14 40 15 45 19 45 C 15 47 13 51 9 57 C 14 53 20 49 26 45 Z" fill="${c.fin2 || c.accent}" opacity=".4"/>`,
        body: `M 28 45 C 34 25 68 18 98 26 C 112 30 120 38 123 43 C 120 50 108 59 86 62 C 60 65 34 58 28 45 Z`,
        front: `<path d="M 78 52 C 88 54 92 64 82 68 C 76 62 74 56 78 52 Z" fill="${c.fin}" opacity=".92"/>
          ${eye(101, 38, 3.8)}${smile(110, 46.5, 0.85)}`,
      };
    case 'eel':
      return {
        back: `<path d="M 18 55 C 11 49 5 46 2 48 C 6 53 6 60 2 66 C 8 67 14 63 20 59 Z" fill="${c.fin}"/>`,
        custom: true,
        body: `M 16 56 C 30 20 50 64 70 48 C 86 36 98 34 113 38`,
        front: `${eye(118, 35, 3.4)}${smile(125, 43, 0.65)}`,
      };
    default:
      return {};
  }
}

function patternArt(type, sp) {
  const a = sp.colors.accent;
  const f = sp.colors.fin;
  switch (type) {
    case 'none':
      return `<ellipse cx="78" cy="28" rx="34" ry="6" fill="#ffffff" opacity=".14" transform="rotate(-4 78 28)"/>`;
    case 'stripes':
      return `<g fill="${a}" opacity=".28"><rect x="42" y="10" width="7" height="64" rx="3"/><rect x="57" y="12" width="7" height="60" rx="3"/><rect x="72" y="14" width="7" height="56" rx="3"/><rect x="87" y="18" width="7" height="50" rx="3"/></g>
        <ellipse cx="78" cy="27" rx="34" ry="5" fill="#ffffff" opacity=".2"/>`;
    case 'bars':
      return `<g fill="${a}" opacity=".52"><path d="M 48 20 q 4 22 0 46 l 8 0 q 5 -23 0 -48 Z"/><path d="M 61 17 q 4 25 0 52 l 9 0 q 5 -26 0 -54 Z"/><path d="M 75 16 q 4 26 0 54 l 9 0 q 5 -27 0 -55 Z"/><path d="M 90 20 q 4 23 0 46 l 8 0 q 4 -24 0 -48 Z"/></g>
        <ellipse cx="78" cy="27" rx="34" ry="5" fill="#ffffff" opacity=".16"/>`;
    case 'shine':
      return `<ellipse cx="80" cy="26" rx="32" ry="5" fill="#ffffff" opacity=".34" transform="rotate(-3 80 26)"/>
        <g fill="none" stroke="${a}" stroke-width="1.6" opacity=".3"><path d="M 52 40 q 6 6 12 0 M 64 40 q 6 6 12 0 M 76 40 q 6 6 12 0 M 58 50 q 6 6 12 0 M 70 50 q 6 6 12 0 M 82 50 q 6 6 12 0 M 64 59 q 6 6 12 0"/></g>`;
    case 'spots':
    case 'spotsfew': {
      const pts = type === 'spots'
        ? [[52, 32, 4], [66, 48, 5], [82, 30, 3.5], [92, 52, 4.5], [60, 58, 3], [74, 38, 2.6], [102, 42, 3], [46, 46, 2.6], [86, 60, 3.2]]
        : [[56, 36, 4], [72, 30, 3], [88, 42, 4.5], [66, 55, 3.2], [98, 56, 2.8]];
      return `<g fill="${a}" opacity=".5">${pts.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>
        <ellipse cx="78" cy="27" rx="34" ry="5" fill="#ffffff" opacity=".18"/>`;
    }
    case 'butterfly':
      return `<g fill="${a}" opacity=".9"><path d="M 52 18 q 7 26 0 50 l 11 0 q 6 -25 0 -52 Z"/><path d="M 79 14 q 7 30 0 58 l 9 0 q 6 -30 0 -58 Z"/></g>
        <ellipse cx="101" cy="33" rx="4" ry="8" fill="${a}" opacity=".65"/>`;
    case 'scales':
      return `<g fill="none" stroke="${a}" stroke-width="1.7" opacity=".42">${[0, 1, 2, 3, 4].map((row) => [0, 1, 2, 3, 4, 5, 6].map((col) => `<path d="M ${44 + col * 12 + (row % 2) * 6} ${28 + row * 9} q 6 7 12 0"/>`).join('')).join('')}</g>
        <ellipse cx="78" cy="27" rx="34" ry="5" fill="#ffffff" opacity=".22"/>`;
    case 'tiger':
      return `<g fill="none" stroke="${a}" stroke-width="4.5" stroke-linecap="round" opacity=".55"><path d="M 48 23 q 5 11 1 22 M 58 20 q 5 13 1 25 M 68 19 q 5 14 1 28 M 78 20 q 5 13 1 27 M 88 22 q 5 12 1 24 M 98 26 q 4 10 1 20"/></g>
        <ellipse cx="78" cy="27" rx="34" ry="5" fill="#ffffff" opacity=".2"/>`;
    case 'glowdots':
      return `<g fill="${a}">${[[48, 40], [58, 46], [68, 39], [78, 45], [88, 40], [98, 44]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6"/><circle cx="${x}" cy="${y}" r="5" opacity=".22"/>`).join('')}</g>
        <ellipse cx="78" cy="32" rx="32" ry="3" fill="#ffffff" opacity=".25"/>`;
    case 'iceglow':
      return `<g fill="#ffffff" opacity=".75">${[[52, 38], [64, 43], [78, 37], [90, 42], [100, 39]].map(([x, y]) => `<path d="M ${x} ${y - 4} l 3 4 l -3 4 l -3 -4 Z"/>`).join('')}</g>
        <ellipse cx="78" cy="30" rx="34" ry="4" fill="#ffffff" opacity=".32"/>`;
    case 'aurora':
      return `<path d="M 30 46 C 48 24 76 22 100 32 C 110 36 118 38 124 40 L 124 48 C 108 54 86 58 62 56 C 48 55 36 52 30 46 Z" fill="${a}" opacity=".55"/>
        <path d="M 30 34 C 48 22 72 22 94 28 L 92 36 C 72 30 48 30 30 38 Z" fill="#c58cff" opacity=".5"/>
        <ellipse cx="78" cy="27" rx="34" ry="4" fill="#ffffff" opacity=".28"/>`;
    case 'aurorabands':
      return `<path d="M 28 40 C 48 30 68 34 88 35 C 102 36 114 38 126 41 L 126 46 C 108 42 88 40 68 42 C 48 43 36 46 28 44 Z" fill="${a}" opacity=".72"/>
        <path d="M 30 35 C 50 27 74 28 96 31 L 96 34 C 74 31 50 31 30 38 Z" fill="#9d8cff" opacity=".55"/>
        <ellipse cx="78" cy="27" rx="34" ry="4" fill="#ffffff" opacity=".22"/>`;
    case 'crystal':
      return `<g fill="#ffffff" opacity=".28"><path d="M 42 47 L 64 27 L 84 31 L 64 57 Z"/><path d="M 84 31 L 108 29 L 122 44 L 98 58 L 64 57 Z"/><path d="M 42 47 L 64 57 L 76 68 L 54 64 Z"/></g>
        <g fill="none" stroke="#ffffff" stroke-width="1.4" opacity=".42"><path d="M 64 27 L 64 57 L 122 44 M 64 57 L 98 58 M 84 31 L 108 29"/></g>`;
    case 'koi':
      return `<g><path d="M 46 30 C 54 18 72 16 82 26 C 76 38 56 42 46 30 Z" fill="${a}" opacity=".98"/><path d="M 78 44 C 88 36 100 40 106 50 C 98 58 84 58 78 44 Z" fill="${a}" opacity=".98"/><path d="M 54 54 C 58 48 68 48 72 56 C 66 62 56 62 54 54 Z" fill="${a}" opacity=".8"/></g>
        <ellipse cx="78" cy="25" rx="34" ry="4.5" fill="#ffffff" opacity=".3"/>`;
    case 'scutes':
      return `<g fill="${a}" opacity=".85">${[34, 46, 58, 70, 82, 94].map((x, i) => `<path d="M ${x} ${35 + i * 0.2} l 5 5 l -5 6 l -5 -6 Z"/>`).join('')}</g>
        <g fill="${a}" opacity=".45">${[42, 56, 70, 84].map((x) => `<circle cx="${x}" cy="${55 - (x - 42) * 0.12}" r="2.2"/>`).join('')}</g>`;
    case 'lava':
      return `<g fill="none" stroke="${a}" stroke-width="3.2" stroke-linecap="round" opacity=".9"><path d="M 38 44 C 52 30 62 54 78 40 C 92 28 102 48 118 40"/><path d="M 48 56 C 60 46 68 60 82 52 C 94 46 102 55 110 52" opacity=".55"/></g>
        <g fill="${a}" opacity=".7"><circle cx="56" cy="32" r="2.4"/><circle cx="86" cy="30" r="2"/><circle cx="98" cy="54" r="2.6"/><circle cx="40" cy="52" r="1.8"/></g>
        <ellipse cx="78" cy="26" rx="30" ry="4" fill="#ffcf5c" opacity=".2"/>`;
    case 'spotbars':
      return `<g fill="${a}" opacity=".46"><path d="M 46 20 q 4 22 0 44 l 9 0 q 5 -22 0 -46 Z"/><path d="M 64 17 q 4 25 0 50 l 9 0 q 5 -25 0 -52 Z"/><path d="M 82 19 q 4 23 0 46 l 9 0 q 4 -23 0 -48 Z"/><path d="M 100 24 q 3 18 0 36 l 8 0 q 3 -18 0 -38 Z"/></g>
        <g fill="${a}" opacity=".6"><circle cx="56" cy="34" r="2.4"/><circle cx="74" cy="48" r="2.8"/><circle cx="90" cy="32" r="2.2"/><circle cx="68" cy="28" r="1.8"/><circle cx="94" cy="52" r="2"/></g>
        <ellipse cx="78" cy="26" rx="34" ry="4" fill="#ffffff" opacity=".18"/>`;
    case 'finlets':
      return `<g fill="${a}" opacity=".9"><path d="M 104 24 l 6 -5 l 0 9 Z"/><path d="M 111 27 l 6 -4 l 0 8 Z"/><path d="M 96 58 l 5 5 l 1 -9 Z"/><path d="M 103 56 l 5 5 l 0 -9 Z"/><path d="M 110 53 l 4 5 l 1 -8 Z"/></g>
        <g fill="${a}" opacity=".5"><circle cx="50" cy="36" r="2.2"/><circle cx="60" cy="42" r="2.6"/><circle cx="72" cy="36" r="2"/><circle cx="84" cy="42" r="2.4"/><circle cx="64" cy="50" r="2"/><circle cx="80" cy="52" r="2.2"/></g>
        <ellipse cx="78" cy="26" rx="34" ry="4" fill="#ffffff" opacity=".18"/>`;
    case 'rayspots':
      return `<g fill="${a}" opacity=".82"><circle cx="88" cy="30" r="3.4"/><circle cx="74" cy="40" r="2.8"/><circle cx="98" cy="42" r="2.6"/><circle cx="62" cy="48" r="2.2"/><circle cx="84" cy="54" r="2.4"/></g>
        <ellipse cx="82" cy="34" rx="28" ry="5" fill="#ffffff" opacity=".2"/>`;
    case 'lavacracks':
      return `<g fill="none" stroke="${a}" stroke-width="2.8" stroke-linecap="round" opacity=".85"><path d="M 38 44 C 54 30 64 52 80 40 C 94 30 104 48 120 40"/><path d="M 50 55 C 62 46 70 58 84 51"/></g>`;
    case 'angel':
      return `<g fill="${a}" opacity=".72"><path d="M 56 22 q 6 20 0 42 l 8 0 q 5 -21 0 -44 Z"/><path d="M 72 18 q 6 25 0 50 l 8 0 q 5 -26 0 -50 Z"/><path d="M 88 24 q 5 18 0 38 l 7 0 q 4 -19 0 -40 Z"/></g>
        <ellipse cx="76" cy="26" rx="28" ry="4" fill="#ffffff" opacity=".3"/>`;
    default:
      return '';
  }
}

function eelBody(sp, gid, uid) {
  const c = sp.colors;
  const path = `M 16 56 C 30 20 50 64 70 48 C 86 36 98 34 113 38`;
  const cracks = sp.pattern === 'lavacracks'
    ? `<path d="${path}" fill="none" stroke="${c.accent}" stroke-width="5" stroke-linecap="round" stroke-dasharray="10 15" opacity=".85" transform="translate(0,-2)"/>
       <path d="${path}" fill="none" stroke="#ffe9a8" stroke-width="1.8" stroke-linecap="round" stroke-dasharray="5 20" opacity=".9" transform="translate(0,-2)"/>`
    : '';
  return `<path d="${path}" fill="none" stroke="url(#fg-${sp.id})" stroke-width="24" stroke-linecap="round"/>
    ${cracks}
    <path d="${path}" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity=".16" transform="translate(0,-7)" stroke-dasharray="18 14"/>
    <ellipse cx="115" cy="38" rx="15" ry="12.5" fill="url(#fg-${sp.id})"/>
    <ellipse cx="115" cy="37" rx="11" ry="5" fill="#ffffff" opacity=".12"/>`;
}

export function fishSVG(sp, cls = '') {
  if (!sp) return '';
  const c = sp.colors;
  const g = gear(sp);
  const stops = `<stop offset="0%" stop-color="${c.top}"/><stop offset="52%" stop-color="${c.mid}"/><stop offset="100%" stop-color="${c.belly}"/>`;
  if (sp.shape === 'ray') {
    const spots = [[88, 26], [74, 20], [62, 32], [84, 58], [72, 64], [98, 50], [106, 36], [60, 44]].map(([x, y], i) =>
      `<circle cx="${x}" cy="${y}" r="${i % 3 === 0 ? 3.2 : 2.4}" fill="${c.accent}" opacity=".85"/>`).join('');
    return `<svg class="fish-art ${cls}" viewBox="0 0 140 82" role="img" aria-label="${sp.name}">
      <defs><linearGradient id="fg-${sp.id}" x1="0" y1="0" x2="0" y2="1">${stops}</linearGradient>
      <clipPath id="fc-${sp.id}"><path d="M 126 42 C 112 28 92 10 62 8 C 66 22 68 34 54 42 C 68 50 66 62 62 74 C 92 72 112 56 126 42 Z"/></clipPath></defs>
      <path d="M 60 42 C 40 43 20 52 6 68" fill="none" stroke="${c.fin}" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M 126 42 C 112 28 92 10 62 8 C 66 22 68 34 54 42 C 68 50 66 62 62 74 C 92 72 112 56 126 42 Z" fill="url(#fg-${sp.id})"/>
      <g clip-path="url(#fc-${sp.id})">${spots}<ellipse cx="88" cy="42" rx="24" ry="17" fill="#ffffff" opacity=".14"/></g>
      <path d="M 116 36 C 126 33 135 35 138 38 C 131 39 124 40 120 41 Z" fill="${c.mid}"/>
      <path d="M 116 48 C 126 51 135 49 138 46 C 131 45 124 44 120 43 Z" fill="${c.mid}"/>
      <path d="M 117 42 L 137 42" stroke="${c.fin}" stroke-width="1.6" opacity=".6"/>
      <g fill="none" stroke="${c.fin}" stroke-width="1.8" opacity=".55" stroke-linecap="round"><path d="M 104 37 q -3 5 0 10 M 98 36 q -3 6 0 12 M 92 37 q -3 5 0 10"/></g>
      <circle cx="118" cy="36.5" r="2.3" fill="#12232b"/><circle cx="122" cy="47.5" r="2.3" fill="#12232b"/>
      <circle cx="118.8" cy="35.8" r=".7" fill="#fff"/><circle cx="122.8" cy="46.8" r=".7" fill="#fff"/>
    </svg>`;
  }
  if (sp.shape === 'eel') {
    return `<svg class="fish-art ${cls}" viewBox="0 0 140 82" role="img" aria-label="${sp.name}">
      <defs><linearGradient id="fg-${sp.id}" x1="0" y1="0" x2="0" y2="1">${stops}</linearGradient></defs>
      ${g.back}
      ${eelBody(sp, `fg-${sp.id}`)}
      ${g.front}
      <path d="M 103 35 q 5 4 0 9" fill="none" stroke="#ffcf5c" stroke-width="1.8" opacity=".4" stroke-linecap="round"/>
    </svg>`;
  }
  const extraHorn = sp.shape === 'whale' && sp.id === 'narwal';
  return `<svg class="fish-art ${cls}" viewBox="0 0 140 82" role="img" aria-label="${sp.name}">
    <defs>
      <linearGradient id="fg-${sp.id}" x1="0" y1="0" x2="0.1" y2="1">${stops}</linearGradient>
      <clipPath id="fc-${sp.id}"><path d="${g.body}"/></clipPath>
    </defs>
    ${g.back || ''}
    <path d="${g.body}" fill="url(#fg-${sp.id})"/>
    <g clip-path="url(#fc-${sp.id})">${patternArt(sp.pattern, sp)}
      <path d="${g.body}" fill="none" stroke="#0b1a22" stroke-width="1.6" opacity=".18"/>
    </g>
    ${extraHorn ? `<path d="M 118 38 L 139 20 L 122 44 Z" fill="${c.accent}" opacity=".35"/>` : ''}
    ${g.front || ''}
  </svg>`;
}

export function fishById(id, cls = '') {
  return fishSVG(SPECIES_BY_ID[id], cls);
}
