function Ii() {
  if (busRide) return busHUD();
  let i = Mt(x.time % 720) + 480;
  (T0("day", Mt(x.time / 720) + 1 + ". Gün"),
    T0("hour", String(Mt(i / 60)).padStart(2, "0") + ":" + String(i % 60).padStart(2, "0")),
    T0("money", Fo(x.money)),
    T0("nMel", x.mel),
    T0("nMilk", x.milk + x.cream),
    T0("nGrain", x.grain));
  melonHud();
  let [e, t, A] = ls(),
    r = Ze("mission").firstElementChild;
  (r.dataset.m !== e && ((r.dataset.m = e), (r.innerHTML = xr(x.finale ? "Trophy" : Lr[ls()[4]][4]))),
    T0("goal", e),
    T0("count", TA(t, x[A]) + " / " + t),
    (Ze("meter").style.width = wt(x[A] / t) * 100 + "%"));
  let o = Ve - Dt(ze),
    n = c0(-549, 849) < 50,
    s = SP(ze, Ve);
  T0(
    "area",
    s === 2
      ? "Karaburun Limanı"
      : s
        ? "Yeniköy Mendireği"
        : ze < -1950
          ? "Karaburun"
          : o < 45
            ? "Karadeniz"
            : n
              ? "Yeniköy Parkı"
              : Ve > 2700
                ? "İstanbul Havalimanı"
                : "Yeniköy",
  );
  updateVillageHud();
  const neighbor = nearbyVillager(),
    station = busStopNearby();
  let a = ["Map", "Harita", _i],
    P = ["Tractor", "Traktör", Ps],
    l = Sc(),
    c = LP.findIndex(({ position: u }, h) => !(x.cleaned & (1 << h)) && c0(u.x, u.z) < 3.7);
  if (((Ze("rideInfo").hidden = !PA && !aA), (Ze("ui").dataset.bite = aA === 2 ? "yes" : "no"), aA))
    (anglingHud(),
      (a = aA === 1 ? ["Fish", "Bekle", () => {}] : ["Fish", "Çek!", bc]),
      (P = [
        "X",
        "Vazgeç",
        () => {
          ((aA = 0), Ii());
        },
      ]));
  else if (PA)
    (T0(
      "rideInfo",
      Math.round(ii * 3.6) +
        " km/sa  •  " +
        (w0 ? "Yol takibi" : Math.floor(x.pedals) + " m") +
        "  •  " +
        x.route +
        "/5",
    ),
      (a = ["Bike", "İn", () => _P()]),
      (P = ["Map", "Harita", _i]));
  else if (bt) ((a = ["SlidersHorizontal", "Ekipman", Gv]), (P = ["Footprints", "İn", Ps]));
  else if (VA) ((a = ["LifeBuoy", zA ? "Yardımda" : "Yardım", Bu]), (P = ["Map", "Harita", _i]));
  else if (station) {
    a = ["MapPin", "336K", () => busMenu(station)];
    P = ["Map", "Harita", () => _i(false, "bus")];
  } else if (neighbor >= 0) {
    a = ["MessagesSquare", "Konuş", () => villageTalk(neighbor)];
    P = ["NotebookTabs", "Köy", villageBook];
  } else if (c0(-3430, -2246) < 8) ((a = ["Anchor", "Rıhtım", () => e0(13)]), (P = ["House", "Tesis", Rr]));
  else if (s) ((a = ["Fish", "Olta at", bc]), (P = ["NotebookTabs", "Türler", ku]));
  else if (ze < -3020 && Ve < -2020)
    ((a = ["Anchor", "Rıhtım", () => e0(13)]), (P = ["Map", "Harita", _i]));
  else if ((ze < -1950 && o < 114) || o < 38)
    ((P = ["Bike", "Bisiklet", () => _P()]),
      c >= 0
        ? (a = ["Recycle", "Topla", () => Zv(c)])
        : ze < -1950
          ? (a = ["Waves", "Plaj", Fc])
          : (a = ["Map", "Sahil", yenikoyBeach]));
  else if (Math.abs(ze + 7.79) < 2.55 && Ve > -0.5 && Ve < 5.37)
    a = ["Sprout", "Bahçe", () => gardenBook()];
  else if (c0(-8.3, 6.8) < 4.5) a = ["Sprout", "Kovan", Hv];
  else if (c0(0, 20) < 6) a = ["Trophy", "Yarış", Ov];
  else if (n && c0(-549, 842) < 6)
    a = [
      "Goal",
      "Şut çek",
      () => {
        Zi || ((q4 = wt(-me(Ft) * 10, -8, 8)), nt(Ft) < 0 && (q4 = 8), (Zi = 1.25), oA(314));
      },
    ];
  else if (n) a = ["TreePine", "Park", Rr];
  else if (c0(L0, b0) < 2.85) a = ["Tractor", "Bin", Ps];
  else if (l >= 0 && ze < 4.58) a = ["Hand", "Topla", () => Yc(l)];
  else {
    let u = -1,
      h = 3.23;
    if (
      (zr.forEach((g, p) => {
        let D = c0(g.x, g.z);
        x.animal[p].own && D < h && ((u = p), (h = D));
      }),
      u >= 0)
    ) {
      let g = x.animal[u];
      a = [
        "Heart",
        g.brush && g.feed ? (g.ready > x.time ? Math.ceil(g.ready - x.time) + " sn" : "Süt sağ") : "Bakım",
        () => wu(u),
      ];
    } else
      ot(ze) < 6 && ot(Ve) < 14
        ? (a = ["Sprout", "Tarla", mu])
        : ot(ze + 24) < 11 && ot(Ve - 2) < 15
          ? (a = ["Tractor", "Bin", Ps])
          : o < 35 &&
            (a = ["Waves", "Deniz", () => Yt("Yüzmek için suya doğru yürü. Gücünü takip et!", 3200)]);
  }
  if (
    x.mel &&
    !melonSeconds() &&
    !bt &&
    !PA &&
    !VA &&
    !aA &&
    (a[1] === "Topla" || a[1] === "Tarla") &&
    Math.abs(ze) < 7 &&
    Math.abs(Ve) < 15
  )
    P = ["Sprout", "Dilimle", melonBook];
  const plot = plotIndex();
  if (plot >= 0 && !bt && !PA && !VA && !aA) {
    const field = villageState().plots[plot];
    a = [
      "Wheat",
      !field.own
        ? "Tarla al"
        : field.crop < 0
          ? "Ekim"
          : field.ready <= x.time
            ? "Hasat"
            : field.wet
              ? "Tarlam"
              : "Sula",
      () => plotBook(plot),
    ];
    if (c0(L0, b0) < 2.85) P = ["Tractor", "Bin", Ps];
  }
  if (((t2 = a), (Eu = P), Du("action", a), Du("alt", P), (Ze("stamina").hidden = !VA), VA)) {
    Ze("stamina").firstElementChild.textContent = zA
      ? "Kurtarma sürüyor"
      : ri < 24
        ? "Boğulma tehlikesi!"
        : (swimRun ? swimHint() : "Yüzme gücü") + " • %" + Math.ceil(ri);
    let u = Ze("stamina").querySelector("em");
    ((u.style.width = ri + "%"), (u.style.background = ri < 24 ? "#ff6242" : "#28cffa"));
  }
}
function X4(i, e) {
  if (
    residentsNow().some((p) => Math.hypot(i - p.x, e - p.z) < Math.min(bt ? 1.8 : 0.64, c0(p.x, p.z))) ||
    i < -3720 ||
    i > 1940 ||
    e > 7300 ||
    e < Dt(i) - (bt ? -1 : i < -3e3 ? 670 : 125) ||
    (ot(i + 3449) < 17 &&
      ot(e + 2253) < 19 &&
      ot((i + 3449) * nt(1.19) - (e + 2253) * me(1.19)) < 14.76 &&
      ot((i + 3449) * me(1.19) + (e + 2253) * nt(1.19)) < 7.82) ||
    (!bt && Lt(i - L0, e - b0) < 1.84) ||
    Lt(i, e - 20.8) < 2.29 ||
    zr.some((r, o) => x.animal[o].own && Lt(i - r.x, e - r.z) < 0.85)
  )
    return !0;
  let t = (i - 11) * nt(-0.53) - (e + 12) * me(-0.53),
    A = (e + 12) * nt(-0.53) + (i - 11) * me(-0.53);
  return ot(t) < 4.89 && ot(A) < 5.38 && (ot(t) > 4.06 || (ot(A) > 4.59 && ot(t) > 1.83))
    ? !0
    : NP(i, e, bt ? 1.25 : 0.38);
}
function gs() {
  ((k0 = {}), (cs = ZP = kr = Fr = 0), (us = Xi = null), (Ze("knob").style.transform = ""));
}
function qv(i) {
  if (((rA += i), (x.time += i), (vu -= i), zA)) {
    Jv(i);
    return;
  }
  if (busRide) return rideStep(i);
  if (aA) {
    ((kr = 0),
      (HP -= i),
      HP <= 0 &&
        (aA === 1
          ? ((aA = 2), (HP = 2.35), oA(1190, 0.32))
          : ((aA = 0), Yt("Balık yemi aldı. Bir daha dene!"), oA(179)),
        Ii()));
    return;
  }
  let e = cs + +!!(k0.KeyD || k0.ArrowRight) - +!!(k0.KeyA || k0.ArrowLeft),
    t = -ZP + +!!(k0.KeyW || k0.ArrowUp) - +!!(k0.KeyS || k0.ArrowDown),
    A = sA(1, Lt(e, t));
  if (((e /= A), (t /= A), PA)) {
    Nv(i, e, t);
    return;
  }
  (bt &&
    ((u0 -= e * 1.82 * i * (t < 0 ? -1 : 1)),
    (Ft = u0),
    (e = 0),
    !Xi && ot(t) > 0.1 && (Ti *= Math.exp(-i * 3))),
    (kr = Lt(e, t)));
  let r = i * (VA ? 2.7 : bt ? 13.1 : (k0.ShiftLeft ? 7.5 : 4.97) * (melonSeconds() ? 1.25 : 1)),
    o = ze + (e * nt(Ft) - t * me(Ft)) * r,
    n = Ve + (-e * me(Ft) - t * nt(Ft)) * r;
  if (
    (kr > 0.01 &&
      (X4(o, Ve) || (ze = o),
      X4(ze, n) || (Ve = n),
      (H4 += i * 10.7),
      !flatMode &&
        KP.wheels.forEach((s, a) => {
          bt && (s.rotation.x -= (t * r) / (a % 2 ? 0.84 : 0.54));
        })),
    bt && ((L0 = ze), (b0 = Ve), Wv()),
    (VA = !bt && !di(ze, Ve) && Ve < Dt(ze) - 6.4),
    (ri = wt(ri + (VA ? -(1.2 + 2.55 * kr) : 14) * i, 0, 100)),
    ri <= 0 && Bu(),
    swimTick(i),
    Fr && rA >= Fr && (!bt && !PA && !VA && ze < 4.58 && Sc() >= 0 && Yc(Sc()), (Fr = rA + 0.34)),
    Zi)
  ) {
    Zi = sA(0, Zi - i);
    let s = 1 - Zi / 1.25;
    (Ur.position.set(-549 + q4 * s, It(-549, 842) + 0.61 + me(s * fe) * 1.47, 842 - s * 10),
      Zi ||
        ((Ur.position.z = 842),
        (Ur.position.x = -549),
        ot(q4) < 3.35
          ? (x.score++, hs(50), Yt("Gol! +50 ₺"), Bi())
          : Yt("Aut! Pusulayla kaleye dön ve tekrar dene.")));
  }
}
function Mu() {
  aA || ((_A = bt ? 0.18 : 0.24), (Ti = 0), bt || (Ft = 0), Yt("Bakış ortalandı"));
}
function _4() {
  !Ze("overlay").hidden || zA || (Ii(), t2[2]());
}
// Opening a dialog on pointerdown lets a touch release click through to it.
// Only harvesting needs immediate repeat, all other actions use a single click.
let harvestPointer = null;
Ze("pack").setAttribute("aria-label","Çiftlik defterini aç");
Ze("action").onpointerdown = (event) => {
  harvestPointer = null;
  if (event.button !== 0 || zA || busRide) return;
  Ii();
  if (t2[0] !== "Hand") return;
  harvestPointer = event.pointerId;
  Ze("action").setPointerCapture(harvestPointer);
  t2[2]();
  Fr = rA + 0.44;
};
Ze("action").onclick = (event) => {
  if (event.detail === 0 || harvestPointer === null) _4();
  harvestPointer = null;
};
Ze("alt").onclick = () => {
  if (!zA) {
    Ii();
    Eu[2]();
  }
};
for (let [i, e] of Object.entries({
  close: t0,
  mission: mu,
  location: Rr,
  map: _i,
  camera: Mu,
  settings: A2,
  pack: Yo,
  cash: Yo,
}))
  Ze(i).onclick = e;
