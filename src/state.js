var aA = 0,
  HP = 0,
  q4 = 0,
  x = {
    caught: 0,
    allCaught: 0,
    fish: 0,
    fishValue: 0,
    records: {},
    batches: 0,
    route: 0,
    cleaned: 0,
    clean: 0,
    pedals: 0,
    honey: 0,
    apiary: 0,
    season: 1,
    finale: 0,
    money: 1250,
    time: 0,
    mel: 0,
    best: 0,
    grain: 6,
    milk: 0,
    cream: 0,
    skill: 0,
    tool: 0,
    animal: [0, 1, 2, 3].map((i, e) => ({
      own: e < 2,
      feed: !1,
      brush: !1,
      ready: 0,
      love: 0,
    })),
    crop: {},
    cut: {},
    picked: 0,
    milked: 0,
    score: 0,
    harvest: 0,
    fair: 0,
    task: 0,
    festivalGoal: 5,
    weights: {},
    bonds: [0, 0],
    chats: [0, 0],
    shared: -1,
    weather: 0,
    sound: !0,
    quality: !window.matchMedia?.("(pointer:coarse)").matches,
  },
  PA = !1,
  br = 0,
  ii = 0,
  w0 = !1,
  Sr = 1,
  l0 = null,
  Uc = -1,
  yr = 0,
  J4 = 0,
  XA = !0,
  wi = 1,
  xc = !0,
  du = JSON.stringify(x),
  Rc = (i) => "yenikoy_save_" + i;

