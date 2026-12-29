// Both modes use the same road centre lines, widths and collision geometry.
let streetCache;
const schoolGate = { x: -249, z: 548.9, yaw: Math.PI + 0.128, name: "Yeniköy İlkokulu" };
function streetIndex() {
  if (streetCache) return streetCache;
  const roads = new Map();
  for (const s of streets.slice().sort((a, b) => b.length - a.length)) {
    const name = s.name;
    if (roads.has(name) || s.length < 1) continue;
    const len = Math.sqrt(s.length),
      a = s.dx / len,
      b = s.dz / len;
    for (const side of [1, -1]) {
      const x = s.x0 + s.dx * 0.5 - side * b * (s.radius - 4.45),
        z = s.z0 + s.dz * 0.5 + side * a * (s.radius - 4.45);
      if (z < Dt(x) + 1 || NP(x, z, 0.38) || Math.abs(x) > 3690 || z > 7270) continue;
      const yaw = Math.atan2(b * side, -a * side);
      roads.set(name, { name, x, z, yaw });
      break;
    }
  }
  streetCache = [...roads.values()].sort((a, b) => a.name.localeCompare(b.name, "tr"));
  return streetCache;
}
function streetDirectory() {
  const list = streetIndex();
  wA(
    "Sokak rehberi",
    "<p>Yeniköy ve çevresi • " +
      list.length +
      " adlandırılmış yol. Tabelaların konumu oyun için seçildi.</p>" +
      He("school", "Yeniköy İlkokulu · Hilim Sk. 6", "MapPin") +
      '<div class="grid">' +
      list.map((p, i) => He(i, p.name, "", "blue")).join("") +
      "</div>",
    (key) => {
      const p = key === "school" ? schoolGate : list[Number(key)];
      arriveAt(p, -1, p.name);
    },
  );
}
const roadSigns = new Map();
function drawStreetSigns() {
  for (const p of [schoolGate, ...streetIndex()]) {
    let root = roadSigns.get(p);
    const school = p === schoolGate;
    if (c0(p.x, p.z) > 65) {
      if (root) root.visible = false;
      continue;
    }
    if (root) {
      root.visible = true;
      continue;
    }
    root = ce(Me, p.x, F6(p.x, p.z), p.z, p.yaw);
    roadSigns.set(p, root);
    const width = school ? 5 : 2.35,
      metal = 0x515f69;
    for (const u of school ? [-2.4, 2.4] : [0]) S(root, metal, u, 1, 0, 0.086, 3.6, 0.086);
    const board = vA(
      root,
      0,
      school ? 3.05 : 2.64,
      0.055,
      width,
      school ? 0.81 : 0.55,
      [p.name.toLocaleUpperCase("tr-TR"), school ? "HİLİM SOKAK   •   6" : "ARNAVUTKÖY"],
      school ? "#194a82" : "#a72536",
    );
    const back = board.clone();
    back.rotation.y = Math.PI;
    back.position.z = -0.055;
    root.add(back);
    if (school) {
      for (const side of [-1, 1]) {
        const u = side * 2.42;
        S(root, 0xf7dfba, u, 1, 0, 0.4, 3.64, 0.44);
        S(root, 0x964833, u, 2.8, 0, 0.53, 0.18, 0.63);
        for (let i = 1; i < 17; i++) S(root, metal, u + side * 0.32 * i, 0.71, 0, 0.047, 2.35, 0.047);
        for (const h of [0.34, 1.65]) S(root, metal, u + side * 2.7, h, 0, 5.35, 0.072, 0.072);
      }
    }
  }
}
