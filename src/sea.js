// The first five positions are existing save-file IDs. Last three columns are
// relative game odds at the breakwater and port, and the favoured time slot.
var yu = [
  ["İstavrit", 120, 350, 78, 24, 13, 0],
  ["Mezgit", 150, 610, 112, 14, 21, 1],
  ["Lüfer", 350, 1450, 208, 15, 15, 2],
  ["Palamut", 650, 2420, 289, 11, 9, 0],
  ["Levrek", 680, 4200, 365, 6, 11, 2],
  ["Zargana", 175, 690, 143, 18, 5, 1],
  ["Kefal", 370, 2300, 182, 6, 21, 0],
  ["Kalkan", 1150, 6800, 490, 3, 4, 2],
];
function Su(i) {
  return i >= 1e3 ? (i / 1e3).toFixed(2).replace(".", ",") + " kg" : i + " g";
}
const biteLength = 2.35;
const pullBonus = (elapsed) => (elapsed <= 0.7 ? 30 : elapsed <= 1.45 ? 15 : 0);
const fishPeriod = () => Math.floor((x.time % 720) / 240);
const fishSpot = () => (SP(ze, Ve) === 2 ? 5 : 4);
// One bit per completed activity, independent of inventory and season resets.
// Only a real catch or a completed swim can stamp the card.
const coastActivities = [
  [1, "Yeniköy Sahili", "24 metrelik yarışta üç kapıdan geç.", "Waves", beginSwim],
  [2, "Yeniköy Mendireği", "Mendirekte bir balık tut.", "Fish", () => e0(12)],
  [4, "Karaburun Limanı", "Limanda bir balık tut.", "Anchor", () => e0(13)],
];
function coastProgress() {
  const v = villageState(), day = villageDay();
  const marks = v.coastLast === day ? 7 : v.coastDay === day ? v.coastMarks : 0;
  const completed = coastActivities.filter(([bit]) => marks & bit).length;
  const streak = v.coastLast >= day - 1 ? v.coastStreak : 0;
  const target = marks === 7 ? streak : streak + 1;
  return { day, marks, completed, streak, prize: target && target % 3 === 0 ? 360 : 240 };
}
function coastSummary() {
  const { completed, prize } = coastProgress();
  return "Sahil karnesi · " + completed + "/3 · " + (completed === 3 ? "✓ " : "") + prize + " ₺";
}
function coastStamp(bit) {
  const v = villageState(), { day, marks, streak, prize } = coastProgress();
  if (marks & bit) return 0;
  v.coastDay = day;
  v.coastMarks = marks | bit;
  if (v.coastMarks !== 7) return 0;
  v.coastLast = day;
  v.coastStreak = streak + 1;
  v.coastWins++;
  // Caller pays and saves together with the underlying swim or catch.
  return prize;
}
function coastCard() {
  const { day, marks, completed, streak, prize } = coastProgress();
  const v = villageState();
  wA(
    "Sahil karnesi",
    '<div class="v-cover"><small>' + day + ". GÜN · " + completed + "/3 DAMGA</small><h2>" +
      (completed === 3 ? "+" + prize + " ₺ kazandın!" : "Bugünkü ödül " + prize + " ₺") +
      "</h2><p>" + (completed === 3
        ? "Yarın yeni bir karneyle devam et. Bugün rekorunu geliştirebilirsin."
        : "Aynı gün içinde üçünü de tamamla. Sırayı sen seç. Balıklar sepetinde kalır.") + "</p></div>" +
      coastActivities.map(([bit, title, goal, icon], i) =>
        qt(
          (marks & bit ? "✓ " : "") + title,
          bit === 1 && v.swimBest ? goal + " Rekor " + swimTime(v.swimBest) : goal,
          He("activity" + i, marks & bit ? "Tekrar" : "Git", icon, marks & bit ? "blue" : ""),
        )
      ).join("") +
      qt("Üst üste " + streak + " gün · Toplam " + v.coastWins + " karne",
        "Serinin her üçüncü gününde 120 ₺ ek ödül. Yeni gün 08.00’de başlar.") +
      He("book", "Köy hayatı", "NotebookTabs", "blue") +
      "<small>Günün ilk yüzme yarışı ayrıca 65 ₺ kazandırır. İlk yarışta rekor kırarsan 140 ₺ alırsın.</small>",
    (key) => {
      if (key === "book") return villageBook();
      if (key.startsWith("activity")) coastActivities[Number(key.slice(8))]?.[4]();
    },
  );
}
let castDuration = 0;
function fishOdds() {
  return yu.map(
    (fish, i) => fish[fishSpot()] * (fish[6] === fishPeriod() ? 1.8 : 1) * (x.records[i] ? 1 : 1.55),
  );
}
function fishChoice() {
  if (!x.caught) return fishSpot() === 4 ? 0 : 2;
  const weights = fishOdds();
  let ticket = Math.random() * weights.reduce((a, b) => a + b, 0);
  for (let i = 0; i < weights.length; i++) if ((ticket -= weights[i]) < 0) return i;
  return 0;
}
// The simulation clock pauses with dialogs. The meter always uses the same
// remaining time as the pull action, including on slow WebGL devices.
function anglingHud() {
  const hud = Ze("rideInfo"),
    bite = aA === 2;
  if (!hud.querySelector(".line-call")) {
    hud.innerHTML =
      '<span class="line-call" role="status" aria-live="polite"></span><span class="line-clock" aria-hidden="true"></span><span class="line-track" aria-hidden="true"><i></i></span>';
  }
  const call = hud.firstElementChild;
  const elapsed = Math.max(0, biteLength - HP);
  const bonus = pullBonus(elapsed);
  const text = bite
    ? "Çek!  " + (bonus ? "%" + bonus + " prim" : "Balık vurdu")
    : "Balık vurunca Çek’e veya E’ye bas";
  if (call.textContent !== text) call.textContent = text;
  call.nextElementSibling.textContent = bite ? "  ·  " + HP.toFixed(1).replace(".", ",") + " sn" : "";
  const rail = hud.lastElementChild;
  rail.style.background = bite
    ? "linear-gradient(90deg,#65dcab 29.8%,#ffcc59 29.8% 61.7%,#f5a585 61.7%)"
    : "#78b7c2";
  rail.firstElementChild.style.left = 100 * wt(1 - HP / (bite ? biteLength : castDuration)) + "%";
}
const anglingStyle = document.createElement("style");
anglingStyle.textContent = `
#rideInfo:has(.line-call){text-align:center;border-radius:15px;padding:8px 15px 10px;width:max-content;white-space:normal;max-width:min(92vw,320px);font-weight:800}
.line-track{display:block;position:relative;height:6px;border-radius:9px;margin:8px 2px 1px}
.line-track i{position:absolute;top:50%;width:10px;height:13px;border-radius:6px;transform:translate(-50%,-50%);background:white;box-shadow:0 0 0 2px #16344c}
.line-clock{font-variant-numeric:tabular-nums}
.catch-specimen{display:flex;align-items:center;justify-content:space-evenly;gap:9px;background:linear-gradient(155deg,#144553,#0d6f79);color:#ffedc7;padding:12px;border-radius:18px;font-weight:900}
.catch-specimen svg{width:48%;height:auto;max-height:90px;animation:fish-arrive .55s ease-out}
.catch-specimen b{display:block;font-size:19px;color:#fff}
@keyframes fish-arrive{from{opacity:.2;transform:translate(-8%,8%) rotate(-6deg)}to{opacity:1;transform:none}}
@media(prefers-reduced-motion:reduce){.catch-specimen svg{animation:none}}
@media(max-height:490px) and (orientation:landscape){#rideInfo:has(.line-call){max-width:45vw;padding:5px 10px 7px}}
`;
document.head.appendChild(anglingStyle);
function fishArt(index) {
  const colors = ["#417e97", "#a47e54", "#2e819e", "#254c71", "#456674", "#2b9189", "#567465", "#88603d"];
  const tone = colors[index],
    h = [17, 20, 21, 24, 25, 9, 19, 36][index];
  const tail = index === 7 ? "M48 43L15 27Q2 46 15 65L48 51" : "M47 44Q26 40 9 22L16 46 9 70Q28 54 47 49";
  const body =
    index === 7
      ? "M36 46 Q105 -25 174 46 Q104 117 36 46"
      : "M35 46 Q97 " + (46 - 2 * h) + " 160 38 L175 46 L159 55 Q95 " + (46 + 2 * h) + " 35 46";
  const marks =
    index === 7
      ? Array.from(
          { length: 21 },
          (_, i) =>
            '<circle fill="#503720" cx="' +
            (64 + ((i * 23) % 76)) +
            '" cy="' +
            (46 + 19 * Math.sin(i * 4)) +
            '" r="2.1"/>',
        ).join("")
      : Array.from(
          { length: 8 },
          (_, j) =>
            '<path d="M' +
            (63 + j * 8) +
            " " +
            (45 - h * 0.73) +
            "l6 " +
            h * 0.45 +
            '" stroke="' +
            tone +
            '" opacity=".6" stroke-width="2"/>',
        ).join("");
  return `<svg aria-hidden="true" viewBox="0 0 197 92" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="fish-silver" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${tone}"/><stop offset=".6" stop-color="${index === 7 ? "#a88b63" : "#c8e4df"}"/><stop offset="1" stop-color="#fff2c8"/></linearGradient></defs>
 <path fill="${tone}" stroke="#afd4c6" d="${tail}"/><path fill="${tone}" d="M82 ${46 - h * 0.74}l34 -12 11 16z"/>
 <path d="${body}" fill="url(#fish-silver)" stroke="#b9d8ce" stroke-width="1.5"/>${marks}
 <path d="M132 46l-22 11 10 -12z" fill="${tone}"/><path d="M140 37q-10 10 1 18" fill="none" stroke="#335565" stroke-width="1.8"/>
 <circle cx="151" cy="42" r="5.2" fill="#fff0b5"/><circle cx="152" cy="42" r="3.5" fill="#132e3f"/><circle cx="153" cy="41" r="1" fill="white"/>
 ${index === 5 ? '<path d="M165 44l30 2 -30 2" fill="#c2d4c8"/>' : ""}</svg>`;
}
function bc() {
  if (!aA) {
    aA = 1;
    castDuration = HP = 2.3 + Math.random() * 3.65;
    _A = 0.32;
    let s = SP(ze, Ve) === 2 ? -1.19 : -0.41;
    for (let a = 0; a < 16; a++) {
      let P = s + (fe * a) / 8;
      if (
        ![5, 9, 13].some(
          (l) => di(ze - me(P) * l, Ve - nt(P) * l) || It(ze - me(P) * l, Ve - nt(P) * l) > 0,
        )
      ) {
        s = P;
        break;
      }
    }
    ((Ft = s), gs(), oA(295), Ii());
    return;
  }
  if (aA === 1) return;
  aA = 0;
  oA(790);
  const elapsed = Math.max(0, biteLength - HP),
    bonus = pullBonus(elapsed);
  const i = fishChoice(),
    [name, low, high, price] = yu[i];
  const grams = low + Math.floor(Math.pow(Math.random(), 1 - bonus / 100) * (high - low));
  const record = x.records[i] || 0;
  const value = price + Math.floor(grams / 20),
    extra = Math.round((value * bonus) / 100);
  x.records[i] = Math.max(grams, record);
  x.caught++;
  x.allCaught = (x.allCaught || 0) + 1;
  x.fish++;
  x.fishValue += value + extra;
  const spot = SP(ze, Ve);
  const prize = spot ? coastStamp(spot === 2 ? 4 : 2) : 0;
  if (prize) hs(prize);
  Bi();
  Ii();
  wA(
    name + " • " + Su(grams),
    '<div class="catch-specimen">' +
      fishArt(i) +
      "<div><b>" +
      (!record ? "Yeni tür!" : grams > record ? "Yeni rekor!" : "Rastgele!") +
      "</b>" +
      Fo(value + extra) +
      " ₺</div></div>" +
      qt(
        (bonus === 30 ? "Usta çekiş" : bonus ? "Hızlı çekiş" : "Sepette") +
          " • " +
          elapsed.toFixed(2).replace(".", ",") +
          " sn",
        extra
          ? "%" + bonus + " prim dahil • +" + extra + " ₺"
          : "İlk 0,70 saniyede çekersen %30 prim kazanırsın.",
      ) +
      qt("Balık sepeti", x.fish + " balık • " + Fo(x.fishValue) + " ₺") +
      (prize ? '<div class="v-note">Üç damga tamam! +' + prize + " ₺ hesabına eklendi.</div>" : "") +
      He("again", "Tekrar olta at", "Fish") +
      He("coastCard", coastSummary(), "Trophy", "blue") +
      He("sell", "Çiftlik defterini aç", "NotebookTabs", "blue") +
      He("ok", "Kıyıda kal", "Anchor", "blue"),
    (s) => {
      if (s === "coastCard") return coastCard();
      if (s === "sell") return Yo();
      (t0(), s === "again" && bc());
    },
  );
}
function ku() {
  const odds = fishOdds();
  const likely = yu[x.caught ? odds.indexOf(Math.max(...odds)) : fishChoice()][0];
  wA(
    "Balık defteri",
    qt(
      "Karadeniz koleksiyonu",
      Object.keys(x.records).length + " / " + yu.length + " tür • Toplam " + (x.allCaught || 0) + " balık",
    ) +
      "<p>" +
      (fishSpot() === 4 ? "Mendirekte" : "Limanda") +
      " şu an en olası avın " +
      likely +
      ". Şamandıra batınca Çek’e dokun veya E’ye bas. İlk 0,70 saniyede %30, 1,45 saniyeye kadar %15 prim alırsın. Sonrasında 2,35 saniye dolana kadar çekebilirsin.</p>" +
      He(12, "Yeniköy Mendireği", "Fish") +
      He(13, "Karaburun Limanı", "Anchor", "blue") +
      He("coastCard", coastSummary(), "Trophy", "blue") +
      yu
        .map(([name, , , , pier, port, period], i) =>
          qt(
            name + (x.records[i] ? " • " + Su(x.records[i]) : " • Henüz yok"),
            (pier > port ? "Mendirek" : pier < port ? "Liman" : "İki kıyı da") +
              " · " +
              ["08–12", "12–16", "16–20"][period],
          ),
        )
        .join("") +
      "<small>Oyun içi tür dağılımı ve saatler kurgusaldır. Gerçek avlanma izinleri, yerleri veya mevsimleri için rehber değildir.</small>",
    (i) => i === "coastCard" ? coastCard() : e0(+i),
  );
}
function Hv() {
  let i = x.apiary > 0 && x.apiary <= x.time;
  wA(
    "Kovanların başında",
    "<p>Çiçek açan tarlada arılarına yer aç. Bir turda üç kavanoz bal elde edersin.</p>" +
      qt(
        "Arılık",
        x.apiary
          ? i
            ? "Bal hasada hazır"
            : Math.ceil(x.apiary - x.time) + " sn sonra tekrar uğra"
          : "İlk kolonin hazır",
      ) +
      He("work", x.apiary ? (i ? "Balı süz" : "Arılar çalışsın") : "Koloniyi yerleştir", "Flower2") +
      He("info", "Arıcılık desteği", "MapPin", "blue"),
    (e) => {
      if (e === "info") return Rr();
      (t0(),
        i
          ? ((x.honey += 3), x.batches++, Ro("+3 kavanoz"), (x.apiary = x.time + 40), Bi())
          : x.apiary || ((x.apiary = x.time + 12), Yt("12 sn sonra ilk balın hazır!")),
        oA(),
        $A());
    },
  );
}
function Zv(i) {
  x.cleaned & (1 << i) ||
    ((x.cleaned |= 1 << i),
    x.clean++,
    hs(35),
    Yt(x.clean === 5 ? "Kumsal tertemiz!" : "Geri dönüşüm • " + x.clean + "/5"),
    Bi());
}
var qP = (i, e) => JP("guncel/haberler/" + i, e);
function Fc() {
  wA(
    "Karaburun Plajı",
    "<h2>Mavi Bayraklı kıyı</h2><p>Arnavutköy Belediyesi’nin plaj düzenlemelerinde duşlar, soyunma alanları, şezlonglar ve cankurtaran hizmeti bulunuyor. Mavi geçiş yolunu izleyip kıyıya in veya spor alanlarına uğra.</p>" +
      He(8, "Plajı gez", "Waves") +
      qt(
        "Sıfır Atık • " + x.clean + "/5",
        "5 Haziran 2023’te Karaburun’da yapılan kıyı temizliğinden ilhamla sahildeki beş şişeyi topla.",
        He(11, "Git", "Recycle"),
      ) +
      He(9, "Bisiklet turu • " + x.route + "/5", "Bike", "blue") +
      He(13, "Karaburun Limanı", "Anchor", "blue") +
      "<small>" +
      qP("karaburun-plaji-yenilenen-yuzuyle-ziyaretcilerini-bekliyor", "Plaj hizmetleri") +
      " • " +
      qP("karaburun-plajinda-engelsiz-yaz-erisilebilirlik-icin-ozel-duzenleme", "Erişilebilirlik") +
      " • " +
      qP("karaburuna-uluslararasi-basari-mavi-bayrak-artik-karaburunda-dalgalaniyor", "Mavi Bayrak") +
      " • " +
      qP("karaburun-sahilinde-sifir-atik-etkinligi", "Kıyı temizliği") +
      "</small>",
    (i) => e0(+i),
  );
}
