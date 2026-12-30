// Playable expansion plots on the flat farm terrain, not cadastral parcels.
const plots = [
  { name: "Batı tarlası", u: -40, v: 1, price: 600, rows: 5 },
  { name: "Ahır arkası", u: 31, v: -6, price: 1250, rows: 7 },
  { name: "Festival ovası", u: 34, v: 23, price: 2000, rows: 9 },
];
const plotSeeds = [
  { name: "Karpuz", cost: 35, wait: 95, unit: "karpuz", icon: "Sprout", color: "#418536" },
  { name: "Ayçiçeği", cost: 55, wait: 120, unit: "₺", icon: "Sprout", color: "#ffb722" },
  { name: "Mısır", cost: 0, wait: 70, unit: "yem", icon: "Wheat", color: "#eacf55" },
];
function restorePlots(raw) {
  return plots.map((p, i) => {
    const old = raw?.[i],
      own = old?.own === true;
    const crop = own ? validCount(old.crop, -1, plotSeeds.length - 1) : -1;
    return {
      own,
      crop,
      wet: crop >= 0 && old.wet === true,
      ready: crop >= 0 ? Math.min(validTime(old.ready), x.time + plotSeeds[crop].wait) : 0,
      cycles: validCount(old?.cycles),
    };
  });
}
function plotIndex() {
  return plots.findIndex((p) => Math.abs(ze - p.u) < p.rows * 0.79 + 1.4 && Math.abs(Ve - p.v) < 10.9);
}
function plotYield(p, s) {
  return p.rows * (s.wet ? 2 : 1) * [1, 26, 2][s.crop];
}
function plotStatus(p, s) {
  if (!s.own) return Fo(p.price) + " ₺";
  if (s.crop < 0) return "Ekime hazır";
  const left = Math.ceil(s.ready - x.time);
  return plotSeeds[s.crop].name + " · " + (left > 0 ? left + " sn" : "Hasat vakti");
}
function visitPlot(i) {
  if (zA) return;
  e0(0);
  ze = plots[i].u;
  Ve = plots[i].v + 9.4;
  Ft = 0;
  _A = 0.22;
  Ii();
  $A();
  Yt(plots[i].name + " • " + plotStatus(plots[i], villageState().plots[i]));
}
function landBook() {
  const all = villageState().plots;
  wA(
    "Tarla pazarı",
    '<div class="v-cover"><h2>' +
      Fo(x.money) +
      " ₺</h2>" +
      all.filter((s) => s.own).length +
      " / 3 ek tarla · Tapular sezon sonunda kalır.</div>" +
      plots
        .map((p, i) =>
          qt(
            p.name + " · " + p.rows + " sıra",
            plotStatus(p, all[i]),
            He("plot" + i, all[i].own ? "Yönet" : "İncele", "Sprout", all[i].own ? "" : "blue"),
          ),
        )
        .join("") +
      "<small>Tarlayı satın almadan önce gezebilirsin. Ekim ve hasat için tarlana git. Sıraları suladığında ürün iki katına çıkar.</small>" +
      He("back", "Çiftlik defteri", "NotebookTabs", "blue"),
    (key) => (key === "back" ? Yo() : plotBook(+key.slice(4))),
  );
}
function plotBook(i) {
  const p = plots[i],
    s = villageState().plots[i],
    here = plotIndex() === i && !bt && !PA && !VA;
  const remaining = Math.ceil(s.ready - x.time);
  let html =
    '<div class="v-cover"><h2>' +
    Fo(x.money) +
    " ₺</h2>" +
    p.rows +
    " sıra · " +
    s.cycles +
    " hasat · " +
    plotStatus(p, s) +
    "</div>";
  if (!here) html += He("visit", s.own ? "Tarlama git" : "Araziyi gez", "Map");
  if (!s.own)
    html += qt(
      "Kalıcı tapu",
      x.money < p.price
        ? Fo(p.price - x.money) + " ₺ daha gerekiyor"
        : "Satın alınca her sezon ekebilirsin.",
      He("buy", Fo(p.price) + " ₺ · Satın al", "Sprout", "", x.money < p.price),
    );
  else if (s.crop < 0) {
    html += plotSeeds
      .map((c, k) =>
        qt(
          c.name,
          c.wait + " sn · Sulanırsa " + plotYield(p, { crop: k, wet: true }) + " " + c.unit,
          He(
            "sow" + k,
            c.cost ? "Ek · " + c.cost + " ₺" : "Ücretsiz ek",
            c.icon,
            "",
            !here || x.money < c.cost,
          ),
        ),
      )
      .join("");
  } else {
    const c = plotSeeds[s.crop];
    html += qt(
      c.name + " · " + plotYield(p, s) + " " + c.unit,
      s.wet ? "Sulandı · Çift verim" : remaining > 0 ? "Sulayınca 20 sn erken büyür" : "Hasat hazır",
      remaining > 0
        ? He("water", s.wet ? "Sulandı" : "Sula", "Waves", "blue", s.wet || !here)
        : He("reap", s.crop === 1 ? "Biç ve sat" : "Hasat et", "Wheat", "", !here),
    );
    html +=
      "<small>Traktörle sulayabilirsin. Karpuz için römork, ayçiçeği ve mısır için biçerdöver kullan.</small>";
  }
  if (here) html += He("resume", "Tarlaya dön", "Sprout");
  wA(p.name, html + He("back", "Tüm tarlalar", "Map", "blue"), (key) => {
    if (key === "back") return landBook();
    if (key === "visit") return visitPlot(i);
    if (key === "resume") return t0();
    if (key === "buy" && !s.own && x.money >= p.price) {
      return wA(
        "Tapuyu onayla",
        qt(p.name, Fo(p.price) + " ₺ ödeyeceksin. Kalan para " + Fo(x.money - p.price) + " ₺.") +
          He("yes", "Satın al", "Sprout") +
          He("no", "Vazgeç", "", "blue"),
        (k) => {
          if (k !== "yes" || s.own || x.money < p.price) return plotBook(i);
          s.own = true;
          x.money -= p.price;
          $A();
          oA(880);
          plotBook(i);
        },
      );
    }
    if (!here || !s.own) return;
    if (key.startsWith("sow") && s.crop < 0) {
      const id = +key.slice(3),
        seed = plotSeeds[id];
      if (!seed || x.money < seed.cost) return;
      x.money -= seed.cost;
      s.crop = id;
      s.wet = false;
      s.ready = x.time + seed.wait;
      t0();
      oA(550);
      Yt(seed.name + " ekildi • Şimdi sula");
      return;
    }
    t0();
    workPlot(i, key);
  });
}
function workPlot(i, key) {
  const p = plots[i],
    s = villageState().plots[i];
  if (!s.own || s.crop < 0) return;
  if (key === "water" && !s.wet && s.ready > x.time) {
    s.wet = true;
    s.ready = Math.max(x.time, s.ready - 20);
    Ro("Çift verim");
    oA(600);
    $A();
  } else if (key === "reap" && s.ready <= x.time) {
    const id = s.crop,
      n = plotYield(p, s);
    s.crop = -1;
    s.ready = 0;
    s.wet = false;
    s.cycles++;
    if (id === 0) {
      x.picked += n;
      guideFirstHarvest(n);
      x.mel += n;
      for (let j = 0; j < n; j++) {
        const w = 76 + Math.floor(Math.random() * 106);
        x.weights[w] = (x.weights[w] || 0) + 1;
        x.best = Math.max(w, x.best);
      }
      Ro("+" + n + " karpuz");
    } else if (id === 1) hs(n);
    else {
      x.grain += n;
      Ro("+" + n + " yem");
    }
    oA(790);
    Bi();
    Ii();
  }
}
function tractorPlot() {
  const i = plotIndex();
  if (i < 0) return;
  const s = villageState().plots[i];
  if (!s.own || s.crop < 0) return;
  if (x.tool === 3) workPlot(i, "water");
  else if (x.tool === (s.crop === 0 ? 2 : 1)) workPlot(i, "reap");
}
function fieldPlant(g, id, u, v, j) {
  if (id === 0) {
    for (let k = 0; k < 5; k++)
      C5(
        g,
        hv,
        k % 2 ? 0x64a12c : 0x427d24,
        u + 0.33 * me(k * 1.3),
        0.11,
        v + 0.33 * nt(k * 1.3),
        0.2,
        0.076,
        0.31,
        0,
        k * 1.3,
        0,
      );
    C5(g, hv, 0x29723b, u, 0.38, v, 0.43, 0.37, 0.46, 0, j, 0);
    for (let k = -2; k <= 2; k++)
      C5(
        g,
        hv,
        0x97bf40,
        u + me(k * 0.52) * 0.41,
        0.38 + nt(k * 0.52) * 0.35,
        v,
        0.05,
        0.049,
        0.285,
        0,
        0,
        0,
      );
  } else {
    const h = 1.32 + 0.13 * me(j * 5) + (id === 2 ? 0.3 : 0);
    H(g, 0x568534, u, h * 0.5, v, 0.029, h, 0.023, 5);
    for (let k = 0; k < 5; k++)
      C5(
        g,
        hv,
        k % 2 ? 0x477c28 : 0x85ac38,
        u + (k % 2 ? 0.14 : -0.14),
        h * (0.2 + k * 0.115),
        v,
        0.1,
        0.05,
        0.31,
        -0.62,
        k % 2 ? 1.45 : -1.38,
        0,
      );
    if (id === 1) {
      const flower = ce(g, u, h, v, 0.39 * me(j));
      for (let k = 0; k < 10; k++)
        C5(
          flower,
          hv,
          k % 2 ? 0xffd52f : 0xffad12,
          0.184 * me(k * 0.628),
          0.184 * nt(k * 0.628),
          0,
          0.07,
          0.139,
          0.046,
          0,
          0,
          -k * 0.628,
        );
      H(flower, 0x5d371c, 0, 0, 0, 0.146, 0.135, 0.146, 12, fe / 2);
    } else {
      C5(g, hv, 0xffc632, u + 0.084, 0.6 * h, v, 0.073, 0.26, 0.077, 0, 0, -0.32);
      for (let k = -1; k <= 1; k++) H(g, 0xe6bc6d, u + 0.04 * k, h, v, 0.019, 0.38, 0.012, 4, 0, -k * 0.27);
    }
  }
}
const plotMeshes = [];
function drawPlots() {
  for (const [i, p] of plots.entries()) {
    const s = villageState().plots[i];
    let art = plotMeshes[i];
    const near = c0(p.u, p.v) < 95;
    if (art) art.root.visible = near;
    if (!near) continue;
    if (!art) {
      const root = ce(Me, p.u, It(p.u, p.v), p.v),
        frame = ce(root);
      for (const sign of [-1, 1]) {
        for (let k = -8; k <= 8; k += 4)
          S(frame, 0x825134, sign * p.rows * 0.79, 0.41, k, 0.14, 0.95, 0.14);
        for (const h of [0.31, 0.7]) S(frame, 0xb7804b, sign * p.rows * 0.79, h, 0, 0.08, 0.095, 16);
      }
      for (let r = 0; r < p.rows; r++)
        S(frame, 0x764431, (r - (p.rows - 1) / 2) * 1.5, 0.015, 0, 1.32, 0.14, 15.8);
      At(frame);
      const board = ce(root, -p.rows * 0.69, 0, 8);
      S(board, 0x614530, 0, 0.89, 0, 0.13, 1.8, 0.13);
      At(board);
      vA(root, -p.rows * 0.69, 1.67, 8, 3.1, 0.76, [p.name], "#34654d");
      art = plotMeshes[i] = {
        root,
        id: -1,
        plants: null,
        wet: S(root, 0x513327, 0, 0.021, 0, p.rows * 1.49, 0.14, 15.7),
      };
    }
    art.wet.visible = s.wet;
    if (art.id !== s.crop) {
      if (art.plants) {
        art.root.remove(art.plants);
        for (const mesh of art.plants.children) mesh.geometry.dispose();
        art.plants = null;
      }
      art.id = s.crop;
      if (s.crop >= 0) {
        const g = ce(art.root, 0, 0.093, 0);
        for (let r = 0; r < p.rows; r++)
          for (let j = 0; j < 10; j++)
            fieldPlant(
              g,
              s.crop,
              (r - (p.rows - 1) / 2) * 1.5 + 0.08 * me(j * 5),
              j * 1.53 - 6.9,
              r * 10 + j,
            );
        art.plants = At(g);
      }
    }
    if (art.plants) art.plants.scale.y = 0.15 + 0.85 * wt(1 - (s.ready - x.time) / plotSeeds[s.crop].wait);
  }
}
function paintPlots({ near, box, oval, label }) {
  for (const [i, p] of plots.entries()) {
    if (!near(p.u, p.v, 11)) continue;
    const s = villageState().plots[i];
    for (const side of [-1, 1]) box(p.u + side * p.rows * 0.79, p.v, 0.15, 16, "#865435");
    for (let r = 0; r < p.rows; r++) {
      const u = p.u + (r - (p.rows - 1) / 2) * 1.5;
      box(u, p.v, 1.32, 15.8, s.wet ? "#603e28" : "#945c38");
      if (s.crop < 0) continue;
      const growth = wt(1 - (s.ready - x.time) / plotSeeds[s.crop].wait);
      for (let j = 0; j < 10; j++) {
        const v = p.v + j * 1.53 - 6.9;
        oval(u, v, 0.26 + 0.32 * growth, 0.19 + 0.2 * growth, "#446f28", j);
        oval(u, v, 0.13 + 0.24 * growth, 0.17 + 0.14 * growth, plotSeeds[s.crop].color);
        if (s.crop === 1) oval(u, v, 0.12, 0.12, "#633e2e");
      }
    }
    label(p.u, p.v, p.name + " · " + plotStatus(p, s), "#34654d", 1.2, 2);
  }
}
