/**
 * Generates the decorative plant vectors used as section backgrounds.
 *
 * The art is parametric so the shapes stay tunable — edit the numbers, run
 * `npm run gen:botanicals`, and the SVGs in public/images/botanical/ are rebuilt.
 * Everything is drawn in solid black: the stylesheet uses these as CSS masks so
 * the ink comes from a design token, not from the file.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT = new URL("../public/images/botanical/", import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });

/* --- vector helpers -------------------------------------------------------- */

const add = (a, b) => ({ x: a.x + b.x, y: a.y + b.y });
const mul = (a, k) => ({ x: a.x * k, y: a.y * k });
const norm = (a) => {
  const l = Math.hypot(a.x, a.y) || 1;
  return { x: a.x / l, y: a.y / l };
};
const perp = (a) => ({ x: -a.y, y: a.x });
const rot = (a, rad) => ({
  x: a.x * Math.cos(rad) - a.y * Math.sin(rad),
  y: a.x * Math.sin(rad) + a.y * Math.cos(rad),
});
const n2 = (v) => Number(v.toFixed(2));
const P = (p) => `${n2(p.x)} ${n2(p.y)}`;

const cubic = (c, t) => {
  const [a, b, d, e] = c;
  const m = 1 - t;
  const k0 = m * m * m;
  const k1 = 3 * m * m * t;
  const k2 = 3 * m * t * t;
  const k3 = t * t * t;
  return {
    x: k0 * a.x + k1 * b.x + k2 * d.x + k3 * e.x,
    y: k0 * a.y + k1 * b.y + k2 * d.y + k3 * e.y,
  };
};

const tangent = (c, t) => {
  const [a, b, d, e] = c;
  const m = 1 - t;
  return norm({
    x: 3 * m * m * (b.x - a.x) + 6 * m * t * (d.x - b.x) + 3 * t * t * (e.x - d.x),
    y: 3 * m * m * (b.y - a.y) + 6 * m * t * (d.y - b.y) + 3 * t * t * (e.y - d.y),
  });
};


const quad = (a, b, c, t) => {
  const m = 1 - t;
  return {
    x: m * m * a.x + 2 * m * t * b.x + t * t * c.x,
    y: m * m * a.y + 2 * m * t * b.y + t * t * c.y,
  };
};

const quadTangent = (a, b, c, t) =>
  norm({
    x: 2 * (1 - t) * (b.x - a.x) + 2 * t * (c.x - b.x),
    y: 2 * (1 - t) * (b.y - a.y) + 2 * t * (c.y - b.y),
  });

const curveD = (c) => `M${P(c[0])}C${P(c[1])} ${P(c[2])} ${P(c[3])}`;

/** A pointed-both-ends leaf growing from `base` along `dir`. */
function leafD(base, dir, len, wid, curl = 0) {
  const n = perp(dir);
  const tip = add(add(base, mul(dir, len)), mul(n, len * curl));
  const back = mul(dir, -len * 0.32);
  const c1 = add(add(base, mul(dir, len * 0.32)), mul(n, wid));
  const c2 = add(add(tip, back), mul(n, wid));
  const c3 = add(add(tip, back), mul(n, -wid));
  const c4 = add(add(base, mul(dir, len * 0.32)), mul(n, -wid));
  return `M${P(base)}C${P(c1)} ${P(c2)} ${P(tip)}C${P(c3)} ${P(c4)} ${P(base)}Z`;
}

/** Smooth catmull-rom-ish polyline, good enough at these sample rates. */
const polyD = (pts) => pts.map((p, i) => `${i ? "L" : "M"}${P(p)}`).join("");

