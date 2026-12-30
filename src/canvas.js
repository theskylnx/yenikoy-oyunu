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
  const residents = residentsNow();
  const day = (x.time % 720) / 720;
  const dusk = Math.max(0, (day - 0.786) / 0.214);
  function label(u, v, name, color = ink, rise = 1.2, priority = 0) {
    if (XA) return;
    const a = cx + ((u - ze) * cos - (v - Ve) * sin) * zoom,
      b = cy + ((u - ze) * sin + (v - Ve) * cos - rise) * zoom;
    if (a > 0 && a < w && b > 10 && b < h) labels.push({ a, b, name, color, priority });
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
  const shadow = (u, v, s, t) =>
    oval(
      u - 0.39 * Math.cos(day * Math.PI) * s,
      v + (0.12 - 0.38 * Math.sin(day * Math.PI)) * t,
      s * (1 + 0.34 * Math.abs(Math.cos(day * Math.PI))),
      t,
      yr > 0.6 ? "#21394130" : "#203d3d51",
    );
  function tree(u, v, s) {
    const sway = Math.sin(time * 1.8 + v) * 0.04 * s;
    shadow(u + s * (0.8 - day * 1.6), v + 0.53 * s, s * 1.1, s * 0.86);
    oval(u, v, s, s * 0.94, "#295944");
    for (let k = 0; k < 8; k++) {
      const a = k * 2.4 + u,
        r = k === 7 ? 0 : 0.59 * s;
      const tx = u + sway + Math.cos(a) * r,
        tz = v + Math.sin(a) * r - 0.13 * s;
      oval(tx, tz, s * 0.51, s * 0.49, "#387342");
      oval(tx - 0.04 * s, tz - 0.11 * s, s * 0.46, s * 0.4, k % 2 ? "#599943" : "#6aab40");
      oval(tx - 0.12 * s, tz - 0.29 * s, s * 0.22, s * 0.11, "#a2c953", -0.5);
      if (k % 3 === 1 && zoom > 14) oval(tx + 0.12 * s, tz, s * 0.08, s * 0.086, "#ffbe4f");
    }
  }
  function house({ home, person: name, index }) {
    if (!near(home.x, home.z, 8)) return;
    const trim = ["#087f78", "#4464a2", "#98457c", "#33728d", "#af4937"][index];
    at(home.x, home.z, -home.yaw, () => {
      // Keep the gate and doorstep clear for the player.
      box(0, 0.72, 7.4, 3.2, "#849f47");
      for (let k = 0; k < 6; k++) box(0, k * 0.47, 1.1, 0.39, k % 2 ? "#e5cc97" : "#dabb87");
      for (const d of [-1, 1]) {
        box(2.2 * d, 1.94, 2.68, 0.15, wood);
        for (let k = 0; k < 8; k++) {
          const u = d * (0.92 + k * 0.37);
          box(u, 1.92, 0.19, 0.31, "#ffedc3");
          oval(u, 1.39, 0.31, 0.23, "#407237");
          oval(u, 1.32, 0.12, 0.12, [paper, gold, "#e25562"][k % 3]);
        }
      }
      tree(3.28, -0.42, 1.31);
      box(0.38, -1.58, 5.67, 4.94, "#29363655");
      box(0, -2.12, 5.24, 4.16, wood);
      box(0, -1.2, 5.08, 2.11, "#ffedbd");
      box(0, -0.7, 0.89, 1.4, trim);
      oval(0.27, -0.58, 0.064, 0.064, gold);
      for (const side of [-1, 1]) {
        const u = side * 1.53;
        box(u, -0.81, 1.37, 0.89, trim);
        box(u, -0.81, 0.87, 0.74, dusk > 0.28 ? "#ffdf75" : "#70bdc9");
        box(u, -0.81, 0.061, 0.74, paper);
        box(u, -0.81, 0.87, 0.061, paper);
        box(u, -0.32, 1.15, 0.12, wood);
      }
      box(0, -3.03, 5.72, 3.4, "#803b34");
      box(0, -3.94, 5.58, 1.46, "#e08745");
      box(0, -2.35, 5.58, 1.57, "#c55737");
      for (let k = -9; k <= 9; k++) box(k * 0.29, -3.11, 0.055, 3.18, "#ffbc7777");
      box(0, -3.18, 5.72, 0.16, "#ffd394");
      box(1.63, -3.34, 0.66, 0.86, "#873b2e");
      box(1.63, -3.61, 0.76, 0.53, paper);
      box(1.63, -3.61, 0.49, 0.31, ink);
      for (let k = 0; k < 4; k++) {
        const p = (time * 0.37 + k / 4) % 1;
        oval(
          1.63 + 0.66 * p,
          -3.8 - 2 * p,
          0.17 + p * 0.32,
          0.14 + p * 0.22,
          "rgba(255,248,223," + (1 - p) * 0.44 + ")",
        );
      }
      if (dusk > 0.08) {
        const glow = c.createRadialGradient(0, 0, 0, 0, 0, 3.7);
        glow.addColorStop(0, "rgba(255,203,89," + dusk * 0.67 + ")");
        glow.addColorStop(1, "rgba(255,180,70,0)");
        oval(0, 0, 3.7, 3.7, glow);
      }
    });
    label(
      home.x - 2.4 * Math.sin(home.yaw),
      home.z - 2.4 * Math.cos(home.yaw),
      name + " · Ev",
      "#994932",
      0.42,
      1,
    );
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
      roads: dA.roads.map(([name, size, p]) => {
        const line = new Path2D();
        for (const [x, z] of p) line.lineTo(x, z);
        return { ...bounds(p, size), line, paved: !!name && size >= 4 };
      }),
      homes: xv.flatMap(([kind,p], i) => {
        if (i === 262 || i === 910) return [];
        const plan = villagePlans[i];
        if (!plan.wings) return [{...bounds(p), plan, kind}];
        return plan.wings.map((wing, j) => ({
          ...bounds(wing.outline), kind,
          plan: {...plan, roof:wing.roof, entryBay:j ? -1 : plan.entryBay},
        }));
      }),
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
  const grass = c.createLinearGradient(0, 0, w, h);
  grass.addColorStop(0, "#acbd72");
  grass.addColorStop(0.53, "#95af61");
  grass.addColorStop(1, "#7ea05d");
  c.fillStyle = grass;
  c.fillRect(0, 0, w, h);
  c.translate(cx, cy);
  c.scale(zoom, zoom);
  c.rotate(yaw);
  c.translate(-ze, -Ve);
  if (So.complete && So.naturalWidth) {
    c.save();
    c.globalAlpha = 0.36;
    c.drawImage(So, -3000, -2000, So.naturalWidth * 10, So.naturalHeight * 10);
    c.restore();
  }
  const coast = Dt(ze),
    coastal = Ve - coast < radius * 2 + 55;
  if (coastal) {
    const edge = [];
    for (let i = Math.floor(ze - radius); i <= ze + radius + 2; i++) edge.push([i, Dt(i)]);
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
    sea(28, "#e0c695");
    sea(23, "#ebd4a4");
    sea(4.1, "#c8ad83");
    const wind = Math.min(1, Cr.force.value * 0.65);
    // A gradient in each strip follows the actual bend of the beach.
    const depth = c.createLinearGradient(0, 0, 0, -37);
    depth.addColorStop(0, "#9fcbb8");
    depth.addColorStop(0.055, "#61aaa5");
    depth.addColorStop(0.19, "#377f8c");
    depth.addColorStop(0.48, "#205d75");
    depth.addColorStop(1, "#143e5c");
    const wash = edge.map(([u, v]) => [
      u,
      v + 0.5 + (0.4 + wind * 0.5) * Math.sin(time * 1.38 + u * 0.13) + 0.11 * Math.cos(u * 2 - time),
    ]);
    sea(-30, "#143e5c");
    for (let j = 1; j < wash.length; j++) {
      const [u, v] = wash[j - 1],
        [a, b] = wash[j];
      if (Math.max(v, b) < Ve - radius || Math.min(v, b) > Ve + radius + 40) continue;
      c.save();
      c.translate(u, v);
      c.transform(1, (b - v) / (a - u), 0, 1, 0, 0);
      c.fillStyle = depth;
      c.fillRect(-0.04, -39, a - u + 0.08, 39);
      c.restore();
    }
    path(wash, "#dffff47a", 0.51);
    path(wash, "#fffbea", 0.115);
    for (let j = 0; j < 5; j++) {
      const advance = (j * 4 + 20 - ((time * 1.35) % 20)) % 20;
      c.globalAlpha = Math.min(1, advance / 1.7) * (1 - advance / 20) * (0.58 + wind * 0.4);
      const wave = edge.map(([u, v]) => [
        u,
        v -
          advance +
          0.36 * Math.sin(u * 0.79 - time * 0.58) +
          0.55 * Math.sin(u * 0.13 + time * 0.85 + advance * 0.15),
      ]);
      c.setLineDash([2.4, 0.32, 1.5, 1.1, 0.45, 0.17]);
      c.lineDashOffset = edge[0][0] + time * 0.36;
      path(wave, "#e4fff9", 0.08 + 0.12 * wind);
    }
    c.setLineDash([]);
    c.lineDashOffset = 0;
    c.globalAlpha = 1;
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
      if (v < Dt(u)) {
        const glint = (0.5 + 0.5 * Math.sin(2.1 * time + u * 0.22 - v * 0.62)) * harborExposure(u, v);
        oval(
          u + 0.24 * Math.sin(time + u),
          v,
          0.1 + t * glint * 0.59,
          0.024 + 0.025 * t,
          glint > 0.88 ? "#fff5cfaa" : "#9ce1ee49",
        );
        continue;
      }
      if (v < shore + 27) {
        oval(u, v, 0.15, 0.08, "#c6904b83");
        continue;
      }
      oval(u, v, 0.18 + 0.6 * t, 0.23, t > 0.4 ? "#5d843b40" : "#d9da814d");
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
  function roadLayer(road, color, margin) {
    c.strokeStyle = color;
    c.lineWidth = road.width + margin;
    c.stroke(road.line);
  }
  // Draw kerbs before the carriageways so intersections remain clear.
  for (const road of roads) {
    roadLayer(road, "#60584982", road.paved ? 2.1 : 0.58);
    if (road.paved) roadLayer(road, "#c7bdae", 1.85);
  }
  if (zoom > 14) {
    c.save();
    c.lineCap = "butt";
    c.setLineDash([0.042, 0.85]);
    for (const road of roads) if (road.paved) roadLayer(road, "#706d6773", 1.82);
    c.restore();
  }
  for (const road of roads) if (road.paved) roadLayer(road, "#e3dbca", 0.35);
  for (const road of roads) roadLayer(road, road.paved ? "#686966" : "#c0ae8d", 0);
  for (const road of roads) if (road.paved) roadLayer(road, road.width >= 6 ? "#767977" : "#8a8980", -0.44);
  c.setLineDash([2.3, 3.1]);
  for (const road of roads) if (road.width >= 6) path(road.p, "#fff3c5", 0.14);
  c.setLineDash([]);
  paintBeachDetail({ near, at, box, oval, path, shadow, label, time });
  for (const pier of canvasGeography.piers)
    if (visible(pier)) {
      path(pier.p, "#aea994");
      path(pier.p, "#797c71", 0.27);
    }
  paintRiprap({ near, oval, time });
  paintHarbor({ c, near, at, box, oval, path, shadow, label, time });
  paintPromenade({ near, at, box, oval, shadow, path, label });
  paintSchool(c,near,at);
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
  const houses = canvasGeography.homes.filter(visible);
  // Cast all shadows on the ground first, keeping neighbouring roofs clean.
  c.save();
  for (const house of houses) {
    const floors = house.plan.levels;
    c.save();
    c.translate(1.3 * floors * (1 - day * 2), 0.68 * floors);
    path(house.p, "#3029235e");
    c.restore();
  }
  c.restore();
  for (const house of houses) {
    const { x: u, z: v, angle, a, b } = house.plan.roof;
    const variant = Math.abs(Math.floor(u * 17 + v * 23));
    const tint = house.plan.roofTint || ["#bd6043", "#ae5034", "#bc6c4d", "#a35340", "#c6754b", "#a84c37", "#a56147", "#946152"][
      variant % 8
    ];
    path(house.p, "#493b32", 0.34);
    path(house.p, "#c3b09a", 0.16);
    path(house.p, tint);
    c.save();
    c.clip();
    c.translate(u, v);
    c.rotate(angle);
    const ridge = Math.max(0, a - b);
    const light = Math.cos(angle) + Math.sin(angle) * (2 * day - 1);
    // Half-pitched hips, shaded in world coordinates as the sun moves.
    box(0, light > 0 ? b / 2 : -b / 2, 2 * a, b, "#47202350");
    box(0, light > 0 ? -b / 2 : b / 2, 2 * a, b, "#ffbd7c1f");
    if (zoom > 12) {
      for (let j = -b; j < b; j += 0.42) box(0, j, 2 * a, 0.043, "#39190949");
      for (let i = -a; i < a; i += 0.28) {
        box(i, 0, 0.046, 2 * b, "#ffcb8e4d");
        box(i + 0.056, 0, 0.038, 2 * b, "#50231533");
      }
    }
    for (const side of [-1, 1]) {
      const hip = [
        [side * a, -b],
        [side * ridge, 0],
        [side * a, b],
      ];
      path(hip, side * (Math.sin(angle) + Math.cos(angle) * (1 - 2 * day)) > 0 ? "#391b1a52" : "#ffb15627");
      path(hip, "#643524", 0.19);
      path(hip, "#e89a6a", 0.105);
    }
    box(0, 0, ridge * 2, 0.23, "#743820");
    box(0, -0.04, ridge * 2, 0.13, "#efa875");
    if (zoom > 11 && a > 2 && b > 1.6) {
      const i = a * 0.38,
        j = -0.43 * b;
      box(i + 0.13, j + 0.32, 1.04, 1.17, "#35190c75");
      box(i, j, 0.82, 0.73, "#ebd3b9");
      box(i, j, 0.56, 0.47, "#6d5645");
      box(i, j, 0.42, 0.36, "#312e2b");
      if (variant % 3 === 0 && a > 3.6 && b > 2.3) {
        const k = -a * 0.35;
        box(k, 1.22, 1.88, 1.48, "#2f272382");
        box(k, 1.05, 1.83, 1.38, "#e0d8ca");
        for (const offset of [-0.424, 0.424]) {
          box(k + offset, 1.05, 0.79, 1.25, "#375768");
          box(k + offset, 1.05, 0.055, 1.25, "#a9cad0");
          for (let row = 0; row < 5; row++) box(k + offset, 0.59 + row * 0.23, 0.79, 0.025, "#97b2b9");
        }
      }
    }
    c.restore();
    if (house.kind !== "mosque" && house.plan.entryBay >= 0) {
      const { edges, front, entry } = house.plan,
        e = edges[front];
      at(entry[0], entry[1], Math.atan2(e.nx, -e.nz), () => {
        box(0, -0.19, 1.4, 0.51, "#5e4733");
        box(0, -0.39, 1.25, 0.14, "#f4d8a2");
      });
    }
  }
  if (near(-138, 672.4, 7)) {
    at(-138, 672.4, 0.45, () => {
      box(0, 0, 10, 10.84, "#e1d8bd");
      oval(0, 0, 4.6, 4.6, "#566875");
      oval(0, 0, 4.34, 4.34, "#a9bac5");
      for (let j = 0; j < 16; j++)
        path(
          [
            [0, 0],
            [4.35 * Math.cos((j * Math.PI) / 8), 4.35 * Math.sin((j * Math.PI) / 8)],
          ],
          "#71818f",
          0.06,
        );
      oval(0, 0, 0.28, 0.28, gold);
    });
    label(-138, 672.4, "Yeniköy Camii", blue);
  }
  paintCentre({ near, box, at, label, oval });
  for (const p of [schoolGate, ...streetIndex()])
    if (near(p.x, p.z)) {
      const school = p === schoolGate;
      at(p.x, p.z, -p.yaw, () => {
        if (school) for (const d of [-1, 1]) box(d * 5, 0, 5.3, 0.23, ink);
        box(0, 0, school ? 5 : 2.35, 0.23, school ? blue : "#a72536");
      });
      label(p.x, p.z, p.name, school ? blue : "#a72536", 0.56);
    }
  paintPlots({ near, box, oval, label });
  if (near(0, 0, 39)) {
    for (let j = -3; j <= 3; j++) tree(-11.6, j * 4.2, 1.25 + 0.15 * Math.sin(j));
    for (let j = -2; j <= 2; j++) tree(10.4 + 0.73 * Math.cos(j), j * 3.5 + 6, 1.29);
    box(0, 0, 11, 26, "#bd8347");
    box(0, 0, 1.87, 26, "#e2b568");
    for (const k of [-1, 1]) {
      for (let i = 0; i < 3; i++) box(k * (1.667 + 1.101 * i), 0, 1.01, 25.6, "#93592d");
      for (let j = -11; j <= 11; j += 2) box(k * 5.35, j, 0.23, 0.37, wood);
      box(k * 5.35, 0, 0.11, 22, wood);
    }
    paintBeds({ box, oval, near, label });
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
  residents.forEach(house);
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
    if (!residents.some((r) => r.index === i && Math.hypot(r.x - p.x, r.z - p.z) < 3))
      label(p.x, p.z, p.short, wood, 1.33);
  });
  residents.forEach(({ x: u, z: v, index: i, person: name, label: where, walking }) => {
    if (!near(u, v, 2)) return;
    const active = i === currentStop();
    oval(u, v, 0.79, 0.79, active ? "#ffcf5077" : "#fff4bc55");
    person(
      u,
      v,
      [red, blue, "#89407b", "#06796d", "#bd5637"][i],
      [paper, "#ebb268", "#f2bac6", gold, "#f9e2a7"][i],
      walking,
    );
    label(u, v, name + " · " + where, active ? "#97491e" : "#225a46", 1.43, active ? 3 : 2);
  });
  if (near(L0, b0)) {
    at(L0, b0, -u0, () => {
      box(0.21, 0.28, 2.37, 3.67, "#16283746");
      if (x.tool) {
        box(0, 1.92, 0.32, 1.4, ink);
        if (x.tool === 2) {
          box(0, 3.68, 2.32, 3.31, "#2b7688");
          box(0, 3.68, 2.1, 3.06, "#635035");
          for (let k = 0; k < Math.min(12, x.mel); k++)
            oval(((k % 3) - 1) * 0.62, 2.54 + Math.floor(k / 3) * 0.76, 0.29, 0.35, "#8fb943");
        } else {
          box(0, 2.57, 4.75, 0.589, x.tool === 3 ? blue : gold);
          for (let j = -6; j <= 6; j++) box(j * 0.348, 2.91, 0.158, 0.53, x.tool === 3 ? "#6ad5ff" : ink);
          if (x.tool === 3 && bt && kr > 0.04)
            for (let j = -4; j <= 4; j++)
              for (let k = 0; k < 3; k++)
                oval(j * 0.6, 3.1 + ((time * 3 + k / 3) % 1), 0.045, 0.132, "#77ddff");
        }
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
    paintSwimming({ at, oval, box, path, label });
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
    // Overhead play shows moving cloud shadows instead of obscuring the map.
    const drift = (time * 14 - ze * zoom * 0.06) % (w * 1.7);
    for (let k = -1; k <= 2; k++) {
      const u = drift + w * (k * 1.7 - 0.34),
        v = h * (0.53 + 0.24 * Math.sin(time * 0.081 + Ve * 0.02 + k));
      if (u < -0.75 * w || u > 1.75 * w) continue;
      c.save();
      c.translate(u, v);
      c.scale(w * 0.63, h * 0.38);
      const cloud = c.createRadialGradient(0, 0, 0, 0, 0, 1);
      cloud.addColorStop(0, "rgba(30,54,76," + (0.13 + 0.12 * yr) + ")");
      cloud.addColorStop(1, "rgba(30,54,76,0)");
      c.fillStyle = cloud;
      c.fillRect(-1, -1, 2, 2);
      c.restore();
    }
    const sx = w * (0.5 + 0.49 * Math.cos(day * Math.PI + yaw)),
      sy = h * (0.4 + 0.31 * Math.sin(yaw));
    const light = c.createRadialGradient(sx, sy, 0, w * 0.5, h * 0.5, Math.hypot(w, h) * 0.76);
    light.addColorStop(0, dusk > 0.1 ? "#ff912c59" : "#fff0a334");
    light.addColorStop(0.54, "#ffe88b00");
    light.addColorStop(1, "#17353957");
    c.fillStyle = light;
    c.fillRect(0, 0, w, h);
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
    for (const { a, b: anchor, name, color, priority } of labels.sort((a, b) => b.priority - a.priority)) {
      const width = c.measureText(name).width + 18;
      for (const offset of priority ? [0, -29, -58, 36, 65] : [0]) {
        const b = anchor + offset;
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
        if (offset) {
          c.beginPath();
          c.moveTo(a, b);
          c.lineTo(a, anchor + 8);
          stroke(color, 1.8);
        }
        c.beginPath();
        if (c.roundRect) c.roundRect(a - width / 2, b - 12, width, 24, 12);
        else c.rect(a - width / 2, b - 12, width, 24);
        c.fillStyle = color;
        c.fill();
        stroke(paper, 1.5);
        c.fillStyle = paper;
        c.fillText(name, a, b + 0.5);
        break;
      }
    }
  }
  c.restore();
}
