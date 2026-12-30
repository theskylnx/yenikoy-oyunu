function $P() {
  let i = innerWidth,
    e = innerHeight;
  if (flatMode) {
    const ratio = Math.min(devicePixelRatio || 1, x.quality ? 1.5 : 1, Math.sqrt(1600000 / (i * e)));
    Kt.aspect = i / e;
    flatContext.canvas.width = Math.round(i * ratio);
    flatContext.canvas.height = Math.round(e * ratio);
    flatContext.setTransform(ratio, 0, 0, ratio, 0, 0);
    return;
  }
  ((Kt.aspect = i / e),
    (Kt.fov = Kt.aspect < 1 ? 73 : Kt.aspect > 1.95 ? 60 : 56),
    Kt.updateProjectionMatrix(),
    ko.setPixelRatio(
      TA(devicePixelRatio, x.quality ? 1.6 : 1, Math.sqrt((x.quality ? 185e4 : 72e4) / (i * e))),
    ),
    ko.setSize(i, e, !1),
    (pi.shadow.radius = 2),
    (ko.shadowMap.enabled = x.quality));
}
$P();
// Viewport changes are handled by rotation.js.
function e2(i) {
  x.tool = i;
  if (flatMode) return;
  for (let e = 1; e < 4; e++) (KP.g.add(S5[e]), (S5[e].visible = i === e));
}
e2(x.tool);
function updateScene() {
  const baseFov = Kt.aspect < 1 ? 73 : Kt.aspect > 1.95 ? 60 : 56;
  const fov = baseFov + (XA || busRide ? 0 : Math.max(0, 80 - baseFov) * wt((24 - c0(-131, 674)) / 12));
  if (Math.abs(Kt.fov - fov) > 0.01) {
    Kt.fov = fov;
    Kt.updateProjectionMatrix();
  }
  let i = VA
      ? Math.max(
          wr(ze, Ve) * 0.72,
          wr(ze - me(Ft), Ve - nt(Ft)) - 0.14,
          wr(ze - 2 * me(Ft), Ve - 2 * nt(Ft)) - 0.32,
        )
      : F6(ze, Ve),
    e = PA ? 1.661 : bt ? 2.282 : VA ? 0.62 + 0.023 * me(swimPhase * 2) : 1.65,
    t = bt ? u0 + Ti : Ft;
  (Kt.position.set(ze, i + e + 0.031 * kr * me(H4 * 2), Ve),
    XA && !tourActive && (Kt.position.set(0, 28.72, Kt.aspect < 1 ? 7.37 : 4.54), (_A = Kt.aspect < 1 ? 0.126 : 0.066)),
    bt && ((Kt.position.x += me(u0) * 0.91), (Kt.position.z += nt(u0) * 0.91)),
    N6(ze, Ve, PA, Ft, br, ii, J4, x.cleaned),
    PA &&
      ((Kt.position.x += me(Ft) * 0.391),
      (Kt.position.z += nt(Ft) * 0.391),
      (Kt.position.y += 0.01 * me(H4))),
    (Kt.rotation.order = "YXZ"),
    Kt.rotation.set(-_A, t, PA ? -br * 0.046 : VA && kr > 0.05 ? 0.024 * me(swimPhase) : 0),
    l9(
      bt,
      L0,
      i,
      b0,
      u0,
      -wt(cs + Number(!!(k0.KeyD || k0.ArrowRight)) - Number(!!(k0.KeyA || k0.ArrowLeft)), -1, 1) * 0.72,
    ),
    KP.g.position.set(L0, It(L0, b0), b0),
    (KP.g.rotation.y = u0));
  for (let o of K5) o.g.visible = Lt(Kt.position.x - o.x, Kt.position.z - o.z) < o.r;
  for (let o = 0; o < 4; o++) {
    let n = zr[o];
    ((n.g.visible = x.animal[o].own && Lt(ze, Ve) < 110),
      (n.head.rotation.x =
        x.animal[o].feed && x.animal[o].ready > x.time
          ? 0.62 + 0.12 * me(rA * 5 + o)
          : 0.25 + 0.29 * me(rA * 1.59 + o)),
      (n.head.rotation.z = x.animal[o].brush ? 0.09 * me(2 * rA + o) : 0),
      (n.head.rotation.y = 0.19 * nt(rA + o)));
  }
  for (let o = 0; o < os.length; o++) {
    let { m: n } = os[o];
    n.visible = Lt(ze, Ve) < 97;
    let s = wt(1 - ((x.crop[o] || 0) - x.time) / 70);
    n.scale.setScalar((0.19 + 0.81 * s) * (0.84 + ((o * 13) % 17) * 0.016));
  }
  b4.forEach(({ g: o }, n) => (o.visible = Lt(ze, Ve) < 125 && !(x.cut[n] > x.time)));
}
function Vv() {
  if (tourActive) tourTick();
  if (!flatMode) updateScene();
  farmFeedback();
  let A = x.weather === 1 ? 0.12 : x.weather === 2 ? 1.55 : 0.84 + 0.72 * me(rA * 0.052),
    r = XA ? 0 : x.weather === 3 ? 1 : x.weather === 0 ? wt((me(x.time * 0.034 - 2.43) - 0.69) * 5) : 0;
  if (
    ((yr = LA(yr, r, wt(J4 * 0.83))),
    !flatMode &&
      L6(rA, ze, Ve, A + 0.62 * yr, 0.05 + 0.95 * wt(me((((x.time % 720) + 180) * fe) / 900) * 1.55), yr),
    !flatMode && t9(rA, ze, Ve, yr, J4),
    (l0 = o9(x.time, !XA && yr < 0.16 && x.time % 720 < 580, Lt(ze, Ve) < 108)),
    (Ze("visit").hidden = !l0 || l0.walking || PA || bt || VA || Lt(ze, Ve) > 36),
    !Ze("visit").hidden)
  ) {
    let o = Lt(ze - l0.x, Ve - l0.z) < 4.35,
      n = l0.name + (o ? " • Sohbet" : " • Tarlada");
    (Ze("visit").lastElementChild.textContent !== n && (Ze("visit").lastElementChild.textContent = n),
      Uc !== l0.id && ((Uc = l0.id), Yt(l0.name + " tarlaya geldi!"), oA(766)));
  }
  if (
    (X6(YA, !x.sound || XA, rA, SP(ze, Ve) ? 3 : Ve - Dt(ze), bt, kr, yr, Lt(ze, Ve) < 560),
    !flatMode &&
      G5.forEach((o, n) => {
        ((o.rotation.z = 0.041 * me(rA + n)), (o.position.y = 0.39 * me(rA + n)));
      }),
    !flatMode && !zA)
  ) {
    let o = ze < -1950 ? Jt - 7 : -6,
      n = (ze < -1950 ? HA : RA) + 7,
      s = ze < -1950 ? Jt + 9 : 7;
    (N5.g.position.set(o, It(o, n) + 2.66, n), bo.position.set(s, wr(s, Dt(s) - 2.5), Dt(s) - 2.5));
  }
  if (flatMode) {
    Cr.time.value = rA;
    Cr.force.value = A + 0.62 * yr;
    Ze("ui").classList.toggle("on-bus", !!busRide);
    drawCanvasGame(flatContext, innerWidth, innerHeight);
    return;
  }
  showBusStops();
  busView();
  daylight();
  updateSky(rA);
  drawPlots();
  streetFurniture();
  drawHouseDetail();
  drawCentre();
  drawSchool();
  drawBeachDetail();
  drawSwimming();
  drawBeds();
  if (x.tool >= 2) animateTools();
  drawHarbor(rA);
  drawPromenade(rA);
  drawVillage(rA, ze, Ve, villagePlaces, villageState());
  (E9(ze, Ve, rA), V6(ze, Ve, rA, aA), ko.render(Me, Kt));
}
var kr = 0;
Ze("load").hidden = true;
if (flatMode) Ze("rendererHint").textContent = forcedCanvas ? "Canvas 2D" : "WebGL 2 açılamadı • Canvas 2D";
var T0 = (i, e) => {
    Ze(i).textContent !== String(e) && (Ze(i).textContent = e);
  },
  YA,
  fu,
  k0 = {},
  cs = 0,
  ZP = 0,
  Xi = null,
  us = null,
  t2 = null,
  Eu = null,
  Fr = 0;
