// A pitched roof is the lower envelope of four planes. Clip each footprint
// triangle separately so even L-shaped annexes keep their true perimeter.
function pitchedRoof(points, plan, height, roofBatch, trimBatch, color) {
  const { roof, rise } = plan;
  const c = Math.cos(roof.angle),
    s = Math.sin(roof.angle);
  const local = ([x, z]) => [(x - roof.x) * c + (z - roof.z) * s, (z - roof.z) * c - (x - roof.x) * s];
  const distances = ([u, v]) => [roof.a - u, roof.a + u, roof.b - v, roof.b + v];
  const world = ([u, v], h) => [roof.x + u * c - v * s, h, roof.z + u * s + v * c];
  const top = (p, k) => world(p, height + 0.08 + (rise * distances(p)[k]) / roof.b);
  function clip(poly, k, j) {
    const out = [];
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i],
        b = poly[(i + 1) % poly.length],
        da = distances(a),
        db = distances(b);
      const x = da[j] - da[k],
        y = db[j] - db[k];
      if (x >= 0) out.push(a);
      if (x * y < 0) out.push([a[0] + ((b[0] - a[0]) * x) / (x - y), a[1] + ((b[1] - a[1]) * x) / (x - y)]);
    }
    return out;
  }
  const vertices = points.map(local);
  const triangles = Ie.ShapeUtils.triangulateShape(
    points.map(([x, z]) => new Ie.Vector2(x, z)),
    [],
  );
  for (let k = 0; k < 4; k++) {
    function face(p) {
      for (let j = 0; j < 4 && p.length; j++) if (j !== k) p = clip(p, k, j);
      return p;
    }
    for (const tri of triangles) {
      const p = face(tri.map((i) => vertices[i]));
      for (let j = 2; j < p.length; j++)
        OP(roofBatch, [top(p[0], k), top(p[j - 1], k), top(p[j], k)], color);
    }
    for (let i = 0; i < vertices.length; i++) {
      const start = vertices[i],
        end = vertices[(i + 1) % vertices.length],
        d0 = distances(start),
        d1 = distances(end);
      let lo = 0,
        hi = 1;
      for (let j = 0; j < 4; j++) {
        const u = d0[j] - d0[k],
          v = d1[j] - d1[k];
        if (u < 0 && v < 0) {
          hi = -1;
          break;
        }
        if (u < 0) lo = Math.max(lo, u / (u - v));
        else if (v < 0) hi = Math.min(hi, u / (u - v));
      }
      if (hi - lo < 1e-7) continue;
      const along = (t) => start.map((n, h) => n + (end[h] - n) * t),
        a = along(lo),
        b = along(hi);
      OP(trimBatch, [world(a, height), world(b, height), top(b, k), top(a, k)], 0x966e58);
    }
  }
}
