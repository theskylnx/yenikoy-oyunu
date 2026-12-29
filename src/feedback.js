// A small reusable, pointer-transparent sprite layer. Both renderers read
// successful state changes, so cancelled actions never emit rewards.
const farmFeedback = (() => {
  const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)");
  let memo, layer, ctx, burst;
  const colors = {
    melon: "#58ad4c",
    straw: "#ffcc55",
    milk: "#e8fbff",
    heart: "#ef4860",
    pollen: "#ffb122",
    wood: "#c9894d",
    water: "#54bdef",
  };
  function begin(kind, target, height) {
    if (reduced?.matches) return;
    if (!layer) {
      layer = document.createElement("canvas");
      layer.width = 540;
      layer.height = 460;
      layer.setAttribute("aria-hidden", "true");
      layer.style.cssText =
        "position:fixed;pointer-events:none;width:270px;height:230px;inset:0 auto auto 0";
      Ze("view").after(layer);
      ctx = layer.getContext("2d");
      if (!ctx) {
        layer.remove();
        layer = null;
        return;
      }
      ctx.setTransform(2, 0, 0, 2, 270, 306);
      ctx.lineJoin = "round";
    }
    burst = { kind, start: rA, x: target.x, z: target.z, y: It(target.x, target.z) + height, height };
    layer.hidden = false;
  }
  function sprite(kind, i) {
    const color = colors[kind];
    ctx.beginPath();
    ctx.lineWidth = 0.14;
    ctx.strokeStyle = "#56391f9e";
    if (kind === "heart") {
      ctx.moveTo(0, 0.93);
      ctx.bezierCurveTo(-1.97, -0.39, -0.49, -1.46, 0, -0.59);
      ctx.bezierCurveTo(0.49, -1.46, 1.97, -0.39, 0, 0.93);
    } else if (kind === "melon") {
      ctx.arc(0, 0, 0.95, 0, 2 * Math.PI);
    } else if (kind === "pollen") {
      for (let k = 0; k < 6; k++)
        ctx.lineTo(0.91 * Math.cos((k * Math.PI) / 3), 0.91 * Math.sin((k * Math.PI) / 3));
    } else if (kind === "wood") {
      ctx.rect(-0.86, -0.32, 1.72, 0.64);
    } else if (kind === "water" || kind === "milk") {
      ctx.moveTo(0, -1.12);
      ctx.bezierCurveTo(-2, 1.43, 2, 1.43, 0, -1.12);
    } else {
      ctx.ellipse(0, 0, 0.4, 0.94, 0, 0, Math.PI * 2);
    }
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    ctx.stroke();
    if (kind === "melon") {
      ctx.strokeStyle = "#215e37";
      ctx.lineWidth = 0.13;
      for (let j = -1; j <= 1; j++) {
        ctx.beginPath();
        ctx.moveTo(j * 0.16, -0.9);
        ctx.quadraticCurveTo(j * 0.92, 0, j * 0.16, 0.9);
        ctx.stroke();
      }
    }
    ctx.fillStyle = "#ffffffaa";
    ctx.beginPath();
    ctx.ellipse(-0.23, -0.29, 0.09, 0.15, 0.52, 0, 2 * Math.PI);
    ctx.fill();
  }
  function draw() {
    if (!burst) return;
    const { kind, start, x: u, z: v, height, y } = burst;
    const age = (rA - start) / 1.08;
    if (age >= 1 || age < 0 || c0(u, v) > 10 || reduced?.matches) {
      burst = null;
      layer.hidden = true;
      return;
    }
    let px = innerWidth / 2,
      py = innerHeight * 0.55;
    if (flatMode) {
      const yaw = Ft + (bt ? Ti : 0),
        zoom = Math.max(16, Math.min(40, Math.min(innerWidth, innerHeight) / 22)) * (bt ? 0.67 : 1);
      px += ((u - ze) * Math.cos(yaw) - (v - Ve) * Math.sin(yaw)) * zoom;
      py += ((u - ze) * Math.sin(yaw) + (v - Ve) * Math.cos(yaw) - height) * zoom;
    } else {
      Kt.updateMatrixWorld();
      const point = Kt.position.clone().set(u, y, v).project(Kt);
      if (point.z < 1 && point.z >= -1) {
        px += point.x * innerWidth * 0.5;
        py = (1 - point.y) * innerHeight * 0.5;
      }
    }
    // Keep nearby actions visible even when harvesting off the camera edge.
    px = wt(px, innerWidth * 0.19, innerWidth * 0.81);
    py = wt(py, innerHeight * 0.32, innerHeight * 0.74);
    layer.style.transform = "translate(" + (px - 135) + "px," + (py - 153) + "px)";
    ctx.clearRect(-135, -153, 270, 230);
    const float = kind === "heart" || kind === "pollen";
    for (let i = 0; i < 14; i++) {
      const t = (age - (i % 4) * 0.043) / 0.87;
      if (t < 0 || t >= 1) continue;
      const angle = i * 2.39996,
        spread = Math.cos(angle) * (48 + 5 * (i % 11));
      const lift = (float ? 112 : 86 + 6 * (i % 7)) * t;
      ctx.save();
      ctx.translate(
        spread * (1 - Math.exp(-3 * t)) + (float ? Math.sin(7 * t + i) * 9 : 0),
        float ? -lift : -2.5 * lift + 222 * t * t,
      );
      ctx.globalAlpha = wt((1 - t) * 4);
      const scale = (i % 3 === 0 ? 10 : 5) * Math.min(1, 0.25 + t * 8) * (1 - 0.4 * t);
      ctx.scale(scale, scale);
      ctx.rotate(Math.sin(angle) * (float ? 0.38 : kind === "wood" || kind === "straw" ? t * 7 : t * 1.45));
      if (i % 3 === 1) {
        ctx.fillStyle = i % 2 ? "#fff3ae" : "#fffde6";
        ctx.beginPath();
        for (let j = 0; j < 8; j++) {
          const r = j % 2 ? 0.32 : 1.37;
          ctx.lineTo(Math.cos((j * Math.PI) / 4) * r, Math.sin((j * Math.PI) / 4) * r);
        }
        ctx.fill();
      } else sprite(kind);
      ctx.restore();
    }
  }
  return function () {
    if (XA || memo?.farm !== x || memo.season !== x.season) {
      burst = null;
      if (layer) layer.hidden = true;
      memo = XA ? null : { farm: x, season: x.season, animal: [], crop: [] };
      if (XA) return;
    }
    const ready = memo.ready;
    if (ready) {
      if (x.apiary > memo.hive) begin("pollen", { x: -8.3, z: 6.8 }, 1.1);
      if (x.harvest > memo.harvest) begin("straw", { x: ze, z: Ve }, 1);
      if (x.village?.chairs > memo.chairs) begin("wood", { x: ze, z: Ve }, 0.75);
    }
    memo.chairs = x.village?.chairs;
    memo.hive = x.apiary;
    memo.harvest = x.harvest;
    if (!ready || x.picked !== memo.picked || (bt && x.tool === 3)) {
      for (let i = 0; i < os.length; i++) {
        const stamp = x.crop[i] || 0;
        if (ready && stamp !== memo.crop[i] && stamp > x.time && c0(os[i].x, os[i].z) < 4)
          begin(stamp > memo.crop[i] ? "melon" : "water", os[i], 0.58);
        memo.crop[i] = stamp;
      }
      memo.picked = x.picked;
    }
    for (let i = 0; i < x.animal.length; i++) {
      const a = x.animal[i],
        state = (a.feed ? 1 : 0) + (a.brush ? 2 : 0);
      if (ready && state !== memo.animal[i] && a.own)
        begin(!state ? "milk" : state & 2 ? "heart" : "straw", zr[i], 1.47);
      memo.animal[i] = state;
    }
    memo.ready = true;
    draw();
  };
})();
