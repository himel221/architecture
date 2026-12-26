/**
 * Procedural architectural elevations (SVG). Original, deterministic per seed.
 * These are illustrations, not photographs of real buildings.
 */
import { raw } from '../html.js';

const TONES = {
  dusk: { sky: ['#efe6d6', '#d4c4a8'], mass: '#262a2d', mass2: '#3d4347', ground: '#1b1e20', accent: '#c4622f', line: '#f3eee4', leaf: '#6f7f5b' },
  mist: { sky: ['#e3e8e6', '#b7c3c1'], mass: '#2c3837', mass2: '#43514f', ground: '#1d2625', accent: '#d98a52', line: '#eef3f1', leaf: '#5f7d6a' },
  clay: { sky: ['#f0dac5', '#d9a583'], mass: '#4a2e25', mass2: '#68402f', ground: '#2e1c16', accent: '#f1c98e', line: '#fbeede', leaf: '#76804f' },
  night: { sky: ['#2a3841', '#0e1519'], mass: '#0b1013', mass2: '#1b262c', ground: '#06090b', accent: '#e8a460', line: '#cfd9d7', leaf: '#3c5b4a' },
  sage: { sky: ['#e9eddc', '#b6c4a2'], mass: '#2b392f', mass2: '#425245', ground: '#1c261f', accent: '#c4622f', line: '#f2f5e8', leaf: '#587a4f' },
};

const GROUND = 470;

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rect = (x, y, w, h, fill, extra = '') => `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" ${extra}/>`;
const line = (x1, y1, x2, y2, stroke, o = 0.15, w = 1) => `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${stroke}" stroke-opacity="${o}" stroke-width="${w}"/>`;

function figures(r, t, n, from = 120, to = 680) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const x = from + r() * (to - from);
    s += `<g fill="${t.ground}" opacity=".85">${rect(x - 2.5, GROUND - 17, 5, 13, t.ground)}<circle cx="${x.toFixed(1)}" cy="${GROUND - 21}" r="3"/></g>`;
  }
  return s;
}

function trees(r, t, n) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const x = 40 + r() * 720, h = 40 + r() * 50;
    s += `<g opacity=".9">${line(x, GROUND, x, GROUND - h, t.ground, 0.9, 2)}<ellipse cx="${x.toFixed(1)}" cy="${(GROUND - h - 10).toFixed(1)}" rx="${(16 + r() * 8).toFixed(1)}" ry="${(18 + r() * 10).toFixed(1)}" fill="${t.leaf}"/></g>`;
  }
  return s;
}

