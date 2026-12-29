var yu = [
  ["İstavrit", 120, 350, 78],
  ["Mezgit", 150, 610, 112],
  ["Lüfer", 350, 1450, 208],
  ["Palamut", 650, 2420, 289],
  ["Levrek", 680, 4200, 365],
];
function Su(i) {
  return i >= 1e3 ? (i / 1e3).toFixed(2).replace(".", ",") + " kg" : i + " g";
}
function bc() {
  if (!aA) {
    ((aA = 1), (HP = 2.3 + Math.random() * 3.65), (_A = 0.32));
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
  ((aA = 0), oA(790));
  let i = Math.random() < 0.15 ? 4 : Mt(Math.random() * 4);
  x.caught || (i = SP(ze, Ve) === 1 ? 0 : 2);
  let [e, t, A, r] = yu[i],
    o = t + Mt(Math.random() * (A - t)),
    n = o > (x.records[i] || 0);
  ((x.records[i] = sA(o, x.records[i] || 0)),
    x.caught++,
    (x.allCaught = (x.allCaught || 0) + 1),
    x.fish++,
    (x.fishValue += r + Mt(o / 20)),
    Bi(),
    Ii(),
    wA(
      e + " • " + Su(o),
      '<div class="catch">' +
        xr("Fish") +
        "<b>" +
        (n ? "Yeni rekor!" : "Rastgele!") +
        "</b></div>" +
        qt("Balık sepeti", x.fish + " balık • " + Fo(x.fishValue) + " ₺") +
        He("again", "Tekrar olta at", "Fish") +
        He("sell", "Çiftlik defterini aç", "NotebookTabs", "blue") +
        He("ok", "Kıyıda kal", "Anchor", "blue"),
      (s) => {
        if (s === "sell") return Yo();
        (t0(), s === "again" && bc());
      },
    ));
}
function ku() {
  wA(
    "Balık defteri",
    qt(
      "Karadeniz koleksiyonu",
      Object.keys(x.records).length + " / 5 tür • Toplam " + (x.allCaught || 0) + " balık",
    ) +
      yu
        .map(([i], e) => qt(i, x.records[e] ? "En ağır avın • " + Su(x.records[e]) : "Henüz yakalanmadı"))
        .join("") +
      He(12, "Yeniköy Mendireği", "Fish") +
      He(13, "Karaburun Limanı", "Anchor", "blue") +
      "<small>Balıkçılık kurgusaldır. Gerçek avlanma izinleri, yerleri veya mevsimleri için rehber değildir.</small>",
    (i) => e0(+i),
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
