// Shared game coordinates, terrain and collision indices without a WebGL scene.
function initFlatWorld() {
  x6();
  ({ sin: me, cos: nt, PI: fe, abs: ot, max: sA, min: TA, hypot: Lt, floor: Mt } = Math);
  wt = (value, low = 0, high = 1) => TA(high, sA(low, value));
  LA = (a, b, t) => a + (b - a) * t;
  d5 = 177;
  FA = (values) => values[Mt(ke() * values.length)];

  // Dt samples adjacent metres, including at x = 4000.
  Q4 = new Float32Array(8002);
  const coast = dA.coast;
  for (let i = 0, j = 1; i < Q4.length; i++) {
    const x = i - 4000;
    while (j < coast.length - 1 && coast[j][0] < x) j++;
    const [x0, z0] = coast[j - 1],
      [x1, z1] = coast[j];
    Q4[i] = LA(z0, z1, wt((x - x0) / (x1 - x0 || 1)));
  }
  RA = Dt(0);
  Cr = { time: { value: 0 }, force: { value: 0.42 } };
  b6 = [...dA.jetties, dA.quay].map((p) => {
    const xs = p.map((point) => point[0]),
      zs = p.map((point) => point[1]);
    return { p, west: TA(...xs), east: sA(...xs), north: TA(...zs), south: sA(...zs) };
  });

  // Lv populates the same 48 m spatial index queried by NP in both modes.
  xv = [...dA.build, ...dA.outlines.map((p) => ["outline", p])];
  F4 = new Map();
  yv = (x, z) => Mt(x / 48) + "," + Mt(z / 48);
  Sv = [];
  for (const [, ring] of xv) {
    if (ring.length >= 4) Lv(ring.slice(0, -1));
  }

  Jt = -2643.1;
  HA = Dt(Jt);
  qA = -0.463;
  Ei = dA.bike.slice(0, 55);
  is = [7, 9, 13, 17, 24].map((i) => Ei[i]);
  LP = Array.from({ length: 5 }, (_, i) => {
    const x = Jt + 3 + i * 3.5;
    const z = Dt(x) + 5;
    return { position: { x, y: It(x, z) + 0.034, z }, visible: true };
  });
}