const svg = (w, h, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" fill="none">\n${body}\n</svg>\n`;

const write = (name, markup) => {
  writeFileSync(join(OUT, name), markup);
  console.log(`  ${name}`);
};

/* --- 1. fern frond --------------------------------------------------------- */

function fern() {
  const [w, h] = [440, 800];
  const spine = [
    { x: 268, y: 792 },
    { x: 214, y: 545 },
    { x: 232, y: 268 },
    { x: 128, y: 16 },
  ];
  const parts = [];
  const count = 16;

  for (let i = 0; i <= count; i += 1) {
    const t = 0.05 + 0.93 * (i / count);
    const at = cubic(spine, t);
    const tan = tangent(spine, t);
    // leaflets fan wide near the base and sweep forward toward the tip
    const spread = (74 - 34 * t) * (Math.PI / 180);
    const len = 146 * Math.sin(Math.PI * t ** 0.68) ** 0.7;
    if (len < 10) continue;
    for (const side of [1, -1]) {
      const dir = rot(tan, spread * side);
      parts.push(
        `<path d="${leafD(at, dir, len, len * 0.13, 0.22 * -side)}" fill="#000"/>`,
      );
    }
  }

  parts.push(
    `<path d="${curveD(spine)}" stroke="#000" stroke-width="5" stroke-linecap="round"/>`,
  );
  return svg(w, h, parts.join("\n"));
}


/* --- 3. grass tuft --------------------------------------------------------- */

function grass() {
  const [w, h] = [660, 460];
  // deterministic pseudo-random so reruns produce identical files
  let seed = 8;
  const rand = () => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  };

  const parts = [];
  const blades = 13;
  for (let i = 0; i < blades; i += 1) {
    const x = 70 + (520 * i) / (blades - 1) + (rand() - 0.5) * 34;
    const lean = ((x - w / 2) / (w / 2)) * 0.5 + (rand() - 0.5) * 0.34;
    const len = 170 + rand() * 270;
    const dir = norm({ x: lean, y: -1 });
    const curl = lean * 0.5 + 0.12;
    const base = { x, y: h };
    parts.push(
      `<path d="${leafD(base, dir, len, 9 + rand() * 5, curl)}" fill="#000"/>`,
    );
    // a few blades carry a seed head, tilted to follow the blade
    if (i % 4 === 1) {
      const n = perp(dir);
      const tip = add(add(base, mul(dir, len * 0.9)), mul(n, len * curl * 0.9));
      const deg = (Math.atan2(dir.y, dir.x) * 180) / Math.PI + 90;
      parts.push(
        `<ellipse cx="${n2(tip.x)}" cy="${n2(tip.y)}" rx="8" ry="30" fill="#000" transform="rotate(${n2(deg)} ${n2(tip.x)} ${n2(tip.y)})"/>`,
      );
    }
  }
  return svg(w, h, parts.join("\n"));
}

/* --- 4. broad leaves (monstera + banana) ----------------------------------- */

/**
 * Builds a broad leaf from a midrib curve and a half-width profile.
 * `notches` cut rounded bites out of the edge — deep ones read as monstera
 * fenestration, shallow ones as a wind-torn banana leaf.
 */
function broadLeaf({ midrib, halfWidth, notches, samples = 260 }) {
  const sides = [];
  for (const side of [1, -1]) {
    const pts = [];
    for (let i = 0; i <= samples; i += 1) {
      const t = i / samples;
      const at = cubic(midrib, t);
      const n = mul(perp(tangent(midrib, t)), side);
      let wRatio = 1;
      for (const cut of notches) {
        if (cut.side !== side && cut.side !== 0) continue;
        const delta = t - cut.at;
        const span = delta >= 0 ? (cut.spanTip ?? cut.span) : (cut.spanBase ?? cut.span);
        const d = Math.abs(delta) / span;
        if (d < 1) wRatio = Math.min(wRatio, 1 - cut.depth * (1 - d * d) ** 0.55);
      }
      pts.push(add(at, mul(n, halfWidth(t) * wRatio)));
    }
    sides.push(side === 1 ? pts : pts.reverse());
  }
  return `${polyD([...sides[0], ...sides[1]])}Z`;
}

function veins(midrib, halfWidth, count, sweep) {
  const out = [];
  for (let i = 1; i <= count; i += 1) {
    const t = (i / (count + 1)) * 0.95 + 0.03;
    const at = cubic(midrib, t);
    const tan = tangent(midrib, t);
    for (const side of [1, -1]) {
      const dir = rot(mul(perp(tan), side), -sweep * side * (Math.PI / 180));
      const end = add(at, mul(dir, halfWidth(t) * 0.94));
      const ctrl = add(add(at, mul(dir, halfWidth(t) * 0.5)), mul(tan, halfWidth(t) * 0.12));
      out.push(`M${P(at)}Q${P(ctrl)} ${P(end)}`);
    }
  }
  return out.join("");
}

