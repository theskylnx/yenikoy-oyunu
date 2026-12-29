function Rr() {
  wA(
    "Arnavutköy Belediyesi",
    "<h2>Yeniköy’ü keşfet</h2><p>Belediyenin düzenlediği 3. Yeniköy Karpuz Festivali’nde üreticiler en ağır karpuz için yarıştı. Ziyaretçilere 10 ton karpuz ikram edildi.</p>" +
      He(3, "Festivale katıl", "Trophy") +
      "<p>Belediyenin 5.078 m² alana kurduğu Yeniköy Parkı’nda 2.995 m² yeşil alan, çocuk oyun alanları ve spor sahaları bulunuyor.</p>" +
      He(5, "Halı sahada oyna", "Goal") +
      "<h2>Kıyıda bir gün</h2>" +
      qt(
        "Karaburun Plajı",
        "Mavi Bayrak, erişilebilir kıyı ve Sıfır Atık etkinliği",
        He("coast", "Keşfet", "Waves"),
      ) +
      qt(
        "Karaburun Liman Sosyal Tesisi",
        "Rıhtımdan mendireğe ve teknelere bak, oltanı at.",
        He(14, "Gez", "House"),
      ) +
      qt(
        "Üreticiye destek",
        "Bakanlık desteğiyle belediyenin ev sahipliğinde yapılan dağıtımda 34 arıcıya 340 kovan verildi.",
        He(10, "Arılık", "Flower2"),
      ) +
      "<small>" +
      JP("arnavutkoy/tesislerimiz/sosyal-tesisler/karaburun-liman-sosyal-tesisi", "Liman tesisi") +
      " • " +
      qP("arnavutkoyde-tarimsal-uretime-buyuk-destek", "Tarım desteği") +
      " • " +
      JP("guncel/haberler/yenikoy-karpuz-festivali-lezzet-ve-coskuya-sahne-oldu", "Festival haberi") +
      " • " +
      JP("arnavutkoy/parklar/yenikoy-parki", "Park bilgileri") +
      " • " +
      JP("arnavutkoy/tesislerimiz/hali-sahalar/yenikoy-parki-hali-sahasi", "Halı saha") +
      "</small><small>Bağımsız tanıtım oyunu. Mekânlar yaklaşık modellenmiştir. Yarışmalar, bisiklet ve balıkçılık oyun içi etkinliklerdir.</small>",
    (i) => (i === "coast" ? Fc() : e0(+i)),
  );
}
function A2() {
  wA(
    "Ayarlar",
    (XA ? "" : He("save", "Oyunu kaydet", "FolderOpen") + He("home", "Ana menü", "House", "blue")) +
      qt("Ses efektleri", "", He("audio", x.sound ? "Açık" : "Kapalı")) +
      qt(
        "Görüntü",
        flatMode ? "Canvas 2D • Akıcı modda çözünürlük azalır." : "WebGL 2 • Akıcı modda gölgeler kapanır.",
        He("render", x.quality ? "Yüksek" : "Akıcı"),
      ) +
      qt(
        "Karadeniz",
        "Hava ve dalga koşulları",
        He("water", ["Değişken", "Sakin", "Dalgalı", "Yağmurlu"][x.weather]),
      ) +
      He("mode", flatMode ? "3B modunu dene" : "Canvas 2D moduna geç", "Map", "blue") +
      He("full", "Tam ekran", "SlidersHorizontal", "blue") +
      He("info", "Nasıl oynanır?", "NotebookTabs") +
      He("bel", "Arnavutköy Belediyesi", "MapPin", "blue") +
      "<small>Her 5 saniyede bir otomatik kayıt yapılır. " +
      Kv() +
      "</small>",
    (i) => {
      if (i === "mode") {
        $A();
        if (!xc && !XA) {
          t0();
          Yt("Kalıcı kayıt olmadan mod değiştirilemez.");
          return;
        }
        const url = new URL(location.href);
        if (flatMode) url.searchParams.delete("mode");
        else url.searchParams.set("mode", "2d");
        if (url.href === location.href) location.reload();
        else location.assign(url);
        return;
      }
      if (i === "save") {
        ($A(), t0(), Yt(xc ? "Kayıt " + wi + " güncellendi" : "Kayıt alanı kullanılamıyor"));
        return;
      }
      if (i === "home") {
        ($A(), Kc());
        return;
      }
      if (
        (i === "audio" && ((x.sound = !x.sound), oA()),
        i === "render" && ((x.quality = !x.quality), $P()),
        i === "water" && (x.weather = (x.weather + 1) % 4),
        i === "full")
      ) {
        (t0(),
          document.fullscreenElement
            ? document.exitFullscreen()
            : document.documentElement.requestFullscreen
              ? document.documentElement.requestFullscreen().catch(() => Yt("Tam ekran desteklenmiyor"))
              : Yt("Tam ekran bu cihazda desteklenmiyor"));
        return;
      }
      if (i === "info") return Cu();
      if (i === "bel") return Rr();
      (Vc(), $A(), A2());
    },
  );
}
function Kv() {
  return 'Harita © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap katkıcıları</a> (ODbL). Yükseklikler Copernicus DEM GLO-30 verisinden uyarlanmıştır. Modified Copernicus DEM data (2021). Ek bina izleri © <a target="_blank" rel="noopener" href="https://github.com/microsoft/GlobalMLBuildingFootprints">Microsoft</a> (ODbL). Cepheler, yükseklikler ve çiftlik temsildir.';
}
function Cu() {
  wA(
    "Nasıl oynanır?",
    (flatMode
      ? "<p>Canvas 2D modunda oyuncu ekranın ortasında kalır. Haritayı döndürmek için zemini sağa veya sola sürükle. Pusula ile kuzeye dön.</p>"
      : "") +
      "<p>Köy hayatı düğmesiyle (K) düğün hazırlıklarına katıl. Komşuna git veya yön okunu takip et. Karşısında Konuş düğmesine dokun ya da E’ye bas.</p><p>Sol kol ile hareket et, ekranda sürükleyerek etrafa bak. Pusula düğmesiyle bakışını ortala. Sağdaki yeşil düğme yakındaki işi yapar.</p><p>Bilgisayarda WASD ile yürü, fareyi sürükleyerek bak. T ile misafirinle sohbet et. E ile etkileşime gir, F ile traktöre bin veya in. R bisiklet, C bakışı ortala, M harita, B çanta, Esc menü.</p><p>Görev kartı seni sıradaki işe götürür. Haritada bisiklet yolunu seç ve ileri sür. Balık için Yeniköy Mendireği veya Karaburun Limanı’na git. Oltayı at, şamandıra battığında Çek’e dokun.</p><p>Ürünler 70 saniyede büyür. Sulama aparatıyla bekleme süresini kısaltabilirsin. Mandanın sütünden kaymak yapıp daha çok kazanabilirsin.</p><p>Denizde gücünü takip et. Yorulmadan kıyıya dön veya yardım çağır. Oyundaki kurtarma gerçek deniz koşullarını temsil etmez.</p>" +
      He("map", "Haritaya bak", "Map"),
    _i,
  );
}
var yc = ["Ekipmansız", "Biçerdöver", "Römork", "Sulama aparatı"];
function Gv() {
  wA(
    "Traktör ekipmanları",
    yc
      .map((i, e) =>
        qt(
          i,
          [
            "Tek başına sür",
            "Buğday sıralarını otomatik biç",
            "Yanından geçtiğin tüm olgun karpuzları topla",
            "Hasat sonrası büyümeyi hızlandır",
          ][e],
          He(e, e === x.tool ? "Seçili" : e ? "Tak" : "Sök", "", e === x.tool ? "blue" : ""),
        ),
      )
      .join("") + He("field", "Buğday tarlasına git", "Wheat"),
    (i) => {
      if (i === "field") {
        (e0(2), Ps());
        return;
      }
      (e2(+i), t0(), oA(285), Yt(yc[+i]));
    },
  );
}
function Yo() {
  let i = x.fishValue + x.honey * 119 + x.mel * 34 + x.milk * 49 + x.cream * 94,
    e = 600 * (x.skill + 1);
  wA(
    "Çiftlik defteri",
    '<div class="row"><h2>' +
      Fo(x.money) +
      " ₺</h2><span>En iri karpuz • " +
      Iu() +
      "</span></div>" +
      qt("Karpuz × " + x.mel, "34 ₺ / adet") +
      qt("Süt × " + x.milk + " L", "49 ₺ / litre") +
      qt("Manda sütü × " + x.cream + " L", "94 ₺ / litre", He("cream", "Kaymak yap", "", "", x.cream < 2)) +
      qt("Bal × " + x.honey, "119 ₺ / kavanoz") +
      qt("Balık × " + x.fish, Fo(x.fishValue) + " ₺", He("fish", "Türler", "Fish")) +
      He("sell", "Ürünleri sat • " + Fo(i) + " ₺", "ShoppingBasket", "", !i) +
      qt("Yem × " + x.grain, "Hayvan başına 1 demet", He("feed", "+5 • 60 ₺", "", "", x.money < 60)) +
      qt(
        "Tarla seviyesi " + (x.skill + 1),
        "Her seviye hasadı 10 sn hızlandırır.",
        x.skill < 4 ? He("up", "Geliştir • " + e + " ₺", "", "", x.money < e) : "Tamam",
      ) +
      "<h2>Hayvanlarım</h2>" +
      zr
        .map((t, A) =>
          qt(
            t.name + " • " + (t.buff ? "Manda" : "İnek"),
            x.animal[A].own ? Tu(A) : "Ahırda yer var",
            He(
              "a" + A,
              x.animal[A].own ? "Yanına git" : "900 ₺",
              "",
              "",
              !x.animal[A].own && x.money < 900,
            ),
          ),
        )
        .join("") +
      He("fair", "Karpuz Festivali", "Trophy", "blue"),
    (t) => {
      if (t === "fish") return ku();
      if (t === "fair") return e0(3);
      if (
        (t === "cream" && ((x.cream -= 2), hs(290)),
        t === "sell" &&
          ((x.weights = {}),
          (x.fishValue = x.fish = x.honey = x.milk = x.cream = x.mel = x.best = 0),
          hs(i)),
        t === "up" && (x.skill++, (x.money -= e)),
        t === "feed" && ((x.grain += 5), (x.money -= 60)),
        t[0] === "a")
      ) {
        let A = +t[1],
          r = zr[A],
          o = x.animal[A];
        if (!o.own) ((x.money -= 900), (o.own = !0));
        else {
          (e0(1), (ze = r.x - 0.67), (Ve = r.z + 1.82), (Ft = -0.33), t0());
          return;
        }
      }
      ($A(), Yo());
    },
  );
}
function Tu(i) {
  let e = x.animal[i];
  return (
    "Sevgi " +
    e.love +
    "/5 • " +
    (e.feed
      ? e.brush
        ? e.ready > x.time
          ? "Sağıma " + Math.ceil(e.ready - x.time) + " sn"
          : "Süt hazır"
        : "Fırçalanmayı bekliyor"
      : "Yem bekliyor")
  );
}
function wu(i) {
  let e = x.animal[i],
    t = zr[i],
    A = (t.buff ? 2 : 4) + Mt(e.love / 2);
  wA(
    t.name + " • " + (t.buff ? "Manda" : "İnek"),
    "<h2>" +
      Tu(i) +
      "</h2><p>" +
      A +
      " litre " +
      (t.buff ? "manda sütü" : "süt") +
      " verebilir. Her sağımda güveni artar.</p>" +
      He(
        "food",
        e.feed ? "Karnı tok" : x.grain ? "Yem ver • " + x.grain + " demet kaldı" : "Yem al",
        "Wheat",
        "",
        e.feed,
      ) +
      He("brush", e.brush ? "Tüyleri temiz" : "Fırçala", "Heart", "", e.brush) +
      He("milk", "Süt sağ", "Milk", "blue", !e.brush || !e.feed || e.ready > x.time),
    (r) => {
      if (r === "food") {
        if (!x.grain) return Yo();
        ((e.feed = !0), x.grain--);
      }
      if ((r === "brush" && (e.brush = !0), r === "milk")) {
        ((x[t.buff ? "cream" : "milk"] += A),
          x.milked++,
          (e.feed = e.brush = !1),
          (e.love = TA(5, e.love + 1)),
          t0(),
          Ro("+" + A + " L"),
          Bi(),
          oA());
        return;
      }
      (e.feed && e.brush
        ? ((e.ready = x.time + 7), t0(), Yt(t.name + " mutlu! 7 sn sonra sütü hazır."))
        : wu(i),
        oA(430),
        $A());
    },
  );
}
function Z4(i) {
  if (!l0 || l0.walking || XA || PA || bt || VA) return;
  let { index: e, name: t, color: A, id: r, opening: o, replies: n, thanks: s } = l0;
  if (c0(l0.x, l0.z) >= 4.35) {
    Yt("Toprak yolun başında. Sohbet etmek için yaklaş.");
    return;
  }
  let a = x.chats[e] % n.length,
    P = x.shared === r,
    l = i || (x.bonds[e] && !P ? "Geçen seferki karpuzun tadı damağımda! " : "") + o;
  wA(
    t,
    '<div class="info" style="color:' +
      A +
      '">Komşuluk ♥ ' +
      x.bonds[e] +
      "</div><p>" +
      l +
      "</p>" +
      He("chat", n[a][0], "MessagesSquare", "blue") +
      He(
        "offer",
        P ? "Bugün ikram ettin" : x.mel ? "Karpuz ikram et • 1 adet" : "İkram için karpuz topla",
        "Heart",
        "",
        P || !x.mel,
      ) +
      He("bye", "Görüşürüz!"),
    (c) => {
      if (c === "bye") return t0();
      if (c === "offer" && x.mel && !P) {
        let u = TA(...Object.keys(x.weights).map(Number));
        (--x.weights[u] <= 0 && delete x.weights[u],
          --x.mel || (x.best = 0),
          (x.shared = r),
          x.bonds[e]++,
          $A(),
          oA(851),
          Z4(s));
      } else c === "chat" && (x.chats[e]++, $A(), Z4(n[a][1]));
    },
  );
}
Ze("visit").onclick = () => Z4();
function Iu() {
  return (x.best / 10).toFixed(1).replace(".", ",") + " kg";
}
function Ov() {
  let i = x.best >= 150 ? 600 : x.best >= 105 ? 360 : 180;
  wA(
    "Yeniköy Karpuz Festivali",
    "<h2>En Ağır Karpuz Yarışması</h2><p>Arnavutköy Belediyesi’nin festivalinden ilham alan yarışmaya en iri karpuzunla katıl. 15 kg ve üstü birincilik getirir!</p>" +
      qt(
        "Rekor adayın",
        x.mel ? Iu() : "Önce tarladan karpuz topla",
        He("enter", "Tarttır", "Trophy", "", !x.mel),
      ) +
      He("route", "Festivalin hikâyesi", "MapPin", "blue"),
    (e) => {
      if (e === "route") return Rr();
      let t = x.best >= 150 ? "Birinci oldun!" : x.best >= 105 ? "İkinci oldun!" : "Üçüncü oldun!";
      if (
        (x.mel--,
        x.fair++,
        --x.weights[x.best] <= 0 && delete x.weights[x.best],
        (x.best = sA(0, ...Object.keys(x.weights).map(Number))),
        hs(i),
        Bi(),
        x.finale)
      )
        return Qu();
      wA(
        t,
        "<p>Festival ödülün " +
          i +
          " ₺. Yeni mahsulle tekrar yarışabilirsin.</p>" +
          He("go", "Tarlaya dön", "Sprout"),
        () => e0(0),
      );
    },
  );
}
function Yc(i) {
  if (x.crop[i] > x.time) return;
  let e = 67 + Mt(103 * (((13 * i) % 17) / 17)) + Mt(10 * Math.random());
  ((x.crop[i] = x.time + 70 - x.skill * 10),
    x.picked++,
    x.mel++,
    (x.weights[e] = (x.weights[e] || 0) + 1),
    (x.best = sA(x.best, e)),
    (vu = 0.28),
    Ro("+" + (e / 10).toFixed(1).replace(".", ",") + " kg"),
    oA(490),
    Bi());
}
function Sc() {
  let i = -1,
    e = 3.65;
  return (
    os.forEach((t, A) => {
      let r = c0(t.x, t.z) + 1.3 * sA(0, (t.z - Ve) * nt(Ft) + (t.x - ze) * me(Ft));
      r < e && !(x.crop[A] > x.time) && ((e = r), (i = A));
    }),
    i
  );
}
function _P(i = !1) {
  VA ||
    bt ||
    zA ||
    aA ||
    di(ze, Ve) ||
    (PA
      ? ((PA = w0 = !1), (ii = br = 0), (_A = 0.181), Yt("Bisikletten indin"))
      : ((PA = !0),
        (w0 = i),
        (_A = 0.316),
        (ii = br = 0),
        i ? ((Sr = 8), (Ft = 1.085)) : (Ft = ze < -1950 ? 1.085 : -2.01),
        Yt(
          i ? "Yol takibi açık • İleri sür, geri çekerek frenle" : "Sol kolla sür • Geri çekerek frenle",
          3300,
        )),
    oA(784),
    $A(),
    Ii());
}
function Nv(i, e, t) {
  if ((w0 && ot(e) > 0.55 && ((w0 = !1), Yt("Serbest sürüş")), w0)) {
    for (; Sr < Ei.length - 1 && c0(...Ei[Sr]) < 2.1;) Sr++;
    let [n, s] = Ei[Sr],
      a = Math.atan2(ze - n, Ve - s) - Ft;
    ((e = wt(-Math.atan2(me(a), nt(a)) * 4, -1, 1)),
      Sr === Ei.length - 1 && c0(n, s) < 3 && ((w0 = !1), (ii = 0), Yt("Yolun sonuna geldin.")));
  }
  ((br = LA(br, e, wt(i * 8))),
    (Ft -= br * i * 1.84),
    (ii = wt(ii + i * (t > 0 ? t * 4.27 : t < 0 ? t * 9.2 : -1.84), 0, Ve - Dt(ze) < 32 ? 5.25 : 8.79)));
  let A = ii * i,
    r = ze - me(Ft) * A,
    o = Ve - nt(Ft) * A;
  (!X4(r, o) && o > Dt(r) + 1.1 ? ((ze = r), (Ve = o), (x.pedals += A), (H4 += A * 2.4)) : (ii = 0),
    (kr = 0),
    x.route < is.length &&
      c0(...is[x.route]) < 4.5 &&
      (x.route++,
      oA(630),
      Ro(x.route + " / " + is.length),
      x.route === is.length && (Yt("Sahil turunu tamamladın!"), (w0 = !1)),
      Bi()));
}
function Ps() {
  if (((aA = 0), PA)) {
    _P();
    return;
  }
  if (!(VA || zA)) {
    if (bt) {
      ((bt = !1), (Ft = u0 + Ti), (Ti = 0));
      for (let i of [fe / 2, -fe / 2, 0, fe]) {
        let e = ze + 2.3 * me(u0 + i),
          t = Ve + 2.3 * nt(u0 + i);
        if (!X4(e, t) && t > Dt(e)) {
          ((ze = e), (Ve = t));
          break;
        }
      }
    } else
      ((bt = !0), (Ti = 0), (ze = L0), (Ve = b0), (_A = 0.161), Yt(yc[x.tool] + " • Ekipman seçebilirsin"));
    (oA(205), Ii());
  }
}
function Wv() {
  (x.tool === 1 &&
    b4.forEach(({ x: i }, e) => {
      ot(ze - i) < 2.36 &&
        ot(Ve - 2) < 13.56 &&
        !(x.cut[e] > x.time) &&
        ((x.cut[e] = x.time + 83), (x.grain += 6), x.harvest++, Ro("+6 yem"), oA(325), Bi());
    }),
    (x.tool === 2 || x.tool === 3) &&
      os.forEach((i, e) => {
        c0(i.x, i.z) < 2.72 &&
          (x.tool === 2 && !(x.crop[e] > x.time) && Yc(e),
          x.tool === 3 && x.crop[e] > x.time + 9 && ((x.crop[e] = x.time + 9), Ro("Sulandı"), oA(590)));
      }));
}
function Bu() {
  !VA ||
    zA ||
    ((zA = 5),
    (_A = 0.161),
    gs(),
    Yt(ri <= 0 ? "Gücün tükendi! Cankurtaran yolda." : "Cankurtaran yardımına geliyor.", 3500));
}
function Jv(i) {
  zA -= i;
  let e = wt(1 - zA / 5),
    t = wt(e / 0.53),
    A = ze < -1950 ? Jt - 7 : 7,
    r = LA(A, ze + 1, t),
    o = LA(Dt(A) - 3, Ve, t);
  (e > 0.53 && ((Ve = LA(Ve, Dt(ze) - 1, wt(i / (zA + 0.08)))), (o = Ve), (r = ze + 1)),
    !flatMode && bo.position.set(r, wr(r, o), o),
    !flatMode && N5.g.position.set(r, bo.position.y + 0.56, o),
    (Ft = Math.atan2(ze - r, Ve - o)),
    zA <= 0 &&
      ((zA = 0), e0(ze < -1950 ? 8 : 4), Yt("Cankurtaran seni kıyıya çıkardı. Güvendesin!", 3200)));
}
function Du(i, e) {
  let t = Ze(i);
  t.dataset.tag !== e[0] + e[1] &&
    ((t.dataset.tag = e[0] + e[1]),
    (t.firstElementChild.innerHTML = xr(e[0])),
    (t.lastElementChild.textContent = e[1]));
}
