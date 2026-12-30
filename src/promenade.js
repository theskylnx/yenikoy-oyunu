// Decorative stops sampled 7.45 m seaward of Sahil Caddesi's mapped axis.
// The closest canopy edge is 2.19 m clear of the mapped carriageway.
// These are game props, not surveyed facilities.
const promenadeStops = [
  [-190.67, -220.42, 2.69218],
  [-291.72, -269.43, 2.68791],
  [-387.52, -322.44, 2.61656],
  [-490.62, -382.48, 2.58629],
  [-585.86, -437.5, 2.62383],
  [-683.41, -493.4, 2.61642],
  [-780.37, -549.08, 2.6394],
  [-876.79, -602.02, 2.6394],
  [-974.87, -657.69, 2.61002],
  [-1071.15, -711.56, 2.67447],
  [-1171.79, -762.44, 2.66994],
  [-1267.69, -815.53, 2.55881],
].map(([x, z, yaw], i) => ({ x, z, yaw, shade: i % 3 === 0, roses: i % 2 === 0, mesh: null }));

function promenadeFurniture({ x, z, yaw, shade, roses }) {
  const group = ce(Me, x, It(x, z), z, yaw);
  const timber = 0x99613a,
    trim = 0xd8a76a,
    iron = 0x34484a,
    green = 0x226e65;
  // Local +Z faces the Black Sea. Earth feet extend below the verge on slopes.
  const ground = (u, v) =>
    It(x + u * Math.cos(yaw) + v * Math.sin(yaw), z - u * Math.sin(yaw) + v * Math.cos(yaw)) - group.position.y;
  const bin = ce(group, 2.86, ground(2.86, -0.73), -0.73);
  H(bin, green, 0, 0.36, 0, 0.25, 1.03, 0.29, 10);
  H(bin, iron, 0, 0.91, 0, 0.31, 0.11, 0.31, 10);
  H(bin, 0x192e2b, 0, 0.97, 0, 0.226, 0.012, 0.226, 10);
  H(bin, 0xc4d4bc, 0, 0.74, 0, 0.29, 0.045, 0.29, 10);
  for (const side of [-1, 1]) {
    const u = side * 0.91;
    for (const [v, top] of [
      [0.18, 0.49],
      [-0.22, 1],
    ]) {
      const y = ground(u, v),
        base = y - 0.24;
      S(group, iron, u, (top + base) / 2, v, 0.085, top - base, 0.085);
      S(group, 0x616867, u, y + 0.012, v, 0.17, 0.047, 0.15);
    }
    S(group, iron, u, 0.65, 0, 0.085, 0.07, 0.59);
    S(group, iron, u, 0.53, 0.21, 0.065, 0.28, 0.065);
    S(group, iron, u, 0.405, 0, 0.09, 0.06, 0.58);
    const garden = ce(group, side * 2.26, ground(side * 2.26, 0), 0);
    S(garden, 0x975339, 0, 0.14, 0, 0.61, 0.59, 1.68);
    S(garden, 0xd48356, 0, 0.43, 0, 0.69, 0.095, 1.76);
    S(garden, 0x553d29, 0, 0.48, 0, 0.57, 0.04, 1.64);
    for (let i = 0; i < 9; i++) {
      const vx = 0.145 * Math.cos(i * 3),
        vz = (i - 4) * 0.18,
        h = 0.59 + 0.06 * Math.sin(i * 4);
      C5(garden, hv, i % 2 ? 0x5b8437 : 0x416734, vx, h, vz, 0.21, 0.2, 0.23);
      C5(garden, hv, i % 4 === 0 ? 0xffede0 : roses ? 0xda4357 : 0xf7b835, vx, h + 0.16, vz, 0.1, 0.085, 0.11);
    }
  }
  for (let i = 0; i < 4; i++) {
    S(group, i % 2 ? timber : trim, 0, 0.48, i * 0.128 - 0.17, 2.19, 0.078, 0.113);
    if (i < 3) S(group, i === 2 ? trim : timber, 0, 0.65 + i * 0.135, -0.194, 2.19, 0.115, 0.082);
  }
  if (shade) {
    for (const side of [-1, 1]) {
      S(group, timber, 1.54 * side, 2.42, 0, 0.15, 0.17, 2.46);
      S(group, green, 0, 2.29, 0.88 * side, 3.56, 0.2, 0.14);
      for (const end of [-1, 1]) {
        const u = side * 1.54,
          v = end * 0.88;
        const y = ground(u, v);
        S(group, timber, u, (2.36 + y) / 2, v, 0.14, 2.36 - y, 0.14);
        S(group, green, u, y + 0.04, v, 0.185, 0.72, 0.185);
        S(group, 0x949084, u, y - 0.04, v, 0.34, 0.27, 0.34);
        st(group, timber, [u, 1.82, v], [u - 0.45 * side, 2.27, v], 0.069, 4);
      }
    }
    for (let j = -7; j <= 7; j++) S(group, j % 2 ? 0xd4a571 : 0xc38b55, j * 0.25, 2.55, 0, 0.18, 0.106, 2.42);
  }
  return At(group, false);
}
function drawPromenade(time) {
  drawShoreKiosk();
  for (const stop of promenadeStops) {
    const visible = Math.hypot(ze - stop.x, Ve - stop.z) < 108;
    if (visible && !stop.mesh) stop.mesh = promenadeFurniture(stop);
    if (stop.mesh) stop.mesh.visible = visible;
  }
}
function paintPromenade({ near, at, box, oval, shadow, path, label }) {
  paintShoreKiosk({ near, at, box, path, label });
  for (const { x, z, yaw, shade, roses } of promenadeStops) {
    if (!near(x, z, 4)) continue;
    at(x, z, -yaw, () => {
      shadow(0, 0, 1.24, 0.46);
      box(0, 0, 2.2, 0.53, "#593b2d");
      for (let j = 0; j < 4; j++) box(0, j * 0.128 - 0.17, 2.19, 0.103, j % 2 ? "#a96a37" : "#dda665");
      for (const side of [-1, 1]) {
        box(0.91 * side, 0, 0.086, 0.64, "#274341");
        const u = 2.26 * side;
        shadow(u, 0, 0.42, 0.95);
        box(u, 0, 0.69, 1.76, "#ba6646");
        box(u, 0, 0.57, 1.64, "#59462b");
        for (let j = 0; j < 9; j++) {
          const a = u + 0.145 * Math.cos(j * 3),
            b = (j - 4) * 0.18;
          oval(a, b, 0.219, 0.218, j % 2 ? "#51823d" : "#306439");
          oval(a, b, 0.106, 0.092, j % 4 === 0 ? "#ffede0" : roses ? "#d73354" : "#ffb31c");
        }
        if (shade) {
          box(1.54 * side, 0, 0.16, 2.47, "#815234");
          box(0, 0.88 * side, 3.56, 0.15, "#28635c");
        }
      }
      shadow(2.86, -0.73, 0.31, 0.31);
      oval(2.86, -0.73, 0.31, 0.31, "#226e65");
      oval(2.86, -0.73, 0.21, 0.21, "#172c2a");
      if (shade)
        for (let j = -7; j <= 7; j++) {
          box(j * 0.25 + 0.35, 0.41, 0.18, 2.42, "#2b291d3d");
          box(j * 0.25, 0, 0.18, 2.42, j % 2 ? "#d4a571ba" : "#c38b55ba");
        }
    });
  }
}
// Selvi Sk / Sahil Cd, Google Street View May 2024 and Lika Tanıtım Sep 2023.
// Coordinates are mapped road-facing wall endpoints (final plans 262 and 910).
// Heights and window widths are visual estimates. +Z faces the road.
const shoreKiosk = [
  [-257.1, -249.9, -250.1, -246.6, 8.88],
  [-249.7, -246.8, -234.5, -238.4, 11.22],
].map(([a, b, c, d, depth]) => ({
  x: (a + c) / 2,
  z: (b + d) / 2,
  yaw: -Math.atan2(d - b, c - a),
  width: Math.hypot(c - a, d - b),
  depth,
}));
let kioskMesh;
function shoreKioskModel() {
  const root = ce(Me),
    cream = 0xe5d6b7,
    shadow = 0x988971,
    iron = 0x484d48;
  const base = It(-246, -244);
  for (const [index, { x, z, yaw, width: w, depth: d }] of shoreKiosk.entries()) {
    const wall = ce(root, x, base, z, yaw);
    const h = index ? 3.08 : 2.86;
    S(wall, cream, 0, h / 2 - 1.18, -d / 4, w, h + 2.36, d / 2);
    for (let j = 1; j <= 6; j++) {
      const y = h - j * 0.52;
      S(wall, shadow, 0, y, 0.01, w, 0.019, 0.02);
      for (const side of [-1, 1]) S(wall, shadow, side * (w / 2 + 0.009), y, -d / 4, 0.018, 0.019, d / 2);
    }
    if (!index) {
      S(wall, cream, 0, h / 2 - 1.18, -d * 0.75, w, h + 2.36, d / 2);
      const roof = ce(wall, 0, h, -d / 2);
      roof.scale.z = (d + 0.86) / (w + 0.86);
      H(roof, 0x455844, 0, 0.77, 0, (w + 0.86) / Math.SQRT2, 1.54, 0.15, 4).rotation.y = Math.PI / 4;
      S(roof, 0x293732, 0, 0, 0, w + 0.92, 0.13, w + 0.92);
      H(roof, iron, 0, 2.22, 0, 0.035, 1.55);
      for (let i = -1; i <= 1; i++) S(wall, shadow, i * 2.08, 1.42, 0.012, 0.022, 2.82, 0.023);
      for (let j = 0; j < 7; j++)
        C5(
          wall,
          hv,
          j % 2 ? 0x688057 : 0x87936a,
          -w / 2 - 1.82 + 0.9 * Math.sin(j * 2.8),
          0.85 + 0.8 * Math.cos(j * 2),
          -4 + 1.5 * Math.cos(j),
          1.44,
          1.58,
          1.67,
        );
      continue;
    }
    // Pale corrugated gable, seaward veranda and shuttered road elevation.
    const run = d / 2 + 0.49,
      rise = 1.23,
      slope = Math.atan2(rise, run);
    for (const side of [-1, 1]) {
      const mid = -d / 2 + (side * run) / 2;
      S(wall, 0xdedfd6, 0, h + rise / 2, mid, w + 0.85, 0.13, Math.hypot(run, rise), side * slope);
      for (let k = -18; k <= 18; k++)
        S(
          wall,
          0xf2efe1,
          k * 0.48,
          h + rise / 2 + 0.079,
          mid,
          0.058,
          0.04,
          Math.hypot(run, rise),
          side * slope,
        );
      S(wall, iron, 0, h - 0.075, -d / 2 + side * run, w + 0.91, 0.12, 0.11);
      for (let k = 0; k < 13; k++)
        S(
          wall,
          0xb8885a,
          side * (w / 2 - 0.09),
          h + (rise * (k + 0.5)) / 13,
          -d / 2,
          0.135,
          rise / 13 + 0.008,
          d * (1 - (k + 0.5) / 13),
        );
    }
    S(wall, 0x4b4b42, 0, 1.35, -d / 2 - 0.04, w, 2.62, 0.09);
    S(wall, 0xb8b4a0, 0, -0.47, -d * 0.75, w, 1.09, d / 2);
    for (let j = -3; j <= 3; j++) S(wall, iron, j * (w / 6 - 0.05), 1.5, -d + 0.13, 0.115, 3.08, 0.115);
    for (const [u, y, span, height] of [
      [-5.8, 2.18, 0.39, 0.4],
      [1.6, 2.18, 0.39, 0.4],
      [2.7, 2.18, 0.39, 0.4],
      [-0.48, 1.52, 1.37, 1.03],
      [4.54, 1.42, 1.54, 1.67],
      [6.56, 1.19, 0.95, 2.39],
    ]) {
      S(wall, iron, u, y, 0.038, span + 0.096, height + 0.095, 0.06);
      S(wall, height < 0.5 ? 0x353c40 : 0xd3d0c6, u, y, 0.083, span, height, 0.05);
      if (height > 0.5)
        for (let k = 1; k < 10; k++)
          S(wall, 0xb9b5a8, u, y - height / 2 + (height * k) / 10, 0.118, span, 0.013, 0.018);
    }
    S(wall, 0xae4136, 7.83, 2.23, 0.043, 0.69, 0.31, 0.059);
    S(wall, 0xa49e93, -0.5, 0.05, 0.43, 2.17, 0.38, 0.84);
    st(wall, 0x353d3c, [-w / 2, 2.7, 0.13], [0, 2.54, 0.13], 0.026);
    st(wall, 0x353d3c, [0, 2.54, 0.13], [w / 2, 2.7, 0.13], 0.026);
  }
  return At(root);
}
function drawShoreKiosk() {
  const nearKiosk = Math.hypot(ze + 244, Ve + 249) < 430;
  if (nearKiosk && !kioskMesh) kioskMesh = shoreKioskModel();
  if (kioskMesh) kioskMesh.visible = nearKiosk;
}
function paintShoreKiosk({ near, at, box, path, label }) {
  if (!near(-244, -249, 25)) return;
  for (const [index, { x, z, yaw, width: w, depth: d }] of shoreKiosk.entries())
    at(x, z, -yaw, () => {
      const a = w / 2 + 0.42,
        b = d + 0.44;
      box(0.74, -d / 2 + 0.89, 2 * a, d + 0.94, "#28262055");
      box(0, -d / 2, 2 * a, d + 0.94, index ? "#ddded8" : "#4f654d");
      if (index) {
        box(0, -d * 0.25 + 0.22, 2 * a, d / 2 + 0.45, "#babcb6");
        for (let i = -18; i <= 18; i++) box(i * 0.48, -d / 2, 0.068, d + 0.86, "#fffef3");
        box(0, -d / 2, 2 * a, 0.14, "#a7aaa3");
      } else {
        path?.(
          [
            [-a, 0.44],
            [0, -d / 2],
            [a, 0.44],
          ],
          "#324c38",
        );
        path?.(
          [
            [-a, -b],
            [0, -d / 2],
            [a, -b],
          ],
          "#738166",
        );
      }
    });
  label?.(-244, -249, "Sahil Büfe", "#395549");
}
