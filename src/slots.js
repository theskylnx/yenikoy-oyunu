function Vc() {
  Ze("audio").innerHTML = "<i>" + xr(x.sound ? "Volume2" : "VolumeX") + "</i>";
}
function resetSession() {
  swimRun = null;
  swimPhase = 0;
  preferredResident = -1;
  gs();
  aA = HP = yr = zA = vu = H4 = br = ii = 0;
  ze = Ve = Ft = rA = Ti = Zi = kc = Lc = 0;
  L0 = -3.94;
  b0 = -4.05;
  u0 = -2.17;
  ri = 100;
  Sr = 8;
  bt = VA = PA = w0 = false;
  Uc = -1;
  l0 = null;
  Ur.position.set(-549, It(-549, 842) + 0.61, 842);
}
function Kc() {
  const slot = $4(wi);
  resetSession();
  ((XA = !0),
    (Ze("overlay").hidden = !0),
    (Ze("intro").hidden = !1),
    (Ze("ui").hidden = !0),
    (Ze("play").querySelector("strong").textContent =
      slot === false ? "Kayıtlarım" : slot ? "Devam Et" : "Oyuna Başla"),
    (x = { ...JSON.parse(du), ...Uu() }),
    e2(0),
    Vc(),
    $P());
}
function Uu() {
  return { quality: x.quality, weather: x.weather, sound: x.sound };
}
function restorePosition(last) {
  const valid = (px, pz) =>
    Number.isFinite(px) &&
    Number.isFinite(pz) &&
    px >= -3720 &&
    px <= 1940 &&
    pz <= 7300 &&
    pz >= Dt(px) - (px < -3000 ? 670 : 125) &&
    !NP(px, pz);
  if (!last) return;
  if (valid(last.tx, last.tz) && last.tz >= Dt(last.tx) + 1) {
    L0 = last.tx;
    b0 = last.tz;
    if (Number.isFinite(last.tyaw)) u0 = last.tyaw;
  }
  // Older saves may be inside a newly mapped building. Stay in the same
  // neighbourhood and place the player on dry, unobstructed ground.
  if (!valid(last.x, last.z) || (last.driving && NP(last.x, last.z, 1.25))) {
    if (!Number.isFinite(last.x) || !Number.isFinite(last.z) || !NP(last.x, last.z, last.driving ? 1.25 : 0.38)) return;
    let found = false;
    for (let radius = 1; radius <= 45 && !found; radius++) {
      for (let j = 0; j < 32; j++) {
        const angle = j * Math.PI / 16;
        const px = last.x + radius * Math.sin(angle), pz = last.z + radius * Math.cos(angle);
        if (!valid(px, pz) || pz < Dt(px) + 2 || NP(px, pz, 1.5) || X4(px, pz)) continue;
        ze = px;
        Ve = pz;
        found = true;
        break;
      }
    }
    if (!found) return;
  } else {
    ze = last.x;
    Ve = last.z;
  }
  Ft = Number.isFinite(last.yaw) ? last.yaw : 0;
  ri = Number.isFinite(last.energy) ? wt(last.energy, 0, 100) : 100;
  VA = !di(ze, Ve) && Ve < Dt(ze) - 6.4;
  if (last.driving === true && Ve >= Dt(ze) + 1) {
    bt = true;
    L0 = ze;
    b0 = Ve;
    Ft = u0;
  } else if (last.riding === true && !VA) {
    PA = true;
    w0 = last.guide === true;
    Sr = validCount(last.leg, 8, Ei.length - 1);
  }
}
function i2(i, e = !1) {
  if (![1, 2, 3].includes(i)) return false;
  let t = e ? null : $4(i, true);
  if (e) saveBaseline.set(i, null);
  if (t === false) {
    xu();
    return false;
  }
  resetSession();
  xc = !pendingSaves.has(i);
  ((wi = i), (XA = !1), _6());
  ((x = { ...JSON.parse(du), ...t, ...Uu() }),
    villageState(),
    restorePosition(t?.last),
    (_A = Number.isFinite(t?.last?.pitch) ? wt(t.last.pitch, -0.93, 1.13) : PA ? 0.316 : bt ? 0.161 : 0.16),
    e2(x.tool),
    (Ze("ui").hidden = !1),
    (Ze("intro").hidden = !0),
    t0(),
    $P(),
    oA(520),
    Bi(),
    t || !xc || Yt("İlk karpuzunu topla • Sonra Köy hayatı’ndan Emine’yi bul", 4400));
}
function xu() {
  wA(
    "Kayıtlarım",
    [1, 2, 3]
      .map((i) => {
        let e = $4(i);
        if (e === false && inaccessibleSlots.has(i))
          return qt("Çiftlik " + i, "Depolama izni yok. Eski kayıt korunur. Çıkmadan JSON yedeği al.",
            He("temp" + i, "Geçici oyna", "House", "blue"));
        if (e === false)
          return qt("Çiftlik " + i, "Kayıt okunamadı. Veriler korundu.", He("r" + i, "Sil", "", "blue"));
        return qt(
          "Çiftlik " + i,
          e
            ? Mt(e.time / 720) +
                1 +
                ". gün • " +
                Fo(e.money) +
                " ₺" +
                (pendingSaves.has(i)
                  ? " • Yalnızca bu sekmede"
                  : e.stamp
                    ? " • " + new Date(e.stamp).toLocaleDateString("tr-TR")
                    : "")
            : "Boş kayıt",
          He(i, e ? "Devam et" : "Yeni oyun") + (e ? He("r" + i, "Sil", "", "blue") : ""),
        );
      })
      .join("") +
      He("backup", "Kayıt taşı · JSON", "FolderOpen", "blue") +
      "<small>Otomatik kayıt bu cihazdaki tarayıcıda tutulur. Tarayıcı verilerini silmek kayıtları da siler.</small>",
    (i) => {
      if (i.startsWith("temp")) return i2(+i.slice(4), true);
      if (i === "backup") return backupMenu(xu);
      i[0] === "r"
        ? wA(
            "Kaydı sil?",
            "<p>Çiftlik " +
              i[1] +
              " ve tüm ilerlemesi silinecek.</p>" +
              He("cancel", "Vazgeç") +
              He("ok", "Kalıcı olarak sil", "", "blue"),
            (e) => {
              if (e === "ok") {
                try {
                  localStorage.removeItem(Rc(i[1]));
                  pendingSaves.delete(+i[1]);
                  saveBaseline.delete(+i[1]);
                  Kc();
                } catch {
                  Yt("Kayıt silinemedi. Tarayıcı izinlerini kontrol et.");
                }
              }
              xu();
            },
          )
        : i2(+i);
    },
  );
}
Ze("play").onclick = () => i2(wi);
Ze("prefs").onclick = A2;
Ze("files").onclick = xu;
Ze("pin").onclick = Rr;
Ze("audio").onclick = () => {
  ((x.sound = !x.sound), Vc(), oA(), $A());
};
Object.assign(x, saveSettings($4(wi), x));
try {
  Object.assign(x, saveSettings(JSON.parse(localStorage.getItem("yenikoy_settings")), x));
} catch {}
Kc();
requestAnimationFrame(ju);