const kinds = {
  tower(r, t) {
    let s = '', x = 130;
    const n = 3 + Math.round(r());
    for (let i = 0; i < n; i++) {
      const w = 76 + r() * 40, h = 210 + r() * 190, y = GROUND - h;
      s += rect(x, y, w, h, i % 2 ? t.mass2 : t.mass);
      for (let fx = x + 6; fx < x + w; fx += 8) s += line(fx, y, fx, GROUND, t.line, 0.13);
      for (let fy = y + 24; fy < GROUND; fy += 24) s += line(x, fy, x + w, fy, t.line, 0.12);
      s += rect(x, y - 5, w, 5, t.accent, 'opacity=".9"');
      x += w + 16 + r() * 16;
    }
    return s + trees(r, t, 2) + figures(r, t, 4);
  },
  pavilion(r, t) {
    let s = rect(150, 250, 500, 150, 'url(#glass)', 'opacity=".95"');
    for (let x = 150; x <= 650; x += 50) s += line(x, 250, x, 400, t.line, 0.35);
    s += line(150, 325, 650, 325, t.line, 0.3);
    s += rect(150, 400, 500, 70, t.mass2);
    s += rect(235, 312, 90, 88, t.accent, 'opacity=".75"');
    s += rect(70, 214, 660, 30, t.mass);
    s += rect(70, 244, 660, 6, t.accent);
    for (const x of [160, 260, 360, 460, 560, 640]) s += rect(x - 3, 250, 6, 150, t.mass);
    for (let i = 0; i < 12; i++) s += line(100 + i * 52, 214, 100 + i * 52, 244, t.line, 0.12);
    return s + trees(r, t, 2) + figures(r, t, 5, 200, 620);
  },
  terraces(r, t) {
    let s = '';
    for (let i = 0; i < 5; i++) {
      const w = 540 - i * 60, x = 100 + i * 60, y = GROUND - (i + 1) * 66;
      s += rect(x, y, w, 62, i % 2 ? t.mass2 : t.mass);
      s += rect(x - 6, y - 4, w + 12, 6, t.line, 'opacity=".85"');
      for (let wx = x + 14; wx < x + w - 30; wx += 44) s += rect(wx, y + 14, 30, 34, t.sky[0], 'opacity=".55"');
      for (let k = 0; k < 6; k++) s += `<circle cx="${(x + 8 + r() * (w - 16)).toFixed(1)}" cy="${y - 9}" r="${(5 + r() * 4).toFixed(1)}" fill="${t.leaf}"/>`;
    }
    s += rect(100, GROUND - 6, 540, 6, t.accent, 'opacity=".8"');
    return s + figures(r, t, 3, 640, 740);
  },
  arcade(r, t) {
    let s = `<circle cx="${620 + r() * 60}" cy="${110 + r() * 20}" r="46" fill="${t.accent}" opacity=".55"/>`;
    s += rect(70, 190, 660, 280, t.mass);
    s += rect(60, 180, 680, 14, t.mass2);
    for (let i = 0; i < 5; i++) {
      const x = 100 + i * 124;
      s += `<path d="M${x} ${GROUND} V335 A47 47 0 0 1 ${x + 94} 335 V${GROUND} Z" fill="url(#glow)"/>`;
      s += `<path d="M${x - 6} ${GROUND} V335 A53 53 0 0 1 ${x + 100} 335 V${GROUND}" fill="none" stroke="${t.line}" stroke-opacity=".25" stroke-width="2"/>`;
      s += rect(x + 36, 230, 22, 50, t.sky[0], 'opacity=".5"');
    }
    for (let y = 205; y < 320; y += 14) s += line(70, y, 730, y, t.line, 0.07);
    return s + figures(r, t, 6, 120, 640);
  },
  court(r, t) {
    let s = `<polygon points="330,190 470,190 580,${GROUND} 220,${GROUND}" fill="${t.sky[0]}" opacity=".35"/>`;
    for (const [x, w] of [[90, 240], [470, 240]]) {
      s += rect(x, 190, w, 280, t.mass);
      for (let fy = 215; fy < GROUND - 20; fy += 42)
        for (let fx = x + 14; fx < x + w - 24; fx += 44) s += rect(fx, fy, 30, 26, t.sky[0], 'opacity=".5"');
      s += rect(x - 8, 180, w + 16, 12, t.mass2);
    }
    s += rect(330, 160, 140, 10, t.accent);
    for (let i = 0; i < 8; i++) s += line(330 + i * 20, 160, 330 + i * 20, 190, t.line, 0.4);
    s += line(400, GROUND, 400, 330, t.ground, 1, 3);
    s += `<ellipse cx="400" cy="315" rx="48" ry="42" fill="${t.leaf}"/>`;
    s += rect(330, GROUND - 5, 140, 5, t.accent, 'opacity=".8"');
    return s + figures(r, t, 3, 345, 455);
  },
  saw(r, t) {
    let s = rect(80, 330, 640, 140, t.mass);
    let d = 'M80 330';
    for (let i = 0; i < 6; i++) d += ` L${80 + i * 106} 262 L${80 + (i + 1) * 106} 330`;
    s += `<path d="${d} Z" fill="${t.mass2}"/>`;
    for (let i = 0; i < 6; i++) {
      const x = 80 + i * 106;
      s += `<polygon points="${x},262 ${x},330 ${x + 20},330 ${x},262" fill="${t.accent}" opacity=".0"/>`;
      s += `<polygon points="${x},262 ${x + 4},262 ${x + 4},330 ${x},330" fill="${t.sky[0]}" opacity=".8"/>`;
      s += line(x + 6, 266, x + 6, 328, t.line, 0.25);
    }
    for (let x = 110; x < 700; x += 70) s += rect(x, 380, 44, 90, 'url(#glow)');
    s += rect(640, 200, 22, 130, t.mass2) + rect(634, 192, 34, 10, t.mass);
    return s + trees(r, t, 2) + figures(r, t, 4, 100, 680);
  },
};

export function artwork({ kind, tone, seed }, alt, { decorative = false } = {}) {
  const t = TONES[tone] ?? TONES.dusk;
  const r = rng(seed);
  const id = `${kind}-${tone}-${seed}`;
  const body = (kinds[kind] ?? kinds.court)(r, t).replaceAll('url(#glass)', `url(#glass-${id})`).replaceAll('url(#glow)', `url(#glow-${id})`);
  const label = decorative ? 'aria-hidden="true"' : `role="img" aria-label="${alt.replace(/"/g, '&quot;')}"`;
  return raw(`<svg class="art" viewBox="0 0 800 560" preserveAspectRatio="xMidYMid slice" ${label} focusable="false">
<defs>
<linearGradient id="sky-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t.sky[0]}"/><stop offset="1" stop-color="${t.sky[1]}"/></linearGradient>
<linearGradient id="glass-${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${t.sky[0]}" stop-opacity=".9"/><stop offset="1" stop-color="${t.sky[1]}" stop-opacity=".75"/></linearGradient>
<linearGradient id="glow-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t.accent}" stop-opacity=".95"/><stop offset="1" stop-color="${t.mass2}"/></linearGradient>
</defs>
<rect width="800" height="560" fill="url(#sky-${id})"/>
${[1, 2, 3, 4, 5, 6, 7].map((i) => line(i * 100, 0, i * 100, 560, t.line, 0.12)).join('')}
${body}
${rect(0, GROUND, 800, 90, t.ground)}
${line(0, GROUND, 800, GROUND, t.line, 0.35)}
</svg>`);
}