Ze("overlay").onclick = (i) => {
  i.target === Ze("overlay") && t0();
};
addEventListener("keydown", (i) => {
  if (i.repeat) return;
  if (busRide) {
    if (i.code === "Escape") finishBus(busRide.origin);
    else if (["KeyE", "Space"].includes(i.code)) finishBus(busRide.goal);
    i.preventDefault();
    return;
  }
  if (i.code === "Enter" && i.target.closest?.("button")) return;
  if (tourActive) {
    if (i.code === "Escape") tourClose();
    if (i.code === "ArrowRight") tourShow(tourIndex+1);
    if (i.code === "ArrowLeft") tourShow(tourIndex-1);
    return;
  }
  if (XA && Ze("overlay").hidden) {
    i.code === "Enter" && i2(wi);
    return;
  }
  if (i.code === "Escape") {
    Ze("overlay").hidden ? A2() : t0();
    return;
  }
  if (!Ze("overlay").hidden || zA) return;
  k0[i.code] = !0;
  let e = {
    KeyR: () => {
      (PA || Ve - Dt(ze) < 113) && _P();
    },
    KeyK: villageBook,
    KeyT: () => (nearbyVillager() >= 0 ? villageTalk(nearbyVillager()) : Z4()),
    KeyM: _i,
    KeyB: Yo,
    KeyC: Mu,
    KeyF: Ps,
    KeyE: _4,
    Space: _4,
  }[i.code];
  e && (i.preventDefault(), e(), i.code === "KeyE" && t2[1] === "Topla" && (Fr = rA + 0.44));
});
addEventListener("keyup", (i) => {
  (delete k0[i.code], i.code === "KeyE" && (Fr = 0));
});
function zu(i) {
  let e = Ze("joystick").getBoundingClientRect(),
    t = (i.clientX - e.x - e.width / 2) / (e.width * 0.35),
    A = (i.clientY - e.y - e.height / 2) / (e.height * 0.35),
    r = sA(Lt(t, A), 1);
  ((cs = t / r),
    (ZP = A / r),
    (Ze("knob").style.transform = "translate(" + cs * 62 + "%," + ZP * 62 + "%)"));
}
Ze("joystick").onpointerdown = (i) => {
  ((us = i.pointerId), Ze("joystick").setPointerCapture(us), zu(i));
};
Ze("view").onpointerdown = (i) => {
  XA || ((Xi = [i.pointerId, i.clientX, i.clientY]), Ze("view").setPointerCapture(i.pointerId));
};
addEventListener("pointermove", (i) => {
  if ((us === i.pointerId && zu(i), !aA && i.pointerId === Xi?.[0])) {
    let e = (i.clientX - Xi[1]) * 0.0052;
    if (busRide) {
      busRide.look = wt(busRide.look - e, -1.28, 1.28);
      busRide.tilt = wt(busRide.tilt + (i.clientY - Xi[2]) * 0.004, -0.39, 0.5);
      Xi = [i.pointerId, i.clientX, i.clientY];
      return;
    }
    (bt ? (Ti = wt(Ti - e, -1.84, 1.84)) : (Ft -= e),
      (_A = wt(_A + (i.clientY - Xi[2]) * 0.004, -0.93, 1.13)),
      (Xi = [i.pointerId, i.clientX, i.clientY]));
  }
});
for (let i of ["pointerup", "pointercancel"])
  addEventListener(i, (e) => {
    (us === e.pointerId && ((cs = ZP = 0), (us = null), (Ze("knob").style.transform = "")),
      e.pointerId === Xi?.[0] && (Xi = null),
      e.pointerId === harvestPointer && (Fr = 0));
  });
document.addEventListener("visibilitychange", () => {
  document.hidden ? (YA?.suspend(), $A()) : Ze("overlay").hidden && YA?.resume();
});
addEventListener("blur", gs);
addEventListener("pagehide", $A);
document.oncontextmenu = (i) => i.preventDefault();
let lastDraw = -Infinity;
var pu = performance.now(),
  kc = 0,
  Lc = 0;
function ju(i) {
  let e = wt((i - pu) / 1e3, 0, 0.12);
  ((pu = i),
    (J4 = e),
    Ze("overlay").hidden &&
      !document.hidden &&
      (XA ? (rA += e) : qv(e),
      (!flatMode || i - lastDraw >= 1000 / 32 || i < lastDraw) && (Vv(), (lastDraw = i)),
      !XA && rA >= kc && (Ii(), (kc = rA + 0.09)),
      !XA && rA > Lc && ($A(), (Lc = rA + 5))),
    requestAnimationFrame(ju));
}
