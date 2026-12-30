// Karaağaç Cd. 8 and 4, May 2024. Proportions are visual estimates.
// Keep canvas panels apart from the opaque vertex-color bake.
function buildMosqueDetail(i) {
  const side = i.children.find((g) => g.children.length && Math.abs(g.rotation.y - Math.PI / 2) < 0.001);
  if (!side) return;
  for (const part of [...side.children]) side.remove(part);
  const panels = ce(Me, i.position.x, i.position.y, i.position.z, i.rotation.y + Math.PI / 2);
  const ivory = 0xfff6df,
    stone = 0xb7b5bd,
    iron = 0x293136;
  S(side, 0xe6dfce, 0, 4.65, 5.034, 10.8, 9.37, 0.024);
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
    // Rectangular lower windows have a narrow opening sash and a transom.
    const wx = k * 3.22;
    S(side, 0xd0c7b5, wx, 2.5, 5.086, 1.84, 2.56, 0.079);
    S(side, 0x393b39, wx, 2.5, 5.134, 1.56, 2.30, 0.037);
    S(side, 0x687680, wx, 3.23, 5.161, 1.49, 0.69, 0.018);
    for (const dx of [-0.77, 0.21, 0.77]) S(side, ivory, wx + dx, 2.5, 5.183, 0.059, 2.31, 0.062);
    for (const y of [1.37, 2.87, 3.63]) S(side, ivory, wx, y, 5.185, 1.58, 0.071, 0.062);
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
  // The blue and white plaque occupies the gap between the two right arches.
  const plaque = sheet(840, 460, (c) => {
    c.fillStyle = "#17468a";
    c.fillRect(0, 0, 840, 460);
    c.fillStyle = "#f7f4ea";
    c.fillRect(10, 28, 820, 273);
    c.textAlign = "center";
    c.font = "bold 72px Arial";
    c.fillStyle = "#153d78";
    c.fillText("T.C.", 420, 127);
    c.fillText("ARNAVUTKÖY MÜFTÜLÜĞÜ", 420, 232, 780);
    c.fillStyle = "#fff9ed";
    c.fillText("YENİKÖY MAHALLE CAMİİ", 420, 404, 790);
  });
  place(plaque, 1.56, 5.16, 5.164, 1.56, 0.86);
  // Paired eave speakers and drainpipes on the street elevation.
  for (const d of [-1, 1]) {
    const x = d * 5.09;
    H(side, 0xc4bda9, x, 4.83, 5.143, 0.067, 9.08);
    for (const y of [1.08, 3.82, 6.63, 8.88]) H(side, stone, x, y, 5.143, 0.083, 0.046);
  }
  S(side, 0x625d54, -5.23, 4.26, 5.23, 0.11, 0.47, 0.25);
  for (const yaw of [-1.33, -0.14]) {
    const horn = ce(side, -5.23, 4.29, 5.31, yaw);
    H(horn, 0xdbc491, 0, 0, 0.15, 0.066, 0.32, 0.182, 16, Math.PI / 2);
    H(horn, 0x917d58, 0, 0, 0.315, 0.144, 0.012, 0.144, 16, Math.PI / 2);
    H(horn, ivory, 0, 0, 0.331, 0.046, 0.04, 0.046, 12, Math.PI / 2);
  }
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
  H(side, blue, -1.1, 4.01, 5.93, 0.046, 8.1);
  H(side, 0xd0ac54, -1.1, 8.08, 5.93, 0.079, 0.147);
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
  place(flag, -0.315, 7.34, 6.04, 1.58, 1.055).rotation.y = -0.139;
  // The pale awning begins beside the flagpole. Its darker neighbour is
  // a separate structure at the uphill end of the wall.
  S(side, 0xe3e0d8, 1.45, 3.52, 5.704, 5.06, 0.125, 1.22, 0.075);
  S(side, 0xadaba3, 1.45, 3.375, 6.27, 5.06, 0.18, 0.091);
  for (const x of [-0.92, 3.82]) H(side, 0xd1cbbf, x, 2.18, 6.19, 0.037, 2.51);
  S(side, 0x434439, 4.76, 3.21, 5.704, 1.53, 0.11, 1.22, 0.115);
  for (const x of [4.06, 5.42]) H(side, iron, x, 2.03, 6.19, 0.041, 2.25);
}
