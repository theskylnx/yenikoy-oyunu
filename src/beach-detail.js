// Offsets and colours sampled from the original seeded 3D parasols. Canvas
// must not generate the farm's random sequence just to display these.
const beachParasols = [
  [14.179, "15bab7"],
  [13.83, "15bab7"],
  [11.43, "15bab7"],
  [13.234, "f9ab09"],
  [11.368, "15bab7"],
  [13.178, "1376b6"],
  [13.043, "1376b6"],
  [15.208, "f9ab09"],
  [12.117, "ff5141"],
  [12.867, "15bab7"],
  [16.434, "f9ab09"],
  [16.298, "1376b6"],
  [16.958, "15bab7"],
  [15.876, "1376b6"],
  [15.264, "f9ab09"],
  [13.888, "1376b6"],
  [13.077, "15bab7"],
  [16.771, "1376b6"],
  [15.322, "f9ab09"],
  [12.259, "1376b6"],
  [12.299, "f9ab09"],
  [13.188, "1376b6"],
  [13.793, "ff5141"],
  [11.257, "f9ab09"],
  [16.228, "15bab7"],
  [12.212, "1376b6"],
].map(([offset, hex], i) => {
  const u = (i < 13 ? i - 14 : i - 11) * 5.7;
  return [u, Dt(u) + offset, "#" + hex];
});
const beachTiles = new Map();
function beachRoad(x, z) {
  for (const [, width, points] of dA.roads) {
    const radius = width * 0.5 + 1.7;
    for (let j = 1; j < points.length; j++) {
      const [u, v] = points[j - 1],
        [a, b] = points[j];
      if (
        x < Math.min(u, a) - radius ||
        x > Math.max(u, a) + radius ||
        z < Math.min(v, b) - radius ||
        z > Math.max(v, b) + radius
      )
        continue;
      const dx = a - u,
        dz = b - v,
        t = wt(((x - u) * dx + (z - v) * dz) / (dx * dx + dz * dz || 1));
      if (Math.hypot(x - u - t * dx, z - v - t * dz) < radius) return true;
    }
  }
  return false;
}
function beachTile(k) {
  if (beachTiles.has(k)) return beachTiles.get(k);
  const grass = [],
    pebbles = [];
  let seed = k + 89765;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let j = 0; j < 8; j++) {
    const u = k * 36 + rand() * 36,
      v = Dt(u) + 24 + rand() * 4.5;
    if (Math.abs(u) < 3 || NP(u, v, 1.6) || di(u, v) || beachRoad(u, v)) continue;
    for (let l = 0; l < 3; l++) {
      const x = u + rand() * 1.3, z = v + rand() * 0.95, h = 0.28 + rand() * 0.48;
      // Check the actual tuft, not just its cluster centre. Keep the 15
      // beach benches, promenade planters and the jetty surfaces free.
      const seatX = 14 * Math.round(x / 14);
      if (Math.abs(seatX) <= 98 && Math.abs(x - seatX) < 1.85 &&
          Math.abs(z - Dt(seatX) - 24) < 1.15) continue;
      if (promenadeStops.some((p) => Math.hypot(p.x - x, p.z - z) < 3.8)) continue;
      if (di(x, z) || NP(x, z, 0.65) || beachRoad(x, z)) continue;
      grass.push([x, z, h]);
    }
  }
  for (let j = 0; j < 35; j++) {
    const u = k * 36 + rand() * 36;
    const v = Dt(u) + 2.3 + 0.58 * Math.sin(u * 0.82) + rand() * 0.8;
    if (!di(u, v) && !beachRoad(u, v)) pebbles.push([u, v, 0.037 + rand() * 0.097]);
  }
  const tile = { grass, pebbles };
  beachTiles.set(k, tile);
  return tile;
}
function buildBeachTile(k, tile) {
  const group = ce(Me);
  for (const [u, v, h] of tile.grass) {
    const y = It(u, v) - 0.09;
    for (let j = -3; j <= 3; j++) {
      const a = j * 0.135;
      const color = [0x878740, 0x9e9b50, 0xbfb363, 0x767d3a][(j + 3) & 3];
      st(
        group,
        color,
        [u + a * 0.33, y, v],
        [u + a * h * 1.4, y + h * (1 - Math.abs(a)), v + Math.cos(j * 2) * h * 0.33],
        0.016,
        3,
      );
    }
    st(group, 0xd0b26a, [u, y, v], [u + 0.12, y + h * 1.3, v + 0.15], 0.012, 4);
  }
  for (const [u, v, r] of tile.pebbles)
    H(group, r > 0.09 ? 0xa68d75 : 0xdcc39b, u, It(u, v) - 0.018, v, r, 0.08, r * 0.6, 6);
  if (k === -1) {
    const tower = ce(group, -6, It(-6, RA + 7), RA + 7, Math.PI);
    const ivory = 0xfff8de,
      red = 0xe54b2f;
    for (const d of [-1, 1]) {
      for (const h of [2.9, 3.35]) S(tower, ivory, d * 1.42, h, 0, 0.06, 0.075, 2.55);
      S(tower, ivory, d * 0.55, 1.6, 1.32, 0.073, 3.25, 0.073);
      S(tower, ivory, d * 0.55, 0.64, 1.78, 0.073, 1.37, 0.073);
      st(tower, ivory, [d * 0.55, 1.32, 1.78], [d * 0.55, 3.22, 1.32], 0.04);
      st(tower, ivory, [d * 1.42, 0.2, 1.24], [d * 1.42, 2.39, -1.24], 0.055);
      st(tower, ivory, [d * 1.42, 0.2, -1.24], [d * 1.42, 2.39, 1.24], 0.055);
      const ring = (t) => [d * 1.52, 1.81 + 0.42 * Math.cos(t), -0.7 + 0.42 * Math.sin(t)];
      for (let i = 0; i < 24; i++)
        st(
          tower,
          i % 6 < 2 ? ivory : red,
          ring((i * Math.PI) / 12),
          ring(((i + 1) * Math.PI) / 12),
          0.092,
          7,
        );
    }
  }
  tile.group = At(group, false);
}
function drawBeachDetail() {
  for (const [k, t] of beachTiles) {
    if (!t.group) continue;
    const u = k * 36 + 18;
    const distance = Math.hypot(u - ze, Dt(u) - Ve);
    t.group.visible = distance < 136;
    if (distance > 205) {
      Me.remove(t.group);
      for (const mesh of t.group.children) mesh.geometry.dispose();
      beachTiles.delete(k);
    }
  }
  if (ze < -2820 || ze > 410 || Math.abs(Ve - Dt(ze)) > 115) return;
  for (
    let k = Math.max(-76, Math.floor((ze - 67) / 36));
    k <= Math.min(9, Math.floor((ze + 67) / 36));
    k++
  ) {
    const tile = beachTile(k);
    if (!tile.group) buildBeachTile(k, tile);
  }
}
function paintBeachDetail({ near, at, box, oval, path, shadow, label, time }) {
  if (ze < -3000 || ze > 550 || Math.abs(Ve - Dt(ze)) > 260) return;
  for (let k = -76; k <= 9; k++) {
    if (!near(k * 36 + 18, Dt(k * 36 + 18), 45)) continue;
    const { grass, pebbles } = beachTile(k);
    for (const [u, v, r] of pebbles)
      if (near(u, v)) oval(u, v, r, r * 0.61, r > 0.09 ? "#a68d75" : "#d2b38b", u);
    for (const [u, v, h] of grass)
      if (near(u, v)) {
        shadow(u, v, h * 0.58, h * 0.26);
        for (let j = -2; j <= 2; j++)
          path(
            [
              [u, v],
              [u + 0.21 * j * h + 0.09 * Math.sin(time * 1.6 + v), v - h * (1 - 0.24 * Math.abs(j))],
            ],
            j % 2 ? "#81803c" : "#b5a351",
            0.061,
          );
      }
  }
  const white = "#fff9eb",
    red = "#c8442d";
  for (let j = -21; j <= 21; j++) {
    const u = j * 6,
      v = Dt(u) - 14;
    if (near(u, v)) {
      oval(u, v, 0.22, 0.22, "#e86324");
      oval(u - 0.05, v - 0.08, 0.08, 0.054, white);
    }
  }
  for (let j = -7; j <= 7; j++) {
    const u = j * 14,
      v = Dt(u) + 24;
    if (near(u, v, 2)) {
      shadow(u, v, 1.27, 0.48);
      box(u, v, 2.44, 0.63, "#bf905d");
      box(u, v + 0.28, 2.46, 0.14, "#6d4d34");
    }
  }
  for (const [u, v, color] of beachParasols)
    if (near(u, v, 2)) {
      for (const d of [-1, 1]) {
        box(u + d * 0.78, v, 0.72, 2.15, white);
        box(u + d * 0.78, v, 0.61, 1.81, color);
      }
      shadow(u + 0.42, v + 0.36, 1.45, 1.45);
      at(u, v, 0, () => {
        const tip = (j) => [1.41 * Math.sin((j * Math.PI) / 5), 1.41 * Math.cos((j * Math.PI) / 5)];
        for (let j = 0; j < 10; j++) path([[0, 0], tip(j), tip(j + 1)], j % 2 ? color : white);
        oval(0, 0, 0.11, 0.11, "#f5d194");
      });
    }
  if (near(-6, RA + 7, 3)) {
    shadow(-5.38, RA + 7.73, 2.19, 2);
    box(-6, RA + 7, 3.89, 3.5, white);
    box(-6, RA + 7, 3.72, 3.33, red);
    box(-6, RA + 7, 1.96, 0.55, white);
    box(-6, RA + 7, 0.55, 1.96, white);
    label(-6, RA + 7, "Cankurtaran", red, 2.22);
  }
  for (const d of [-1, 1]) {
    const u = d * 4,
      v = RA + 5 + d * 1.554;
    box(u, v, 0.091, 0.95, white);
    box(u + 0.44, v - 0.33, 0.95, 0.45, red);
  }
}
