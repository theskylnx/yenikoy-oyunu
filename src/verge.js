// Keep roadside furniture on the mapped verge. Leave gaps at junctions.
const vergeTiles = new Map();
function streetFurniture() {
  const x = Kt.position.x,
    z = Kt.position.z;
  const tx = Math.floor(x / 64),
    tz = Math.floor(z / 64);
  for (const [key, g] of vergeTiles) {
    const d = Math.hypot(g.position.x - x, g.position.z - z);
    g.visible = d < 145;
    if (d > 216) {
      Me.remove(g);
      for (const m of g.children) m.geometry.dispose();
      vergeTiles.delete(key);
    }
  }
  for (const [ox, oz] of [
    [0, 0],
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
    [1, 1],
    [-1, 1],
    [1, -1],
    [-1, -1],
  ]) {
    const key = [tx + ox, tz + oz].join("/");
    if (vergeTiles.has(key)) continue;
    const u = (tx + ox) * 64 + 32,
      v = (tz + oz) * 64 + 32;
    const group = ce(Me, u, 0, v);
    for (const s of streets) {
      const len = Math.sqrt(s.length),
        width = 2 * (s.radius - 5);
      if (
        len < 2 ||
        width < 4 ||
        Math.abs(s.x0 + s.dx / 2 - u) > 40 + Math.abs(s.dx / 2) ||
        Math.abs(s.z0 + s.dz / 2 - v) > 40 + Math.abs(s.dz / 2)
      )
        continue;
      const count = Math.ceil(len / 1.55),
        step = len / count,
        a = s.dx / len,
        b = s.dz / len;
      const center = s.z0 > 480 && s.z0 < 900 && s.x0 > -570 && s.x0 < 30;
      const curb = center || s.name === "Sahil Caddesi" || s.name === "Maden Yolu Caddesi";
      for (let j = 0; j < count; j++) {
        const dist = step * (j + 0.5),
          px = s.x0 + a * dist,
          pz = s.z0 + b * dist;
        if (px < u - 32 || px >= u + 32 || pz < v - 32 || pz >= v + 32) continue;
        const h = It(px, pz),
          slope = (It(px + a, pz + b) - It(px - a, pz - b)) * 0.5;
        const road = ce(group, px - u, h, pz - v, Math.atan2(a, b));
        road.rotation.order = "YXZ";
        road.rotation.x = -Math.atan(slope);
        if (width >= 7 && j % 4 < 2) S(road, 0xe7e2ce, 0, 0.115, 0, 0.105, 0.012, step + 0.01);
        for (const side of [-1, 1]) {
          const offset = (side * width) / 2,
            rx = px + b * offset,
            rz = pz - a * offset;
          if (
            streets.some((t) => {
              if (t === s || !t.length || Math.abs(t.dx * a + t.dz * b) > 0.91 * Math.sqrt(t.length))
                return false;
              const k = wt(((rx - t.x0) * t.dx + (rz - t.z0) * t.dz) / t.length);
              return Math.hypot(rx - t.x0 - t.dx * k, rz - t.z0 - t.dz * k) < t.radius - 4.55;
            })
          )
            continue;
          if (width >= 7) S(road, 0xe0ded0, offset - side * 0.25, 0.116, 0, 0.083, 0.012, step + 0.01);
          if (!curb || NP(rx, rz, 0.18)) continue;
          S(road, center && j % 2 ? 0xd5aa47 : 0xd3cfc1, offset, 0.048, 0, 0.21, 0.38, step - 0.015);
          if (!NP(rx + b * side * 0.5, rz - a * side * 0.5, 0.3))
            S(road, 0xbeb8aa, offset + side * 0.53, -0.02, 0, 0.87, 0.47, step - 0.021);
          if (j % 9 === 4 && center) {
            const gx = rx + side * b * 2.1,
              gz = rz - side * a * 2.1;
            if (!NP(gx, gz, 1.1)) {
              const bush = ce(group, gx - u, It(gx, gz), gz - v);
              const tall = Math.sin(gx * 3 + gz) > 0.12;
              if (tall) H(bush, 0x69503a, 0, 1.15, 0, 0.115, 2.9, 0.08, 6);
              for (let q = 0; q < 7; q++) {
                const angle = q * 2.4,
                  r = tall ? 1.18 : 0.6;
                C5(
                  bush,
                  hv,
                  [0x43632e, 0x637b3b, 0x7e8c47, 0x4c6a3b][q % 4],
                  Math.cos(angle) * r * 0.8,
                  (tall ? 2.8 : 0.43) + r * Math.sin(q * 5) * 0.58,
                  Math.sin(angle) * r * 0.8,
                  r * 0.96,
                  r,
                  r * 0.92,
                );
              }
            }
          }
          if (side === 1 && j % 20 === 8) {
            const pos = [rx + b * 0.66, rz - a * 0.66];
            if (NP(...pos, 0.3)) continue;
            const pole = ce(group, pos[0] - u, It(...pos), pos[1] - v, Math.atan2(a, b));
            H(pole, 0x777a78, 0, 3.7, 0, 0.095, 7.9, 0.071, 7);
            st(pole, 0x767879, [0, 6.4, 0], [-1.36, 6.96, 0], 0.043);
            S(pole, 0x545e60, -1.38, 6.96, 0, 0.74, 0.14, 0.29);
            S(pole, 0xffefc7, -1.38, 6.88, 0, 0.65, 0.052, 0.24);
            if (j + 20 < count && !NP(pos[0] + a * step * 20, pos[1] + b * step * 20, 0.3)) {
              const rise = It(pos[0] + a * step * 20, pos[1] + b * step * 20) - It(...pos);
              const wire = (t) => [0, 7.43 + rise * t - 2.6 * t * (1 - t), step * 20 * t];
              for (let k = 0; k < 6; k++) st(pole, 0x454644, wire(k / 6), wire((k + 1) / 6), 0.017, 4);
            }
          }
        }
      }
    }
    vergeTiles.set(key, At(group, false));
    break;
  }
}
function daylight() {
  const h = (x.time % 720) / 720;
  const warmth = Math.max(0, Math.min(1, (h - 0.68) * 3.5)) * (1 - yr);
  pi.color.setRGB(1, 0.965 - 0.39 * warmth, 0.91 - 0.58 * warmth);
  pi.position.set(
    ze + Math.cos(h * Math.PI) * 34,
    It(ze, Ve) + 4.8 + 10 * (1 - h) + Math.sin(h * Math.PI) * 35,
    Ve + 18 * Math.sin(h * Math.PI) - 6,
  );
  // Keep the shadow camera above the water when the player is on a pier.
  pi.target.position.y = VA ? 0 : F6(ze, Ve);
  pi.position.y += pi.target.position.y - It(ze, Ve);
  m5.intensity *= 0.86;
  Me.fog.density += 0.00029;
  d4.material.uniforms.low.value.lerp(new x0(0xffbd88), warmth * 0.66);
}
