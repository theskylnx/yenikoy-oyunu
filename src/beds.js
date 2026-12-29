// Three physical raised beds, west of the melons. Menu, HUD and meshes share the growth clock.
let nursery;
const nurseryX = (i) => -6.23 - 1.56 * i;
function bedGrowth(b) {
  return 0.23 + 0.77 * wt(1 - (b.ready - x.time) / gardenCrops[b.crop].wait);
}
function walkToBeds() {
  gs();
  ze = -7.79;
  Ve = 0.17;
  Ft = fe;
  _A = 0.51;
  swimRun = null;
  t0();
  Yt("Sebze bahçesi • Bahçe düğmesiyle bakım yap");
}
function makeNursery() {
  return Array.from({ length: 3 }, (_, i) => {
    const u = nurseryX(i),
      root = ce(Me, u, It(u, 3.6), 3.6);
    const frame = ce(root);
    for (const k of [-1, 1]) {
      S(frame, 0xa56a40, k * 0.6, 0.105, 0, 0.09, 0.26, 2.9);
      S(frame, 0xb67c49, 0, 0.105, k * 1.43, 1.29, 0.26, 0.08);
      for (const j of [-1, 1]) S(frame, 0x765038, k * 0.51, 0.12, j * 1.33, 0.11, 0.36, 0.11);
    }
    const soil = S(root, 0x92522b, 0, 0.051, 0, 1.17, 0.22, 2.79);
    const tag = ce(frame, 0, 0, -1.34);
    S(tag, 0x925936, 0, 0.39, 0, 0.057, 0.54, 0.06);
    S(tag, 0xebc07a, 0, 0.61, 0, 0.46, 0.21, 0.05);
    for (let k = 0; k <= i; k++)
      H(tag, 0x463526, (k - i * 0.5) * 0.12, 0.61, -0.031, 0.04, 0.025, 0.04, 8, fe / 2);
    At(frame);
    const greens = ce(root, 0, 0.155, 0),
      fruits = ce(root, 0, 0.155, 0);
    for (const side of [-1, 1])
      for (let j = 0; j < 4; j++) {
        const a = side * 0.28,
          b = (j - 1.5) * 0.62;
        H(greens, 0x3a7138, a, 0.33, b, 0.017, 0.65, 0.009, 5);
        for (let k = 0; k < 7; k++) {
          const r = k * 2.4 + j,
            stem = k * 0.073 + 0.13;
          C5(
            greens,
            hv,
            [0x448738, 0x59962f, 0x84b539][k % 3],
            a + 0.105 * me(r),
            stem,
            b + 0.105 * nt(r),
            0.076,
            0.045,
            0.176,
            -0.52,
            r,
            0.12,
          );
        }
        for (let k = 0; k < 3; k++) {
          const r = k * 2.1 + j;
          C5(
            fruits,
            hv,
            0xffffff,
            a + 0.16 * me(r),
            0.34 + 0.116 * k,
            b + 0.16 * nt(r),
            0.077,
            0.087,
            0.077,
            0,
            r,
            0.19,
          );
        }
      }
    At(greens, false);
    At(fruits, false);
    const bunch = fruits.children[0];
    bunch.material = bunch.material.clone();
    const drips = Array.from({ length: 8 }, () =>
      C5(root, hv, 0x66dafa, 0, 0, 0, 0.024, 0.043, 0.024, 0, 0, 0),
    );
    return { root, soil, greens, fruits, bunch, drips };
  });
}
function drawBeds() {
  const nearby = c0(-7.8, 3.6) < 60;
  if (!nearby && !nursery) return;
  nursery ??= makeNursery();
  const beds = nearby ? gardenState().beds : [];
  nursery.forEach(({ root, greens, fruits, soil, bunch, drips }, i) => {
    root.visible = nearby;
    if (!nearby) return;
    const b = beds[i];
    soil.material = fv(b?.wet ? 0x583721 : 0x955730);
    greens.visible = !!b;
    fruits.visible = !!b && b.ready - x.time < 10;
    drips.forEach((drop, j) => {
      drop.visible = b?.wet && b.ready - x.time > gardenCrops[b.crop].wait - 18;
      if (drop.visible)
        drop.position.set(
          j % 2 ? 0.27 : -0.27,
          1.16 - ((rA * 1.8 + j * 0.37) % 1) ** 2,
          (Math.floor(j / 2) - 1.5) * 0.62,
        );
    });
    if (!b) return;
    greens.scale.setScalar(1);
    greens.scale.y = bedGrowth(b);
    greens.rotation.z = 0.018 * me(rA * 2 + i);
    fruits.scale.y = greens.scale.y;
    fruits.rotation.z = greens.rotation.z;
    bunch.material.color.set(gardenCrops[b.crop].tint);
    bunch.scale.y = b.crop === 0 ? 1.18 : b.crop === 2 ? 1.1 : 1;
    bunch.scale.x = b.crop === 0 ? 0.95 : 1;
  });
}
function paintBeds({ box, oval, near, label }) {
  if (!near(-7.8, 3.6, 5)) return;
  gardenState().beds.forEach((b, i) => {
    const u = nurseryX(i);
    box(u, 3.6, 1.29, 2.94, "#e0ab67");
    box(u, 3.6, 1.14, 2.76, b?.wet ? "#67412f" : "#955730");
    if (!b) return;
    const r = 0.24 * bedGrowth(b);
    for (const s of [-1, 1])
      for (let j = 0; j < 4; j++) {
        const a = u + s * 0.28,
          v = 3.6 + (j - 1.5) * 0.62;
        oval(a, v, r, r * 0.81, "#37683c");
        oval(a + 0.045, v - 0.04, r * 0.72, r * 0.58, "#7aaf47", j);
        if (b.ready <= x.time) oval(a, v, 0.098, 0.1, gardenCrops[b.crop].tint);
      }
    if (b.ready <= x.time && c0(u, 3.6) < 5) label(u, 3.6, "Hazır", "#466329", 1.5);
  });
}
// The boom is behind the cab. A pass waters each planted row once.
function irrigateBeds() {
  if (c0(-7.79, 3.6) > 9) return;
  const watered = [];
  gardenState().beds.forEach((b, i) => {
    if (!b || b.wet || b.ready <= x.time) return;
    const dx = nurseryX(i) - ze,
      dz = 3.6 - Ve;
    if (Math.abs(dx * nt(u0) - dz * me(u0)) > 2.58 || Math.abs(dx * me(u0) + dz * nt(u0) - 3.39) > 1.45)
      return;
    b.wet = true;
    b.ready = Math.max(x.time, b.ready - 15);
    watered.push(i + 1);
  });
  if (watered.length) {
    Ro("Sulandı • " + watered.join(", "));
    oA(590);
    $A();
  }
}
let equipmentFX;
function animateTools() {
  if (!equipmentFX) {
    const spray = ce(S5[3]),
      load = ce(S5[2]);
    const drops = Array.from({ length: 36 }, () =>
      C5(spray, hv, 0x77ddff, 0, 0, 0, 0.023, 0.055, 0.023, 0, 0, 0),
    );
    const fruit = Array.from({ length: 12 }, (_, j) => {
      const melon = ce(load, ((j % 3) - 1) * 0.62, 1.33, 2.54 + Math.floor(j / 3) * 0.76);
      C5(melon, hv, 0x428836, 0, 0, 0, 0.286, 0.272, 0.35, 0, 0, 0);
      for (let k = -2; k <= 2; k++)
        C5(melon, hv, 0x8fb943, 0.267 * me(k * 0.48), 0.25 * nt(k * 0.48), 0, 0.034, 0.034, 0.197, 0, 0, 0);
      return At(melon, false);
    });
    equipmentFX = { spray, drops, fruit };
  }
  const { spray, drops, fruit } = equipmentFX;
  spray.visible = bt && kr > 0.04 && x.tool === 3;
  if (spray.visible)
    drops.forEach((p, k) => {
      const t = (rA * 3 + (k % 4) * 0.25 + Math.floor(k / 4) * 0.17) % 1;
      p.position.set(
        (Math.floor(k / 4) - 4) * 0.6 + 0.18 * t * me(k * 11),
        0.21 - 0.18 * t * t,
        3.39 + t * 0.68,
      );
      p.rotation.x = -1.3 + 0.7 * t;
    });
  if (x.tool === 2)
    fruit.forEach((m, j) => {
      m.visible = j < x.mel;
    });
}
