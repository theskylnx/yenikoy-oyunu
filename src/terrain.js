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
for (let P of r)
  for (let l of A) {
    let c = P - Dt(l),
      u = It(l, P),
      h = i.length / 3;
    i.push(l, u, P);
    let g = new x0(c < 30 ? "#e5c992" : P > 2750 ? "#97b962" : "#9dba72");
    if (
      (c < 8 && g.lerp(new x0("#a58b6d"),wt((7-c)/6)),
      c >= 30 &&
        P < 2750 &&
        g.lerp(
          new x0("#739142"),
          wt(0.28 + 0.16 * me(l * 0.025) + 0.13 * nt(P * 0.064) + 0.08 * me(l * 0.4 + P)),
        ),
      g.multiplyScalar(0.94 + ke() * 0.1),
      e.push(g.r, g.g, g.b),
      P !== r[0] && l !== A[0])
    ) {
      let p = h - A.length;
      t.push(p - 1, h - 1, h, p - 1, h, p);
    }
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
