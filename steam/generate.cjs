"use strict";

// Local-only SteamPipe file generator. Never invokes SteamCMD.
const fs = require("node:fs");
const path = require("node:path");
const { parseArgs } = require("node:util");

const packageRoot = path.join(__dirname, "..", "release");
const synthetic = { app: "999999901", win: "999999902", linux: "999999903" };
const platforms = [
  ["win", "win32-x64", "Yenikoy.exe"],
  ["linux", "linux-x64", "Yenikoy"],
];

function options(args) {
  const { values, tokens } = parseArgs({
    args,
    options: {
      "app-id": { type: "string" },
      "windows-depot": { type: "string" },
      "linux-depot": { type: "string" },
      "dry-run": { type: "boolean" },
      "prepare-upload": { type: "boolean" },
    },
    tokens: true,
  });
  if (new Set(tokens.map((token) => token.name)).size !== tokens.length)
    throw Error("Her seçeneği yalnızca bir kez verin.");
  if (values["dry-run"]) {
    if (args.length !== 1)
      throw Error("--dry-run tek başına kullanılır. Bu adım yalnızca örnek değerleri gösterir.");
    return { ids: synthetic, mode: "dry" };
  }
  const ids = { app: values["app-id"], win: values["windows-depot"], linux: values["linux-depot"] };
  for (const [name, value] of Object.entries(ids)) {
    if (!/^[1-9][0-9]{0,9}$/.test(value) || Number(value) >= 4294967295) {
      throw Error(name + " için Steamworks panelindeki pozitif sayısal kimlik gerekli.");
    }
    if (Object.values(synthetic).includes(value) || value === "480")
      throw Error("Örnek kimlikler gerçek paketler için kullanılamaz.");
  }
  if (ids.win === ids.linux) throw Error("Windows ve Linux depoları farklı olmalı.");
  return { ids, mode: values["prepare-upload"] ? "upload" : "preview" };
}

function validatePackages() {
  for (const [, dir, binary] of platforms) {
    const folder = path.join(packageRoot, dir);
    for (const file of [binary, "resources.pak"]) {
      const location = path.join(folder, file);
      if (!fs.existsSync(location) || !fs.statSync(location).isFile() || !fs.statSync(location).size)
        throw Error("Paket dosyası eksik veya boş — " + location);
    }
    const resources = path.join(folder, "resources");
    if (
      !["app.asar", "app/package.json"].some((f) => {
        const location = path.join(resources, f);
        return fs.existsSync(location) && fs.statSync(location).isFile() && fs.statSync(location).size > 0;
      })
    )
      throw Error("Electron uygulama içeriği bulunamadı — " + resources);
    for (const entry of fs.readdirSync(folder, { recursive: true, withFileTypes: true })) {
      if (
        entry.isSymbolicLink() ||
        /^(?:\.git|\.env(?:\..*)?|\.npmrc|steam_appid\.txt|ssfn\d+|.*\.(?:pem|pfx|key|vdf))$/i.test(
          entry.name,
        )
      )
        throw Error("Dağıtım içeriğini kontrol edin — " + entry.name);
    }
  }
}

function scripts({ ids, mode }) {
  const docs = {};
  const depots = [];
  for (const [platform, folder] of platforms) {
    const id = ids[platform];
    const filename = "depot_" + id + ".vdf";
    depots.push('    "' + id + '" "' + filename + '"');
    docs[filename] =
      [
        '"DepotBuild"',
        "{",
        '  "DepotID" "' + id + '"',
        '  "FileMapping"',
        "  {",
        '    "LocalPath" "' + folder + '/*"',
        '    "DepotPath" "."',
        '    "Recursive" "1"',
        "  }",
        '  "FileExclusion" "*.pdb"',
        '  "FileExclusion" "*.log"',
        "}",
      ].join("\n") + "\n";
  }
  const name = "app_" + ids.app + ".vdf";
  docs[name] =
    [
      '"AppBuild"',
      "{",
      '  "AppID" "' + ids.app + '"',
      '  "Desc" "Yenikoy desktop x64"',
      '  "Preview" "' + (mode === "upload" ? "0" : "1") + '"',
      '  "ContentRoot" "../../../release"',
      '  "BuildOutput" "output"',
      '  "Depots"',
      "  {",
      ...depots,
      "  }",
      "}",
    ].join("\n") + "\n";
  return docs;
}
function main(args) {
  const config = options(args);
  const docs = scripts(config);
  if (config.mode === "dry") {
    console.log("Örnek kimlikler • bellekte üretildi • paketlere veya Steam’e erişilmedi");
    for (const [file, text] of Object.entries(docs)) console.log(file + "\n" + text);
    return;
  }
  validatePackages();
  const dir = path.join(__dirname, "generated", config.mode);
  fs.mkdirSync(path.join(dir, "output"), { recursive: true });
  for (const [file, text] of Object.entries(docs)) fs.writeFileSync(path.join(dir, file), text, "utf8");
  console.log(
    "Yerel VDF oluşturuldu, yükleme yapılmadı.",
    path.join(dir, "app_" + config.ids.app + ".vdf"),
  );
}
if (require.main === module) {
  try {
    main(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
module.exports = { options, scripts };
