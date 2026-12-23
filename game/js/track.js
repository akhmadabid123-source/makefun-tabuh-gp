// track.js — closed-spline circuit geometry: centerline sampling,
// nearest-point lookup, item boxes, note pads, start grid.
export function mulberry(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function buildTrack(def, reverse = false) {
  const rng = mulberry(def.seed * 7919);
  const ctrl = [];
  const n = def.lobes * 4;
  for (let i = 0; i < n; i++) {
    const ang = (i / n) * Math.PI * 2;
    const wobble = 1 + 0.34 * Math.sin(def.lobes * ang + def.seed) + (rng() - 0.5) * 0.22;
    ctrl.push({
      x: Math.cos(ang) * def.radius * 1.35 * wobble,
      y: Math.sin(ang) * def.radius * wobble,
    });
  }
  if (reverse) ctrl.reverse();
  const pts = [];
  const per = 14;
  for (let i = 0; i < n; i++) {
    const p0 = ctrl[(i - 1 + n) % n], p1 = ctrl[i], p2 = ctrl[(i + 1) % n], p3 = ctrl[(i + 2) % n];
    for (let j = 0; j < per; j++) {
      const t = j / per, t2 = t * t, t3 = t2 * t;
      pts.push({
        x: 0.5 * ((2 * p1.x) + (-p0.x + p2.x) * t + (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 + (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3),
        y: 0.5 * ((2 * p1.y) + (-p0.y + p2.y) * t + (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 + (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3),
      });
    }
  }
  let length = 0;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length];
    a.s = length;
    length += Math.hypot(b.x - a.x, b.y - a.y);
    a.tx = b.x - a.x; a.ty = b.y - a.y;
    const m = Math.hypot(a.tx, a.ty) || 1; a.tx /= m; a.ty /= m;
    a.nx = -a.ty; a.ny = a.tx;
  }
  const itemBoxes = [], notePads = [];
  for (let i = 0; i < 24; i++) {
    const p = pts[Math.floor((i / 24) * pts.length)];
    const off = (i % 3 - 1) * def.width * 0.26;
    itemBoxes.push({ x: p.x + p.nx * off, y: p.y + p.ny * off, taken: 0 });
  }
  for (let i = 0; i < 24; i++) {
    const p = pts[Math.floor(((i + 0.5) / 24) * pts.length)];
    const off = ((i * 7) % 3 - 1) * def.width * 0.3;
    notePads.push({ x: p.x + p.nx * off, y: p.y + p.ny * off, degree: [1,2,3,5,6,7,6,5,3,2,1,2,3,5,6,7,1,7,6,5,3,2,1,1][i], hit: 0 });
  }
  return { def, pts, length, itemBoxes, notePads, reverse };
}

export function nearest(track, x, y, hint = 0) {
  const pts = track.pts, n = pts.length;
  let best = hint, bd = Infinity;
  for (let k = -40; k <= 40; k++) {
    const i = ((hint + k) % n + n) % n;
    const d = (pts[i].x - x) ** 2 + (pts[i].y - y) ** 2;
    if (d < bd) { bd = d; best = i; }
  }
  const p = pts[best];
  const lateral = (x - p.x) * p.nx + (y - p.y) * p.ny;
  return { index: best, s: p.s, lateral, dist: Math.sqrt(bd), point: p };
}

export function gridSlot(track, slot) {
  const back = 60 + Math.floor(slot / 2) * 56;
  const side = (slot % 2 === 0 ? -1 : 1) * track.def.width * 0.24;
  const start = track.pts[0];
  return {
    x: start.x - start.tx * back + start.nx * side,
    y: start.y - start.ty * back + start.ny * side,
    angle: Math.atan2(start.ty, start.tx),
  };
}
