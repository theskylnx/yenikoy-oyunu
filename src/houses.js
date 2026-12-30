// Additional facade geometry follows the same footprint winding, entrance,
// bay spacing and storey heights as bv(). Keep only nearby batches on the GPU.
const houseBatches = new Map();
let houseQueue = [],
  houseOriginX = Infinity,
  houseOriginZ = Infinity;

function drawHouseDetail() {
  const x = Kt.position.x,
    z = Kt.position.z;
  if (Math.hypot(x - houseOriginX, z - houseOriginZ) > 10) {
    houseOriginX = x;
    houseOriginZ = z;
    for (const [key, root] of houseBatches) {
      const distance = Math.hypot(root.position.x - x, root.position.z - z);
      root.visible = distance < 100;
      if (distance > 139) {
        Me.remove(root);
        for (const mesh of root.children) mesh.geometry.dispose();
        houseBatches.delete(key);
      }
    }
    houseQueue = [];
    for (const [key, [kind, ring]] of xv.entries()) {
      if (key === 42 || key === 262 || key === 910 || kind === "mosque" || kind === "service" || ring.length < 4 || houseBatches.has(key)) continue;
      if (Math.abs(ring[0][0] - x) > 138 || Math.abs(ring[0][1] - z) > 138) continue;
      const points = ring.slice(0, -1),
        n = points.length;
      const u = points.reduce((sum, p) => sum + p[0], 0) / n,
        v = points.reduce((sum, p) => sum + p[1], 0) / n;
      const distance = Math.hypot(x - u, z - v);
      if (distance < 92) houseQueue.push({ key, points, u, v, distance });
    }
    houseQueue.sort((a, b) => b.distance - a.distance);
  }
  // Bound the effect of a fast travel jump on frame time.
  for (let i = 0; i < 2 && houseQueue.length; i++) {
    const house = houseQueue.pop();
    const root = decorateHouse(house);
    if (root) houseBatches.set(house.key, root);
  }
}

function decorateHouse({ key, points, u, v }) {
  const n = points.length;
  const area =
    points.reduce((a, [x, z], i) => {
      const [bx, bz] = points[(i + 1) % n];
      return a + x * bz - z * bx;
    }, 0) / 2;
  if (Math.abs(area) < 29) return;
  if (area < 0) points.reverse();
  const lengths = points.map(([x, z], i) => {
    const [bx, bz] = points[(i + 1) % n];
    return Math.hypot(bx - x, bz - z);
  });
  const { front, levels, rise, roof } = villagePlans[key];
  const height = levels * 3.12;
  const root = ce(Me, u, houseBase(key, u, v), v);
  const metal = [0x4e5b5d, 0x68564a, 0x47605d, 0x444955][key % 4],
    ivory = 0xe2dac8;
  const trim = [0x9b4934, 0x2b635c, 0x536a79, 0x86583e, 0x8a4344][key % 5];

  if (n === 4 && key % 4 !== 1 && lengths[front] < 28) {
    const ridge = height + rise;
    const chimney = ce(root, roof.x - u, 0, roof.z - v);
    S(chimney, 0xac7960, 0, ridge - 0.31, 0, 0.52, 2.22, 0.52);
    S(chimney, 0x594e47, 0, ridge + 0.8, 0, 0.66, 0.105, 0.66);
    for (const d of [-1, 1]) S(chimney, 0x7d6152, d * 0.21, ridge + 0.95, 0, 0.086, 0.26, 0.36);
    S(chimney, 0x773f34, 0, ridge + 1.11, 0, 0.73, 0.085, 0.74);
  }
  for (let i = 0; i < n; i++) {
    const length = lengths[i];
    if (length < 3.5) continue;
    const [a, b] = points[i],
      [c, d] = points[(i + 1) % n];
    const wall = ce(root, (a + c) / 2 - u, 0, (b + d) / 2 - v, Math.atan2(d - b, a - c));
    const bays = Math.max(1, Math.round(length / 3.32)),
      width = length / bays;
    const edge = villagePlans[key].edges[i],
      door = -edge.offset;
    if (edge.exposed) {
      // Horizon lines, sill courses and downspouts break up flat textured walls.
      S(wall, 0x776d60, 0, 0.06, 0.035, length, 0.18, 0.09);
      S(wall, 0x63594e, 0, height - 0.17, 0.09, length, 0.08, 0.19);
      H(wall, 0xb5ad9f, length / 2 - 0.18, height / 2 - 0.28, 0.084, 0.048, height + 0.25, 0.048, 7);
      for (let j = 1; j < levels; j++) S(wall, ivory, 0, j * 3.12, 0.05, length, 0.106, 0.11);
    }
    if (centreBuildings[key]?.edge != null && front === i) continue;
    if (edge.canopy && length < 30) {
      const canopy = ce(wall, door, 2.69, 0);
      S(canopy, trim, 0, 0, 0.51, 2.14, 0.09, 1.08, 0.13);
      S(canopy, metal, 0, -0.098, 1.045, 2.15, 0.106, 0.061);
      for (const sign of [-1, 1])
        st(canopy, metal, [sign * 0.87, -0.52, 0], [sign * 0.87, -0.08, 0.83], 0.024);
    }
    if (length > 29) continue;
    for (let j = 0; j < levels; j++) {
      const base = j * 3.12;
      if (edge.balcony && j > 0 && (i === front || (key + i) % 4 === 0) && length > 6) {
        const balcony = ce(wall, door, base);
        S(balcony, ivory, 0, 0, 0.563, 3.04, 0.17, 1.19);
        S(balcony, trim, 0, -0.04, 1.16, 3.05, 0.069, 0.039);
        for (const y of [0.2, 1.03]) {
          S(balcony, metal, 0, y, 1.1, 2.96, 0.053, 0.05);
          for (const sign of [-1, 1]) S(balcony, metal, sign * 1.45, y, 0.55, 0.051, 0.053, 1.1);
        }
        for (let k = -7; k <= 7; k++) S(balcony, metal, k * 0.207, 0.55, 1.1, 0.031, 0.96, 0.031);
        for (const sign of [-1, 1])
          for (const z of [0.27, 0.55, 0.82]) S(balcony, metal, sign * 1.45, 0.55, z, 0.031, 0.96, 0.031);
        if ((key + j) % 3 === 0) {
          S(balcony, 0xa45639, 0.71, 0.92, 1.22, 0.83, 0.19, 0.23);
          for (let k = 0; k < 6; k++) {
            const x = 0.39 + k * 0.123;
            C5(balcony, hv, 0x39643a, x, 1.06, 1.22, 0.113, 0.115, 0.125);
            C5(
              balcony,
              hv,
              k % 2 ? 0xba293a : 0xf19084,
              x,
              1.17 + (k % 3) * 0.028,
              1.25,
              0.059,
              0.052,
              0.066,
            );
          }
        }
      }
      if (edge.ac && (key + 3 * i + 5 * j) % 6 === 1 && bays > 1) {
        const ac = ce(wall, length / 2 - width, base + 2.26, 0.21);
        S(ac, 0xddd8c9, 0, 0, 0, 0.83, 0.55, 0.35);
        H(ac, 0x505657, -0.097, 0, 0.178, 0.21, 0.033, 0.21, 14, Math.PI / 2);
        H(ac, 0xadb5ac, -0.097, 0, 0.201, 0.062, 0.028, 0.062, 10, Math.PI / 2);
        for (let k = -2; k <= 2; k++) S(ac, ivory, -0.097, k * 0.067, 0.205, 0.39, 0.016, 0.014);
      }
    }
  }
  return At(root, false);
}
