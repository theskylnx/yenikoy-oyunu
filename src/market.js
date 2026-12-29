// +Z faces the street. Keep the glazing and lettering outside the colour-only batch.
function buildMarket({ x, z, yaw, width, base, kind }) {
  const root = ce(Me, x, base, z, yaw),
    mass = ce(root);
  const supermarket = kind === "market",
    trim = supermarket ? 0xb93531 : 0xf1ede2;
  const w = width - 0.14,
    half = w / 2,
    plaster = supermarket ? 0xf0d2be : 0xdcc8ab;
  const block = (color, u, y, v, a, b, d, angle = 0) => S(mass, color, u, y, v, a, b, d, angle);
  function painted(u, y, v, a, b, px, py, paint) {
    const image = document.createElement("canvas");
    image.width = px;
    image.height = py;
    paint(image.getContext("2d"), px, py);
    const texture = new mn(image);
    texture.colorSpace = hA;
    texture.anisotropy = 4;
    const panel = new kt(new q0(a, b), new m0({ map: texture }));
    panel.position.set(u, y, v);
    root.add(panel);
  }
  block(plaster, 0, 0.98, 0.042, w, 3.95, 0.092);
  block(0x807a74, 0, -0.24, 0.105, w, 0.57, 0.12);
  block(0x60544b, 0, 2.39, 0.155, w, 0.16, 0.26);
  block(0xede9dd, 0, 2.49, 0.19, w, 0.11, 0.36);
  const door = supermarket ? -0.63 : -half * 0.66;
  const entrance = supermarket ? 2.1 : 2.94;
  const left = door - entrance / 2,
    right = door + entrance / 2;
  const edge = half - 0.19;
  // One continuous display behind the mullions. Muted reflected sky overlays shelves.
  painted(0, 1.195, 0.119, edge * 2, 2.27, 1536, 336, (ctx, W, B) => {
    const light = ctx.createLinearGradient(0, 0, 0, B);
    light.addColorStop(0, "#657477");
    light.addColorStop(0.4, "#344247");
    light.addColorStop(1, "#222829");
    ctx.fillStyle = light;
    ctx.fillRect(0, 0, W, B);
    for (let i = 0; i < 9; i++) {
      ctx.fillStyle = "#e4e4cf";
      ctx.fillRect(i * 187 + 18, 15, 102, 4);
      ctx.fillStyle = "#c1d2cb";
      ctx.fillRect(i * 187 + 47, 36, 58, 2);
    }
    const stock = supermarket
      ? ["#ac6752", "#c49c51", "#779478", "#6e8c9b", "#c4bbb0"]
      : ["#697477", "#a28d72", "#a19888"];
    for (let row = 0; row < 4; row++) {
      const line = 112 + row * 41;
      for (let i = 0; i < W; i += 11) {
        const h = 14 + Math.round(Math.abs(Math.sin(i * 0.03 + row)) * 20);
        ctx.fillStyle = stock[(Math.floor(i / 44) + row * 3) % stock.length];
        ctx.fillRect(i, line - h, 9, h);
        ctx.fillStyle = "#d9dbc768";
        ctx.fillRect(i, line - h + 5, 9, 4);
      }
      ctx.fillStyle = "#85857e";
      ctx.fillRect(0, line, W, 5);
      ctx.fillStyle = "#22231f";
      ctx.fillRect(0, line + 5, W, 4);
    }
    const reflection = ctx.createLinearGradient(0, 0, 0, B);
    reflection.addColorStop(0, "#bcd7e28f");
    reflection.addColorStop(0.51, "#c4e3e345");
    reflection.addColorStop(1, "#212d3388");
    ctx.fillStyle = reflection;
    ctx.fillRect(0, 0, W, B);
    for (let i = 0; i < W; i += 287) {
      ctx.fillStyle = "#ddeeff22";
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + 53, 0);
      ctx.lineTo(i - 87, B);
      ctx.lineTo(i - 140, B);
      ctx.fill();
    }
  });
  for (const [a, b] of [
    [-edge, left],
    [right, edge],
  ]) {
    const span = b - a,
      center = (a + b) / 2,
      count = Math.ceil(span / 1.35);
    block(0xf2f1e9, center, 0.33, 0.154, span, 0.59, 0.056);
    block(trim, center, 0.62, 0.175, span, 0.066, 0.094);
    block(0xa9a7a1, center, 0.055, 0.19, span, 0.078, 0.1);
    for (let i = 0; i <= count; i++) block(trim, a + (i * span) / count, 1.2, 0.177, 0.063, 2.32, 0.102);
  }
  block(trim, 0, 2.02, 0.18, edge * 2, 0.067, 0.105);
  block(0xb2a99c, door, 0.023, 0.33, entrance + 0.17, 0.095, 0.55);
  const drop =
    base - F6(x + Math.cos(yaw) * door + Math.sin(yaw), z - Math.sin(yaw) * door + Math.cos(yaw));
  const stairs = Math.max(1, Math.ceil(drop / 0.18));
  for (let j = 0; j < stairs; j++)
    block(0xb7afa6, door, (-j * drop) / stairs - 0.115, 0.43 + j * 0.235, entrance + 0.28, 0.26, 0.38);
  if (supermarket) {
    block(trim, door, 1.02, 0.19, 0.07, 1.97, 0.09);
    for (const d of [-1, 1]) {
      block(0xe2e4da, door + d * 0.12, 1.05, 0.275, 0.036, 0.44, 0.053);
      block(0xbf3733, door + (d * entrance) / 4, 0.84, 0.215, entrance / 2, 0.065, 0.018);
      block(0xf6e7d1, door + (d * entrance) / 4, 0.775, 0.215, entrance / 2, 0.037, 0.018);
    }
    block(0xf0b31b, 0, 2.8, 0.185, w, 0.58, 0.35);
    painted(0, 2.8, 0.365, w, 0.58, 2048, 128, (ctx, W, B) => {
      ctx.fillStyle = "#edb21b";
      ctx.fillRect(0, 0, W, B);
      ctx.fillStyle = "#182e60";
      ctx.textAlign = "center";
      ctx.font = "1000 112px Arial, sans-serif";
      for (const n of [0.61]) {
        ctx.strokeStyle = ctx.fillStyle;
        ctx.lineWidth = 3;
        ctx.strokeText("ŞOK", W * n, 96);
        ctx.fillText("ŞOK", W * n, 96);
      }
    });
    for (let stand = 0; stand < 3; stand++) {
      const u = right + 0.74 + stand * 0.99;
      if (u + 0.49 > edge) break;
      const y =
        F6(x + Math.cos(yaw) * u + Math.sin(yaw) * 0.79, z - Math.sin(yaw) * u + Math.cos(yaw) * 0.79) -
        base;
      for (const side of [-1, 1]) block(0x285740, u + side * 0.386, y + 0.29, 0.74, 0.067, 0.64, 0.59);
      for (let tier = 0; tier < 3; tier++) {
        const level = y + 0.24 + 0.255 * tier;
        block(0x266748, u, level, 0.748, 0.937, 0.23, 0.714);
        block(0x438856, u, level + 0.1, 0.748, 0.971, 0.05, 0.752);
        for (let j = -3; j <= 3; j++) block(0x173f34, u + j * 0.119, level, 1.109, 0.081, 0.091, 0.018);
      }
      const fruit = [
        [0xf18e23, 0xffb436],
        [0xce4026, 0xac3823],
        [0xc7bf43, 0xb4c457],
      ][stand];
      for (let i = -3; i <= 3; i++)
        for (let j = -2; j <= 2; j++)
          H(
            mass,
            fruit[(i + j) & 1],
            u + i * 0.126,
            y + 0.884 + 0.018 * Math.cos(i * j),
            0.75 + j * 0.127,
            0.071,
            0.117,
            0.051,
            7,
          );
      block(0xffefc9, u, y + 0.79, 1.14, 0.246, 0.102, 0.012);
    }
  } else {
    block(0x9a978c, door, 1.2, 0.2, entrance, 2.34, 0.115);
    for (let i = 0; i < 28; i++)
      block(0xc4c2b8, door, 0.125 + i * 0.08, 0.273, entrance - 0.09, 0.065, 0.054, 0.18);
    block(0xe3d8c6, door, 2.31, 0.24, entrance + 0.22, 0.276, 0.382);
    block(0x897a69, 0, 2.61, 0.187, w, 0.084, 0.35);
  }
  At(mass);
  return root;
}
