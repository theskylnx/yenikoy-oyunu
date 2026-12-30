function bv() {
  let i = new Ie.MeshLambertMaterial({ map: kv(), vertexColors: !0, side: Ie.DoubleSide }),
    e = new Ie.MeshLambertMaterial({
      map: Tr("clay_roof_tiles_02"),
      vertexColors: !0,
      side: Ie.DoubleSide,
    }),
    t = new Ie.MeshLambertMaterial({ vertexColors: !0, side: Ie.DoubleSide });
  for (let [A, [r, o]] of xv.entries()) {
    let n = o.slice(0, -1);
    if (n.length < 3) continue;
    let { x: s, z: a } = Lv(n);
    if (r === "mosque" || A === 262 || A === 910) continue;
    const plan = villagePlans[A];
    n = plan.points;
    let l = Mt(s / 156) + "," + Mt(a / 156);
    GP.has(l) || GP.set(l, [F5(), F5(), F5()]);
    let [c, u, h] = GP.get(l),
      g = plan.levels,
      p = houseBase(A, s, a),
      D = p + g * 3.12,
      f = centreBuildings[A]?.wall ?? m9[A % m9.length],
      d = n.map(([Y, F], V) => Lt(Y - n[(V + 1) % n.length][0], F - n[(V + 1) % n.length][1])),
      v = plan.front,
      y = centreBuildings[A]?.roof ?? [16770511, 16107688, 14270394, 16775649, 13154480][A % 5];
    for (let Y = 0; Y < n.length; Y++) {
      let [F, V] = n[Y],
        [Z, N] = n[(Y + 1) % n.length],
        re = sA(1, Math.round(d[Y] / 3.32)),
        O = (Ke, it) => [F + (Z - F) * Ke, p + it, V + (N - V) * Ke];
      const footing = Math.min(
        -5,
        It(F, V) - p - 1,
        It(Z, N) - p - 1,
        It((F + Z) / 2, (V + N) / 2) - p - 1,
      );
      OP(h, [O(0, footing), O(1, footing), O(1, 0), O(0, 0)], 9735293);
      for (let Ke = 0; Ke < g; Ke++)
        for (let it = 0; it < re; it++) {
          let q = it / re,
            le = (it + 1) / re;
          const face = [O(q, Ke * 3.12), O(le, Ke * 3.12), O(le, (Ke + 1) * 3.12), O(q, (Ke + 1) * 3.12)];
          if (!Ke && Y === v && it === plan.entryBay) OP(c, face, f, 12 + (A % 4));
          else if (plan.edges[Y].windows[it]) OP(c, face, f, (A + it + 4 * Ke) % 12);
          else OP(h, face, f);
        }
    }
    if (plan.wings) {
      for (const wing of plan.wings) pitchedRoof(wing.points, wing, D, u, h, y);
    } else pitchedRoof(n, plan, D, u, h, y);
  }
  for (let [A, r, o] of GP.values()) (R5(A, i), R5(r, e), R5(o, t));
  GP.clear();
}