function monstera() {
  const [w, h] = [660, 660];
  const midrib = [
    { x: 336, y: 622 },
    { x: 324, y: 452 },
    { x: 344, y: 226 },
    { x: 320, y: 30 },
  ];
  const halfWidth = (t) =>
    286 * Math.sqrt(Math.max(0, 1 - ((t - 0.3) / 0.7) ** 2)) ** 0.8;
  const sweep = (at, depth, side) => ({
    at,
    side,
    depth,
    spanBase: 0.085,
    spanTip: 0.022,
  });
  const notches = [
    sweep(0.19, 0.9, 1),
    sweep(0.4, 0.88, 1),
    sweep(0.6, 0.84, 1),
    sweep(0.78, 0.66, 1),
    sweep(0.25, 0.9, -1),
    sweep(0.46, 0.88, -1),
    sweep(0.66, 0.84, -1),
    sweep(0.83, 0.6, -1),
    // the heart-shaped cleft where the stem meets the blade
    { at: 0.0, span: 0.12, depth: 0.96, side: 0 },
  ];

  return svg(
    w,
    h,
    [
      `<path d="${broadLeaf({ midrib, halfWidth, notches })}" stroke="#000" stroke-width="5" stroke-linejoin="round"/>`,
      `<path d="${curveD(midrib)}" stroke="#000" stroke-width="5" stroke-linecap="round"/>`,
      `<path d="M336 622C336 622 322 656 346 652" stroke="#000" stroke-width="5" stroke-linecap="round"/>`,
    ].join("\n"),
  );
}

function banana() {
  const [w, h] = [820, 520];
  const midrib = [
    { x: 24, y: 486 },
    { x: 268, y: 430 },
    { x: 542, y: 210 },
    { x: 800, y: 34 },
  ];
  const halfWidth = (t) => 132 * Math.sin(Math.PI * t ** 0.62) ** 0.7;
  const notches = [
    { at: 0.26, span: 0.05, depth: 0.5, side: 1 },
    { at: 0.52, span: 0.045, depth: 0.44, side: 1 },
    { at: 0.74, span: 0.04, depth: 0.38, side: 1 },
    { at: 0.36, span: 0.05, depth: 0.48, side: -1 },
    { at: 0.62, span: 0.045, depth: 0.42, side: -1 },
    { at: 0.86, span: 0.035, depth: 0.32, side: -1 },
  ];

  return svg(
    w,
    h,
    [
      `<path d="${broadLeaf({ midrib, halfWidth, notches })}" stroke="#000" stroke-width="4.5" stroke-linejoin="round"/>`,
      `<path d="${curveD(midrib)}" stroke="#000" stroke-width="4.5" stroke-linecap="round"/>`,
      `<path d="${veins(midrib, halfWidth, 22, 34)}" stroke="#000" stroke-width="3" stroke-linecap="round"/>`,
    ].join("\n"),
  );
}


/* --- 6. horizontal vine (the day-rhythm timeline) -------------------------- */

/**
 * A vine trained along a wire, tiled left-to-right under the rhythm timeline.
 * The stem starts and ends on the tile's centre line so tiles butt together
 * cleanly, and the wave stays shallow: each item restarts the tile at its left
 * edge, and the marigold time-marker dot sits right on that seam.
 */
function vine() {
  const [w, h] = [200, 48];
  const mid = h / 2;
  const amp = 2.4;
  const stemY = (x) => mid - amp * Math.sin((2 * Math.PI * x) / w);
  const stemDir = (x) =>
    norm({ x: 1, y: -amp * ((2 * Math.PI) / w) * Math.cos((2 * Math.PI * x) / w) });

  const spine = [];
  for (let i = 0; i <= 90; i += 1) {
    const x = (w * i) / 90;
    spine.push({ x, y: stemY(x) });
  }
  const parts = [
    `<path d="${polyD(spine)}" stroke="#000" stroke-width="1.7" stroke-linecap="round"/>`,
  ];

  // leaves biased upward, away from the copy sitting below the line
  const leaves = [
    { x: 24, side: -1, len: 16 },
    { x: 55, side: 1, len: 11 },
    { x: 88, side: -1, len: 18 },
    { x: 130, side: -1, len: 14 },
    { x: 162, side: 1, len: 12 },
  ];
  for (const { x, side, len } of leaves) {
    const base = { x, y: stemY(x) };
    const dir = rot(stemDir(x), side * 54 * (Math.PI / 180));
    parts.push(
      `<path d="${leafD(base, dir, len, len * 0.4, side * 0.1)}" fill="#000"/>`,
    );
    const stalk = add(base, mul(dir, len * 0.34));
    parts.push(
      `<path d="M${P(base)}L${P(stalk)}" stroke="#000" stroke-width="1.2" stroke-linecap="round"/>`,
    );
  }

  // one curling tendril per tile
  const tx = 108;
  const tBase = { x: tx, y: stemY(tx) };
  const tDir = rot(stemDir(tx), 78 * (Math.PI / 180));
  parts.push(
    `<path d="${tendril(tBase, tDir, 7)}" stroke="#000" stroke-width="1.2" stroke-linecap="round"/>`,
  );

  return svg(w, h, parts.join("\n"));
}

