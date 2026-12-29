const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const read = (file) => fs.readFileSync(path.join(__dirname, file), "utf8").replaceAll("\r", "");
const page = read("dist/index.html");
function replaceSection(html, start, end, body) {
  const a = html.indexOf(start),
    b = html.indexOf(end, a + start.length);
  if (a < 0 || b < 0) throw Error("Eksik bölüm " + start);
  return html.slice(0, a + start.length) + "\n" + body.trimEnd() + "\n" + html.slice(b);
}
const parts = [
  "state",
  "canvas",
  "render",
  "village",
  "routes",
  "routine",
  "streets",
  "scenery",
  "houses",
  "centre",
  "market",
  "beach-detail",
  "verge",
  "bus",
  "map",
  "farm",
  "control",
  "slots",
  "sea",
];
const code = parts.map((p) => "// src/" + p + ".js\n" + read("src/" + p + ".js")).join("\n");
const engine = replaceSection(
  page,
  "/* engine:start */",
  "/* engine:end */",
  ["locations", "world", "centre-data", "mosque", "renderer-start"]
    .map((p) => read("src/" + p + ".js"))
    .join("\n"),
);
const ground = replaceSection(engine, "/* terrain:start */", "/* terrain:end */", read("src/terrain.js"));
const built = replaceSection(
  replaceSection(ground, "/* village:css */", "/* /village:css */", read("src/village.css")),
  "/* game:start */",
  "/* game:end */",
  code,
);
new vm.Script(built.slice(built.lastIndexOf("<script>") + 8, built.lastIndexOf("</script>")));
fs.writeFileSync(path.join(__dirname, "dist/index.html"), built);
