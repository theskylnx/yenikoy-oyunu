const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright-core");
const root = __dirname;
const pathD = (d, c, stroke = "none", w = 0) =>
  '<path d="' +
  d +
  '" fill="' +
  c +
  '" stroke="' +
  stroke +
  '" stroke-width="' +
  w +
  '" stroke-linejoin="round" stroke-linecap="round"/>';
const circle = (x, y, r, c) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '"/>';
const rect = (x, y, w, h, c, r = 0) =>
  '<rect x="' +
  x +
  '" y="' +
  y +
  '" width="' +
  w +
  '" height="' +
  h +
  '" rx="' +
  r +
  '" fill="' +
  c +
  '"/>';
const group = (x, y, s, content, r = 0) =>
  '<g transform="translate(' + x + " " + y + ") rotate(" + r + ") scale(" + s + ')">' + content + "</g>";
const times = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
const defs =
  '<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#0888b2"/><stop offset=".72" stop-color="#80dce4"/><stop offset="1" stop-color="#ffdf9c"/></linearGradient><linearGradient id="red" x2="0" y2="1"><stop stop-color="#ff6750"/><stop offset="1" stop-color="#e02f44"/></linearGradient><linearGradient id="gold" x2="0" y2="1"><stop stop-color="#fffce2"/><stop offset="1" stop-color="#ffdc7b"/></linearGradient></defs>';
const gull = pathD("M-15 1Q-7 -4 0 3Q6 -5 16 -3", "none", "#fffbe4", 3);
const melon =
  pathD("M-107 0 H107 A107 107 0 0 1 -107 0", "#105940", "#fff8d6", 6) +
  pathD("M-101 0 H101 A101 101 0 0 1 -101 0", "#6eba39") +
  pathD("M-91 0 H91 A91 91 0 0 1 -91 0", "#fff8bd") +
  pathD("M-82 0 H82 A82 82 0 0 1 -82 0", "url(#red)") +
  times(5, (i) => group(0, 0, 1, pathD("M0 42 Q-12 59 0 59 Q12 59 0 42", "#382f31"), (i - 2) * 33)) +
  pathD("M-62 11 H-12", "none", "#ffb08a", 6) +
  circle(1, 11, 3, "#ffb08a");
const icon =
  rect(0, 0, 256, 256, "url(#sky)", 54) +
  circle(163, 86, 56, "#ffdb79") +
  circle(163, 86, 47, "#fff8c3") +
  pathD("M0 140 Q52 74 155 146 Q199 84 256 85 V165 H0Z", "#197967") +
  pathD("M0 107 Q71 85 222 169 H0Z", "#85bc42") +
  group(62, 61, 1.24, gull) +
  group(102, 41, 0.7, gull) +
  group(123, 114, 1, melon, -14);
async function exportSet(items) {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  try {
    const p = await browser.newPage();
    for (const [name, w, h, art, vw = w, vh = h] of items) {
      const svg =
        '<svg xmlns="http://www.w3.org/2000/svg" width="' +
        w +
        '" height="' +
        h +
        '" viewBox="0 0 ' +
        vw +
        " " +
        vh +
        '">' +
        defs +
        art +
        "</svg>";
      const result = await p.evaluate(
        async ({ svg, w, h, name }) => {
          const image = new Image();
          image.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
          await image.decode();
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const c = canvas.getContext("2d");
          c.drawImage(image, 0, 0);
          return canvas.toDataURL(name.endsWith("jpg") ? "image/jpeg" : "image/png", 0.99).split(",")[1];
        },
        { svg, w, h, name },
      );
      fs.writeFileSync(path.join(root, name), Buffer.from(result, "base64"));
      console.log(name, w, h);
    }
  } finally {
    await browser.close();
  }
}
const assets = [
  ["icon.png", 256, 256, icon],
  ["app-icon.jpg", 184, 184, rect(0, 0, 256, 256, "url(#sky)") + icon, 256, 256],
];
module.exports = { times, group, circle, rect, pathD, gull, melon, assets, exportSet };
if (require.main === module) exportSet(assets);
