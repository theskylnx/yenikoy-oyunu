// File transfers are local, single-slot and deliberately independent of the
// selected renderer. Use readProgress for the same migrations as local saves.
const backupSlots = [1, 2, 3],
  backupLimit = 256 * 1024;
function backupSummary(data) {
  return Math.floor(data.time / 720) + 1 + ". gün • " + Fo(data.money) + " ₺ • " + data.season + ". sezon";
}
function readBackup(text) {
  const file = JSON.parse(text);
  if (file?.game !== "yenikoy-karadeniz-ciftligi" || file.version !== 1) throw Error("format");
  const save = file.save;
  const object = (v) => !!v && typeof v === "object" && !Array.isArray(v);
  // Gameplay data is numeric and boolean only. In particular, never pass a
  // user-supplied label or filename to the HTML-based menu helpers.
  function checkTypes(v, depth) {
    if (depth > 7) throw Error("depth");
    if (v === null || typeof v === "boolean") return;
    if (typeof v === "number" && Number.isFinite(v) && Math.abs(v) <= Number.MAX_SAFE_INTEGER) return;
    if (!v || typeof v !== "object") throw Error("type");
    for (const [key, item] of Object.entries(v)) {
      if (!/^(?:[a-zA-Z][a-zA-Z0-9]*|[0-9]+)$/.test(key) || key === "constructor" || key === "prototype")
        throw Error("key");
      checkTypes(item, depth + 1);
    }
  }
  checkTypes(save, 0);
  if (
    !object(save) ||
    !["crop", "cut", "records", "weights"].every((k) => object(save[k])) ||
    !Array.isArray(save.animal) ||
    save.animal.length !== 4 ||
    !save.animal.every(object) ||
    !Array.isArray(save.chats) ||
    !Array.isArray(save.bonds)
  )
    throw Error("shape");
  const data = readProgress(JSON.stringify(save));
  if (!data) throw Error("save");
  // Reject lossy corrections on import, including missing counters and
  // impossible inventory weights. Export always emits the normalized schema.
  for (const key of Object.keys(JSON.parse(du))) {
    if (JSON.stringify(data[key]) !== JSON.stringify(save[key])) throw Error("value");
  }
  const { last, village } = data;
  if (
    last !== undefined &&
    (!object(last) ||
      !["x", "z", "tx", "tz", "yaw", "tyaw", "pitch"].every((k) => Number.isFinite(last[k])))
  )
    throw Error("position");
  if (village !== undefined) {
    if (!object(village) || validCount(village.stage, -1, 5) < 0) throw Error("village");
    if (
      village.plots !== undefined &&
      (!Array.isArray(village.plots) ||
        village.plots.length !== plots.length ||
        !village.plots.every(
          (p) =>
            object(p) &&
            typeof p.own === "boolean" &&
            Number.isInteger(p.crop) &&
            p.crop >= -1 &&
            p.crop < plotSeeds.length,
        ))
    )
      throw Error("plots");
    if (
      village.garden !== undefined &&
      (!Array.isArray(village.garden?.beds) ||
        village.garden.beds.length !== 3 ||
        !village.garden.beds.every(
          (b) => b === null || (object(b) && validCount(b.crop, -1, 2) >= 0 && validTime(b.ready) > 0),
        ))
    )
      throw Error("garden");
  }
  return data;
}
function downloadBackup(slot) {
  const save = $4(slot);
  if (!save) throw Error("slot");
  const text = JSON.stringify({ game: "yenikoy-karadeniz-ciftligi", version: 1, save });
  if (text.length > backupLimit) throw Error("size");
  readBackup(text);
  if (window.YenikoyAndroid?.save) return window.YenikoyAndroid.save(text);
  const url = URL.createObjectURL(new Blob([text], { type: "application/json" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "Yenikoy-" + slot + "-" + Date.now() + ".json";
  document.body.append(link);
  try {
    link.click();
  } finally {
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }
}
function backupMenu(back = xu, note = "") {
  if (!XA) $A();
  function retry(message = "") {
    backupMenu(back, message);
  }
  wA(
    "Kayıt taşı",
    (note ? '<div class="v-note" role="status">' + note + "</div>" : "") +
      "<p>Bir çiftliği JSON dosyası olarak indir. Dosyayı başka bir tarayıcıda veya masaüstü sürümünde açabilirsin.</p>" +
      backupSlots
        .map((i) => {
          const data = $4(i);
          return qt(
            "Çiftlik " + i + (pendingSaves.has(i) ? " · Yalnızca bu oturumda" : ""),
            data ? backupSummary(data) : data === false ? "Okunamıyor • Korundu" : "Boş kayıt",
            He("export" + i, "İndir", "", "blue", !data),
          );
        })
        .join("") +
      '<input id="backupFile" type="file" accept=".json,application/json" style="display:none">' +
      He("import", "JSON dosyası seç", "FolderOpen") +
      "<small>Yalnızca boş bir yuvaya yüklenir. Mevcut çiftliklerin korunur.</small>" +
      He("back", "Geri", "", "blue"),
    (key) => {
      if (key === "back") return back();
      if (key === "import") {
        input.value = "";
        input.click();
        return;
      }
      try {
        downloadBackup(+key.slice(6));
      } catch {
        retry("Bu kayıt dışa aktarılamadı. Mevcut veriler korundu.");
      }
    },
  );
  const input = Ze("backupFile");
  if (!input) return;
  input.onchange = async () => {
    const file = input.files[0];
    if (!file) return;
    if (file.size > backupLimit) return retry("Dosya 256 KB sınırını aşıyor.");
    let data;
    try {
      data = readBackup(await file.text());
    } catch {
      if (input.isConnected) retry("Dosya geçersiz veya bu sürümle uyumsuz. Kayıtlara dokunulmadı.");
      return;
    }
    if (!input.isConnected || Ze("overlay").hidden) return;
    const empty = backupSlots.filter((i) => (XA || i !== wi) && $4(i) === null);
    if (!empty.length) return retry("Boş yuva yok. Mevcut kayıtların üzerine yazılmadı.");
    wA(
      "Boş yuva seç",
      qt("Dosyadaki çiftlik", backupSummary(data)) +
        empty.map((i) => He("slot" + i, "Çiftlik " + i + " · Boş", "House")).join("") +
        He("cancel", "Vazgeç", "", "blue"),
      (key) => {
        const slot = +key.slice(4);
        if (!empty.includes(slot)) return retry();
        wA(
          "Çiftliği geri yükle?",
          qt("Çiftlik " + slot, backupSummary(data)) +
            "<p>Dosyadaki ilerleme boş yuvaya kaydedilecek ve oyun bu çiftlikte açılacak.</p>" +
            He("cancel", "Vazgeç", "", "blue") +
            He("confirm", "Yükle ve oyna", "FolderOpen"),
          (answer) => {
            if (answer !== "confirm") return retry();
            try {
              // Recheck the actual store at confirmation, including unreadable slots.
              if (pendingSaves.has(slot) || localStorage.getItem(Rc(slot)) !== null || (!XA && wi === slot))
                return retry("Bu yuva artık boş değil. Mevcut kayıt korundu.");
              localStorage.setItem(Rc(slot), JSON.stringify(data));
            } catch {
              return retry("Cihaza kaydedilemedi. Depolama iznini ve boş alanı kontrol et.");
            }
            i2(slot);
            Yt("Çiftlik " + slot + " geri yüklendi.");
          },
        );
      },
    );
  };
}