/** A spiral curl that begins exactly at `base` and winds inward. */
function tendril(base, dir, size) {
  const centre = add(base, mul(dir, size));
  const start = Math.atan2(base.y - centre.y, base.x - centre.x);
  const total = 1.7 * 2 * Math.PI;
  const pts = [];
  for (let i = 0; i <= 70; i += 1) {
    const th = (total * i) / 70;
    const r = size * (1 - 0.6 * (th / total));
    pts.push({
      x: centre.x + r * Math.cos(start + th),
      y: centre.y + r * Math.sin(start + th),
    });
  }
  return polyD(pts);
}


/* --- 7. arch vine (the framed portrait on the home page) ------------------- */

/**
 * A vine trained around an arch: two stems rooted at the bottom corners that
 * climb the sides and meet over the top.
 *
 * The geometry mirrors what `border-radius: 999px 999px …` actually resolves
 * to on a 2:3 box — the browser clamps the top radii to half the width, giving
 * a true semicircular cap over straight sides. `pad` is the breathing room the
 * stylesheet reserves around the photo; `out` is how far outside the photo's
 * edge the stem runs.
 */
function archVine({ w = 600, h = 900, pad = 66, out = 18 } = {}) {
  const cx = pad + w / 2;
  const cy = pad + w / 2;
  const R = w / 2 + out;
  const xL = cx - R;
  const xR = cx + R;
  const yFoot = pad + h + 10;
  const straight = yFoot - cy;
  const arc = Math.PI * R;
  const S = 2 * straight + arc;

  // position and travel direction at arc length s, walking up the left side,
  // over the cap, and back down the right
  const at = (s) => {
    if (s <= straight) {
      return { p: { x: xL, y: yFoot - s }, t: { x: 0, y: -1 } };
    }
    if (s <= straight + arc) {
      const th = Math.PI - (s - straight) / R;
      return {
        p: { x: cx + R * Math.cos(th), y: cy - R * Math.sin(th) },
        t: { x: Math.sin(th), y: Math.cos(th) },
      };
    }
    return { p: { x: xR, y: cy + (s - straight - arc) }, t: { x: 0, y: 1 } };
  };

  // the stem meanders a little around that ideal line
  const wobble = (s) => 4.5 * Math.sin((2 * Math.PI * s) / 118);
  const point = (s) => {
    const { p, t } = at(s);
    return add(p, mul(perp(t), wobble(s)));
  };

  const spine = [];
  const steps = 620;
  for (let i = 0; i <= steps; i += 1) spine.push(point((S * i) / steps));
  const parts = [
    `<path d="${polyD(spine)}" stroke="#000" stroke-width="4" stroke-linecap="round"/>`,
  ];

  // perp(t) points toward the photo, so side = 1 tucks a leaf behind it
  let n = 0;
  for (let s = 26; s < S - 20; s += 52, n += 1) {
    const side = n % 2 ? 1 : -1;
    const taper = Math.abs(s - S / 2) / (S / 2);
    const len = side === 1 ? 16 + 7 * taper : 23 + 11 * taper;
    const { t } = at(s);
    const base = point(s);
    const dir = rot(t, side * 54 * (Math.PI / 180));
    parts.push(
      `<path d="${leafD(base, dir, len, len * 0.42, side * 0.12)}" fill="#000"/>`,
    );
    parts.push(
      `<path d="M${P(base)}L${P(add(base, mul(dir, len * 0.3)))}" stroke="#000" stroke-width="2.4" stroke-linecap="round"/>`,
    );
    // an outward tendril now and then
    if (n % 5 === 2) {
      const tDir = rot(t, -80 * (Math.PI / 180));
      parts.push(
        `<path d="${tendril(base, tDir, 11)}" stroke="#000" stroke-width="2.4" stroke-linecap="round"/>`,
      );
    }
  }

  return svg(w + 2 * pad, h + 2 * pad, parts.join("\n"));
}


/* --- 8. canopy, palm, clump ------------------------------------------------ */