function oA(i = 680, e = 0.14) {
  if (!x.sound || !window.AudioContext) return;
  (YA ?? (YA = new AudioContext()), YA.resume(), Z6(YA));
  let t = YA.createOscillator(),
    A = YA.createGain();
  (t.connect(A),
    A.connect(YA.destination),
    (t.frequency.value = i),
    t.frequency.exponentialRampToValueAtTime(i * 1.4, YA.currentTime + e),
    A.gain.setValueAtTime(0.055, YA.currentTime),
    A.gain.exponentialRampToValueAtTime(0.001, YA.currentTime + e),
    t.start(),
    t.stop(YA.currentTime + e));
}
function Yt(i, e = 2250) {
  (clearTimeout(fu),
    T0("toast", i),
    Ze("toast").classList.add("show"),
    (fu = setTimeout(() => Ze("toast").classList.remove("show"), e)));
}
function Ro(i) {
  (T0("float", i),
    Ze("float").animate(
      [
        { opacity: 0, transform: "translateY(15px)" },
        { opacity: 1, offset: 0.22 },
        { opacity: 1, offset: 0.65 },
        { opacity: 0, transform: "translateY(-96px)" },
      ],
      950,
    ));
}
var Fo = (i) => i.toLocaleString("tr-TR");
function hs(i) {
  ((x.money += i), Ro("+" + Fo(i) + " ₺"), oA(862));
}
var c0 = (i, e) => Lt(ze - i, Ve - e),
  Lr = [
    ["Karpuz tarlası", 0, 0, 0, "Sprout"],
    ["Ahır", 7.25, -0.72, 0, "Warehouse"],
    ["Buğday tarlası", -16.5, 13, 0, "Wheat"],
    ["Karpuz Festivali", 0, 16, fe, "Trophy"],
    ["Yeniköy Sahili", 0, RA + 7, 0.04, "Waves"],
    ["Yeniköy Parkı", -549, 846, 0, "TreePine"],
    ["Köy merkezi", -146.6, 688.6, -0.482, "House"],
    ["Havalimanı", 1397, 6050, fe, "Plane"],
    ["Karaburun Plajı", Jt, HA + 49, -0.02, "Waves"],
    ["Bisiklet yolu", Jt, -1501.5, 1.084, "Bike"],
    ["Arı kovanları", -8.3, 9.8, 0, "Sprout"],
    ["Sıfır Atık", Jt + 2, HA + 7, -1.99, "Recycle"],
    ["Yeniköy Mendireği", -1002, -830, -0.41, "Fish"],
    ["Karaburun Limanı", -3417.5, -2179, -1.38, "Anchor"],
    ["Liman Sosyal Tesisi", -3430, -2246, 1.19, "House"],
  ];
