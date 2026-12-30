// Karaburun. Reconstruct the original mooring layout without advancing the farm RNG.
// K6 consumes one draw per original terrain vertex, two on the plane, four per rock,
// then one per boat plus ten fenders. WebGL uses the actual I4 meshes.
let harborData, harborScene;
function harborLayout() {
  if (harborData) return harborData;
  let seed = 177,
    nx = 0,
    nz = 0;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let u = -3748; u <= 3600; u += u < -2360 ? 6 : Math.abs(u) < 95 ? 5 : Math.abs(u) < 1000 ? 21 : 88)
    nx++;
  for (
    let v = -2700;
    v < 8200;
    v += v < -1200 ? 8 : Math.abs(v) < 510 ? 7 : Math.abs(v) < 1200 ? 17 : v < 2650 ? 38 : 133
  )
    nz++;
  for (let i = 0; i < nx * nz + 2; i++) random();
  const posts = [],
    rocks = [],
    fleet = [],
    rigs = [];
  [...dA.jetties, dA.quay].forEach((ring, k) => {
    for (let j = 1; j < ring.length; j++) {
      if (k === 11 && (j > 28 || j < 13)) continue;
      const [u, v] = ring[j - 1],
        [a, b] = ring[j],
        len = Math.hypot(a - u, b - v);
      for (let d = 0; d < len; d += k === 11 ? 5 : k === 3 ? 1.36 : 1.89) {
        if (k === 11) posts.push([u + ((a - u) * d) / len, v + ((b - v) * d) / len]);
        else {
          const width = 0.85 + random() * 0.92;
          const color = ["#989086", "#6e6d68", "#b9ada1", "#858789"][Math.floor(random() * 4)];
          random(); // height
          const angle = random() * 2;
          if (flatMode) rocks.push([u + ((a - u) * d) / len, v + ((b - v) * d) / len, width, color, angle]);
        }
      }
    }
  });
  // Match K6: the higher-precision breakwaters have one fewer rock.
  for (let i = 0; i < 4; i++) random();
  for (let i = 0; i < 23; i++) {
    let [u, v, yaw, size] =
      i === 22
        ? [-3301, -2204, -1.4, 1.08]
        : i === 21
          ? [-3245, -2160, 0.94, 1.42]
          : i < 10
            ? [-3401, -2107 - i * 14, 1.52, 0.77 + random() * 0.58]
            : [-3358 + 13 * (i - 10), -2284 + 2 * (i - 10), 0.14, 0.96 + random() * 0.69];
    for (let j = 0; j < 10; j++) random();
    if (!flatMode) size = Y6[i].scale.x;
    const color =
      "#" + [1666483, 14501430, 2327945, 4286614][(i > 20 ? i - 21 : i) % 4].toString(16).padStart(6, "0");
    // Attach to the stern rail of each I4 hull, not the air above its deck.
    const side = (i % 2 ? 1 : -1) * (1.62 - 0.016 * 16 - 0.073);
    const a = u + size * (side * Math.cos(yaw) - 3.54 * Math.sin(yaw)),
      b = v + size * (-side * Math.sin(yaw) - 3.54 * Math.cos(yaw));
    if (i < 21) {
      // Keep the northern bollards on the actual quay, including their bases.
      const [x0, z0] = dA.quay[28], [x1, z1] = dA.quay[29];
      const [p, q] =
        i < 10
          ? posts.reduce((best, pt) =>
              Math.hypot(pt[0] - a, pt[1] - b) < Math.hypot(best[0] - a, best[1] - b) ? pt : best,
            )
          : [a, z0 + ((a - x0) * (z1 - z0)) / (x1 - x0) - 0.28];
      if (i >= 10) posts.push([p, q]);
      rigs.push({ a, b, p, q, size });
    }
    fleet.push({ u, v, yaw, size, color });
  }
  return (harborData = { posts, fleet, rigs, rocks });
}
const dockGear = [
  [-3411.6, -2130],
  [-3417.3, -2168],
  [-3418.8, -2209],
  [-3420, -2237],
  [-3355, -2301.6],
  [-3316, -2295.6],
  [-3277, -2289.5],
];
// The west wall narrows at the last light. Match the setback in the base mesh.
const quayLights = Array.from({ length: 6 }, (_, i) => [i === 5 ? -3417.4 : -3416, -2101 - i * 25]);
function drawHarbor(time) {
  const here = ze < -3000 && ze > -3700 && Ve < -1820 && Ve > -2600;
  if (harborScene) harborScene.root.visible = here;
  if (!here) return;
  const { rigs } = harborLayout();
  if (!harborScene) {
    const root = ce(Me),
      solid = ce(root),
      black = 0x303e47,
      ivory = 0xffefca;
    const lamps = new Ie.MeshBasicMaterial({ color: 0xffdf93 });
    for (const [u, v] of quayLights) {
      S(root, lamps, u + 1.2, 8.09, v, 0.71, 0.061, 0.31);
      H(solid, black, u, 1.89, v, 0.208, 0.14, 0.25);
      H(solid, 0x47555b, u, 2.2, v, 0.126, 0.52, 0.166);
      H(solid, 0xecc04f, u, 2.37, v, 0.14, 0.063, 0.145);
    }
    for (const [u, v] of dockGear) {
      const g = ce(solid, u, 1.82, v, u < -3400 ? Math.PI / 2 : -0.153);
      H(g, black, 0, 0.78, 0, 0.045, 1.6);
      H(g, black, 0, 0.04, 0, 0.17, 0.08);
      const arc = (t) => [0.46 * Math.cos(t), 1.07 + 0.46 * Math.sin(t), 0.16];
      for (let j = 0; j < 24; j++)
        st(
          g,
          j % 6 < 2 ? ivory : 0xeb5025,
          arc((j * Math.PI) / 12),
          arc(((j + 1) * Math.PI) / 12),
          0.109,
          7,
        );
      for (let j = 0; j < 3; j++) {
        const h = 0.144 + j * 0.29;
        S(g, j === 1 ? 0x267d83 : 0x2f5c80, 1.23, h, 0, 0.98, 0.28, 0.72);
        S(g, 0x659bac, 1.23, h + 0.12, 0, 1.02, 0.048, 0.75);
        for (let m = -3; m <= 3; m++) S(g, black, 1.23 + 0.12 * m, h, 0.363, 0.083, 0.086, 0.016);
      }
      for (let j = 0; j < 5; j++) {
        C5(g, hv, 0xc4d4d9, 1.23, 0.88, j * 0.133 - 0.26, 0.33, 0.058, 0.067, 0, 0, 0);
        H(g, 0x66818e, 0.9, 0.879, j * 0.133 - 0.26, 0.068, 0.12, 0.009, 3, 0, -Math.PI / 2);
      }
      for (let j = 0; j < 4; j++)
        H(g, j % 2 ? 0xa67445 : 0xcfa473, -1, 0.055 + 0.078 * j, 0, 0.38, 0.085, 0.38, 16);
      H(g, black, -1, 0.338, 0, 0.145, 0.049);
    }
    for (const { p, q } of rigs.slice(10)) {
      H(solid, black, p, 2.04, q, 0.127, 0.443);
      H(solid, black, p, 2.24, q, 0.224, 0.075);
    }
    // Set-back third floor behind the existing sign and observation deck.
    const upper = ce(solid, -3449, 1.83, -2253, 1.19);
    S(upper, 0xebe4d5, 0, 8.24, -1.5, 19.9, 2.56, 10.1);
    for (let j = -5; j <= 5; j++) {
      S(upper, 0x315364, j * 1.77, 8.34, 3.58, 1.67, 1.84, 0.1);
      S(upper, 0x6998a0, j * 1.77, 8.81, 3.64, 1.6, 0.6, 0.03);
    }
    S(upper, 0x384243, 0, 9.66, -1.5, 20.86, 0.31, 11.15);
    for (const side of [-1, 1]) {
      for (let j = -2; j <= 2; j++) S(upper, 0x386073, side * 9.98, 8.34, j * 1.93 - 1.5, 0.09, 1.84, 1.7);
      for (let j = 0; j <= 12; j++) H(upper, 0x394f53, side * (7.27 + 0.36 * j), 7.14, 7.57, 0.028, 0.96);
      S(upper, 0x536262, side * 9.46, 7.65, 7.57, 4.55, 0.069, 0.08);
    }
    // Recessed doors, sun canopy, timbers and planter boxes at the quay entrance.
    S(upper, 0x263941, 0, 1.52, 7.73, 4.21, 3.04, 0.24);
    S(upper, 0x285864, 0, 3.22, 8.71, 5.69, 0.24, 2.38);
    S(upper, 0xd6b678, 0, 3.15, 9.92, 5.78, 0.09, 0.09);
    S(upper, 0xc0afa0, 0, 0.085, 8.98, 5.76, 0.17, 2.58);
    S(upper, 0x385055, 0, 0.18, 8.41, 2.39, 0.03, 1.11);
    for (const d of [-1, 1]) {
      S(upper, 0x52808a, d * 0.965, 1.52, 7.88, 1.82, 2.67, 0.06);
      S(upper, 0x8db1b3, d * 0.965, 2.43, 7.93, 1.81, 0.64, 0.05);
      S(upper, 0xe8c680, d * 0.2, 1.34, 7.99, 0.048, 0.85, 0.073);
      S(upper, 0x2d3e42, d * 2.51, 1.66, 9.6, 0.13, 3.16, 0.13);
      for (let j = 0; j < 4; j++) S(upper, 0xa26642, d * (2.24 + j * 0.16), 1.6, 7.78, 0.087, 3.15, 0.16);
      for (let j = 0; j < 3; j++) {
        const pos = d * (3.91 + 3.02 * j);
        S(upper, 0x856348, pos, 0.32, 8.46, 2.58, 0.62, 0.79);
        S(upper, 0xba8d63, pos, 0.59, 8.46, 2.65, 0.1, 0.84);
        for (let k = -3; k <= 3; k++) {
          C5(
            upper,
            hv,
            k % 2 ? 0x557934 : 0x376441,
            pos + k * 0.32,
            0.79,
            8.46,
            0.37,
            0.37 + 0.1 * me(k * 3 + j),
            0.38,
            0,
            k,
            0,
          );
          C5(
            upper,
            hv,
            j % 2 ? 0xffbf3b : 0xc34a34,
            pos + k * 0.32,
            1.03 + 0.09 * me(k * 3 + j),
            8.65,
            0.107,
            0.092,
            0.115,
            0,
            k,
            0,
          );
        }
      }
    }
    // Tahlisiye Cad. No 4. The municipal listing confirms three storeys
    // and a restaurant. Terrace fittings are illustrative, not measured.
    for (const side of [-1, 1]) {
      for (const v of [-6.79, 6.79]) {
        S(upper, 0x364851, side * 13.18, 4.03, v, 3.02, 0.07, 0.071);
        for (let j = 0; j < 4; j++)
          H(upper, 0x364851, side * (11.78 + j * 0.92), 3.52, v, 0.036, 1.05);
      }
      S(upper, 0x364851, side * 14.56, 4.03, 0, 0.065, 0.07, 13.62);
      for (let j = -5; j <= 5; j++)
        H(upper, 0x364851, side * 14.56, 3.52, j * 1.35, 0.036, 1.05);
      for (let j = -2; j <= 2; j++) {
        const u = side * 13, v = j * 2.76;
        for (const d of [-1, 1]) {
          S(upper, 0x8f5c42, u, 3.58, v + 0.87 * d, 0.51, 0.089, 0.47);
          S(upper, 0xb87c48, u, 3.88, v + 1.08 * d, 0.5, 0.58, 0.065);
          H(upper, black, u, 3.35, v + 0.87 * d, 0.047, 0.43);
          H(upper, black, u, 3.09, v + 0.87 * d, 0.224, 0.094);
        }
        H(upper, 0xaf513d, u, 4.065, v, 0.075, 0.172, 0.049);
        C5(upper, hv, 0x477549, u, 4.165, v, 0.119, 0.105, 0.119);
      }
    }
    At(solid);
    const vertex = new we(new Float32Array(rigs.length * 9 * 3), 3),
      geo = new lt();
    geo.setAttribute("position", vertex);
    const indices = [];
    for (let j = 0; j < rigs.length; j++)
      for (let k = 0; k < 8; k++) indices.push(j * 9 + k, j * 9 + k + 1);
    geo.setIndex(indices);
    const cables = new Ie.LineSegments(geo, new Ie.LineBasicMaterial({ color: 0xc09a61 }));
    cables.frustumCulled = false;
    root.add(cables);
    harborScene = { root, vertex, lamps };
  }
  const { vertex, lamps } = harborScene;
  lamps.color.setHex(x.time % 720 > 560 ? 0xffe1a0 : 0xe5e3dc);
  rigs.forEach(({ p, q, a, b, size }, j) => {
    const end = 1.31 * size + 0.11 * Math.sin(time + j);
    for (let i = 0; i <= 8; i++) {
      const t = i / 8;
      vertex.setXYZ(
        j * 9 + i,
        p + (a - p) * t,
        2.13 + (end - 2.13) * t - 2.05 * t * (1 - t),
        q + (b - q) * t,
      );
    }
  });
  vertex.needsUpdate = true;
}
function paintHarbor({ c, near, at, box, oval, path, shadow, label, time }) {
  if (ze > -3000 || ze < -3700 || Ve > -1820 || Ve < -2600) return;
  const { posts, fleet, rigs } = harborLayout(),
    ink = "#284353",
    paper = "#fff8de";
  for (const { a, b, p, q } of rigs)
    if (near(a, b, 20))
      path(
        [
          [a, b],
          [p, q],
        ],
        "#cfab6a",
        0.077,
      );
  for (const [u, v] of posts) if (near(u, v)) oval(u, v, 0.225, 0.225, ink);
  fleet.forEach(({ u, v, yaw, size, color }, i) => {
    if (!near(u, v, 8)) return;
    at(u, v, -yaw, () => {
      c.scale(size, size);
      shadow(0, 0, 1.99, 4.18);
      const hull = [
        [-1.15, -3.96],
        [-1.65, -1.1],
        [-1.44, 1.48],
        [-0.81, 3.35],
        [0, 4],
        [0.81, 3.35],
        [1.44, 1.48],
        [1.65, -1.1],
        [1.15, -3.96],
        [-1.15, -3.96],
      ];
      path(hull, paper);
      path(hull, color, 0.19);
      for (const d of [-1, 1]) for (let j = -2; j <= 2; j++) oval(d * 1.55, j, 0.24, 0.3, ink);
      box(0.41, 1.75, 1.27, 0.87, "#e3a64c");
      box(0, -0.57, 2.49, 2.49, color);
      box(0, -0.57, 2.13, 2.12, paper);
      box(0, 0.31, 1.85, 0.27, ink);
      oval(0, -0.59, 0.17, 0.17, ink);
      box(0.41, -0.59, 0.81, 0.35, "#d63b31");
    });
  });
  for (const [u, v] of dockGear)
    if (near(u, v, 3))
      at(u, v, u < -3400 ? -Math.PI / 2 : 0.153, () => {
        shadow(0, 0, 1.8, 0.42);
        box(0, 0, 1.07, 0.25, "#ea5425");
        for (const d of [-1, 1]) box(d * 0.32, 0, 0.142, 0.27, paper);
        box(1.23, 0, 1, 0.75, ink);
        for (let j = -2; j <= 2; j++) oval(1.23, j * 0.133, 0.34, 0.05, "#cadde2");
        oval(-1, 0, 0.38, 0.38, "#bd9059");
        oval(-1, 0, 0.16, 0.16, ink);
      });
  for (const [u, v] of quayLights) {
    if (x.time % 720 > 560) oval(u + 1.2, v, 2, 2, "#ffdc7750");
    oval(u, v, 0.25, 0.25, ink);
    box(u + 0.71, v, 1.58, 0.18, ink);
    box(u + 1.2, v, 0.73, 0.28, "#ffe5a4");
  }
  for (const [u, v, color] of [
    [-3157, -2091, "#cf322c"],
    [-3270, -2096, "#20885a"],
  ]) {
    if (!near(u, v, 4)) continue;
    shadow(u, v, 2.5, 2.5);
    oval(u, v, 2.3, 2.3, paper);
    oval(u, v, 1.6, 1.6, ink);
    oval(u, v, 1.15, 1.15, color);
    oval(u, v, 0.62, 0.62, paper);
    label(u, v, "Fener", ink, 2.6);
  }
  if (near(-3449, -2253, 17)) {
    at(-3449, -2253, -1.19, () => {
      box(0, 0, 29.3, 14, "#d7c2ae");
      for (const side of [-1, 1]) {
        box(side * 14.56, 0, 0.1, 13.6, ink);
        for (let j = -2; j <= 2; j++) {
          const u = side * 13, v = j * 2.76;
          for (const d of [-1, 1]) box(u, v + d * 0.87, 0.51, 0.47, "#8f5c42");
          oval(u, v, 0.53, 0.53, paper);
          oval(u, v, 0.12, 0.12, "#477549");
        }
      }
      box(0, 0, 24, 16, ink);
      box(0, -1.3, 22.8, 12.4, "#8b8275");
      box(0, -1.5, 20.86, 11.15, "#384243");
      box(0, -1.5, 20.1, 10.6, "#6c7d80");
      box(0, 8.71, 5.69, 2.38, "#285864");
      for (const d of [-1, 1])
        for (let j = 0; j < 3; j++) box(d * (3.91 + 3.02 * j), 8.46, 2.58, 0.79, "#557934");
      for (let j = -5; j <= 5; j++) box(j * 1.99, 6.91, 1.83, 0.83, "#64a5b8");
    });
    label(-3449, -2253, "Liman Sosyal Tesisi", ink);
  }
}

function paintRiprap({ near, oval, time }) {
  if (ze > -780 || Ve > -535) return;
  for (const [u, v, r, color, angle] of harborLayout().rocks) {
    if (!near(u, v, 3)) continue;
    const foam = (0.5 + 0.5 * Math.sin(0.22 * u - 0.62 * v + 2.1 * time)) * Math.min(1, Cr.force.value);
    if (foam > 0.22 && v < Dt(u))
      oval(u, v, r * 0.68 + foam * 0.52, r * 0.91 + foam * 0.41, "#e2faf564", angle);
    oval(u + 0.09, v + 0.11, r * 0.65, r * 0.82, "#454b4b", angle);
    oval(u, v, r * 0.57, r * 0.74, color, angle);
    oval(u - 0.11, v - 0.15, r * 0.34, r * 0.42, "#fff3ce42", angle);
  }
}
