// World units are metres. Rotate the map around the player, keeping text upright.
let canvasGeography;
function drawCanvasGame(c, w, h) {
  const cx = w / 2,
    cy = h * (XA ? 0.5 : 0.55),
    yaw = Ft + (busRide?.look || 0) + (bt ? Ti : 0);
  const zoom =
    Math.max(16, Math.min(40, Math.min(w, h) / 22)) * (busRide ? 0.36 : bt || PA ? 0.67 : XA ? 0.68 : 1);
  const radius = Math.ceil(Math.hypot(w * 0.5, h * 0.56) / zoom) + 5;
  const cos = Math.cos(yaw),
    sin = Math.sin(yaw),
    time = rA;
  const near = (u, v, r = 0) => Math.abs(u - ze) < radius + r && Math.abs(v - Ve) < radius + r;
  const ink = "#293e3e",
    paper = "#fff7da",
    red = "#d35335",
    wood = "#965329",
    gold = "#ffc447",
    blue = "#187499";
  const labels = [];
  function label(u, v, name, color = ink, rise = 1.2) {
    if (XA) return;
    const a = cx + ((u - ze) * cos - (v - Ve) * sin) * zoom,
      b = cy + ((u - ze) * sin + (v - Ve) * cos - rise) * zoom;
    if (a > 0 && a < w && b > 10 && b < h) labels.push({ a, b, name, color });
  }
  function box(u, v, s, t, color) {
    c.fillStyle = color;
    c.fillRect(u - s / 2, v - t / 2, s, t);
  }
  function oval(u, v, s, t, color, angle = 0) {
    c.fillStyle = color;
    c.beginPath();
    c.ellipse(u, v, s, t, angle, 0, Math.PI * 2);
    c.fill();
  }
  function stroke(color, size) {
    c.strokeStyle = color;
    c.lineWidth = size;
    c.stroke();
  }
  function path(points, color, size) {
    c.beginPath();
    for (const [u, v] of points) c.lineTo(u, v);
    if (size) stroke(color, size);
    else {
      c.closePath();
      c.fillStyle = color;
      c.fill();
    }
  }
  function at(u, v, angle, fn) {
    c.save();
    c.translate(u, v);
    c.rotate(angle);
    fn();
    c.restore();
  }
  const shadow = (u, v, s, t) => oval(u + 0.12, v + 0.16, s, t, "#203d3d48");
  function tree(u, v, s) {
    shadow(u + 0.3, v + 0.3, s, s * 0.86);
    oval(u, v, s, s * 0.94, "#316445");
    oval(u - 0.08 * s, v - 0.16 * s, s * 0.91, s * 0.84, "#488345");
    oval(u - 0.32 * s, v - 0.41 * s, s * 0.54, s * 0.45, "#78ab46");
    oval(u + 0.35 * s, v - 0.23 * s, s * 0.4, s * 0.36, "#669d42");
    oval(u - 0.1 * s, v + 0.23 * s, s * 0.41, s * 0.25, "#619a41");
  }
  function person(u, v, shirt, hat, walking = false) {
    at(u, v, -yaw, () => {
      const step = walking ? 0.13 * Math.sin(time * 12) : 0;
      shadow(0, 0.23, 0.52, 0.29);
      if (!VA || u !== ze) {
        box(-0.18, 0.31 + step, 0.22, 0.35, ink);
        box(0.18, 0.31 - step, 0.22, 0.35, ink);
        oval(0, 0.03, 0.447, 0.42, ink);
        oval(0, 0, 0.399, 0.371, shirt);
        for (const side of [-1, 1]) oval(side * 0.438, 0.06 - side * step, 0.117, 0.152, "#f3b579");
      }
      oval(0, -0.32, 0.399, 0.403, ink);
      oval(0, -0.303, 0.356, 0.346, "#f7c189");
      if (u !== ze || v !== Ve) {
        for (const side of [-1, 1]) oval(side * 0.131, -0.2, 0.043, 0.052, ink);
      }
      oval(0, -0.505, 0.51, 0.261, ink);
      oval(0, -0.52, 0.474, 0.224, hat);
      oval(0, -0.629, 0.338, 0.264, hat);
      box(0, -0.515, 0.653, 0.088, shirt);
    });
  }
  if (!canvasGeography) {
    const bounds = (p, width = 0) => ({
      p,
      width,
      left: Math.min(...p.map((q) => q[0])),
      right: Math.max(...p.map((q) => q[0])),
      top: Math.min(...p.map((q) => q[1])),
      bottom: Math.max(...p.map((q) => q[1])),
    });
    canvasGeography = {
      roads: dA.roads.map(([, size, p]) => bounds(p, size)),
      homes: [...dA.outlines, ...dA.build.map((b) => b[1])].map((p) => bounds(p)),
      piers: [...dA.jetties, dA.quay].map((p) => bounds(p)),
    };
  }
  function visible(b) {
    return (
      b.left < ze + radius + b.width &&
      b.right > ze - radius - b.width &&
      b.top < Ve + radius + b.width &&
      b.bottom > Ve - radius - b.width
    );
  }
  c.save();
  c.lineCap = c.lineJoin = "round";
  c.fillStyle = "#9dc758";
  c.fillRect(0, 0, w, h);
  c.translate(cx, cy);
  c.scale(zoom, zoom);
  c.rotate(yaw);
  c.translate(-ze, -Ve);
  const coast = Dt(ze),
    coastal = Ve - coast < radius * 2 + 55;
  if (coastal) {
    const edge = [];
    for (let i = Math.floor(ze - radius); i <= ze + radius + 2; i += 2) edge.push([i, Dt(i)]);
    const sea = (shift, color) => {
      path(
        [
          [ze - radius - 1, Ve - radius],
          ...edge.map(([u, v]) => [u, v + shift]),
          [ze + radius + 2, Ve - radius],
        ],
        color,
      );
    };
    sea(28, "#e9c37d");
    sea(25, "#f7da94");
    sea(3, "#edbc75");
    sea(0.75 + Math.sin(time) * 0.38, "#fffada");
    sea(0.28 + Math.sin(time) * 0.38, "#73d7ca");
    sea(-2, "#45bdc9");
    sea(-6, "#2da3bd");
    sea(-14, "#2084aa");
    for (let i = 1; i <= 6; i++) {
      const wave = edge.map(([u, v]) => [
        u,
        v - i * 3 + 0.44 * Math.sin(u * 1.4 + time + i) + 0.61 * Math.sin(i + time),
      ]);
      path(wave, "#c0f6e68c", 0.096);
    }
  }
  // Stable world-space details. No flicker when the camera turns.
  const pitch = zoom < 14 ? 4 : 2;
  for (let i = Math.floor((ze - radius) / pitch) * pitch; i < ze + radius; i += pitch) {
    const shore = Dt(i);
    for (let j = Math.floor((Ve - radius) / pitch) * pitch; j < Ve + radius; j += pitch) {
      const f = Math.sin(i * 13 + j * 17) * 41781,
        t = f - Math.floor(f),
        u = i + t * pitch,
        v = j + t * t * pitch;
      if (v < shore) {
        box(u + 0.31 * Math.sin(time + u), v, 0.12 + t * 0.83, 0.065, "#ffffff80");
        continue;
      }
      if (v < shore + 27) {
        oval(u, v, 0.15, 0.08, "#c6904b83");
        continue;
      }
      oval(u, v, 0.18 + 0.6 * t, 0.23, t > 0.4 ? "#83b64e" : "#abd55c");
      if (t > 0.68) {
        path(
          [
            [u - 0.14, v - 0.14],
            [u, v + 0.04],
            [u + 0.05, v - 0.2],
          ],
          "#679c42",
          0.06,
        );
        if (t > 0.92) oval(u, v - 0.18, 0.078, 0.078, paper);
      }
      if (t > 0.989 && Math.abs(i) > 35 && j < 2700) tree(u, v, 0.93 + t * 0.45);
    }
  }
  const roads = canvasGeography.roads.filter(visible);
  for (const road of roads) path(road.p, "#cbb279", road.width + 0.6);
  for (const road of roads) path(road.p, road.width >= 6 ? "#868781" : "#c6b490", road.width);
  c.setLineDash([2.3, 3.1]);
  for (const road of roads) if (road.width >= 6) path(road.p, "#fff3c5", 0.14);
  c.setLineDash([]);
  for (const pier of canvasGeography.piers)
    if (visible(pier)) {
      path(pier.p, "#aea994");
      path(pier.p, "#797c71", 0.27);
    }
  if (ze < -1900 && Ve < -800) {
    path(Ei, "#207db4", 2.5);
    path(Ei, paper, 0.113);
    is.forEach(([u, v], i) => {
      if (!near(u, v) || x.route > i) return;
      oval(u, v, 1.3, 1.3, "#ffcc3655");
      oval(u, v, 0.63, 0.63, gold);
      label(u, v, "Tur · " + (i + 1), blue);
    });
    LP.forEach(({ position: p }, i) => {
      if (!near(p.x, p.z) || x.cleaned & (1 << i)) return;
      at(p.x, p.z, 0.6, () => {
        box(0, 0, 0.38, 0.65, blue);
        box(0, -0.41, 0.21, 0.23, red);
        box(0, 0, 0.38, 0.25, paper);
      });
      label(p.x, p.z, "Topla", blue);
    });
  }
  for (const b of canvasGeography.homes)
    if (visible(b)) {
      const tint = b.left % 3 < -1 ? "#bf5841" : "#cb7449";
      c.save();
      c.translate(0.43, 0.52);
      path(b.p, "#4b413c67");
      c.restore();
      path(b.p, tint);
      path(b.p, "#7c4832", 0.19);
      c.save();
      c.beginPath();
      for (const [u, v] of b.p) c.lineTo(u, v);
      c.clip();
      for (let i = b.left; i < b.right; i += 0.52)
        box(i, (b.top + b.bottom) / 2, 0.079, b.bottom - b.top, "#ffd19766");
      box((b.left + b.right) / 2, (b.top + b.bottom) / 2, b.right - b.left, 0.41, "#f3a066");
      c.restore();
    }
  if (near(0, 0, 39)) {
    box(0, 0, 11, 26, "#bd8347");
    box(0, 0, 1.87, 26, "#e2b568");
    for (const k of [-1, 1]) {
      for (let i = 0; i < 3; i++) box(k * (1.667 + 1.101 * i), 0, 1.01, 25.6, "#93592d");
      for (let j = -11; j <= 11; j += 2) box(k * 5.35, j, 0.23, 0.37, wood);
      box(k * 5.35, 0, 0.11, 22, wood);
    }
    const selected = Sc();
    os.forEach(({ x: u, z: v }, i) => {
      if (!near(u, v)) return;
      const ready = !(x.crop[i] > x.time);
      if (i === selected && !bt && !PA) oval(u, v, 0.632, 0.6, paper);
      for (let j = 0; j < 4; j++)
        oval(
          u + 0.315 * Math.cos(j * 1.57),
          v + 0.3 * Math.sin(j * 1.57),
          0.27,
          0.148,
          j % 2 ? "#4a942f" : "#8fc344",
          j * 1.57 + 0.41,
        );
      if (!ready) return;
      shadow(u, v, 0.4, 0.292);
      oval(u, v, 0.419, 0.352, "#184e31");
      oval(u, v - 0.031, 0.387, 0.292, "#4b993d");
      for (let j = -1; j <= 1; j++) oval(u + j * 0.191, v - 0.045, 0.042, 0.244, "#9bcc49", j * 0.13);
      oval(u - 0.132, v - 0.21, 0.101, 0.048, "#e3ee9f");
    });
    for (const [i, p] of b4.entries()) {
      if (!near(p.x, 2, 14)) continue;
      box(p.x, 2, 1.75, 27, "#b8813c");
      if (x.cut[i] > x.time) continue;
      box(p.x, 2, 1.6, 26.83, "#e7a52d");
      for (let j = -10.99; j < 15.4; j += 0.48) {
        box(p.x, j, 1.36, 0.211, "#f6c247");
        for (const d of [-1, 0, 1])
          oval(p.x + d * 0.48, j, 0.108, 0.223, "#ffdf71", 0.3 * Math.sin(j + time));
      }
    }
    label(-23, 2, "Buğday", wood);
    at(11, -12, 0.53, () => {
      box(0, 0, 9.72, 10.65, wood);
      box(0, 0, 8.22, 9.34, "#dbab6f");
      box(0, 4.96, 3.6, 1.1, "#dbab6f");
      for (let j = -4; j <= 4; j += 0.6) box(0, j, 8.1, 0.048, "#b68147");
    });
    label(11, -12, "Ahır", wood);
    zr.forEach((p, i) => {
      if (!x.animal[i].own) return;
      const u = p.x,
        v = p.z;
      at(u, v, -yaw + 0.08 * Math.sin(time + i), () => {
        shadow(0, 0, 1.04, 0.54);
        oval(0, 0, 1, 0.585, ink);
        oval(0, 0, 0.938, 0.527, p.buff ? "#70686a" : paper);
        oval(0.21, -0.12, 0.29, 0.31, ink);
        for (const d of [-1, 1]) oval(-0.66, d * 0.38, 0.13, 0.22, p.buff ? paper : wood, d * 0.46);
        oval(-0.706, 0, 0.423, 0.432, p.buff ? ink : wood);
        oval(-1, 0, 0.223, 0.29, "#e89777");
        for (const d of [-1, 1]) oval(-0.75, d * 0.187, 0.053, 0.053, paper);
      });
      label(
        u,
        v,
        p.name + (x.animal[i].feed && x.animal[i].brush && x.animal[i].ready <= x.time ? " · Süt" : ""),
        wood,
      );
    });
    for (let j = -1; j <= 1; j++) {
      box(-8.3 + j * 1.34, 6.8, 1.04, 1.2, wood);
      box(-8.3 + j * 1.34, 6.69, 1.19, 1, gold);
      for (let k = 0; k < 3; k++) box(-8.3 + j * 1.34, 6.4 + k * 0.25, 0.97, 0.081, wood);
    }
    label(-8.3, 6.8, "Kovan", wood);
    for (let j = -3; j <= 3; j++) box(j * 0.72, 20.8, 0.73, 3.85, j % 2 ? red : paper);
    label(0, 20.8, "Karpuz Festivali", red, 2.5);
    if (l0) {
      person(l0.x, l0.z, red, paper, l0.walking);
      label(l0.x, l0.z, l0.name);
    }
  }
  if (near(-549, 842, 25)) {
    box(-549, 842, 30, 31, "#479e56");
    box(-549, 832, 7, 0.39, paper);
    box(-549, 833, 6.92, 1.71, "#edf6f14a");
    box(-549, 842, 30, 0.104, paper);
    const p = Ur.position;
    oval(p.x, p.z, 0.45, 0.45, paper);
    oval(p.x, p.z, 0.231, 0.23, ink);
    label(-549, 832, "Kale", ink);
  }
  if (Ve > 2800) {
    for (const u of [-1480, -1260, 0, 210, 1397])
      if (near(u, Ve, 36)) {
        box(u, Ve, 48, radius * 2, "#6c7479");
        for (let j = Math.floor((Ve - radius) / 9) * 9; j < Ve + radius; j += 9) box(u, j, 0.39, 5, paper);
      }
    label(1397, 6045, "Havalimanı");
  }
  for (const p of platforms)
    if (near(p.x, p.z)) {
      at(p.x, p.z, -p.yaw, () => {
        box(0, 0.19, 2.78, 1.43, ink);
        box(0, 0, 2.78, 1.31, blue);
        box(0, 0.58, 2.78, 0.19, gold);
      });
      label(p.x, p.z, "336K · " + p.name, blue);
    }
  const village = villageState();
  villagePlaces.forEach((p, i) => {
    if (!near(p.x, p.z, 5)) return;
    at(p.x, p.z, -p.yaw, () => {
      if (p.id === "garden") {
        for (const side of [-1, 1]) {
          box(side * 1.71, 0, 1.92, 2.8, wood);
          for (let j = 0; j < 3; j++)
            for (let k = -2; k <= 2; k++) {
              oval(side * (1.08 + j * 0.62), k * 0.51, 0.33, 0.28, "#36753b");
              oval(side * (1.08 + j * 0.62), k * 0.51, 0.23, 0.113, "#afd849", -0.54);
            }
        }
      } else if (p.id === "coffee") {
        oval(1.64, 0, 1, 1, wood);
        oval(1.64, 0, 0.93, 0.93, "#27735c");
        for (let j = 0; j < 6; j++) box(1.12 + j * 0.197, 0.24, 0.161, 0.25, paper);
        for (const d of [-1, 1]) {
          oval(1.64 + d * 0.44, -0.34, 0.19, 0.19, paper);
          oval(1.64 + d * 0.44, -0.34, 0.112, 0.112, red);
        }
        person(-1.4, -0.78, blue, paper);
      } else if (p.id === "fig") {
        tree(-2, -1.37, 1.57);
        oval(1.31, 0, 0.71, 0.71, wood);
        oval(1.31, 0, 0.597, 0.597, "#a22e49");
        oval(1.31 + 0.18 * Math.cos(time), 0.16 * Math.sin(time), 0.142, 0.142, "#ffd970");
      } else if (p.id === "shore") {
        box(-1.6, 0, 1.45, 1.2, wood);
        for (const d of [-1, 0, 1]) oval(-1.6, d * 0.31, 0.617, 0.119, "#c7e6e9");
        for (let j = 0; j < 7; j++) {
          box(1 + j * 0.2, 0, 0.052, 1.6, ink);
          box(1.6, -0.6 + j * 0.2, 1.6, 0.052, ink);
        }
      } else {
        for (const d of [-1, 1]) {
          for (let j = 0; j < village.chairs; j++) box(d * 2.86, j - 1, 0.73, 0.73, paper);
          if (village.stage >= 5) person(d * 1.53, Math.sin(time * 4) * 0.25, red, gold, true);
        }
      }
      for (let j = -5; j <= 5; j++)
        path(
          [
            [j * 0.46, -2.1],
            [j * 0.46 + 0.41, -2.1],
            [j * 0.46 + 0.2, -1.56],
          ],
          j % 2 ? red : gold,
        );
    });
    person(p.x, p.z, [red, blue, "#89407b", blue, red][i], i === 3 ? gold : paper);
    label(p.x, p.z, p.person + " · " + p.short, village.stage === i ? "#b6581c" : ink, 1.33);
  });
  if (near(L0, b0)) {
    at(L0, b0, -u0, () => {
      box(0.21, 0.28, 2.37, 3.67, "#16283746");
      if (x.tool) {
        box(0, 1.92, 0.32, 1.4, ink);
        box(0, 2.57, 4.75, 0.589, x.tool === 3 ? blue : gold);
        for (let j = -6; j <= 6; j++) box(j * 0.348, 2.91, 0.158, 0.53, x.tool === 3 ? "#6ad5ff" : ink);
      }
      for (const d of [-1, 1]) {
        for (const s of [-1, 1]) {
          box(d * 0.902, s * 1.036, 0.58, s > 0 ? 1.49 : 1.06, ink);
          for (let i = -2; i <= 2; i++) box(d * 0.902, s * 1.036 + i * 0.195, 0.579, 0.069, "#5f6360");
        }
      }
      box(0, 0.014, 1.52, 3.26, "#933932");
      box(0, -0.72, 1.38, 1.93, red);
      box(0, -0.96, 0.988, 0.61, "#f68541");
      box(0, 0.42, 1.61, 1.593, ink);
      box(0, 0.42, 1.476, 1.433, "#72b7ba");
      box(0, 0.61, 1.757, 1.16, paper);
      for (const d of [-1, 1]) oval(d * 0.486, -1.576, 0.108, 0.104, "#ffef8a");
    });
    if (!bt) label(L0, b0, "Traktör", red, 2.18);
  }
  if (busRide) {
    at(ze, Ve, -Ft, () => {
      box(0.27, 0.43, 2.764, 10.31, "#30413f58");
      box(0, 0, 2.66, 10.26, ink);
      box(0, 0.01, 2.37, 10.11, gold);
      box(0, -4.36, 2.44, 0.94, ink);
      box(0, 0, 2.14, 8.36, "#fff6c5");
      for (const d of [-1, 1]) {
        box(0, d * 2.43, 1.44, 1.66, "#c3ba99");
        for (let j = -2; j <= 2; j++) box(0, d * 2.43 + j * 0.241, 1.28, 0.086, ink);
        box(d * 0.936, -5.076, 0.45, 0.15, paper);
        box(d * 0.936, 5.06, 0.45, 0.15, red);
      }
    });
    label(ze, Ve, "336K", blue, 0);
  } else if (!bt) {
    if (VA) oval(ze, Ve, 0.824, 0.562, "#daf9eba1");
    if (PA)
      at(ze, Ve, -Ft, () => {
        box(0, 0, 0.139, 2.28, ink);
        box(0, -0.61, 1.12, 0.124, ink);
        for (const d of [-1, 1]) box(0.43 * d, 0.21 + d * 0.32 * Math.sin(time * ii), 0.15, 0.31, red);
      });
    at(ze, Ve, -yaw, () => {
      if (!XA) {
        c.beginPath();
        c.arc(0, 0, 0.993, 0, Math.PI * 2);
        stroke("#fff9debb", 0.057);
        path(
          [
            [-0.24, -1.09],
            [0, -1.49],
            [0.24, -1.09],
          ],
          paper,
        );
      }
    });
    person(ze, Ve, "#2469ac", gold, kr > 0.01);
  }
  if (aA)
    at(ze, Ve, -yaw, () => {
      const y = -4.5 + 0.159 * Math.sin(time * 6) + (aA === 2 ? 0.38 : 0);
      path(
        [
          [0.28, -0.07],
          [1.31, -2.17],
        ],
        wood,
        0.097,
      );
      path(
        [
          [1.31, -2.17],
          [0.39, y],
        ],
        paper,
        0.036,
      );
      c.beginPath();
      c.ellipse(0.39, y, 0.65 + 0.14 * Math.sin(time * 5), 0.42, 0, 0, Math.PI * 2);
      stroke(paper, 0.04);
      oval(0.39, y, 0.19, 0.21, aA === 2 ? gold : red);
    });
  c.restore();
  c.save();
  if (!XA) {
    const dusk = Math.max(0, ((x.time % 720) - 566) / 154);
    if (dusk > 0) {
      c.fillStyle = "rgba(54,37,95," + dusk * 0.38 + ")";
      c.fillRect(0, 0, w, h);
    }
    if (yr > 0.03) {
      c.fillStyle = "rgba(48,73,95," + yr * 0.23 + ")";
      c.fillRect(0, 0, w, h);
      c.beginPath();
      for (let i = 0; i < 180 * yr; i++) {
        const u = (w * 5 + i * 131.37 - ((time * 175) % w)) % w,
          v = (i * 171.01 + time * 568) % h;
        c.moveTo(u, v);
        c.lineTo(u - 3, v + 11);
      }
      stroke("#e8fbff93", 1.47);
    }
    const used = [];
    const compact = w <= 690 || h <= 490;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.font = "800 " + (w < 550 ? 12 : 14) + "px Nunito, sans-serif";
    for (const { a, b, name, color } of labels) {
      const width = c.measureText(name).width + 18;
      if (
        b < (compact ? 60 : 80) ||
        (a - width / 2 < (compact ? 225 : 304) && b < (compact ? 174 : 232)) ||
        (b > h - (w < 551 && w < h ? 235 : 142) && (a - width / 2 < 152 || a + width / 2 > w - 165)) ||
        b > h - 83 ||
        a - width / 2 < 1 ||
        a + width / 2 > w - 1 ||
        used.some((t) => Math.abs(a - t.a) < (width + t.width) / 2 + 4 && Math.abs(b - t.b) < 27)
      )
        continue;
      if (Math.abs(b - cy) < zoom && Math.abs(a - cx) < width / 2 + zoom * 0.6 && !busRide) continue;
      used.push({ a, b, width });
      c.beginPath();
      if (c.roundRect) c.roundRect(a - width / 2, b - 12, width, 24, 12);
      else c.rect(a - width / 2, b - 12, width, 24);
      c.fillStyle = color;
      c.fill();
      stroke(paper, 1.5);
      c.fillStyle = paper;
      c.fillText(name, a, b + 0.5);
    }
  }
  c.restore();
}