const pendingSaves = new Map();
// The last value actually opened or written by this session. A second tab
// or a previously inaccessible slot may have a newer farm.
const saveBaseline = new Map(), inaccessibleSlots = new Set();
function persistFarm(slot) {
  const raw = pendingSaves.get(slot);
  if (!raw) return true;
  try {
    const current = localStorage.getItem(Rc(slot));
    if (current !== (saveBaseline.get(slot) ?? null) && current !== raw) return false;
    localStorage.setItem(Rc(slot), raw);
    saveBaseline.set(slot, raw);
    pendingSaves.delete(slot);
    inaccessibleSlots.delete(slot);
    return true;
  } catch {
    return false;
  }
}
function flushFarms() {
  for (const slot of pendingSaves.keys()) persistFarm(slot);
  xc = !pendingSaves.has(wi);
  return pendingSaves.size === 0;
}
function validCount(n, fallback = 0, max = Number.MAX_SAFE_INTEGER) {
  return Number.isSafeInteger(n) && n >= 0 && n <= max ? n : fallback;
}
function validTime(n) {
  return Number.isFinite(n) && n >= 0 && n <= Number.MAX_SAFE_INTEGER ? n : 0;
}
function saveSettings(data, defaults) {
  return {
    quality: typeof data?.quality === "boolean" ? data.quality : defaults.quality,
    sound: typeof data?.sound === "boolean" ? data.sound : defaults.sound,
    weather: validCount(data?.weather, defaults.weather, 3),
  };
}
function readProgress(raw) {
  const saved = JSON.parse(raw);
  if (!saved || typeof saved !== "object" || Array.isArray(saved)) return false;
  const data = JSON.parse(du);
  const progress = Object.keys(data).some((key) =>
    key !== "weather" && typeof data[key] === "number" &&
    Number.isFinite(saved[key]) && saved[key] >= 0 && saved[key] <= Number.MAX_SAFE_INTEGER);
  if (!progress) return false;
  for (const key in data) {
    if (typeof data[key] === "number") data[key] = validCount(saved[key], data[key]);
  }
  for (const key of ["time", "apiary", "pedals"]) data[key] = validTime(saved[key]);
  data.season ||= 1;
  data.task = saved.season ? validCount(saved.task, 0, XP.length) : 0;
  data.finale = Number(data.task === XP.length);
  data.route = validCount(saved.route, 0, is.length);
  data.skill = validCount(saved.skill, 0, 4);
  data.tool = validCount(saved.tool, 0, 3);
  data.cleaned &= 31;
  data.clean = data.cleaned.toString(2).replaceAll("0", "").length;
  data.allCaught = Math.max(validCount(saved.allCaught), data.caught);
  for (const key of ["chats", "bonds"]) {
    data[key] = data[key].map((_, i) => validCount(saved[key]?.[i]));
  }
  data.animal.forEach((animal, i) => {
    const old = saved.animal?.[i];
    for (const prop of ["own", "feed", "brush"]) {
      if (typeof old?.[prop] === "boolean") animal[prop] = old[prop];
    }
    animal.ready = validTime(old?.ready);
    animal.love = validCount(old?.love, 0, 5);
  });
  for (const [key, count] of [
    ["crop", os.length],
    ["cut", b4.length],
    ["records", 8],
  ]) {
    for (let i = 0; i < count; i++) {
      const value = validTime(saved[key]?.[i]);
      if (value) data[key][i] = value;
    }
  }
  // Recover inventory even when the weight breakdown is missing.
  let remaining = data.mel;
  for (const [kg, count] of Object.entries(saved.weights || {})) {
    if (!remaining) break;
    if (!/^[1-9]\d{0,2}$/.test(kg) || !validCount(count)) continue;
    data.weights[kg] = Math.min(remaining, count);
    remaining -= data.weights[kg];
  }
  if (remaining) {
    const weight = validCount(data.best, 0, 999) || 67;
    data.weights[weight] = (data.weights[weight] || 0) + remaining;
  }
  data.best = Math.max(0, ...Object.keys(data.weights));
  data.stamp = validCount(saved.stamp, 0, 8640000000000000);
  data.last = saved.last;
  data.village = saved.village;
  return Object.assign(data, saveSettings(saved, data));
}
// null means unused. false means unreadable and must never trigger a new autosave.
function $4(i, opening = false) {
  let raw = pendingSaves.get(i);
  if (!raw) {
    try {
      raw = localStorage.getItem(Rc(i));
      inaccessibleSlots.delete(i);
      if (opening) saveBaseline.set(i, raw);
    } catch {
      inaccessibleSlots.add(i);
      if (opening) saveBaseline.set(i, null);
      return false;
    }
  }
  if (raw === null) return null;
  try {
    return readProgress(raw);
  } catch {
    return false;
  }
}
try {
  wi = validCount(+localStorage.getItem("yenikoy_slot"), 1, 3) || 1;
} catch {}
function $A() {
  if (zA) return;
  try {
    if (!XA) {
      const last = {
        x: busRide?.origin.arriveX ?? ze,
        z: busRide?.origin.arriveZ ?? Ve,
        yaw: busRide?.origin.yaw ?? Ft,
        pitch: busRide ? 0.14 : _A,
        tx: L0,
        tz: b0,
        tyaw: u0,
        driving: bt,
        riding: PA,
        energy: ri,
        guide: w0,
        leg: Sr,
      };
      const raw = JSON.stringify({ ...x, last, stamp: Date.now() });
      pendingSaves.set(wi, raw);
      if (!persistFarm(wi)) {
        if (xc) Yt("Kayıt yalnızca bu oturumda. Ayarlardan JSON yedeği al.", 5000);
        xc = false;
        return;
      }
      xc = true;
      localStorage.setItem("yenikoy_slot", wi);
    }
    localStorage.setItem("yenikoy_settings", JSON.stringify(Uu()));
  } catch {
    if (XA || !pendingSaves.has(wi)) return;
    if (xc) Yt("Kayıt bu sekmede tutuluyor. Tarayıcıya kaydedilemedi.");
    xc = false;
  }
}
var ze = 0,
  Ve = 0,
  Ft = 0,
  _A = 0.252,
  rA = 0,
  bt = !1,
  VA = !1,
  ri = 100,
  zA = 0,
  H4 = 0,
  vu = 0,
  L0 = -3.94,
  b0 = -4.05,
  u0 = -2.17,
  Ti = 0,
  Zi = 0;
