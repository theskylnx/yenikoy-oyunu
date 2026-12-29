const centreFronts = [];
for (const [key, record] of Object.entries(centreBuildings)) {
  if (record.edge == null) continue;
  const ring = xv[+key][1].slice(0, -1),
    [a, b] = ring[record.edge],
    [c, d] = ring[(record.edge + 1) % ring.length];
  const [u, v] = [0, 1].map((k) => ring.reduce((sum, p) => sum + p[k], 0) / ring.length);
  const x = (a + c) / 2,
    z = (b + d) / 2;
  let yaw = Math.atan2(b - d, c - a);
  if (Math.sin(yaw) * (x - u) + Math.cos(yaw) * (z - v) < 0) yaw += Math.PI;
  centreFronts.push({
    ...record,
    x,
    z,
    yaw,
    base: facadeBase(+key, u, v),
    width: Math.hypot(a - c, b - d),
  });
}
const centreViews = [
  ["ŞOK Market", -189.3, 723.8, -183.45, 714.8, 2.6],
  ["Dükkânlar", -161, 712, -170, 707, 3.4],
  ["Cami avlusu", -126.5, 673.2, -133.5, 674.6, 4.1],
  ["Karaağaç Cd.", -129.1, 668.9, -120, 677, 4.1],
];
function seeCentre(i) {
  if (zA || (XA && i2(wi) === false)) return;
  const [title, px, pz, tx, tz, height] = centreViews[i];
  if (NP(px, pz, 0.5)) return Yt("Görüş noktası kapalı.");
  gs();
  aA = ii = br = Ti = Zi = 0;
  PA = w0 = VA = bt = false;
  ri = 100;
  preferredResident = -1;
  if (Math.hypot(px - L0, pz - b0) < 2.5) {
    L0 = -3.94;
    b0 = -4.05;
    u0 = -2.17;
  }
  ze = px;
  Ve = pz;
  Ft = Math.atan2(px - tx, pz - tz);
  _A = flatMode ? 0 : Math.atan2(It(px, pz) + 1.65 - It(tx, tz) - height, Math.hypot(px - tx, pz - tz));
  t0();
  oA();
  Yt(title);
}
function drawCentre() {
  for (const f of centreFronts) {
    const near = c0(f.x, f.z) < 120;
    if (near && !f.root) {
      if (f.kind === "market" || f.kind === "shop") f.root = buildMarket(f);
      else {
        const g = ce(Me, f.x, f.base, f.z, f.yaw);
        f.root = g;
        if (f.kind === "brick") {
          // Upper brick infill and a ground-floor roller shutter.
          S(g, 0x595755, 0, 1.21, 0.08, 4.12, 3.02, 0.19);
          for (let i = 0; i < 27; i++) S(g, 0x999795, 0, 0.055 + i * 0.094, 0.186, 3.9, 0.085, 0.04);
          for (let j = 0; j < 11; j++)
            for (let k = 0; k < 12; k++) {
              const u = -5.35 + k * 0.406 + (j % 2) * 0.203,
                y = 6.38 + j * 0.234;
              if (y > 6.84 && y < 8.83 && Math.abs(u + 4.47) < 1.02) continue;
              S(
                g,
                [0xb06345, 0xbb7150, 0xb86c4c, 0xb66348][(j + k * 3) % 4],
                u,
                y,
                0.025,
                0.386,
                0.214,
                0.066,
              );
            }
        } else {
          S(g, 0x9f8067, 0, 1.13, 0.11, 4.79, 3.04, 0.21);
          for (let j = -3; j <= 3; j++) S(g, 0x3b3733, j * 0.64, 2.35, 0.23, 0.58, 0.36, 0.04);
          for (let j = 0; j < 2; j++) {
            const y = 3.12 * (j + 1);
            S(g, 0x928b80, 0, y, 0.44, 4.9, 0.18, 0.99);
            S(g, 0x892f31, 0, y + 0.51, 0.9, 4.84, 0.96, 0.085);
            for (let n = -23; n <= 23; n++) S(g, 0xa54b42, n * 0.104, y + 0.51, 0.96, 0.035, 0.93, 0.03);
          }
        }
        At(g, false);
      }
    }
    if (f.root) f.root.visible = near;
  }
}
function paintCentre({ near, box, at, label, oval }) {
  for (const f of centreFronts) {
    if (!near(f.x, f.z, 8)) continue;
    const market = f.kind === "market";
    at(f.x, f.z, -f.yaw, () => {
      box(0, 0.35, f.width, 0.8, "#48352b66");
      box(0, 0.25, f.width, 0.56, market ? "#bb3831" : f.kind === "corner" ? "#873837" : "#89725c");
      box(0, 0.23, f.width - 0.14, 0.37, market ? "#ffca28" : "#d1baa2");
      if (market)
        for (const d of [-1, 1]) {
          box(d * 4, 1, 2, 0.86, "#345637");
          for (let i = 0; i < 6; i++)
            oval(d * 4 - 0.76 + i * 0.3, 1, 0.14, 0.17, i % 2 ? "#fa992f" : "#da4835");
        }
    });
    label(
      f.x,
      f.z,
      (market ? "ŞOK" : f.kind === "shop" ? "Dükkân" : "Konut") + " · " + f.levels + " kat",
      market ? "#11387c" : "#75433b",
      1.1,
      1,
    );
  }
  if (near(-138, 672.4, 12)) {
    at(-138, 672.4, 0.45, () => {
      box(5.64, 0, 1.55, 10.8, "#c4bfb0");
      box(6.35, 0, 0.123, 10.8, "#252a30");
      box(5.8, -2.9, 1.5, 3.36, "#585854");
      box(6, 2.1, 0.16, 1.9, "#254576");
      box(6, 1.6, 0.73, 1.1, "#c82330");
      oval(6, 1.6, 0.22, 0.22, "#fff");
      oval(6, 1.53, 0.17, 0.17, "#c82330");
    });
  }
}
