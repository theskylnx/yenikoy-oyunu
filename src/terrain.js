let i = [],
  e = [],
  t = [],
  A = [],
  r = [];
for (let P = -3748; P <= 3600; P += P < -2360 ? 6 : ot(P) < 95 ? 5 : ot(P) < 1e3 ? 21 : 88) A.push(P);
for (
  let P = -2700;
  P < 8200;
  P += P < -1200 ? 8 : ot(P) < 510 ? 7 : ot(P) < 1200 ? 17 : P < 2650 ? 38 : 133
)
  r.push(P);
// Retain the original procedural sequence for all later farm assets.
const originalSize = A.length * r.length;
const seedBeforeGround = d5;
// Match the 25 m elevation grid around the village. Extra samples keep
// the visible ground, walking height and the narrow roads together.
function refine(axis, from, to, step) {
  const inside = axis.filter((value) => value < from || value > to);
  for (let value = from; value <= to; value += step) inside.push(value);
  return inside.sort((a, b) => a - b);
}
// Reduce colour bleeding across the harbour wall and beach at low tide.
A = refine(A, -3480, -3140, 4);
r = refine(r, -2380, -1860, 4);
A = refine(A, -2340, -520, 8);
A = refine(A, -520, 180, 5);
r = refine(r, -380, 80, 5);
r = refine(r, 525, 825, 5);
// The coast in both modes is a piecewise linear function sampled every
// metre. Subdivide only where a chord would miss a bend by over 35 cm.
const shoreColumns = [A[0]];
function traceShore(left, right) {
  let split = null, error = 0.35;
  const lo = Dt(left), slope = (Dt(right) - lo) / (right - left);
  for (let u = left + 1; u < right; u++) {
    const miss = Math.abs(Dt(u) - lo - (u - left) * slope);
    if (miss > error) { split = u; error = miss; }
  }
  if (split !== null) {
    traceShore(left, split);
    traceShore(split, right);
  } else shoreColumns.push(right);
}
for (let k = 1; k < A.length; k++) traceShore(A[k - 1], A[k]);
A = shoreColumns;
function groundPoint(l, P) {
  const c = P - Dt(l), h = i.length / 3;
  i.push(l, It(l, P), P);
  const g = new x0(c < 30 ? "#e5c992" : P > 2750 ? "#97b962" : "#9dba72");
  if (c < 8) g.lerp(new x0("#a58b6d"), wt((7 - c) / 6));
  if (c >= 30 && P < 2750)
    g.lerp(new x0("#739142"),
      wt(0.28 + 0.16 * me(l * 0.025) + 0.13 * nt(P * 0.064) + 0.08 * me(l * 0.4 + P)));
  g.multiplyScalar(0.94 + ke() * 0.1);
  e.push(g.r, g.g, g.b);
  return h;
}
// Keep the rectangular base grid addressable for the road grading below.
for (let P of r) for (let l of A) groundPoint(l, P);
// Give the sand and submerged floor a shared edge exactly at Dt(x).
// Connect the two sides separately so no triangle shortcuts across a bay.
function beachColumn(col) {
  const x = A[col], z = Dt(x), sea = [], land = [];
  for (let row = 0; row < r.length; row++) {
    const vertex = row * A.length + col;
    if (r[row] < z - 4) sea.push(vertex);
    if (r[row] > z + 7) land.push(vertex);
  }
  const rim = [-4, 0, 1, 4, 7].map(offset => groundPoint(x, z + offset));
  return { sea: [...sea, rim[0]], rim, land: [rim[4], ...land] };
}
function joinBanks(a, b) {
  let j = 0, k = 0;
  while (j + 1 < a.length || k + 1 < b.length) {
    if (k + 1 === b.length ||
        (j + 1 < a.length && i[a[j + 1] * 3 + 2] < i[b[k + 1] * 3 + 2])) {
      t.push(a[j], a[j + 1], b[k]);
      j++;
    } else {
      t.push(a[j], b[k + 1], b[k]);
      k++;
    }
  }
}
let west = beachColumn(0);
for (let col = 1; col < A.length; col++) {
  const east = beachColumn(col);
  joinBanks(west.sea, east.sea);
  joinBanks(west.land, east.land);
  for (let k = 1; k < west.rim.length; k++)
    t.push(west.rim[k - 1], west.rim[k], east.rim[k],
      west.rim[k - 1], east.rim[k], east.rim[k - 1]);
  west = east;
}
// Fit the rendered verges to the centre-line grades of the original road mesh.
// The height sampler and saved world coordinates remain unchanged.
for (const [, width, points] of dA.roads) {
  if (width < 4) continue;
  for (let k = 1; k < points.length; k++) {
    const [x, z] = points[k - 1],
      [u, v] = points[k],
      dx = u - x,
      dz = v - z,
      length = Math.hypot(dx, dz);
    if (!length || x < -3510 || x > 550 || z < -2400 || z > 1090) continue;
    const margin = width / 2 + 5;
    for (let row = 0; row < r.length; row++) {
      const p = r[row];
      if (p < Math.min(z, v) - margin || p > Math.max(z, v) + margin) continue;
      for (let col = 0; col < A.length; col++) {
        const q = A[col];
        if (q < Math.min(x, u) - margin || q > Math.max(x, u) + margin) continue;
        const t = wt(((q - x) * dx + (p - z) * dz) / (length * length));
        const dist = Math.hypot(q - x - t * dx, p - z - t * dz);
        if (dist >= margin) continue;
        const index = (row * A.length + col) * 3 + 1;
        const grade = It(x + t * dx, z + t * dz);
        i[index] = Math.min(i[index], LA(i[index], grade - 0.08, wt((margin - dist) / 3)));
      }
    }
  }
}
d5 = seedBeforeGround;
for (let k = 0; k < originalSize; k++) ke();
