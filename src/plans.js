// Keep the roof aligned with the longest mapped wall. Projecting all corners
// into the wall's frame also works for the irregular annexes in the village.
function roofFrame(points) {
  let angle = 0,
    longest = 0;
  for (let i = 1; i < points.length; i++) {
    const dx = points[i][0] - points[i - 1][0],
      dz = points[i][1] - points[i - 1][1];
    const length = dx * dx + dz * dz;
    if (length > longest) {
      longest = length;
      angle = Math.atan2(dz, dx);
    }
  }
  const cos = Math.cos(angle),
    sin = Math.sin(angle);
  const us = points.map(([x, z]) => x * cos + z * sin),
    vs = points.map(([x, z]) => z * cos - x * sin);
  const lo = Math.min(...us),
    hi = Math.max(...us),
    top = Math.min(...vs),
    bottom = Math.max(...vs);
  const u = (lo + hi) / 2,
    v = (top + bottom) / 2;
  let a = (hi - lo) / 2,
    b = (bottom - top) / 2;
  if (a < b) {
    [a, b] = [b, a];
    angle += Math.PI / 2;
  }
  return { x: u * cos - v * sin, z: u * sin + v * cos, angle, a, b };
}
// Metres in the same east/south frame as the road network.
// Reuse one plan for the textured shell, close-up props and Canvas.
let villagePlans;
// Project nearby rings into each wall's local frame. A narrow neighbouring
// corner can obstruct a canopy even when the centre of the door is clear.
function planOpenings(plans) {
  const cells = new Map();
  function visit(points, pad, fn) {
    const xs = points.map((p) => p[0]),
      zs = points.map((p) => p[1]);
    const x0 = Math.floor((Math.min(...xs) - pad) / 32),
      x1 = Math.floor((Math.max(...xs) + pad) / 32);
    const z0 = Math.floor((Math.min(...zs) - pad) / 32),
      z1 = Math.floor((Math.max(...zs) + pad) / 32);
    for (let x = x0; x <= x1; x++) for (let z = z0; z <= z1; z++) fn(x + "," + z);
  }
  for (const plan of plans)
    visit(plan.points, 0, (k) => {
      if (!cells.has(k)) cells.set(k, []);
      cells.get(k).push(plan);
    });
  for (const plan of plans) {
    const neighbours = new Set();
    visit(plan.points, 3, (k) => {
      for (const b of cells.get(k) || []) neighbours.add(b);
    });
    let best = Infinity;
    plan.entryBay = -1;
    for (const [i, e] of plan.edges.entries()) {
      const rings = [];
      for (const b of neighbours) {
        const poly = b.points.map(([x, z]) => [
          (z - e.z) * e.nx - (x - e.x) * e.nz,
          (x - e.x) * e.nx + (z - e.z) * e.nz,
        ]);
        if (
          poly.every((p) => p[1] < 0.001) ||
          poly.every((p) => p[1] > 3) ||
          poly.every((p) => p[0] > e.len / 2) ||
          poly.every((p) => p[0] < -e.len / 2)
        )
          continue;
        rings.push(poly);
      }
      function clear(x, r, depth) {
        if (Math.abs(x) + r > e.len / 2 + 0.001) return false;
        for (const poly of rings) {
          let inside = false;
          for (let j = 0; j < poly.length; j++) {
            const [a, b] = poly[j],
              [c, d] = poly[(j + 1) % poly.length];
            if (b > 0.002 !== d > 0.002 && a + ((0.002 - b) * (c - a)) / (d - b) > x) inside = !inside;
            if (Math.max(b, d) < 0.001 || Math.min(b, d) > depth) continue;
            const start = b === d ? 0 : Math.max(0, Math.min((0.001 - b) / (d - b), (depth - b) / (d - b)));
            const end = b === d ? 1 : Math.min(1, Math.max((0.001 - b) / (d - b), (depth - b) / (d - b)));
            const u = a + (c - a) * start,
              v = a + (c - a) * end;
            if (Math.min(u, v) <= x + r && Math.max(u, v) >= x - r) return false;
          }
          if (inside) return false;
        }
        return true;
      }
      const count = Math.max(1, Math.round(e.len / 3.32)),
        width = e.len / count;
      e.windows = [];
      for (let j = 0; j < count; j++) {
        const x = width * (j + 0.5 - count / 2);
        e.windows.push(width >= 1.8 && clear(x, width * 0.4, 0.65));
        if (width < 1.88 || !clear(x, Math.max(0.85, width * 0.22), 1.4)) continue;
        const cost = (i === plan.front ? -200 : 0) + e.roadCost + Math.abs(j - Math.floor(count / 2)) * 0.5;
        if (cost < best) {
          best = cost;
          plan.entryBay = j;
          plan.entry = [e.x - e.nz * x, e.z + e.nx * x];
          plan.doorEdge = i;
        }
      }
      const center = width * (Math.floor(count / 2) + 0.5 - count / 2);
      e.exposed = clear(0, Math.max(0, e.len / 2 - 0.15), 0.19);
      e.ac = clear(width - e.len / 2, 0.47, 0.88);
      e.clearProjection = (x, r, depth) => clear(x, r, depth);
      e.center = center;
    }
    if (plan.entryBay >= 0) plan.front = plan.doorEdge;
    for (const [i, e] of plan.edges.entries()) {
      const x =
        i === plan.front && plan.entryBay >= 0
          ? (plan.entry[1] - e.z) * e.nx - (plan.entry[0] - e.x) * e.nz
          : e.center;
      e.offset = x;
      e.balcony = e.clearProjection(x, 1.57, 2.83);
      e.canopy = plan.entryBay >= 0 && i === plan.front && e.clearProjection(x, 1.1, 2.5);
      delete e.clearProjection;
    }
  }
}
function houseBase(key, u, v) {
  const plan = villagePlans[key];
  if (centreBuildings[key]?.edge != null || plan.entryBay < 0) return facadeBase(key, u, v);
  const [x, z] = plan.entry,
    e = plan.edges[plan.front];
  return It(x + e.nx * 0.32, z + e.nz * 0.32) + 0.1;
}
function preparePlans() {
  if (villagePlans) return;
  dA.outlines.push(...additionalOutlines);
  const segments = [];
  for (const [, width, line] of dA.roads)
    for (let j = 1; j < line.length; j++) {
      const [x, z] = line[j - 1],
        dx = line[j][0] - x,
        dz = line[j][1] - z;
      if (dx || dz) segments.push({ x, z, dx, dz, len: dx * dx + dz * dz, width });
    }
  villagePlans = [...dA.build, ...dA.outlines.map((r) => ["outline", r])].map(([kind, ring], key) => {
    const points = ring.slice(0, -1),
      n = points.length;
    const signed = points.reduce((sum, [x, z], i) => sum + x * ring[i + 1][1] - z * ring[i + 1][0], 0) / 2;
    if (signed < 0) points.reverse();
    const area = Math.abs(signed),
      roof = roofFrame(ring),
      record = centreBuildings[key];
    const edges = points.map(([x, z], i) => {
      const [u, v] = points[(i + 1) % n],
        len = Math.hypot(u - x, v - z) || 1;
      return { x: (x + u) / 2, z: (z + v) / 2, nx: (v - z) / len, nz: (x - u) / len, len };
    });
    let front = 0,
      score = Infinity;

    for (const [i, e] of edges.entries()) {
      e.roadCost = Infinity;
      for (const s of segments) {
        const a = e.x - s.x,
          b = e.z - s.z,
          t = Math.max(0, Math.min(1, (a * s.dx + b * s.dz) / s.len));
        const dx = t * s.dx - a,
          dz = t * s.dz - b,
          d2 = dx * dx + dz * dz;
        if (d2 > (e.roadCost + 30) ** 2) continue;
        const d = Math.sqrt(d2),
          alignment = (dx * e.nx + dz * e.nz) / (d || 1);
        const cost =
          d - s.width / 2 + 15 * (1 - alignment) + (e.len < 3 ? 45 : 0) - Math.min(4, e.len * 0.22);
        e.roadCost = Math.min(cost, e.roadCost);
        if (cost < score) {
          score = cost;
          front = i;
        }
      }
    }
    if (record?.edge != null) front = signed < 0 ? (2 * n - 2 - record.edge) % n : record.edge;
    const e = edges[front],
      bays = Math.max(1, Math.round(e.len / 3.32)),
      offset = bays % 2 ? 0 : e.len / (2 * bays);
    const entry = [e.x - e.nz * offset, e.z + e.nx * offset];
    // No survey heights in the source. Never treat estimates as measured floors.
    const levels =
      record?.levels ??
      (kind === "service" || area < 50 || roof.b < 2.4
        ? 1
        : area >= 145 && score < 14 && roof.z > 400 && roof.z < 900
          ? 3
          : 2);
    const roofTint = record?.roof == null ? null : "#" + record.roof.toString(16).padStart(6, "0");
    // Two adjoining roof ridges share one footprint. Keep the street perimeter
    // and collision index unchanged. The eaves meet at the two inset corners.
    const wings = record?.twinRoof && ring.length === 9
      ? [ring.slice(0,5),ring.slice(4,9)].map(points => {
          const outline = [...points, points[0]];
          const frame = roofFrame(outline);
          return { points, outline, roof:frame, rise:Math.min(2.4,frame.b*.42+.14) };
        })
      : null;
    return { levels, wings, roofTint, front, roof, entry, edges, points, area, rise: Math.min(2.4, roof.b * 0.42 + 0.14) };
  });
  planOpenings(villagePlans);
}
