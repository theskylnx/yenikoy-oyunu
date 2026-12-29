// Köy içindeki kısım. İETT durak sırası ve haritadaki yol ekseni kullanılır.
// Durak konumları yaklaşık, süreler ve yolculuk kurgusaldır.
const busRoad = dA.roads.find(([name, , path]) => name === "Yeniköy Caddesi" && path.length > 15)[2];
const busShore = dA.roads.find(([name]) => name === "Sahil Caddesi")[2];
const busStops = [
  ["Yeniköy", -160.8, 712],
  ["Sağlık Ocağı", -448.5, 541.5],
  ["Tatil Caddesi", -374.2, 210],
  ["Yeniköy Sahil", -185.8, -209.8],
  ["Sahil Caddesi", -486.9, -371.4],
];
const busPath = [
  busStops[0].slice(1),
  ...busRoad.slice(0, 19),
  busStops[2].slice(1),
  ...busRoad.slice(19),
  ...busShore.slice(1).filter(([x]) => x >= -487),
];
let busRide = null,
  busInterior;
const roadDistance = [0];
for (let i = 1; i < busPath.length; i++) {
  roadDistance.push(
    roadDistance[i - 1] + Math.hypot(busPath[i][0] - busPath[i - 1][0], busPath[i][1] - busPath[i - 1][1]),
  );
}
function routePoint(m) {
  m = wt(m, 0, roadDistance.at(-1));
  const i = Math.max(
    1,
    roadDistance.findIndex((d) => d >= m),
  );
  const t = (m - roadDistance[i - 1]) / (roadDistance[i] - roadDistance[i - 1]);
  return busPath[i].map((v, k) => LA(busPath[i - 1][k], v, t));
}
const platforms = busStops.map(([name, x, z], index) => {
  const at = roadDistance[busPath.findIndex(([a, b]) => a === x && b === z)];
  const before = routePoint(at - 9),
    after = routePoint(at + 9);
  const angle = Math.atan2(before[0] - after[0], before[1] - after[1]);
  let side = 1;
  for (const sign of [1, -1]) {
    if (!NP(x + sign * 5.65 * nt(angle), z - sign * 5.65 * me(angle), 1.65)) {
      side = sign;
      break;
    }
  }
  const yaw = angle - (side * Math.PI) / 2;
  return {
    name,
    index,
    x: x + side * 5.65 * nt(angle),
    z: z - side * 5.65 * me(angle),
    yaw,
    at,
    arriveX: x + side * 2.25 * nt(angle),
    arriveZ: z - side * 2.25 * me(angle),
  };
});
function busStopNearby() {
  return platforms.find((p) => c0(p.x, p.z) < 6.5);
}
function showBusStops() {
  for (const p of platforms) {
    if (c0(p.x, p.z) > 125) {
      if (p.g) p.g.visible = false;
      continue;
    }
    if (p.g) {
      p.g.visible = true;
      continue;
    }
    const g = (p.g = ce(Me, p.x, It(p.x, p.z), p.z, p.yaw));
    const shelter = ce(g);
    for (const u of [-1, 1]) {
      S(shelter, 0x335365, u, 1, -0.45, 0.1, 3.25, 0.1);
      S(shelter, 0x335365, u * 0.69, 0.12, 0.03, 0.095, 0.63, 0.32);
    }
    S(shelter, 0x21445a, 0, 2.52, 0.03, 2.52, 0.11, 1.49);
    S(shelter, 0xffba20, 0, 2.46, 0.78, 2.56, 0.13, 0.11);
    S(shelter, 0xd99c56, 0, 0.46, 0.03, 1.85, 0.09, 0.47);
    S(shelter, 0xdfa35b, 0, 0.79, -0.29, 1.85, 0.23, 0.079);
    At(shelter);
    vA(g, 0, 1.94, -0.39, 2.12, 0.59, ["336K", p.name.toLocaleUpperCase("tr")], "#154861");
  }
}
function visitPlatform(index) {
  if (zA || (XA && i2(wi) === false)) return;
  const p = platforms[index];
  gs();
  aA = Ti = br = ii = Zi = 0;
  bt = PA = VA = w0 = false;
  ri = 100;
  ze = p.arriveX;
  Ve = p.arriveZ;
  Ft = p.yaw;
  _A = Math.atan2(It(ze, Ve) - It(p.x, p.z) + 0.36, 3.4);
  t0();
  Yt(p.name + " • 336K durağı");
}
function busMenu(origin) {
  wA(
    "336K • " + origin.name,
    "<p>Cam kenarına geç. Gideceğin durağı seçince yolculuk başlar. Yolda bakmak için ekranı sürükle.</p>" +
      platforms
        .map((p) =>
          p === origin
            ? ""
            : He(p.index, p.name + " · " + Math.round(Math.abs(p.at - origin.at)) + " m", "MapPin"),
        )
        .join("") +
      "<small>Köy içi oyun rotasıdır. Gerçek sefer zamanı veya ücret bilgisi içermez.</small>",
    (key) => {
      const goal = platforms[+key];
      busRide = {
        origin,
        goal,
        at: origin.at,
        dir: Math.sign(goal.at - origin.at),
        look: 0,
        tilt: 0,
        speed: 0,
      };
      gs();
      rideStep(0);
      t0();
      oA(330);
    },
  );
}
function rideStep(dt) {
  const ride = busRide,
    remaining = Math.abs(ride.goal.at - ride.at);
  ride.speed = Math.min(ride.speed + dt * 4, 13, Math.sqrt(8 * remaining));
  if (remaining <= Math.max(0.05, ride.speed * dt)) return finishBus(ride.goal);
  ride.at += ride.speed * ride.dir * dt;
  [ze, Ve] = routePoint(ride.at);
  const [ax, az] = routePoint(ride.at - ride.dir * 6),
    [bx, bz] = routePoint(ride.at + ride.dir * 10);
  Ft = Math.atan2(ax - bx, az - bz);
  _A = Math.atan2(It(ax, az) - It(bx, bz), Math.hypot(ax - bx, az - bz)) + 0.045;
}
function finishBus(stop) {
  busRide = null;
  if (busInterior) busInterior.visible = false;
  visitPlatform(stop.index);
}
function busHUD() {
  const { origin, goal, at } = busRide;
  Ze("rideInfo").hidden = false;
  T0("rideInfo", "336K • " + goal.name + " · " + Math.ceil(Math.abs(goal.at - at)) + " m");
  t2 = ["MapPin", "Hızlı git", () => finishBus(goal)];
  Eu = ["X", "Geri", () => finishBus(origin)];
  Du("action", t2);
  Du("alt", Eu);
}
function busView() {
  Ze("ui").classList.toggle("on-bus", !!busRide);
  if (!busRide) {
    if (busInterior) busInterior.visible = false;
    return;
  }
  if (!busInterior) {
    // Interior is in vehicle coordinates. The player can turn independently.
    busInterior = ce(Me);
    const g = ce(busInterior),
      grey = 0x263946,
      yellow = 0xfab921;
    S(g, grey, 0, -1.32, -0.5, 2.54, 0.12, 4);
    S(g, 0xc1c9c6, 0, 0.96, -0.5, 2.54, 0.12, 4);
    S(g, grey, 0, -1.01, -1.87, 2.54, 0.85, 0.35);
    S(g, 0x172635, 0, -0.65, -1.75, 2.54, 0.13, 0.67);
    S(g, grey, 0, 0.76, -1.95, 2.54, 0.34, 0.2);
    for (const sign of [-1, 1]) {
      S(g, grey, sign * 1.2, 0, -1.91, 0.118, 2, 0.14);
      S(g, grey, sign * 1.21, -0.98, 0, 0.12, 0.76, 4);
      H(g, yellow, sign * 0.91, 0, -1.18, 0.025, 2.7);
      S(g, grey, sign * 1.21, 0, 0.38, 0.12, 2, 0.12);
    }
    st(g, yellow, [-1.16, -0.46, -1.08], [1.16, -0.46, -1.08], 0.026, 10);
    At(g, false);
    vA(busInterior, 0, 0.73, -1.833, 1.38, 0.17, ["336K   •   YENİKÖY"], "#18242d");
  }
  busInterior.visible = true;
  Kt.position.y = It(ze, Ve) + 2.18;
  busInterior.position.copy(Kt.position);
  busInterior.rotation.set(-_A, Ft, 0, "YXZ");
  Kt.rotation.set(-_A - busRide.tilt, Ft + busRide.look, 0, "YXZ");
}
