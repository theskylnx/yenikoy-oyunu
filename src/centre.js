const centreFronts = [];
for (const [key, record] of Object.entries(centreBuildings)) {
  if (record.edge == null) continue;
  const ring = xv[+key][1].slice(0, -1),
    [a, b] = ring[record.edge],
    [c, d] = ring[(record.edge + 1) % ring.length];
  const [u, v] = [0, 1].map((k) => ring.reduce((sum, p) => sum + p[k], 0) / ring.length);
  const x = (a + c) / 2,
    z = (b + d) / 2;
  let yaw = Math.atan2(b - d, c - a);
  if (Math.sin(yaw) * (x - u) + Math.cos(yaw) * (z - v) < 0) yaw += Math.PI;
  centreFronts.push({
    ...record,
    x,
    z,
    yaw,
    base: facadeBase(+key, u, v),
    width: Math.hypot(a - c, b - d),
  });
}
const centreViews = [
  ["ŞOK Market", -189.3, 723.8, -183.45, 714.8, 2.6],
  ["Dükkânlar", -161, 712, -170, 707, 3.4],
  ["Cami avlusu", -126.5, 673.2, -133.5, 674.6, 4.1],
  ["Karaağaç Cd.", -129.1, 668.9, -120, 677, 4.1],
  ["Okul bahçesi", -251, 585, -245.8, 568.95, 4],
  ["Ece Sokak", -152.4, 698.03, -164.35, 703.65, 3.3],
  ["Özgürlük Cd.", -143.34, 691.36, -154.15, 686.15, 4.5],
  ["Atatürk Cd.", -140.96, 738.4, -147.2, 734.9, 3.39],
  ["Yeniköy Cd.", -89.5, 736.4, -92, 728, 3.6],
  ["Selvi Sk.", -257.63, -236.56, -275.4, -222.9, 4],
  ["Sahil Büfe", -246, -239, -250.1, -246.6, 2.05],
];
function seeCentre(i) {
  if (zA || (XA && i2(wi) === false)) return;
  const [title, px, pz, tx, tz, height] = centreViews[i];
  if (NP(px, pz, 0.5)) return Yt("Görüş noktası kapalı.");
  gs();
  aA = ii = br = Ti = Zi = 0;
  PA = w0 = VA = bt = false;
  ri = 100;
  preferredResident = -1;
  if (Math.hypot(px - L0, pz - b0) < 2.5) {
    L0 = -3.94;
    b0 = -4.05;
    u0 = -2.17;
  }
  ze = px;
  Ve = pz;
  Ft = Math.atan2(px - tx, pz - tz);
  _A = flatMode ? 0 : Math.atan2(It(px, pz) + 1.65 - It(tx, tz) - height, Math.hypot(px - tx, pz - tz));
  t0();
  oA();
  Yt(title);
}
// Street-facing finishes only. Approximate dimensions from the May 2024
// panoramas at Özgürlük Cd. 19, Ece Sokak and the junction by the mosque.
function centreGlazing(g, x, y, w, h, panes, dark = false, depth = 0.23) {
  const frame = dark ? 0x555451 : 0xeee9db;
  S(g, frame, x, y, depth, w, h, 0.075);
  const span = (w - 0.09) / panes;
  for (let k = 0; k < panes; k++) {
    const u = x - w / 2 + 0.045 + (k + 0.5) * span;
    S(g, dark ? 0x384248 : [0x819398,0xa4acad,0x65767a][k%3],
      u, y, depth + 0.05, span - 0.045, h - 0.12, 0.034);
    S(g, dark ? 0x526064 : 0xb4c0bf,
      u, y + h * 0.35, depth + 0.074, span - 0.045, h * 0.17, 0.017);
  }
  S(g, 0xc6beb0, x, y - h/2, depth + 0.046, w + 0.12, 0.07, 0.22);
}
function centreShopUpper(f) {
  const g = ce(f.root), w = f.width, market = f.kind === "market";
  S(g, f.wall, 0, 4.67, 0.11, w - 0.03, 3.08, 0.23);
  const bays = market ? 4 : 3;
  for (let j = 0; j < bays; j++)
    centreGlazing(g, w * ((j + 0.5) / bays - 0.5), 4.75, Math.min(1.85,w / bays * 0.64), 1.53, 3);
  S(g, 0xe5decd, 0, 6.17, 0.29, w, 0.115, 0.38);
  H(g, 0xbfa892, market ? -0.069 * w : w/2 - 0.14, 4.65, 0.298, 0.053, 3.12);
  if (market) {
    const edge = -w / 2 + 0.47;
    H(g, 0x888273, edge, 1.62, 0.61, 0.038, 3.4);
    const dish = ce(g, edge, 3.06, 0.69, -0.27);
    H(dish, 0xd1c9b6, 0, 0, 0, 0.43, 0.078, 0.4, 18).rotation.x = 1.32;
    S(g, 0xada593, edge + 1.06, 2.85, 0.41, 2.05, 0.042, 0.05);
  }
  At(g,false);
}
function drawCentre() {
  for (const f of centreFronts) {
    const near = c0(f.x, f.z) < 120;
    if (near && !f.root) {
      if (f.label) f.root=streetElevation(f);
      else if (f.kind === "market" || f.kind === "shop") {
        f.root = buildMarket(f);
        centreShopUpper(f);
      }
      else {
        const g = ce(Me, f.x, f.base, f.z, f.yaw);
        f.root = g;
        if (f.kind === "brick") {
          const w = f.width;
          S(g, 0xbdb19a, 0, 5.95, 0.125, w, 6.72, 0.26);
          S(g, 0x948877, 0, 1.19, 0.047, w, 3, 0.11);
          // From left to right: glass entry, double doors, masonry and shutter.
          centreGlazing(g, -0.363*w, 1.31, w*0.19, 2.6, 3, true, 0.14);
          for (const d of [-1,1]) {
            S(g, 0x473e3a, -0.155*w + d*0.057*w, 1.27, 0.13, w*0.112, 2.73, 0.1);
            S(g, 0xb4a997, -0.155*w + d*0.07, 1.24, 0.2, 0.036, 0.33, 0.04);
          }
          const shutter = w*0.359;
          S(g, 0x595755, shutter, 1.28, 0.12, w*0.24, 2.8, 0.12);
          for (let i=0;i<28;i++) S(g,0x999795,shutter,0.04+i*0.094,0.2,w*0.225,0.085,0.04);
          S(g, 0x948877, 0, 2.84, 0.28, w, 0.29, 0.68);
          for (let j=0;j<5;j++) S(g,0x898071,w*(j/4-0.5)*0.935,2.64,0.33,0.15,0.35,0.59);
          for (let j=0;j<12;j++) {
            for (let k=0;k<15;k++) {
              const unit = w / 31, u = -w / 2 + (0.55 + k + 0.37*(j%2))*unit;
              S(g, [0xb06345,0xbb7150,0xb86c4c,0xb66348][(j+k*3)%4],
                u,6.42+j*0.231,0.275,unit-0.018,0.212,0.034);
            }
          }
          for (const d of [-1,1]) {
            centreGlazing(g,d*w*0.354,4.64,w*0.241,1.94,6,true,0.32);
            centreGlazing(g,d*w*0.122,4.64,1.46,1.54,3,false,0.32);
            for (const offset of [0.122,0.354]) centreGlazing(g,d*w*offset,7.79,1.68,1.39,3,false,0.34);
          }
          const dish = ce(g,w*0.21,3.98,0.62,0.49);
          H(dish, 0xe4dfcd,0,0,0,0.43,0.083,0.38,18).rotation.x = 1.21;
        } else if (f.kind === "ece") {
          const w = f.width;
          S(g, f.wall, 0, 2.85, 0.06, w, 6.69, 0.13);
          for (let i=0;i<4;i++) {
            const u = (i - 1.5) * w / 4;
            centreGlazing(g,u,4.66,1.72,1.61,3);
            const paint = i<2 ? 0x396955 : 0x96988f;
            S(g,paint,u,1.27,0.2,w/4-0.15,2.65,0.15);
            centreGlazing(g,u,1.49,w/4-0.3,1.89,3,true,0.29);
            S(g,paint,u,1.48,0.39,0.06,1.97,0.045);
          }
          S(g,0x734839,0,6.15,0.21,w,0.21,0.33);
          S(g,0xb99675,0,2.89,0.31,w,0.46,0.71);
          H(g,0xbba891,w/2-0.12,3.02,0.36,0.063,6.13);
          const dish = ce(g,-w*0.17,3.13,0.92,0.69);
          H(dish,0xc4cac5,0,0,0,0.43,0.09,0.41,18).rotation.x=1.31;
        } else {
          S(g, 0x9f8067, 0, 1.13, 0.11, 4.79, 3.04, 0.21);
          for (let j = -3; j <= 3; j++) S(g, 0x3b3733, j * 0.64, 2.35, 0.23, 0.58, 0.36, 0.04);
          for (let j = 0; j < 2; j++) {
            const y = 3.12 * (j + 1);
            S(g, 0x928b80, 0, y, 0.44, 4.9, 0.18, 0.99);
            S(g, 0x892f31, 0, y + 0.51, 0.9, 4.84, 0.96, 0.085);
            for (let n = -23; n <= 23; n++) S(g, 0xa54b42, n * 0.104, y + 0.51, 0.96, 0.035, 0.93, 0.03);
          }
        }
        At(g, false);
      }
    }
    if (f.root) f.root.visible = near;
  }
}
function paintCentre({ near, box, at, label, oval }) {
  for (const f of centreFronts) {
    if (!near(f.x, f.z, 8)) continue;
    const market = f.kind === "market";
    at(f.x, f.z, -f.yaw, () => {
      box(0, 0.35, f.width, 0.8, "#48352b66");
      box(0, 0.25, f.width, 0.56, market ? "#bb3831" : f.kind === "corner" ? "#873837" : "#89725c");
      box(0, 0.23, f.width - 0.14, 0.37, market ? "#ffca28" : "#d1baa2");
      if (f.label) {
        box(0,.23,f.width,.51,f.kind === "grocer" ? "#b93335" : f.kind === "selvi" ? "#dfd5ba" : "#adb1b2");
        if (f.kind==="grocer") box(0,.29,2.31,.36,"#233d74");
        if (f.kind==="selvi") box(-f.width*.252,1.03,f.width*.35,1.65,"#5b5c56");
      }
      if (market)
        for (const d of [-1, 1]) {
          box(d * 4, 1, 2, 0.86, "#345637");
          for (let i = 0; i < 6; i++)
            oval(d * 4 - 0.76 + i * 0.3, 1, 0.14, 0.17, i % 2 ? "#fa992f" : "#da4835");
        }
    });
    label(
      f.x,
      f.z,
      (f.label || (market ? "ŞOK" : f.kind === "shop" ? "Dükkân" : f.kind === "ece" ? "Ece Sokak" : f.kind === "brick" ? "Kavşak" : "Konut")) + " · " + f.levels + " kat",
      market ? "#11387c" : "#75433b",
      1.1,
      1,
    );
  }
  if (near(-138, 672.4, 12)) {
    at(-138, 672.4, 0.45, () => {
      box(5.64, 0, 1.55, 10.8, "#c4bfb0");
      box(6.35, 0, 0.123, 10.8, "#252a30");
      box(5.7, -1.45, 1.22, 5.06, "#e3e0d8");
      box(5.7, -4.76, 1.22, 1.53, "#434439");
      box(6, 2.1, 0.32, 1.9, "#faf7ea");
      box(6, 2.1, 0.16, 1.68, "#254576");
      box(6, 0.315, 0.73, 1.58, "#c82330");
      oval(6, 0.45, 0.22, 0.22, "#fff");
      oval(6, 0.38, 0.17, 0.17, "#c82330");
    });
  }
}
// May 2024 street views. These fronts attach to the surveyed footprint
// instead of adding a second building or moving the collision boundary.
function streetElevation(f) {
  const root=ce(Me,f.x,f.base,f.z,f.yaw), g=ce(root), w=f.width;
  const cream=0xe9e5d8, steel=0x3f494d;
  S(g,f.wall,0,4.32,.07,w-.02,10.04,.16);
  if (f.kind==="grocer") {
    // Pale tiled upper storeys and enclosed projecting bay on the left.
    for(let col=1;col<22;col++) S(g,0xaaa9a2,w*(col/22-.5),6.2,.155,.013,6.25,.022);
    for(let row=0;row<7;row++) S(g,0xa19d94,0,3.16+row*.99,.157,w,.014,.021);
    for(let floor=0;floor<2;floor++){
      const y=4.72+floor*3.12;
      S(g,0xcac9bf,-w*.23,y,.24,w*.45,3.09,.29);
      centreGlazing(g,-w*.23,y,floor?3.18:2.32,floor?2.05:1.55,floor?5:3,false,.42);
      centreGlazing(g,w*.21,y,2.26,1.57,3,false,.21);
    }
    S(g,0x353a40,0,1.17,.27,w-.32,2.9,.39);
    for(let j=0;j<8;j++){
      const u=(j-3.5)*(w-.5)/8;
      S(g,j===5?0x202222:0x58686d,u,1.28,.49,(w-.5)/8-.063,2.43,.04);
      if (j!==5) S(g,0x475859,u,.53,.53,(w-.5)/8-.07,.96,.05);
      if (j<2||j>5) S(g,0xabb6ad,u,1.72,.53,(w-.5)/8-.07,1.34,.04);
    }
    S(g,0xb63035,0,2.89,.49,w,.7,.44);
    vA(root,0,2.89,.722,3.33,.59,["SEÇ  MARKET"],"#20386a");
    for(let j=0;j<2;j++) S(g,0xd3b1a3,0,-.145*j-.05,.81+j*.28,w-.15,.15,.58);
    for(let j=-4;j<=4;j++) S(g,0x996749,-w*.31, .72,1.37+j*.09,1.95,.07,.081);
    for(const k of [-1,1])for(const z of [1.08,1.71]) S(g,steel,-w*.31+k*.85,.27,z,.049,.89,.052);
  } else if(f.kind==="selvi") {
    // Corner duplex, garden-facing winter room and two open balconies.
    for(let i=0;i<50;i++) S(g,0xbbaf97,0,i*.184,.154,w,.012,.023);
    S(g,0xd2bcb5,w*.34,4.62,.19,w*.29,9.36,.16);
    for(let j=0;j<3;j++){
      const y=1.54+3.12*j;
      centreGlazing(g,w*.055,y,1.84,1.74,3,false,.31);
      for(let k=-3;k<=3;k++) S(g,steel,w*.055+.246*k,y,.48,.024,1.76,.03);
      S(g,0xa89e95,w*.333,y,.32,1.82,2.1,.08);
      const u=-w*.252, wide=w*.35;
      S(g,cream,u,j*3.12,.91,wide,.16,1.78);
      if(j===0){
        centreGlazing(g,u,1.37,wide,2.68,6,true,1.81);
        S(g,0x544d44,u,2.83,1.01,wide+.48,.14,2.32,.13);
      } else {
        centreGlazing(g,u,y,wide-.62,2.62,4,false,.23);
        S(g,0xdacdb3,u,y-1.06,1.74,wide,1.06,.15);
        for(const side of [-1,1])S(g,cream,u+side*(wide/2-.08),y,.92,.15,3.12,1.74);
      }
    }
  } else {
    // Grey house on Yeniköy Cd. Closed garage, projecting floor and glass corner.
    S(g,0x464644,-w*.31,1.21,.23,w*.32,2.81,.21);
    for(let j=0;j<32;j++)S(g,0x626460,-w*.31,j*.082,.35,w*.312,.046,.04);
    centreGlazing(g,-w*.025,1.52,1.05,1.41,2,true,.22);
    centreGlazing(g,w*.195,1.52,1.69,1.45,3,true,.22);
    for(let j=1;j<=2;j++){
      const y=3.12*j;
      S(g,0xb4b2ae,0,y,.72,w,.26,1.56);
      for(let k=-1;k<=1;k++)centreGlazing(g,w*.309*k,y+1.59,w*.24,1.39,4,false,.29);
      if(j===2)centreGlazing(g,-w*.19,y+1.51,w*.59,2.73,9,true,1.51);
      S(g,0xb8b8b3,0,y+.48,1.49,w,.81,.1);
      S(g,steel,0,y+.94,1.48,w,.053,.081);
    }
    for(const d of [-1,1]){
      const antenna=ce(g,w*.36+d*.47,3.57,1.21,d*.25);
      H(antenna,d<0?0xc4ae85:0x71564b,0,0,0,.445,.095,.44,18).rotation.x=1.24;
      S(antenna,steel,0,-.32,0,.05,.72,.05);
    }
  }
  At(g,false);
  return root;
}
