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
A = refine(A, -325, -100, 5);
r = refine(r, 525, 825, 5);
for (let P of r)
  for (let l of A) {
    let c = P - Dt(l),
      u = It(l, P),
      h = i.length / 3;
    i.push(l, u, P);
    let g = new x0(c < 30 ? "#ffe1a0" : P > 2750 ? "#97b962" : "#9bcf45");
    if (
      (c > 0 && c < 6 && g.set("#f5c47f"),
      c >= 30 &&
        P < 2750 &&
        g.lerp(
          new x0("#5aaa45"),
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
d5 = seedBeforeGround;
for (let k = 0; k < originalSize; k++) ke();
