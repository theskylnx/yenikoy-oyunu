// Indices refer to the ordered build + outlines arrays of the embedded map.
// Storey counts and finishes are visual estimates from the May 2024 street survey.
const centreBuildings = {
  42: { wall: 0xf3e7ca, roof: 0x8d6263 },
  52: { levels: 2, wall: 0xdab58d, edge: 2, kind: "shop" },
  // Ece Sokak separates the low shop row from the partly unfinished block.
  53: { levels: 2, wall: 0xcd9f72, edge: 2, kind: "ece" },
  454: { levels: 3, wall: 0xc5b49c, edge: 1, kind: "brick" },
  56: { levels: 3, wall: 0xbbb39f, edge: 0, kind: "corner" },
  74: { levels: 1, wall: 0xc9bb9d },
  ...observedHomes,
  84: { levels: 3, wall: 0xcecdc8, edge: 2, kind: "grocer", label:"Seç Market", roof:0x86827c },
  58: { levels: 3, wall: 0xaaa8a6, edge: 2, kind: "grey", label:"Yeniköy Cd." },
  396: { levels: 3, wall: 0xddd3ba, edge: 0, kind: "selvi", label:"Selvi Sk." },
};
let marketKey;
function initCentre() {
  x6();
  if (marketKey !== undefined) return;
  // OSM splits the centre differently. Only relabel the market block.
  for (const road of dA.roads)
    if (road[0] === "Yeniköy Caddesi" && road[2][0][0] === -160.8 && road[2][1][0] === -224.1)
      road[0] = "Özgürlük Caddesi";
  // Keep surveyed colours attached to their original building after deduplication.
  const omitted = Object.keys(outlineFixes)
    .filter((k) => outlineFixes[k] === null)
    .map(Number);
  for (const [key, record] of Object.entries(centreBuildings)) {
    delete centreBuildings[key];
    centreBuildings[Number(key) - omitted.filter((k) => k < Number(key)).length] = record;
  }
  dA.outlines = correctedOutlines(dA, outlineFixes);
  marketKey = dA.build.length + dA.outlines.length;
  // Approximate infill in the gap west of the existing pair of shops.
  dA.outlines.push(marketOutline);
  centreBuildings[marketKey] = { levels: 2, wall: 0xb58c81, edge: 2, kind: "market" };
}

// On a slope the street entrance is a better datum than the roof centroid.
function facadeBase(key, u, v) {
  const record = centreBuildings[key];
  if (record?.edge == null) return It(u, v);
  const ring = xv[key][1],
    [a, b] = ring[record.edge],
    [c, d] = ring[record.edge + 1];
  const x = (a + c) / 2,
    z = (b + d) / 2,
    len = Math.hypot(x - u, z - v);
  const y = It(x + (x - u) / len, z + (z - v) / len);
  return y + (record.kind === "corner" ? 0.18 : 0.28);
}