function e0(i) {
  if (zA || (XA && i2(wi) === false)) return;
  swimRun = null;
  (gs(), (aA = 0), (PA = w0 = !1), (br = ii = 0));
  let [e, t, A, r] = Lr[i];
  if (
    ((Ti = 0),
    (Zi = 0),
    Ur.position.set(-549, It(-549, 842) + 0.61, 842),
    (ze = t),
    (Ve = A),
    (Ft = r),
    (_A =
      i === 7
        ? 0.074
        : i === 6
          ? -0.276
          : i === 4 || i === 8
            ? 0.105
            : i === 3
              ? -0.09
              : i === 11
                ? 0.42
                : 0.16),
    (ri = 100),
    (VA = bt = !1),
    (i === 0 || i === 2) && ((L0 = i ? -18 : -3.94), (b0 = i ? 11 : -4.05), (u0 = i ? 0 : -2.17)),
    t0(),
    Yt(e),
    oA(),
    i === 9 && _P(!0),
    i === 11)
  ) {
    let o = LP.find((n, s) => !(x.cleaned & (1 << s)));
    o && ((ze = o.position.x - 1.31), (Ve = o.position.z + 0.54), (_A = 0.61), Ii());
  }
  (i === 14 && ((_A = -0.106), Yt("Liman Sosyal Tesisi • Rıhtıma dönmek için Rıhtım’a dokun", 3600)),
    (i === 12 || i === 13) && ((_A = 0.154), Yt("Olta at • Şamandıra batınca çek", 3e3)),
    i === 5 && Yt("Kaleyi ortala ve şut çek"),
    $A());
}
var XP = [
    [
      "Karpuz hasadı",
      8,
      "picked",
      "Tarlada karpuzlara yaklaş ve Topla’ya bas. Yürürken basılı tutabilirsin. Yarışma için bir karpuz ayır.",
      0,
      250,
    ],
    ["İlk bal", 1, "batches", "Koloniyi kovana yerleştir. İlk balı 12 saniye sonra süzebilirsin.", 10, 230],
    [
      "Buğday biç",
      3,
      "harvest",
      "Traktöre bin, Ekipman’dan biçerdöveri seç. Üç farklı sıradan geçerek yem depola.",
      2,
      300,
    ],
    [
      "Süt sağ",
      2,
      "milked",
      "İnek ve mandaya yem ver, tüylerini fırçala. Yedi saniye sonra sağ. Defterden hayvanına gidebilirsin.",
      1,
      450,
    ],
    [
      "Sahil turu",
      5,
      "route",
      "Mavi bisiklet yolunda ileri sürerek beş bayraktan geç. Yol takibi açıkken direksiyon kendiliğinden döner.",
      9,
      380,
    ],
    [
      "Sıfır Atık",
      5,
      "clean",
      "Karaburun’da kıyıdaki beş şişeyi topla. Dalgaların yanından doğuya doğru ilerle.",
      11,
      310,
    ],
    [
      "Rastgele!",
      2,
      "caught",
      "Mendirekte veya Karaburun Limanı’nda oltanı at. Şamandıra battığında Çek düğmesine dokun.",
      12,
      420,
    ],
    ["Kaleye şut", 1, "score", "Yeniköy Parkı’nda bakışını kaleye hizala, sonra şut çek.", 5, 200],
    [
      "Festival vakti",
      1,
      "fair",
      "En iri karpuzunu festival standında tarttır. Elinde karpuz kalmadıysa tarlaya dön.",
      3,
      600,
    ],
  ],
  ls = () => XP[x.task] || ["Sezon kupası", 1, "finale", "", 3, 0];
