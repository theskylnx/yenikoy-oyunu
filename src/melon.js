// The board is a preview. Only the final bite consumes a fruit, atomically
// with the timed benefit. Dismissing the board never needs a refund.
function melonSeconds() {
  return Math.max(0, Math.ceil((x.village?.melonUntil || 0) - x.time));
}
function melonHud() {
  const seconds = melonSeconds();
  let tag = Ze("melonEnergy");
  if (!seconds) {
    tag?.remove();
    return;
  }
  if (!tag) {
    tag = document.createElement("span");
    tag.id = "melonEnergy";
    tag.style.cssText =
      "position:absolute;bottom:calc(100% + 6px);left:50%;translate:-50%;font:800 13px Nunito,sans-serif;white-space:nowrap;padding:4px 10px;border-radius:20px;background:#175f42;color:#fffad4;pointer-events:none";
    Ze("pack").append(tag);
  }
  T0("melonEnergy", "Hız +%25 · " + seconds + " sn");
}
function melonBook() {
  if (!x.mel || melonSeconds()) return Yo();
  const weight = Math.min(
    ...Object.keys(x.weights)
      .filter((k) => x.weights[k] > 0)
      .map(Number),
  );
  if (!Number.isFinite(weight)) return Yo();
  const kg = (weight / 10).toFixed(1).replace(".", ",");
  let cuts = 0,
    hits = 0,
    position = 0,
    done = false;
  const goals = [200, 135, 265];
  const wedges = Array.from({ length: 4 }, (_, i) => {
    const seeds = Array.from(
      { length: 8 },
      (_, j) =>
        '<ellipse cx="' +
        ((j % 4) - 1.5) * (j < 4 ? 10 : 15) +
        '" cy="' +
        (j < 4 ? 41 : 63 + 4 * (j % 2)) +
        '" rx="2.5" ry="4.3" fill="#442927" transform="rotate(' +
        ((j % 4) - 1.5) * 6 +
        ' 0 0)"/>',
    ).join("");
    return (
      '<g transform="translate(' +
      (58 + i * 94) +
      " " +
      (i % 2 ? 78 : 53) +
      ") rotate(" +
      (i % 2 ? 8 : -9) +
      ')"><g class="sliceIn" style="animation-delay:' +
      i * 55 +
      'ms"><path d="M-44 76Q0 108 44 76L0 0Z" fill="#17603b" stroke="#184530" stroke-width="2"/><path d="M-41 70Q0 100 41 70L0 0Z" fill="#eff1b2"/><path d="M-39 65Q0 93 39 65L0 0Z" fill="url(#juice)"/>' +
      seeds +
      '<path d="M-32 64L-11 28" stroke="#ffac8d" stroke-width="3" stroke-linecap="round"/></g></g>'
    );
  }).join("");
  wA(
    "Karpuz molası",
    `<style>@keyframes sliceIn{from{transform:translateY(-28px) scale(.55);opacity:0}65%{transform:translateY(5px)}to{transform:none;opacity:1}}
 #melonBoard .sliceIn{animation:sliceIn .38s ease-out both;transform-origin:center;transform-box:fill-box}
 #melonBoard{display:block;width:100%;max-height:31vh;border-radius:18px;touch-action:manipulation;cursor:pointer}
 #melonHint{font-weight:800;text-align:center;margin:6px auto}
 </style>
 <svg id="melonBoard" viewBox="0 0 400 205" role="img" aria-label="Karpuz kesme tahtası">
 <defs>
 <radialGradient id="rind" cx=".4" cy=".24" r=".8"><stop stop-color="#b7d855"/><stop offset=".6" stop-color="#679d30"/><stop offset="1" stop-color="#154a27"/></radialGradient>
 <linearGradient id="juice" x2="0" y2="1"><stop stop-color="#ff765c"/><stop offset=".7" stop-color="#f93041"/><stop offset="1" stop-color="#c71b39"/></linearGradient>
 <clipPath id="rindEdge"><ellipse cx="200" cy="105" rx="133" ry="82"/></clipPath>
 </defs>
 <rect width="400" height="205" rx="19" fill="#af6942"/>
 <path d="M0 32H400M0 99H400M0 165H400" stroke="#d58e54" stroke-width="32"/>
 <path d="M0 48H400M0 114H400M0 181H400" stroke="#864628" stroke-width="2"/>
 <ellipse cx="204" cy="126" rx="149" ry="67" fill="#542b2466"/>
 <g id="uncut"><ellipse cx="200" cy="105" rx="133" ry="82" fill="url(#rind)"/>
 <g clip-path="url(#rindEdge)" stroke-linecap="round">
 ` +
      Array.from(
        { length: 11 },
        (_, i) =>
          '<path d="M66 105 Q195 ' +
          (i * 33 - 60) +
          ' 334 105" fill="none" stroke="#145c30" opacity=".75" stroke-width="8"/>',
      ).join("") +
      `<path d="M128 63 Q176 38 228 46" stroke="#fffebd" opacity=".34" stroke-width="8" fill="none"/>
 <g id="cuts"></g></g>
 <rect id="sweetSpot" x="178" y="10" width="44" height="184" rx="12" fill="#f8d75c66" stroke="#ffe99b" stroke-dasharray="5 5" stroke-width="2"/>
 <g id="blade"><path d="M0 12V194" stroke="#fff" stroke-width="4"/><path d="M-10 4H10L0 22Z" fill="#fff"/></g></g>
 <g id="served" style="display:none">` +
      wedges +
      `</g></svg>
 <div id="melonHint" aria-live="polite">Beyaz çizgi sarı alana gelince kes.</div>` +
      He("cut", "Kes · 1 / 3", "Sprout") +
      "<small>En hafif karpuz • " +
      kg +
      " kg. Yiyince yaya hızın %25 artar. Süre 35 sn, her isabet +10 sn. Yemezsen karpuz çantanda kalır.</small>" +
      He("leave", "Vazgeç", "", "blue"),
    (key) => {
      if (key === "leave") return t0();
      if (key === "cut") return cut();
      if (key !== "eat" || cuts !== 3 || done || melonSeconds() || !x.mel || !x.weights[weight]) return;
      done = true;
      if (--x.weights[weight] === 0) delete x.weights[weight];
      x.mel--;
      x.best = Math.max(0, ...Object.keys(x.weights).map(Number));
      const duration = 35 + 10 * hits;
      villageState().melonUntil = x.time + duration;
      t0();
      enjoySlice();
      oA(865);
      Yt("Afiyet olsun! " + duration + " sn boyunca %25 hızlısın.");
    },
  );
  const board = Ze("melonBoard");
  if (!board) return;
  const button = document.querySelector('#overlay [data-key="cut"]');
  button.focus({ preventScroll: true });
  const start = performance.now();
  function animate(now) {
    if (!board.isConnected || cuts === 3) return;
    position = 200 + 116 * Math.sin((now - start) * 0.0025 - 1.45);
    Ze("blade").setAttribute("transform", "translate(" + position + " 0)");
    requestAnimationFrame(animate);
  }
  animate(start);
  function cut() {
    if (cuts >= 3 || done) return;
    const target = goals[cuts],
      hit = Math.abs(position - target) <= 22;
    if (hit) hits++;
    cuts++;
    oA(hit ? 790 : 320);
    Ze("cuts").insertAdjacentHTML(
      "beforeend",
      '<path d="M' +
        target +
        ' 20V194" stroke="#e8ffc5" stroke-width="8"/><path d="M' +
        target +
        ' 20V194" stroke="#e62f3c" stroke-width="4"/>',
    );
    if (cuts === 3) {
      Ze("uncut").style.display = "none";
      Ze("served").style.display = "";
      button.dataset.key = "eat";
      // Do not mistake a second tap on the last slice for consent to eat.
      button.disabled = true;
      setTimeout(() => {
        if (!button.isConnected) return;
        button.disabled = false;
        if (document.activeElement === document.body) button.focus({ preventScroll: true });
      }, 520);
      button.textContent = "Ye · " + (35 + 10 * hits) + " sn hız";
      T0("melonHint", hits + "/3 isabet • " + kg + " kg karpuzu ye");
    } else {
      T0("melonHint", (hit ? "Tam isabet! +10 sn" : "Dilim hazır") + " · " + hits + "/3 isabet");
      Ze("sweetSpot").setAttribute("x", goals[cuts] - 22);
      button.textContent = "Kes · " + (cuts + 1) + " / 3";
    }
  }
  board.onclick = cut;
}
function enjoySlice() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const plate = document.createElement("div");
  plate.id = "biteAnimation";
  plate.setAttribute("aria-hidden", "true");
  plate.innerHTML = `<svg viewBox="0 0 200 145" width="100%" height="100%">
 <defs><mask id="bites"><rect width="200" height="145" fill="white"/><circle cx="103" cy="22" r="0"/><circle cx="79" cy="42" r="0"/><circle cx="126" cy="47" r="0"/></mask></defs>
 <g mask="url(#bites)">
 <path d="M100 8L183 98Q100 158 17 98Z" fill="#1e7146" stroke="#173d37" stroke-width="4"/>
 <path d="M100 8L176 90Q100 148 24 90Z" fill="#e9f5ac"/>
 <path d="M100 8L170 83Q100 138 30 83Z" fill="#f93848"/>
 <path d="M51 77L93 26" stroke="#ff9a93" stroke-width="5" stroke-linecap="round"/>
 ${Array.from({ length: 9 }, (_, i) => '<ellipse fill="#51232a" cx="' + (i < 4 ? 76 + 16 * i : 48 + 25 * (i - 4)) + '" cy="' + (i < 4 ? 56 + 4 * (i % 2) : 80 + 7 * (i % 2)) + '" rx="3.5" ry="6"/>').join("")}</g></svg>`;
  Ze("ui").append(plate);
  plate.querySelectorAll("circle").forEach((node, i) =>
    setTimeout(
      () => {
        if (!plate.isConnected) return;
        node.setAttribute("r", 20 + i * 3);
        if (!XA) oA(390 - i * 50, 0.07);
      },
      380 + i * 335,
    ),
  );
  setTimeout(() => plate.remove(), 1620);
}
