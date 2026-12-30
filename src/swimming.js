// Optional beach sprint. Session-only progress, permanent personal best in tenths.
let swimRun = null,
  swimRig,
  swimGates,
  swimPhase = 0;
// The orange beach buoys are spaced at 6 m. Keep the lane halfway between two.
const laneX = 3,
  swimShore = Dt(laneX);
const swimDistances = [10, 17, 24];
function beginSwim() {
  if (zA || busRide || (XA && i2(wi) === false)) return;
  e0(4);
  Ft = 0;
  _A = 0.13;
  ze = laneX;
  Ve = swimShore + 1;
  swimRun = { player: x, step: 0, started: null };
  const best = villageState().swimBest;
  Yt("Üç sarı kapıdan geç" + (best ? " • Rekor " + swimTime(best) : " • İleri yüz"), 2800);
  Ii();
}
function swimTime(tenths) {
  return (tenths / 10).toFixed(1).replace(".", ",") + " sn";
}
function swimTick(dt) {
  if (VA) swimPhase += dt * (kr > 0.05 ? 4.8 : 1.75);
  if (!swimRun) return;
  const run = swimRun;
  if (
    run.player !== x ||
    zA ||
    PA ||
    bt ||
    Math.abs(ze - laneX) > 22 ||
    Math.abs(Ve - swimShore) > 45 ||
    Ve > swimShore + 4
  ) {
    swimRun = null;
    return;
  }
  if (run.started == null && kr > 0.05) run.started = x.time;
  if (run.started == null) return;
  const distance = swimDistances[run.step];
  if (Math.abs(ze - laneX) > 2.8 || Math.abs(Ve - swimShore + distance) > 1.45) return;
  run.step++;
  oA(540 + run.step * 135, 0.16);
  if (run.step < 3) {
    Ro(run.step + " / 3");
    return;
  }
  const elapsed = Math.max(1, Math.round((x.time - run.started) * 10));
  const v = villageState(),
    previous = v.swimBest,
    pb = !previous || elapsed < previous;
  if (pb) v.swimBest = elapsed;
  swimRun = null;
  const firstToday = !(coastProgress().marks & 1);
  const bonus = coastStamp(1);
  // Replays improve the record; only the first finish of the day pays.
  const pay = firstToday ? (pb ? 140 : 65) : 0;
  if (pay + bonus) hs(pay + bonus);
  const result = (pb ? "Rekor! " : "") + swimTime(elapsed);
  const note = bonus ? "Karne +" + bonus + " ₺"
    : firstToday ? "Karne " + coastProgress().completed + "/3"
    : elapsed === previous ? "Rekora eşit" : (pb ? "−" : "+") + swimTime(Math.abs(elapsed - previous));
  Yt(result + " • " + note + " • Kıyıya dön", 4600);
  $A();
}
function swimHint() {
  const d = swimDistances[swimRun.step],
    dx = laneX - ze,
    dz = swimShore - d - Ve;
  const angle = Math.atan2(-dx, -dz) - Ft;
  return (
    (Math.cos(angle) < -0.15
      ? "Geri dön"
      : Math.abs(Math.sin(angle)) > 0.22
        ? Math.sin(angle) > 0
          ? "← Sol"
          : "Sağ →"
        : "İleri") +
    " · " +
    Math.ceil(Math.hypot(dx, dz)) +
    " m · " +
    (swimRun.step + 1) +
    "/3"
  );
}
function makeSwimRig() {
  const root = ce(Me),
    skin = 0xcc875c;
  const hands = [-1, 1].map((side) => {
    const elbow = ce(root),
      palm = ce(root);
    H(elbow, skin, 0, 0, 0, 0.044, 0.33, 0.066, 12);
    H(elbow, 0x14647a, 0, 0.112, 0, 0.065, 0.048, 0.069, 12);
    H(elbow, 0xf5bc48, 0, 0.097, 0, 0.069, 0.009, 0.071, 12);
    C5(palm, hv, skin, 0, 0, -0.048, 0.055, 0.027, 0.078, 0, 0, 0);
    for (let j = 0; j < 4; j++) {
      const len = [0.089, 0.095, 0.084, 0.068][j],
        u = side * (j - 1.5) * 0.023;
      C5(palm, hv, skin, u, 0, -0.091 - len * 0.4, 0.013, 0.014, len * 0.62, 0, -u * 2.1, 0);
    }
    C5(palm, hv, skin, -side * 0.052, -0.009, -0.062, 0.019, 0.019, 0.049, 0, side * 0.58, 0);
    const drops = Array.from({ length: 9 }, () =>
      C5(root, hv, 0xb5e5ec, 0, 0, 0, 0.006, 0.011, 0.006, 0, 0, 0),
    );
    At(elbow, false);
    At(palm, false);
    return { side, elbow, palm, drops };
  });
  root.traverse((m) => {
    m.castShadow = false;
    m.receiveShadow = false;
  });
  return { root, hands };
}
function drawSwimming() {
  if (swimGates) swimGates.visible = !!swimRun;
  if (swimRun) {
    if (!swimGates) {
      swimGates = ce(Me);
      for (const d of swimDistances)
        for (const side of [-1, 1]) {
          const flag = ce(swimGates, laneX + side * 3, 0, swimShore - d);
          H(flag, 0xff9b17, 0, 0.12, 0, 0.37, 0.43, 0.22, 12);
          H(flag, 0xfff6d6, 0, 0.21, 0, 0.335, 0.09, 0.31, 12);
          H(flag, 0xfff5da, 0, 1.09, 0, 0.027, 1.87);
          S(flag, 0xffc221, side * 0.33, 1.78, 0, 0.66, 0.49, 0.025);
          At(flag, false);
        }
    }
    swimGates.children.forEach((g, i) => {
      g.visible = Math.floor(i / 2) >= swimRun.step;
      g.position.y = 0.07 + wr(g.position.x, g.position.z);
      g.rotation.z = 0.1 * Math.sin(3 * rA + i);
      g.rotation.y = 0.3 * Math.sin(4 * rA + i);
    });
  }
  if (swimRig) swimRig.root.visible = VA && !zA;
  if (!VA || zA) return;
  swimRig ??= makeSwimRig();
  const { root, hands } = swimRig;
  root.position.copy(Kt.position);
  root.rotation.set(-Math.min(0.42, Math.max(-0.14, _A * 0.58)), Ft, 0, "YXZ");
  for (const { side, elbow, palm, drops } of hands) {
    const phase = swimPhase + (side < 0 ? Math.PI : 0),
      reach = 0.5 + 0.5 * Math.cos(phase),
      lift = Math.max(0, -Math.sin(phase));
    const push = kr > 0.05;
    const wrist = palm.position;
    wrist.set(
      side * (push ? 0.33 - 0.19 * reach + 0.055 * Math.sin(phase) : 0.29 + 0.07 * Math.sin(phase)),
      push ? -0.295 + 0.157 * lift - 0.025 * Math.sin(phase) : -0.29 + 0.027 * Math.cos(phase),
      push ? -0.29 - 0.39 * reach : -0.51 + 0.035 * Math.cos(phase),
    );
    palm.rotation.set(
      -0.22 - 0.26 * Math.sin(phase),
      side * (0.14 + 0.26 * Math.sin(phase)),
      side * (0.19 + 0.41 * lift),
      "YXZ",
    );
    const start = new Ie.Vector3(side * 0.34, -0.39, -0.16);
    const axis = wrist.clone().sub(start);
    elbow.position.copy(wrist).addScaledVector(axis, -0.5);
    elbow.scale.y = axis.length() / 0.33;
    elbow.quaternion.setFromUnitVectors(new Ie.Vector3(0, 1, 0), axis.normalize());
    drops.forEach((drop, j) => {
      const t = ((phase + Math.PI * 2 - j * 0.047) % (Math.PI * 2)) / 1.5;
      drop.visible = push && t < 1;
      if (drop.visible) {
        drop.position.set(
          side * (0.15 + t * (0.14 + 0.035 * j)),
          -0.31 + (0.52 + 0.065 * j) * t * (1 - t),
          -0.75 + t * (0.34 + 0.043 * j),
        );
        drop.scale.setScalar((1 - t) * (0.004 + 0.002 * (j % 3)));
      }
    });
  }
}
function paintSwimming({ at, oval, box, path, label }) {
  if (swimRun)
    for (let j = swimRun.step; j < 3; j++) {
      const v = swimShore - swimDistances[j];
      for (const side of [-1, 1]) {
        oval(laneX + side * 3, v, 0.46, 0.46, "#ff9810");
        oval(laneX + side * 3, v, 0.31, 0.31, "#fff8de");
        box(laneX + side * 3.23, v, 0.64, 0.24, "#ffbd25");
      }
      label(laneX, v, j + 1 + "/3", "#126372", 0.45);
    }
  if (!VA) return;
  at(ze, Ve, -Ft, () => {
    oval(0, 0.14, 0.6, 0.57, "#d2fff66c");
    for (const side of [-1, 1]) {
      const a = swimPhase + (side < 0 ? Math.PI : 0),
        u = side * (0.51 + 0.16 * Math.sin(a)),
        v = -0.21 - (kr > 0.05 ? 0.64 : 0.18) * Math.cos(a);
      path(
        [
          [side * 0.27, 0.06],
          [side * 0.46, v * 0.42],
          [u, v],
        ],
        "#bf794f",
        0.155,
      );
      oval(u, v, 0.108, 0.135, "#ffcb96");
      for (let j = 1; j < 5; j++) oval(u + side * 0.053 * j, v + 0.17 * j, 0.054, 0.032, "#efffffd1");
    }
  });
}