function Bi() {
  let i = 0,
    e;
  for (; x.task < XP.length && x[ls()[2]] >= ls()[1];) {
    let t = ls();
    ((i += t[5]), (e = t[0]), x.task++);
  }
  (i &&
    (hs(i),
    x.task === XP.length && (x.finale = 1),
    Yt(x.finale ? "Sezon tamamlandı! Kupanı aç." : e + " tamam • +" + i + " ₺", 3100)),
    $A());
}
function Qu() {
  wA(
    x.season + ". sezon • Yeniköy ustası",
    '<div class="catch">' +
      xr("Trophy") +
      "<b>Sezon kupası</b></div>" +
      qt("Tarladan Karadeniz’e", x.picked + " karpuz • " + x.milked + " sağım • " + x.caught + " balık") +
      qt("Kıyının dostu", Mt(x.pedals) + " m bisiklet • " + x.clean + " şişe") +
      "<p>Yeni sezonda görevlerin yenilenir. Paran, ürünlerin, hayvanların ve balık rekorların sende kalır.</p>" +
      He("next", "Yeni sezon", "Sprout") +
      He("stay", "Serbest gez", "Map", "blue"),
    (i) => {
      if (i === "next") {
        for (let e of XP) x[e[2]] = 0;
        ((x.cleaned = x.task = x.finale = x.pedals = 0), x.season++, e0(0));
      } else t0();
    },
  );
}
function wA(i, e, t) {
  if (zA || busRide) return;
  (YA?.suspend(), gs(), (Ze("overlay").hidden = !1), (document.querySelector("h1").textContent = i));
  let A = document.querySelector("main");
  ((A.innerHTML = e),
    (A.scrollTop = 0),
    (A.onclick = (r) => {
      let o = r.target.closest("[data-key]");
      o && !o.disabled && t(o.dataset.key);
    }));
}
function t0() {
  (YA?.resume(), (Ze("overlay").hidden = !0), $A(), Ii());
  document.querySelector("main").replaceChildren();
}
var He = (i, e, t = "", A = "", r = !1) =>
    '<button class="' +
    A +
    '" data-key="' +
    i +
    '" ' +
    (r ? "disabled" : "") +
    ">" +
    (t ? "<i>" + xr(t) + "</i>" : "") +
    e +
    "</button>",
  qt = (i, e, t = "") => '<div class="row"><div>' + i + "<small>" + e + "</small></div>" + t + "</div>",
  JP = (i, e = "Belediyenin sayfası") =>
    '<a target="_blank" rel="noopener" href="https://arnavutkoy.bel.tr/' + i + '">' + e + "</a>";
function mu() {
  if (x.finale) return Qu();
  let [i, e, t, A, r, o] = ls();
  wA(
    x.season + ". sezon • " + (x.task + 1) + " / " + XP.length,
    qt(i, TA(x[t], e) + " / " + e + " • Ödül " + o + " ₺") +
      "<p>" +
      A +
      "</p>" +
      He("go", Lr[r][0] + " konumuna git", Lr[r][4]) +
      (r === 12 ? He("port", "Karaburun Limanı", "Anchor", "blue") : "") +
      He("log", "Çiftlik defteri", "NotebookTabs", "blue"),
    (n) => (n === "go" ? e0(r) : n === "port" ? e0(13) : Yo()),
  );
}
