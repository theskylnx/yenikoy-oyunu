function _i(satellite = false, page) {
  if (zA) return;
  satellite = satellite === true;
  // Bounds in game metres. Keep a single scale for both axes, north at the top.
  const regions = {
    home: ["Yeniköy", -1130, -960, 540, 1060],
    center: ["Merkez", -627, 410, 70, 949],
    coast: ["Sahil", -1140, -952, 482, 232],
    west: ["Karaburun", -3680, -2450, -1900, -940],
    air: ["Havalimanı", -1750, 2570, 2900, 7380],
    bus: ["336K", -850, -555, 210, 932],
  };
  if (!Object.hasOwn(regions, page)) {
    page =
      Ve > 2800
        ? "air"
        : ze < -1850
          ? "west"
          : Ve > 400 && Ve < 940 && ze > -620 && ze < 60
            ? "center"
            : "home";
  }
  const [title, left, top, right, bottom] = regions[page];
  const bus = page === "bus",
    stop = currentStop();
  const state = villageState();
  const residents = residentsNow();
  const upcoming = state.stage < villagePlaces.length || state.served !== villageDay();
  const first =
    page === "air"
      ? [7, 0]
      : page === "west"
        ? [13, 8, 9, 11, 14, 12]
        : page === "center"
          ? [6, 5, 0, 4]
          : [0, 4, 6, 5, 12, 13];
  const points = [...new Set([...first, ...Lr.keys()])];
  const go = (key) => {
    if (key.startsWith("view/")) return seeCentre(+key.slice(5));
    if (key === "land") return landBook();
    if (key === "streets") return streetDirectory();
    if (key.startsWith("stop/")) return visitPlatform(Number(key.slice(5)));
    if (key === "layer") return _i(!satellite, page);
    if (key === "help") return Cu();
    if (key === "bel") return Rr();
    if (Object.hasOwn(regions, key)) return _i(satellite, key);
    if (key.startsWith("v/")) return travelVillage(villagePlaces[Number(key.slice(2))].id);
    if (key.startsWith("home/")) return visitHome(Number(key.slice(5)));
    e0(Number(key));
  };
  wA(
    bus ? "336K • Yeniköy" : title + " • Harita",
    `<style>
      #overlay section:has(#atlas){width:min(820px,96vw)}
      #overlay main:has(#atlas){grid-template-columns:minmax(0,1fr)}
      #atlas{display:block;min-width:0;width:100%;height:clamp(235px,46dvh,490px)}
      .atlas-tabs,.atlas-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
      .atlas-tabs button{min-height:38px;padding:6px 1px;border-radius:11px;font-size:14px;background:#f3e6c7;color:#67472c}
      .atlas-tabs button[aria-pressed=true]{background:#175360;color:white}
      .atlas-legend{display:flex;align-items:center;gap:12px;justify-content:space-between}
      .atlas-legend button{flex-shrink:0;font-size:14px;padding:8px 11px}
      .atlas-grid button{min-width:0;overflow-wrap:anywhere;padding:10px 7px;font-size:15px}
      @media(min-width:680px){.atlas-tabs{grid-template-columns:repeat(6,minmax(0,1fr))}}
      @media(max-width:590px){.atlas-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.atlas-grid button{font-size:14px}}
      @media(max-height:490px){#atlas{height:208px}}
    </style>
    <div class="atlas-tabs" role="group" aria-label="Harita bölgeleri">` +
      Object.entries(regions)
        .map(
          ([key, [label]]) => `<button data-key="${key}" aria-pressed="${page === key}">${label}</button>`,
        )
        .join("") +
      `</div>
    <canvas id="atlas" role="img" aria-label="${title} haritası. Hızlı ulaşım düğmeleri aşağıda."></canvas>
    <div class="atlas-legend"><small id="atlas-note"></small>` +
      He("layer", satellite ? "Yol haritası" : "Uydu görünümü", "Map", "blue") +
      "</div>" +
      (bus
        ? '<div class="atlas-grid">' +
          platforms.map((p) => He("stop/" + p.index, p.name, "MapPin")).join("") +
          '</div><small>Durak seç, ardından 336K düğmesiyle otobüse bin. <a href="https://iett.istanbul/RouteDetail?hkod=336K" target="_blank" rel="noopener">336K • Mescid-i Selam yönü</a> · Hattın köy içindeki bölümü. Durak konumları yaklaşık.</small>'
        : "") +
      (satellite && page === "west"
        ? "<small>Uydu görüntüsünün dışında kalan liman yol haritasıyla gösterilir.</small>"
        : "") +
      (page === "center" || page === "home"
        ? '<h2>Merkez turu</h2><div class="grid">' +
          centreViews.slice(0,-2).map(([name], i) => He("view/" + i, name, "MapPin", "blue")).join("") +
          "</div>"
        : "") +
      (page === "coast" || page === "home" ? '<div class="grid">' + centreViews.slice(-2).map(([name],i) =>
        He("view/" + (centreViews.length - 2 + i), name, "MapPin", "blue")).join("") + "</div>" : "") +
      He("land", "Tarla pazarı", "Wheat") +
      He("streets", "Sokak rehberi", "MapPin", "blue") +
      '<h2>Köyde buluş</h2><div class="atlas-grid">' +
      residents
        .map(({ person, index, label }) =>
          He(
            "v/" + index,
            person + " · " + label,
            villagePlaces[index].icon,
            upcoming && index === stop ? "" : "blue",
          ),
        )
        .join("") +
      '</div><h2>Komşu evleri</h2><div class="atlas-grid">' +
      residents
        .map(({ person, index }) => He("home/" + index, person + " · Ev", "House", "blue"))
        .join("") +
      '</div><div class="maphead"><h2>Hızlı ulaşım</h2>' +
      He("bel", "Tanıtım rotası", "MapPin") +
      '</div><div class="atlas-grid">' +
      points
        .map((i) => He(i, Lr[i][0], Lr[i][4], [4, 8, 9, 11, 12, 13, 14].includes(i) ? "blue" : ""))
        .join("") +
      "</div>" +
      He("help", "Nasıl oynanır?", "NotebookTabs", "blue") +
      "<small>" +
      Kv() +
      " Contains modified Copernicus Sentinel data 2025 (22.07.2025).</small>",
    go,
  );

  const canvas = Ze("atlas"),
    ctx = canvas.getContext("2d");
  const hits = [];
  function draw() {
    const W = canvas.clientWidth,
      H = canvas.clientHeight;
    if (!W || !H || !canvas.isConnected) return;
    const dpi = Math.min(window.devicePixelRatio || 1, 2.5);
    canvas.width = Math.round(W * dpi);
    canvas.height = Math.round(H * dpi);
    ctx.scale(dpi, dpi);
    ctx.lineCap = ctx.lineJoin = "round";
    const scale = Math.min(W / (right - left), H / (bottom - top));
    const X = (x) => W / 2 + (x - (left + right) / 2) * scale;
    const Y = (z) => H / 2 + (z - (top + bottom) / 2) * scale;
    function line(points, color, width, fill) {
      ctx.beginPath();
      for (const [x, z] of points) ctx.lineTo(X(x), Y(z));
      if (fill) {
        ctx.closePath();
        ctx.fillStyle = fill;
        ctx.fill();
      }
      if (width) {
        ctx.lineWidth = width;
        ctx.strokeStyle = color;
        ctx.stroke();
      }
    }

    // The coastline function also drives the in-game water boundary.
    const water = ctx.createLinearGradient(0, 0, 0, H);
    water.addColorStop(0, "#3997b1");
    water.addColorStop(1, "#95dad5");
    ctx.fillStyle = water;
    ctx.fillRect(0, 0, W, H);
    ctx.beginPath();
    ctx.moveTo(-5, H + 5);
    for (let pixel = -5; pixel < W + 8; pixel += 2) {
      const x = (pixel - W / 2) / scale + (left + right) / 2;
      ctx.lineTo(pixel, Y(Dt(wt(x, -3999, 3999))));
    }
    ctx.lineTo(W + 5, H + 5);
    const land = ctx.createLinearGradient(0, 0, 0, H);
    land.addColorStop(0, "#a6cf99");
    land.addColorStop(1, "#dce4ad");
    ctx.fillStyle = land;
    ctx.fill();
    ctx.lineWidth = Math.max(5, scale * 44);
    ctx.strokeStyle = "#ffe2ab";
    ctx.stroke();
    for (const field of dA.fields) line(field, "#b2c283", 1, "#e0d798");
    for (const quay of [dA.quay, ...dA.jetties]) line(quay, "#f8f3db", 1, "#918b79");
    if (page === "air") {
      // Runway endpoints and terminal dimensions match the 3D scene.
      for (const [x, z, u, v] of [
        [-1501, 2872, -1446, 6622],
        [-1293, 2867, -1236, 6617],
        [-14, 2847, 46, 6948],
        [197, 2846, 257, 6942],
        [2636, 3861, 2680, 6898],
      ]) {
        line(
          [
            [x, z],
            [u, v],
          ],
          "#697579",
          65 * scale,
        );
        ctx.setLineDash([4, 4]);
        line(
          [
            [x, z],
            [u, v],
          ],
          "#fffbed",
          1,
        );
        ctx.setLineDash([]);
      }
      ctx.fillStyle = "#788b90";
      ctx.fillRect(X(906), Y(6457), 1175 * scale, 686 * scale);
    }
    for (const outline of dA.outlines) line(outline, null, 0, "#af967e");
    for (const [kind, outline] of dA.build) {
      line(outline, null, 0, kind === "mosque" ? "#166d7b" : "#b97853");
    }
    for (const edge of [true, false]) {
      for (const [, width, path] of dA.roads) {
        const main = width >= 8;
        line(
          path,
          edge ? "#b8ad8c" : main ? "#fff6cb" : "#fffdf1",
          Math.max(main ? 3 : 1.1, width * scale) + (edge ? 1.4 : 0),
        );
      }
    }
    const loaded = So.complete && So.naturalWidth;
    if (satellite && loaded) {
      // 10 m per pixel. Drawing the full raster lets canvas clip without stretching.
      ctx.drawImage(So, X(-3000), Y(-2000), So.naturalWidth * 10 * scale, So.naturalHeight * 10 * scale);
    }
    if (Ei) line(Ei, "#0079a6", 3);
    if (bus) {
      line(busPath, "#fffbe4", 6);
      line(busPath, "#8c4366", 3.5);
    }
    hits.length = 0;
    const occupied = [];
    const reserve = (x, y, w, h) => occupied.push({ x, y, w, h });
    const fits = (x, y, w, h) =>
      x >= 4 &&
      y >= 4 &&
      x + w <= W - 4 &&
      y + h <= H - 4 &&
      !occupied.some((r) => x < r.x + r.w + 3 && x + w + 3 > r.x && y < r.y + r.h + 3 && y + h + 3 > r.y);
    function circle(x, y, r, fill) {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.strokeStyle = "#fffdf1";
      ctx.lineWidth = 1.7;
      ctx.stroke();
    }
    function badge(x, y, w, h, color) {
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(x, y, w, h, 6);
      else ctx.rect(x, y, w, h);
      ctx.fillStyle = color;
      ctx.fill();
      reserve(x, y, w, h);
    }
    ctx.textBaseline = "middle";
    ctx.textAlign = "center";
    ctx.font = "800 11px Nunito, sans-serif";
    const metres = [1000, 500, 250, 100, 50, 25, 10].find((m) => m * scale <= W / 4) || 10;
    const bar = metres * scale;
    badge(9, H - 29, bar + 16, 22, "#153943dc");
    ctx.fillStyle = "#fffdf1";
    ctx.fillText(metres === 1000 ? "1 km" : metres + " m", 17 + bar / 2, H - 20);
    ctx.fillRect(17, H - 12, bar, 2);
    badge(W - 35, 9, 26, 36, "#153943dc");
    ctx.fillStyle = "#fffdf1";
    ctx.fillText("K", W - 22, 19);
    ctx.fillText("▲", W - 22, 33);

    const px = X(ze),
      py = Y(Ve),
      here = px >= 0 && px <= W && py >= 0 && py <= H;
    if (here) reserve(px - 10, py - 10, 20, 20);
    const notes = [
      here ? "Kırmızı ok sensin." : "Konumun bu alanın dışında.",
      bus ? "Mor çizgi 336K güzergâhı." : "Kiremit rengi evleri, yeşil komşuları gösterir.",
    ];
    if (satellite && !loaded) notes.push("Uydu görüntüsü henüz hazır değil.");
    Ze("atlas-note").textContent = notes.join(" ");

    // Reserve pins before placing labels. Secondary text yields to destinations.
    const pins = [];
    function pin(name, x, z, key, color) {
      x = X(x);
      z = Y(z);
      if (x < 4 || x > W - 4 || z < 4 || z > H - 4) return;
      pins.push({ name, x, y: z, key, color });
      reserve(x - 5, z - 5, 10, 10);
    }
    if (bus) {
      busStops.forEach(([name, x, z], i) => pin(name, x, z, "stop/" + i, "#853454"));
    } else {
      const visible =
        page === "air"
          ? [7]
          : page === "west"
            ? [13, 8, 9, 14, 12]
            : page === "center"
              ? [5]
              : [4, 0, 6, 12, 5];
      if (page === "center" || page === "coast" || page === "home") {
        const ordered = [...residents].sort((a, b) => Number(b.index === stop) - Number(a.index === stop));
        ordered.forEach(({ person, index, x, z }) => {
          pin(person, x, z, "v/" + index, upcoming && index === stop ? "#467319" : "#225a46");
        });
        ordered.forEach(({ person, index, home }) => {
          pin(person + " · Ev", home.x, home.z, "home/" + index, "#994932");
        });
      }
      for (const i of visible) {
        const [name, x, z] = Lr[i];
        pin(name, x, z, String(i), "#113f4e");
      }
    }
    ctx.font = "800 12px Nunito, sans-serif";
    for (const { name, x, y, key, color } of pins) {
      const width = ctx.measureText(name).width + 14,
        height = 23;
      const hit = { x, y, key };
      if (key !== null) hits.push(hit);
      outer: for (const offset of [0, -28, 28, -56, 56, -84, 84]) {
        for (const u of [x + 16, x - width - 16, x - width / 2]) {
          const v = y - height / 2 + offset;
          if (!fits(u, v, width, height)) continue;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(wt(x, u + 5, u + width - 5), wt(y, v + 4, v + height - 4));
          ctx.strokeStyle = color;
          ctx.lineWidth = 1.6;
          ctx.stroke();
          badge(u, v, width, height, color);
          ctx.fillStyle = "#fffdf1";
          ctx.fillText(name, u + width / 2, v + height / 2);
          hit.rect = [u, v, width, height];
          break outer;
        }
      }
    }
    for (const { x, y, color, key } of [...pins].reverse()) {
      if (key.startsWith("home/")) {
        ctx.beginPath();
        ctx.moveTo(x - 6, y - 1);
        ctx.lineTo(x, y - 7);
        ctx.lineTo(x + 6, y - 1);
        ctx.lineTo(x + 6, y + 6);
        ctx.lineTo(x - 6, y + 6);
        ctx.closePath();
        ctx.fillStyle = color;
        ctx.fill();
        ctx.strokeStyle = "#fffdf1";
        ctx.lineWidth = 1.6;
        ctx.stroke();
      } else circle(x, y, 4.5, color);
    }
    function label(name, x, z, color = "#364a3d", angle = 0) {
      const w = ctx.measureText(name).width + 6;
      const width = Math.abs(Math.cos(angle)) * w + Math.abs(Math.sin(angle)) * 16;
      const height = Math.abs(Math.sin(angle)) * w + Math.abs(Math.cos(angle)) * 16;
      if (!fits(x - width / 2, z - height / 2, width, height)) return false;
      reserve(x - width / 2, z - height / 2, width, height);
      ctx.save();
      ctx.translate(x, z);
      ctx.rotate(angle);
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = "#fff9e8";
      ctx.strokeText(name, 0, 0);
      ctx.fillStyle = color;
      ctx.fillText(name, 0, 0);
      ctx.restore();
      return true;
    }
    if (page === "center") {
      for (const [name, x, z] of [
        ["Merkez Camii", -138, 672],
        ["Yeniköy İlkokulu", -247, 559],
        ["Seyir Terası", -202, 547],
      ]) {
        const shift = ctx.measureText(name).width / 2 + 10;
        for (const [dx, dy] of [
          [0, -17],
          [shift, 0],
          [-shift, 0],
          [shift, -21],
          [-shift, -21],
          [0, -39],
        ]) {
          if (label(name, X(x) + dx, Y(z) + dy)) break;
        }
      }
    } else if (page !== "air") {
      label("K A R A D E N İ Z", W * 0.59, 21, "#15586a");
    }
    ctx.font = "800 11px Nunito, sans-serif";
    const written = new Set();
    for (const [name, width, path] of [...dA.roads].sort((a, b) => b[1] - a[1])) {
      if (!name || written.has(name) || (width < 8 && page !== "center" && page !== "coast")) continue;
      const road = name.replace("Caddesi", "Cd.").replace(/Sokağı|Sokak/, "Sk.");
      if (pins.some((pin) => pin.name === road)) continue;
      // Label only long enough sections, along the local direction of the road.
      const length = ctx.measureText(road).width + 4;
      for (let i = 0; i < path.length - 1; i++) {
        const [x, z] = path[i];
        let placed = false;
        for (let j = i + 1; j < path.length; j++) {
          const [u, v] = path[j];
          if (Math.hypot(u - x, v - z) * scale < length) continue;
          const angle = Math.atan2(v - z, u - x);
          placed = label(
            road,
            X((x + u) / 2),
            Y((z + v) / 2),
            "#564d3c",
            angle > Math.PI / 2 ? angle - Math.PI : angle < -Math.PI / 2 ? angle + Math.PI : angle,
          );
          break;
        }
        if (placed) {
          written.add(name);
          break;
        }
      }
    }
    if (here) {
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(-Ft);
      ctx.beginPath();
      ctx.moveTo(0, -11);
      ctx.lineTo(8, 8);
      ctx.lineTo(0, 5);
      ctx.lineTo(-8, 8);
      ctx.closePath();
      ctx.fillStyle = "#e33d22";
      ctx.strokeStyle = "#fffdf1";
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }
  canvas.onclick = (event) => {
    const bounds = canvas.getBoundingClientRect();
    const x = event.clientX - bounds.left,
      y = event.clientY - bounds.top;
    let nearest = 14,
      target;
    for (const hit of hits) {
      if (hit.rect) {
        const [u, v, w, h] = hit.rect;
        if (x >= u && x <= u + w && y >= v && y <= v + h) return go(hit.key);
      }
      const distance = Math.hypot(x - hit.x, y - hit.y);
      if (distance < nearest) {
        target = hit.key;
        nearest = distance;
      }
    }
    if (target !== undefined) go(target);
  };
  const observer = new ResizeObserver(() => {
    if (canvas.isConnected && canvas.clientWidth) draw();
    else observer.disconnect();
  });
  observer.observe(canvas);
  if (satellite && !So.complete) So.addEventListener("load", draw, { once: true });
  draw();
}