/** A spreading rain-tree bough — reads as a canopy leaning in from a corner. */
function canopy() {
  const [w, h] = [880, 540];
  const bough = [
    { x: 6, y: 506 },
    { x: 286, y: 476 },
    { x: 522, y: 246 },
    { x: 874, y: 116 },
  ];
  const parts = [
    `<path d="${curveD(bough)}" stroke="#000" stroke-width="9" stroke-linecap="round"/>`,
  ];

  const shoots = 7;
  for (let i = 0; i < shoots; i += 1) {
    const t = 0.1 + (0.82 * i) / (shoots - 1);
    const at = cubic(bough, t);
    const tan = tangent(bough, t);
    const side = i % 2 ? 1 : -1;
    const lift = rot(tan, side * 46 * (Math.PI / 180));
    const len = 196 - 74 * t + (i % 3) * 28;
    const tip = add(at, mul(lift, len));
    const ctrl = add(
      add(at, mul(lift, len * 0.55)),
      mul(perp(lift), side * len * 0.16),
    );
    parts.push(
      `<path d="M${P(at)}Q${P(ctrl)} ${P(tip)}" stroke="#000" stroke-width="4" stroke-linecap="round"/>`,
    );
    // bipinnate leaflets down each shoot
    const pairs = 6;
    for (let k = 1; k <= pairs; k += 1) {
      const u = k / (pairs + 1);
      const p = quad(at, ctrl, tip, u);
      const d = quadTangent(at, ctrl, tip, u);
      const ll = 9 + 27 * Math.sin(Math.PI * u) ** 0.6;
      for (const sgn of [1, -1]) {
        const dir = rot(d, sgn * 58 * (Math.PI / 180));
        parts.push(`<path d="${leafD(p, dir, ll, ll * 0.26)}" fill="#000"/>`);
      }
    }
  }
  return svg(w, h, parts.join("\n"));
}

/** A fan palm rising from a single crown. */
function palm() {
  const [w, h] = [660, 540];
  const base = { x: 330, y: 532 };
  const parts = [];
  const blades = 11;
  for (let i = 0; i < blades; i += 1) {
    const f = i / (blades - 1);
    const rad = (-168 + 156 * f) * (Math.PI / 180);
    const dir = { x: Math.cos(rad), y: Math.sin(rad) };
    const len = 288 + 214 * Math.sin(Math.PI * f);
    const curl = (f - 0.5) * 0.2;
    parts.push(
      `<path d="${leafD(base, dir, len, len * 0.08, curl)}" stroke="#000" stroke-width="4"/>`,
    );
    const tip = add(add(base, mul(dir, len)), mul(perp(dir), len * curl));
    parts.push(
      `<path d="M${P(base)}L${P(tip)}" stroke="#000" stroke-width="2.4"/>`,
    );
  }
  return svg(w, h, parts.join("\n"));
}

/** A clump of broad veined leaves, for sitting in a bottom corner. */
function cluster() {
  const [w, h] = [720, 540];
  const base = { x: 360, y: 532 };
  const parts = [];
  const leaves = 5;
  for (let i = 0; i < leaves; i += 1) {
    const f = i / (leaves - 1);
    const rad = (-154 + 128 * f) * (Math.PI / 180);
    const dir = { x: Math.cos(rad), y: Math.sin(rad) };
    const len = 316 + 146 * Math.sin(Math.PI * f);
    const curl = (f - 0.5) * 0.18;
    const halfWidth = len * 0.25;
    parts.push(
      `<path d="${leafD(base, dir, len, halfWidth, curl)}" stroke="#000" stroke-width="4.5"/>`,
    );
    const n = perp(dir);
    parts.push(
      `<path d="M${P(base)}L${P(add(add(base, mul(dir, len)), mul(n, len * curl)))}" stroke="#000" stroke-width="3"/>`,
    );
    for (let k = 1; k <= 5; k += 1) {
      const u = k / 6;
      const on = add(add(base, mul(dir, len * u)), mul(n, len * curl * u));
      for (const sgn of [1, -1]) {
        const vd = rot(dir, sgn * 54 * (Math.PI / 180));
        const reach = halfWidth * Math.sin(Math.PI * u) * 0.85;
        parts.push(
          `<path d="M${P(on)}L${P(add(on, mul(vd, reach)))}" stroke="#000" stroke-width="2"/>`,
        );
      }
    }
  }
  return svg(w, h, parts.join("\n"));
}





/* --- 5. paper grain -------------------------------------------------------- */

function grain() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="220" viewBox="0 0 220 220">
<filter id="g" x="0" y="0" width="100%" height="100%">
<feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="3" stitchTiles="stitch" result="n"/>
<feColorMatrix in="n" type="matrix" values="0 0 0 0 0.149 0 0 0 0 0.22 0 0 0 0 0.173 0.2 0.2 0.2 0 -0.275"/>
</filter>
<rect width="220" height="220" filter="url(#g)"/>
</svg>
`;
}

/* --- build ----------------------------------------------------------------- */

console.log("generating botanicals →", OUT);
write("fern.svg", fern());
write("grass.svg", grass());
write("monstera.svg", monstera());
write("banana.svg", banana());
write("vine.svg", vine());
write("arch-vine.svg", archVine());
write("canopy.svg", canopy());
write("palm.svg", palm());
write("cluster.svg", cluster());
write("grain.svg", grain());
