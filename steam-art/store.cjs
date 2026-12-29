const {
  times,
  group: g,
  circle: o,
  rect: b,
  pathD: d,
  gull,
  melon,
  assets,
  exportSet,
} = require("./render.cjs");
const dark = "#143f44",
  gold = "#ffcb59",
  white = "#fff8d9",
  green = "#235f47",
  red = "#be4430";
const title =
  '<g text-anchor="middle" font-family="Georgia" font-size="179" font-weight="bold" stroke-linejoin="round" letter-spacing="-3">' +
  [
    [19, dark, 26],
    [9, "#226762", 21],
    [0, dark, 17],
    [0, "url(#gold)", 0],
  ]
    .map(
      ([y, c, w]) =>
        '<text y="' + y + '" fill="' + c + '" stroke="' + c + '" stroke-width="' + w + '">YENİKÖY</text>',
    )
    .join("") +
  "</g>" +
  d("M-379 67L-305 60V123L-383 130L-353 98Z M379 67L305 60V123L383 130L353 98Z", "#962e21", dark, 6) +
  b(-317, 42, 634, 74, dark, 15) +
  b(-310, 48, 620, 61, "#bb3d24", 10) +
  '<text text-anchor="middle" fill="#fff8ce" y="94" font-family="Arial" font-size="40" font-weight="900" letter-spacing="3.2">KARADENİZ ÇİFTLİĞİ</text>' +
  o(-291, 79, 5, gold) +
  o(291, 79, 5, gold);
const cloud =
  d(
    "M-140 0Q-135 -21 -96 -16Q-81 -53 -40 -38 C-8 -112 84 -91 85 -29Q119 -38 133 -12Q167 -12 172 0Z",
    "#fff7d8",
  ) + d("M-70 0Q-41 -30 0 -16Q28 -50 68 -26L119 0Z", "#ffe8b5");
const house =
  b(-25, -39, 51, 39, "#fff2bf") +
  b(8, -39, 18, 39, "#d58e63") +
  b(-17, -30, 5, 8, dark) +
  b(-5, -30, 5, 8, dark) +
  b(14, -29, 6, 8, dark) +
  b(-16, -15, 12, 15, "#874734") +
  b(0, -14, 6, 9, "#629baa") +
  d("M-30 -36 L-17 -55 H15 L31 -36Z", "#e76332") +
  d("M-30 -36L-17 -55L-3 -36Z", "#aa3923") +
  b(-31, -38, 62, 5, "#793825") +
  b(7, -60, 5, 10, red);
const pine =
  d("M0 0 Q-21 -6 0 -81 Q22 -9 0 0Z", "#145046") + d("M0 -5Q-11 -24 0 -81Q1 -26 6 -13Z", "#49824a");
const mosque =
  b(-42, -55, 84, 55, "#f9e2ad") +
  b(9, -55, 33, 55, "#cb9577") +
  d("M-46 -54 A46 43 0 0 1 46 -54Z", "#3e7784") +
  d("M-38 -54Q-30 -100 2 -97Q-19 -89 -17 -54Z", "#7eacb0") +
  b(-48, -55, 96, 6, dark) +
  b(-2, -113, 4, 17, "#bd7530") +
  o(0, -112, 4, gold) +
  times(5, (i) => b(-35 + i * 15, -40, 8, 18, dark, 4)) +
  b(-8, -18, 16, 21, dark, 7) +
  b(47, -133, 12, 134, "#fff9dc") +
  b(54, -133, 5, 134, "#d79b6f") +
  d("M39 -108H67L59 -95H47Z", "#9d684d") +
  b(39, -116, 28, 9, dark) +
  d("M44 -132L53 -177L62 -132Z", "#225a66") +
  o(53, -176, 2, gold);
const lighthouse =
  d("M-24 0L-13 -108H13L24 0Z", white) +
  d("M-20 -34L-18 -58H18L20 -34Z M-16 -78L-13 -102H13L16 -78Z", red) +
  d("M6 -108H13L24 0H10Z", "#41263240") +
  b(-6, -20, 12, 20, dark, 5) +
  b(-20, -110, 40, 6, dark) +
  b(-13, -134, 26, 24, dark) +
  b(-9, -131, 18, 17, gold) +
  b(-2, -131, 4, 17, dark) +
  d("M-19 -134L0 -150L19 -134Z", red) +
  b(-1, -161, 2, 14, dark);
const boat =
  d("M-33 0H34L20 12H-20Z", dark) +
  d("M-4 -63V-4H-34Z", "#fff7d8") +
  d("M0 -51L25 -4H0Z", "#f67a49") +
  b(-5, -65, 3, 65, dark);
const wheat =
  d("M0 0Q12 -50 0 -140", "none", "#dfa135", 3) +
  times(7, (i) =>
    g(4, -53 - i * 11, 1, d("M0 0Q2 -21 22 -24Q15 -1 0 0", i % 2 ? gold : "#fff097"), i % 2 ? 0 : -88),
  );
