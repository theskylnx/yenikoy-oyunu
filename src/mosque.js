// Karaağaç facade. Keep canvas panels apart from the opaque vertex-color bake.
function buildMosqueDetail(i) {
  const side = i.children.find((g) => g.children.length && Math.abs(g.rotation.y - Math.PI / 2) < 0.001);
  if (!side) return;
  for (const part of [...side.children]) if (part.position.y > 4) side.remove(part);
  const panels = ce(Me, i.position.x, i.position.y, i.position.z, i.rotation.y + Math.PI / 2);
  const ivory = 0xfff6df,
    stone = 0xa19c90,
    iron = 0x293136;
  S(side, 0xf3e8d1, 0, 6.68, 5.034, 10.8, 5.33, 0.024);
  function sheet(w, h, draw) {
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    draw(canvas.getContext("2d"));
    const map = new mn(canvas);
    map.colorSpace = hA;
    return new m0({ map, alphaTest: 0.46, side: SA });
  }
  function place(material, x, y, z, w, h) {
    const panel = new kt(new q0(w, h), material);
    panel.position.set(x, y, z);
    panels.add(panel);
    return panel;
  }
  const glass = sheet(320, 640, (c) => {
    c.beginPath();
    c.moveTo(14, 630);
    c.lineTo(14, 216);
    c.quadraticCurveTo(14, 98, 160, 16);
    c.quadraticCurveTo(306, 98, 306, 216);
    c.lineTo(306, 630);
    c.closePath();
    c.lineWidth = 19;
    c.strokeStyle = "#c3b79f";
    c.stroke();
    c.fillStyle = "#f7f2d9";
    c.fill();
    c.clip();
    c.lineWidth = 34;
    c.strokeStyle = "#fffdf0";
    c.stroke();
    c.fillStyle = "#40525a";
    for (let row = 0; row < 23; row++)
      for (let col = 0; col < 10; col++) {
        const x = 32 + col * 28 + (row % 2) * 14,
          y = 42 + row * 25;
        if (x > 286 || y > 603 || y < 42 + Math.abs(x - 160) * 0.89 || (y < 180 && Math.abs(x - 160) > 107))
          continue;
        c.beginPath();
        for (let a = 0; a < 8; a++)
          c.lineTo(x + 11 * Math.cos((a * Math.PI) / 4), y + 11 * Math.sin((a * Math.PI) / 4));
        c.closePath();
        c.fill();
      }
  });
  for (const k of [-1, 0, 1]) {
    place(glass, k * 3.1, 5.94, 5.095, 1.58, 2.89);
    S(side, ivory, k * 3.1, 4.49, 5.15, 1.78, 0.1, 0.31);
    place(glass, k * 0.82, 8.13, 5.112, 0.63, k ? 1.06 : 1.42);
    S(side, ivory, k * 3.22, 1.24, 5.14, 1.88, 0.105, 0.32);
  }
  for (let n = 0; n < 22; n++) {
    const pt = (j) => [
      1.65 * Math.cos((j * Math.PI) / 22),
      7.53 + 1.55 * Math.sin((j * Math.PI) / 22),
      5.11,
    ];
    st(side, ivory, pt(n), pt(n + 1), 0.092);
  }
  S(side, ivory, 0, 7.54, 5.114, 3.52, 0.12, 0.19);
  S(side, ivory, 0, 4.06, 5.138, 10.85, 0.17, 0.26);
  vA(
    panels,
    0,
    4.065,
    5.31,
    3.76,
    0.663,
    ["T.C. ARNAVUTKÖY MÜFTÜLÜĞÜ", "YENİKÖY MAHALLE CAMİİ"],
    "#175899",
  );
  // Masonry footing and wrought iron above the street.
  S(side, stone, 0, -0.69, 6.105, 10.92, 3.15, 0.34);
  S(side, 0xd1cebf, 0, 0.928, 6.105, 10.97, 0.109, 0.42);
  for (const h of [1.08, 1.79]) S(side, iron, 0, h, 6.105, 10.8, 0.048, 0.05);
  for (let k = -30; k <= 30; k++) {
    const x = k * 0.178;
    S(side, iron, x, 1.43, 6.105, 0.027, 0.95, 0.027);
    H(side, iron, x, 1.96, 6.105, 0.047, 0.135, 0.002, 4);
    if (k % 2 === 0 && k < 30)
      for (const d of [-1, 1])
        for (const j of [-1, 1])
          st(
            side,
            iron,
            [x + 0.178, 1.43 + d * 0.27, 6.105],
            [x + 0.178 + j * 0.155, 1.43, 6.105],
            0.014,
            4,
          );
  }
  const blue = 0x286997;
  H(side, blue, -4.57, 3.35, 5.77, 0.046, 6.82);
  H(side, 0xd0ac54, -4.57, 6.8, 5.77, 0.079, 0.147);
  const flag = sheet(600, 400, (c) => {
    c.fillStyle = "#cc1330";
    c.fillRect(0, 0, 600, 400);
    for (const [x, r, color] of [
      [202, 100, "white"],
      [227, 80, "#cc1330"],
    ]) {
      c.fillStyle = color;
      c.beginPath();
      c.arc(x, 200, r, 0, Math.PI * 2);
      c.fill();
    }
    c.beginPath();
    c.fillStyle = "white";
    for (let k = 0; k < 10; k++) {
      const r = k % 2 ? 19 : 50;
      c.lineTo(326 + r * Math.cos((k * Math.PI) / 5), 200 + r * Math.sin((k * Math.PI) / 5));
    }
    c.fill();
  });
  place(flag, -3.785, 6.12, 5.88, 1.58, 1.055).rotation.y = -0.139;
  S(side, 0x486c73, 4.19, 3.75, 5.704, 2.44, 0.122, 1.22, 0.135);
  for (const x of [3.085, 5.29]) H(side, iron, x, 2.28, 6.19, 0.051, 2.83);
}
