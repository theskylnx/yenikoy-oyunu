// Time is measured in game minutes after 08.00. Paths are sampled by length,
// so changing mode, loading a save or pausing never changes anyone's schedule.
const households = residentRoutes.map((paths, index) => {
  const [x, z] = paths.morning[0];
  const segments = Object.fromEntries(
    Object.entries(paths).map(([leg, points]) => {
      let length = 0;
      const pieces = points.slice(1).map(([u, v], j) => {
        const [a, b] = points[j],
          start = length;
        length += Math.hypot(u - a, v - b);
        return { a, b, u, v, start, end: length };
      });
      return [leg, { length, pieces }];
    }),
  );
  return { index, person: villagePlaces[index].person, home: { x, z, yaw: 0 }, segments };
});
let residentTime = -1,
  residentFrame = [],
  preferredResident = -1;
function residentsNow() {
  if (residentTime === x.time) return residentFrame;
  const minute = x.time % 720;
  residentTime = x.time;
  residentFrame = households.map(({ index, person, home, segments }) => {
    const work = villagePlaces[index],
      out = [18, 12, 27, 9, 21][index],
      start = [65, 44, 53, 94, 46][index];
    const leave = [476, 568, 543, 460, 550][index],
      meet = [587, 568, 574, 594, 581][index];
    const back = [639, 670, 659, 634, 664][index],
      end = [697, 698, 688, 699, 695][index];
    const base = { index, person, home, walking: false };
    function walk(leg, from, to, label) {
      const route = segments[leg],
        d = (route.length * (minute - from)) / (to - from);
      const s = route.pieces.find((s) => s.end > d) || route.pieces.at(-1);
      const t = (d - s.start) / (s.end - s.start);
      return {
        ...base,
        x: LA(s.a, s.u, t),
        z: LA(s.b, s.v, t),
        yaw: Math.atan2(s.u - s.a, s.v - s.b),
        walking: true,
        phase: "walk",
        label,
        arrival: to,
      };
    }
    if (minute < out || minute >= end) return { ...base, ...home, phase: "home", label: "Evde" };
    if (minute < start) return walk("morning", out, start, "İşe gidiyor");
    if (minute < leave)
      return { ...base, x: work.x, z: work.z, yaw: work.yaw, phase: "work", label: work.name };
    if (minute < meet) return walk("evening", leave, meet, "Kahveye gidiyor");
    if (minute < back) {
      const [x, z] = residentRoutes[index].night[0];
      return { ...base, x, z, yaw: Math.atan2(-144 - x, 683 - z), phase: "coffee", label: "Kahvede" };
    }
    return walk("night", back, end, "Eve dönüyor");
  });
  return residentFrame;
}
function nearbyVillager() {
  const people = residentsNow();
  let chosen = -1,
    best = 5.6;
  for (const p of people) {
    const d = c0(p.x, p.z);
    if (d >= 5.6) continue;
    if (preferredResident === p.index && d < 5.55) return p.index;
    if (d < best) {
      chosen = p.index;
      best = d;
    }
  }
  preferredResident = -1;
  return chosen;
}
function visitHome(index) {
  const who = residentsNow()[index];
  arriveAt(who.home, who.phase === "home" ? index : -1, who.person + " • " + who.label);
}
function travelVillage(id) {
  const index = villagePlaces.findIndex((p) => p.id === id);
  if (index < 0 || zA) return;
  let p = residentsNow()[index];
  if (p.walking) {
    return wA(
      p.person + " yolda",
      "<p>" +
        p.label +
        ". " +
        Math.ceil(p.arrival - (x.time % 720)) +
        " oyun dakikası sonra varacak.</p>" +
        He("wait", "Varışta buluş", "MapPin") +
        He("walk", "Yolda bul", "Footprints", "blue"),
      (k) => {
        if (k === "wait") {
          x.time += p.arrival - (x.time % 720);
          p = residentsNow()[index];
        }
        arriveAt(p, index, p.person + " • " + p.label);
      },
    );
  }
  arriveAt(p, index, p.person + " • " + p.label);
}
function arriveAt(p, index, label) {
  if (zA || (XA && i2(wi) === false)) return;
  const desired = p.phase === "coffee" ? 0.22 : p.yaw;
  let arrival;
  for (const distance of [Kt.aspect < 0.8 ? 5.2 : 4.45, 3.5, 2.6, 1.7]) {
    for (const offset of [0, 1, -1, 2, -2, 3, -3, 4, -4, 5, -5, 6, -6, 7, -7, 8]) {
      const angle = desired + (offset * Math.PI) / 8,
        px = p.x + Math.sin(angle) * distance,
        pz = p.z + Math.cos(angle) * distance;
      if (
        NP(px, pz, 0.55) ||
        pz < Dt(px) + 1 ||
        residentsNow().some((r) => Math.hypot(r.x - px, r.z - pz) < 0.86)
      )
        continue;
      if ([0.2, 0.4, 0.6, 0.8].some((t) => NP(LA(px, p.x, t), LA(pz, p.z, t), 0.2))) continue;
      arrival = { px, pz, angle, distance };
      break;
    }
    if (arrival) break;
  }
  if (!arrival) {
    Yt("Burada yer yok. Haritadan yaklaş.");
    return;
  }
  gs();
  aA = ii = br = Ti = Zi = 0;
  PA = w0 = VA = bt = false;
  ri = 100;
  Ft = arrival.angle;
  ze = arrival.px;
  Ve = arrival.pz;
  _A = Math.atan2(F6(ze, Ve) - F6(p.x, p.z) + (Kt.aspect < 0.8 ? 0.14 : 0.38), arrival.distance);
  if (c0(L0, b0) < 2.5) {
    L0 = -3.94;
    b0 = -4.05;
    u0 = -2.17;
  }
  preferredResident = index;
  t0();
  oA();
  Yt(label);
}
function villageClock() {
  const now = x.time % 720;
  const moments = [
    [32, "08.32 • İşe gidiş"],
    [200, "11.20 • İş başı"],
    [620, "18.20 • Kahve saati"],
    [710, "19.50 • Evler"],
  ];
  wA(
    "Köy saati",
    "<p>Bugün içinde ileri sar. Bostan, kovan ve ahırdaki işler de bu sürede ilerler.</p>" +
      moments
        .filter(([m]) => m > now)
        .map(([m, s]) => He(m, s, "Sun"))
        .join("") +
      He("tomorrow", "Yarın sabah • 08.00", "House", "blue") +
      He("back", "Deftere dön", "NotebookTabs", "blue"),
    (key) => {
      if (key === "back") return villageBook();
      x.time = Math.floor(x.time / 720) * 720 + (key === "tomorrow" ? 720 : Number(key));
      preferredResident = -1;
      $A();
      villageBook();
    },
  );
}
function coffeeRound() {
  const v = villageState(),
    day = villageDay();
  if (v.teaDay === day || !residentsNow().every((p) => p.phase === "coffee")) return villageBook();
  const order = ["Açık çay", "Türk kahvesi", "Demli çay", "Ihlamur", "Sade soda"];
  const people = residentsNow().slice();
  let seed = day % 2147483647 || 1;
  function shuffle(list) {
    for (let i = list.length - 1; i > 0; i--) {
      seed = (seed * 16807) % 2147483647;
      const j = seed % (i + 1);
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
  }
  shuffle(order);
  shuffle(people);
  let score = 0,
    turn = 0;
  function ask() {
    if (turn === 5) {
      const pay = score * 28 + (score === 5 ? 80 : 0);
      v.teaDay = day;
      v.rounds++;
      v.bestTea = Math.max(v.bestTea, score);
      if (score >= 3) v.hearts = Math.min(99, v.hearts + 1);
      if (pay) hs(pay);
      $A();
      return wA(
        "Tepsi boşaldı",
        qt(score + " doğru • " + pay + " ₺", "En iyi servis " + v.bestTea + "/5 • " + v.rounds + " akşam") +
          "<p>Yarın akşam siparişler değişir.</p>" +
          He("ok", "Masaya dön", "MessagesSquare"),
        t0,
      );
    }
    wA(
      "Çay servisi • " + (turn + 1) + "/5",
      '<div class="v-cover"><h2>' +
        people[turn].person +
        " ne istemişti?</h2></div>" +
        order.map((s, i) => He(i, s, "", "blue")).join(""),
      (key) => {
        if (+key === people[turn].index) score++;
        turn++;
        ask();
      },
    );
  }
  wA(
    "Akşam masası",
    "<p>Beş siparişi aklında tut. Her doğru servis 28 ₺, beşte beş yaparsan 80 ₺ daha.</p>" +
      residentsNow()
        .map((p) => qt(p.person, order[p.index]))
        .join("") +
      He("play", "Tepsiyi al", "Hand"),
    ask,
  );
}
function postcard() {
  const card = document.createElement("canvas"),
    c = card.getContext("2d");
  const source = Ze("view");
  if (flatMode) drawCanvasGame(flatContext, innerWidth, innerHeight);
  else ko.render(Me, Kt);
  const portrait = source.height > source.width;
  card.width = portrait ? 900 : 1440;
  card.height = portrait ? 1320 : 960;
  const w = card.width,
    h = card.height,
    scale = Math.max((w - 56) / source.width, (h - 206) / source.height);
  c.fillStyle = "#fff6db";
  c.fillRect(0, 0, w, h);
  c.save();
  c.beginPath();
  c.rect(28, 28, w - 56, h - 206);
  c.clip();
  c.drawImage(
    source,
    (w - source.width * scale) / 2,
    (h - 150 - source.height * scale) / 2,
    source.width * scale,
    source.height * scale,
  );
  c.restore();
  c.fillStyle = "#164a42";
  c.font = "900 68px Nunito, sans-serif";
  c.fillText("Yeniköy’den selam!", 42, h - 89, w - 84);
  c.fillStyle = "#95532b";
  c.font = "800 31px Nunito, sans-serif";
  c.fillText(
    "ARNAVUTKÖY   /   İSTANBUL      •      " + villageDay() + ". gün      " + Ze("hour").textContent,
    46,
    h - 37,
    w - 92,
  );
  const url = card.toDataURL("image/png");
  wA(
    "Yeniköy kartpostalı",
    '<img alt="Oyun manzarası" style="width:100%;max-height:47vh;object-fit:contain" src="' +
      url +
      '"><a class="souvenir" download="Yenikoy-' +
      villageDay() +
      '.png" href="' +
      url +
      '">Kartpostalı indir</a>' +
      He("back", "Köye dön", "House", "blue"),
    t0,
  );
}