function landscape(ratio, hero = false) {
  let seed = 4262;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const W = 1000 * ratio,
    mid = W / 2,
    scale = hero ? 0.87 : Math.min(1, W / 1180),
    Y = hero ? 565 : 685;
  let a =
    b(0, 0, W, 1000, "url(#sky)") +
    o(mid + W * 0.275, Y - 218, 168 * scale, "#ffe5a3") +
    o(mid + W * 0.275, Y - 218, 143 * scale, "#fff7c4");
  for (let side of [-1, 1])
    a +=
      g(mid + W * 0.406 * side, Y - 306, scale * 1.25, cloud) +
      g(mid + W * 0.32 * side, Y - 224, scale * 0.76, cloud) +
      g(mid + W * (ratio < 1 ? 0.427 : 0.378) * side, Y - 464, 1.2 * scale, gull, -19 * side) +
      g(mid + W * (ratio < 1 ? 0.453 : 0.402) * side, Y - 511, 0.91 * scale, gull, 8 * side);
  a += g(
    0,
    Y,
    1,
    d("M0 0V-160 Q" + W * 0.22 + " -238 " + mid + " -127 T" + W + " -135 V0Z", "#68a39a") +
      d("M0 0V-179 Q" + W * 0.21 + " -147 " + mid + " -82 T" + W + " -190 V0Z", "#427f76") +
      b(0, 0, W, 440, "#117d91") +
      b(0, 0, W, 39, "#45bfbd"),
  );
  for (let i = 0; i < W / 8; i++)
    a += b(
      W * rnd(),
      Y + 6 + rnd() * 285,
      rnd() * 65 + 5,
      rnd() * 5 + 1,
      i % 6 ? "#8cdcd38a" : "#fff0b4",
      3,
    );
  const mx = hero ? mid - 136 : W * 0.218,
    lx = hero ? mid + 176 : W * 0.788;
  a += g(
    0,
    Y,
    1,
    d(
      "M0 -165L" +
        mx +
        " -99 Q" +
        (mx + 95 * scale) +
        " -36 " +
        (mx + 230 * scale) +
        " -9L" +
        (mx + 263 * scale) +
        " 9H0Z",
      "#5f943e",
    ),
  );
  for (let i = 0; i < mx / 19; i++) {
    const u = rnd() * mx;
    a += g(u, Y - 75 - 55 * (1 - u / mx), scale * (0.66 + rnd()), i % 2 ? pine : house);
  }
  a += g(mx, Y - 48 * scale, 1.45 * scale, mosque);
  for (let i = 0; i < 15; i++)
    a += g(
      mx + (i * 24 - 198) * scale,
      Y + scale * (-27 + rnd() * 24),
      scale * (0.56 + rnd() * 0.51),
      i % 3 ? house : pine,
    );
  a +=
    g(lx, Y - 23, 1.31 * scale, lighthouse) +
    g(lx + 72 * scale, Y - 22, 0.84 * scale, house) +
    g(lx + 124 * scale, Y - 22, scale, pine);
  a += g(
    0,
    Y,
    1,
    d(
      "M" + (lx - 104 * scale) + " 9Q" + lx + " -56 " + (lx + 102 * scale) + " -27L" + W + " -122V18Z",
      "#45844e",
    ) +
      d(
        "M" +
          (lx - 135 * scale) +
          " 14L" +
          (lx - 67 * scale) +
          " -6L" +
          (lx + 145 * scale) +
          " 7L" +
          W +
          " -53V26Z",
        "#285e4b",
      ),
  );
  a +=
    g(mid + W * (hero ? 0.019 : 0.084), Y + 58, 0.94 * scale, boat) +
    g(mid - W * 0.006, Y - 135, 1.1 * scale, gull, 8) +
    g(mid + W * 0.032, Y - 173, 0.88 * scale, gull, -12);
  a += d(
    "M0 712Q" + W * 0.17 + " 732 " + W * 0.57 + " 923Q" + W * 0.84 + " 715 " + W + " 725V1000H0Z",
    "#93af3e",
  );
  a += d(
    "M0 778Q" + W * 0.24 + " 803 " + W * 0.43 + " 964Q" + W * 0.8 + " 738 " + W + " 787V1000H0Z",
    "#4e812e",
  );
  a += d("M0 840 Q" + mid + " 1065 " + W + " 844V1000H0Z", "#1d5a43");
  for (let i = 0; i < W / 24; i++)
    a += g(i * 24, 1011, scale * (0.62 + rnd() * 0.63), wheat, rnd() * 52 - 26);
  a += g(W * 0.774, ratio < 1 ? 845 : 812, 1.48 * scale, melon, -11);
  if (!hero) {
    const size = Math.min(ratio > 2 ? 1.28 : 0.98, (W * 0.805) / 940);
    const yy = ratio > 2 ? 274 : ratio > 1 ? 247 : 240;
    a += g(mid, yy, size, title);
  }
  return a;
}
const landscapeAsset = (name, w, h, hero = false) => [
  name + ".png",
  w,
  h,
  landscape(w / h, hero),
  (w / h) * 1000,
  1000,
];
exportSet([
  ...assets,
  landscapeAsset("header", 920, 430),
  landscapeAsset("small", 462, 174),
  landscapeAsset("main", 1232, 706),
  landscapeAsset("vertical", 748, 896),
  landscapeAsset("library-capsule", 600, 900),
  landscapeAsset("library-header", 920, 430),
  landscapeAsset("library-hero", 3840, 1240, true),
  ["library-logo.png", 1280, 470, g(490, 211, 1, title), 980, 360],
]);
