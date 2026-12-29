const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const read = (file) => fs.readFileSync(path.join(__dirname, file), "utf8").replaceAll("\r", "");
const page = read("dist/index.html");
function replaceSection(html, start, end, body) {
  const a = html.indexOf(start),
    b = html.indexOf(end, a + start.length);
  if (a < 0 || b < 0) throw Error("Eksik bölüm " + start);
  return html.slice(0, a + start.length) + "\n" + body.trimEnd() + "\n" + html.slice(b);
}
const parts = [
  "state",
  "swimming",
  "feedback",
  "canvas",
  "render",
  "village",
  "routes",
  "routine",
  "streets",
  "scenery",
  "houses",
  "centre",
  "market",
  "beach-detail",
  "harbor",
  "promenade",
  "verge",
  "bus",
  "map",
  "farm",
  "beds",
  "melon",
  "sky",
  "plots",
  "control",
  "backup",
  "tour",
  "slots",
  "sea",
];
const code = parts.map((p) => "// src/" + p + ".js\n" + read("src/" + p + ".js")).join("\n");
const extra = JSON.parse(read("src/additional-outlines.json"));

const market = JSON.parse(read("src/market-outline.json"));
const map = JSON.parse(read("dist/yenikoy-map.json"));
const fixes = JSON.parse(read("src/outline-fixes.json"));
function correctedOutlines(data, fixes) {
  return data.outlines
    .map((p, i) => {
      const key = data.build.length + i;
      return Object.hasOwn(fixes, key) ? fixes[key] : p;
    })
    .filter(Boolean);
}
const records = [
  ...map.build.map(([kind, p]) => [p, "OpenStreetMap", kind]),
  ...correctedOutlines(map, fixes).map((p) => [p, "Microsoft", "outline"]),
  [market, "approximation", "market"],
  ...extra.map((p, i) => [p, i < 3 ? "OpenStreetMap" : "Microsoft", "outline"]),
];
// Local equirectangular fit from matching 899 footprint centroids. No survey precision implied.
const origin = [28.724667332224204, 41.32444207166938],
  scale = [83711.13557981512, -111078.912759648];
// Reject self-crossings and crossings between neighbouring footprints.
function orientation([x, y], [u, v], [a, b]) {
  const cross = (u - x) * (b - y) - (v - y) * (a - x);
  return Math.abs(cross) < 1e-7 ? 0 : Math.sign(cross);
}
const checked = [];
const signatures = new Set();
for (const [id, [ring]] of records.entries()) {
  const sign = ring.slice(1).map(String).sort().join("|");
  if (signatures.has(sign)) throw Error("Yinelenen bina " + id);
  signatures.add(sign);
  const xs = ring.map((p) => p[0]),
    zs = ring.map((p) => p[1]);
  const west = Math.min(...xs),
    east = Math.max(...xs),
    north = Math.min(...zs),
    south = Math.max(...zs);
  checked.push({ ring, id, west, east, north, south });
  for (const b of checked) {
    if (b.west > east || b.east < west || b.north > south || b.south < north) continue;
    for (let j = 1; j < ring.length; j++)
      for (let k = 1; k < b.ring.length; k++) {
        const a = ring[j - 1],
          c = ring[j],
          d = b.ring[k - 1],
          e = b.ring[k];
        if (
          orientation(a, c, d) * orientation(a, c, e) < 0 &&
          orientation(d, e, a) * orientation(d, e, c) < 0
        )
          throw Error("Kesişen bina kenarları " + id + " / " + b.id);
      }
  }
}
const features = records.map(([ring, source, kind], id) => {
  const area = ring.slice(1).reduce((sum, [x, y], j) => sum + ring[j][0] * y - ring[j][1] * x, 0) / 2;
  if (
    !Number.isFinite(area) ||
    Math.abs(area) < 0.01 ||
    ring.length < 4 ||
    ring[0].join() !== ring.at(-1).join()
  )
    throw Error("Geçersiz bina izi " + id);
  const coordinates = ring.map((p) => p.map((v, k) => +(origin[k] + v / scale[k]).toFixed(8)));
  if (area > 0) coordinates.reverse();
  return {
    type: "Feature",
    id,
    properties: { source, kind, area_m2: +Math.abs(area).toFixed(2) },
    geometry: { type: "Polygon", coordinates: [coordinates] },
  };
});
const collection = {
  type: "FeatureCollection",
  attribution:
    "© OpenStreetMap contributors (ODbL), Microsoft Global ML Building Footprints. Approximate geographic alignment.",
  features,
};
fs.writeFileSync(path.join(__dirname, "dist/yenikoy-buildings.geojson"), JSON.stringify(collection) + "\n");
console.log(features.length + " bina izi doğrulandı.");
const buildings = replaceSection(
  page,
  "/* buildings:start */",
  "/* buildings:end */",
  [
    correctedOutlines.toString(),
    "const outlineFixes=" + JSON.stringify(fixes) + ";",
    "const marketOutline=" + JSON.stringify(market) + ";",
    "const additionalOutlines=" + JSON.stringify(extra) + ";",
    read("src/plans.js"),
    read("src/roof.js"),
    read("src/building-mesh.js"),
  ].join("\n"),
);
const engine = replaceSection(
  buildings,
  "/* engine:start */",
  "/* engine:end */",
  ["locations", "world", "centre-data", "mosque", "renderer-start"]
    .map((p) => read("src/" + p + ".js"))
    .join("\n"),
);
const ground = replaceSection(engine, "/* terrain:start */", "/* terrain:end */", read("src/terrain.js"));
const swell = replaceSection(ground, "/* swell:start */", "/* swell:end */", read("src/swell.js"));
const vertex = replaceSection(swell, "/* vertex:start */", "/* vertex:end */", read("src/water.vert"));
const water = replaceSection(vertex, "/* water:start */", "/* water:end */", read("src/water.frag"));
const built = replaceSection(
  replaceSection(water, "/* village:css */", "/* /village:css */", read("src/village.css")),
  "/* game:start */",
  "/* game:end */",
  code,
);
new vm.Script(built.slice(built.lastIndexOf("<script>") + 8, built.lastIndexOf("</script>")));
fs.writeFileSync(path.join(__dirname, "dist/index.html"), built);
