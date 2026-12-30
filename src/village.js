// Yerel x doğuya, z güneye artar. Kurgusal komşular yolun hemen yanında.
const villagePlaces = [
  {
    id: "garden",
    name: "Araka bostanı",
    short: "Bostan",
    x: -9,
    z: -21,
    yaw: 0,
    person: "Emine",
    job: "Bir avuç araka",
    icon: "Sprout",
  },
  {
    id: "coffee",
    name: "Köy kahvesi",
    short: "Kahve",
    x: -144,
    z: 681.5,
    yaw: 0.19,
    person: "Cemil",
    job: "Dördüncü sandalye",
    icon: "MessagesSquare",
  },
  {
    id: "fig",
    name: "Mimoza Sokağı",
    short: "Mimoza",
    x: -205,
    z: 652,
    yaw: -0.16,
    person: "Naciye",
    job: "İncir kazanı",
    icon: "Flower2",
  },
  {
    id: "shore",
    name: "Balıkçı ağı",
    short: "Balıkçı",
    x: 119,
    z: Dt(119) + 10,
    yaw: -0.4,
    person: "Salih",
    job: "Kıyı payı",
    icon: "Fish",
  },
  {
    id: "square",
    name: "Köy meydanı",
    short: "Meydan",
    x: -149,
    z: 694,
    yaw: 0.13,
    person: "Murat",
    job: "Meydan düğünü",
    icon: "House",
  },
];
const villageDay = () => 1 + Math.floor(x.time / 720);
let currentFarm;
function villageState() {
  if (currentFarm !== x) {
    currentFarm = x;
    const v = x.village || {};
    const count = (n, max) => (Number.isInteger(n) ? Math.min(max, Math.max(0, n)) : 0);
    x.village = {
      garden: v.garden,
      melonUntil: Math.min(validTime(v.melonUntil), x.time + 65),
      plots: restorePlots(v.plots),
      swimBest: count(v.swimBest, 999999),
      coastDay: count(v.coastDay, villageDay()),
      coastMarks: count(v.coastMarks, 7),
      coastLast: count(v.coastLast, villageDay()),
      coastStreak: count(v.coastStreak, villageDay()),
      coastWins: count(v.coastWins, villageDay()),
      stage: count(v.stage, 5),
      hearts: count(v.hearts, 99),
      pods: count(v.pods, 7),
      seeds: v.seeds === true,
      tea: v.tea === true,
      honey: v.honey === true,
      fish: v.fish === true,
      chairs: count(v.chairs, 3),
      orders: count(v.orders, 99999),
      served: count(v.served, villageDay()),
      harvest: count(v.harvest, villageDay()),
      teaDay: count(v.teaDay, villageDay()),
      rounds: count(v.rounds, 999999),
      bestTea: count(v.bestTea, 5),
      following: v.following === true,
      guideDismissed: v.guideDismissed === true,
    };
  }
  return x.village;
}
const villageOrders = [
  {
    item: "milk",
    qty: 2,
    label: "2 L inek sütü",
    pay: 175,
    text: "Sabah çayı için sütlü kek yapacağım. Sağım bitti mi?",
    dest: 1,
  },
  {
    item: "honey",
    qty: 1,
    label: "1 kavanoz bal",
    pay: 200,
    text: "Boğazım yandı da bir kaşık bal iyi gelir dedim.",
    dest: 10,
  },
  {
    item: "cream",
    qty: 2,
    label: "2 L manda sütü",
    pay: 335,
    text: "Bugün incirin yanına kaymak koyalım diyorum.",
    dest: 1,
  },
  {
    item: "fish",
    qty: 1,
    label: "1 balık",
    pay: 105,
    text: "Kıyıdan dönenlerin karnı aç. Tavayı koydum, sende balık var mı?",
    dest: 12,
  },
  {
    item: "mel",
    qty: 2,
    label: "2 karpuz",
    pay: 145,
    text: "Meydanı süpürdük. Çalışanlara birer dilim karpuz keselim mi?",
    dest: 0,
  },
];
function currentStop() {
  const v = villageState();
  return v.stage < 5 ? v.stage : (villageDay() - 1) % villagePlaces.length;
}
// Sokak adı için yakındaki yol üzerindeki en kısa izdüşümü bul.
const streets = dA.roads.flatMap(([rawName, width, path]) =>
  !rawName
    ? []
    : path.slice(1).map(([x, z], i) => {
        const [x0, z0] = path[i],
          dx = x - x0,
          dz = z - z0;
        return {
          name: rawName === "Hillim Sokağı" ? "Hilim Sokağı" : rawName,
          x0,
          z0,
          dx,
          dz,
          length: dx * dx + dz * dz || 1,
          radius: width / 2 + 5,
        };
      }),
);
let checkStreetAt = 0,
  streetName = "";
function guideFirstHarvest(count) {
  const v = villageState();
  if (x.picked !== count || v.stage !== 0 || v.pods || v.following || v.guideDismissed) return;
  v.following = true;
  Yt("İlk hasat! Köy hayatı okunu izle veya dokunup Emine’ye git.", 4500);
}
function updateVillageHud() {
  const v = villageState(),
    stop = currentStop(),
    p = residentsNow()[stop];
  const button = Ze("village"),
    hint = button.lastElementChild;
  let label = v.stage === 5 ? (v.served === villageDay() ? "Gün tamam" : "Günün işi") : p.person;
  if (v.following) {
    const metres = Math.round(c0(p.x, p.z));
    const canTalk = nearbyVillager() === stop && !bt && !PA && !VA && !aA;
    label = canTalk ? "Konuş" : metres + " m";
    button.setAttribute("aria-label", "Köy hayatı · " + p.person + " · " + p.label + " · " + label);
    button.style.setProperty("--bearing", Ft - Math.atan2(ze - p.x, Ve - p.z) + "rad");
  }
  if (!v.following) button.removeAttribute("aria-label");
  button.classList.toggle("following", v.following);
  if (hint.textContent !== label) hint.textContent = label;
  if (rA >= checkStreetAt || checkStreetAt - rA > 0.4 || !kr) {
    if (kr || checkStreetAt === 0 || Math.hypot(ze - lastStreetX, Ve - lastStreetZ) > 0.3) {
      let nearest = Infinity;
      streetName = "";
      for (const s of streets) {
        const dx = ze - s.x0,
          dz = Ve - s.z0;
        const t = wt((dx * s.dx + dz * s.dz) / s.length);
        const d = (dx - s.dx * t) ** 2 + (dz - s.dz * t) ** 2;
        if (d < nearest && d < s.radius * s.radius) {
          streetName = s.name;
          nearest = d;
        }
      }
      lastStreetX = ze;
      lastStreetZ = Ve;
      checkStreetAt = rA + 0.36;
    }
  }
  const near = nearbyVillager();
  if (near >= 0) T0("area", residentsNow()[near].person);
  else if (streetName && !VA) T0("area", streetName);
}
let lastStreetX = 0,
  lastStreetZ = 0;
function villageBook() {
  const v = villageState(),
    stop = currentStop(),
    p = villagePlaces[stop],
    people = residentsNow(),
    target = people[stop],
    done = v.stage === 5,
    today = done && v.served === villageDay();
  const order = villageOrders[stop];
  const title = today ? "Bugünlük işler bitti" : done ? "Komşu siparişi" : p.job;
  let action = nearbyVillager() === stop && !bt && !PA && !VA && !aA;
  const notes = [
    v.seeds
      ? "Tohumluk ayırdın. Yeni günde bostandan yem alabilirsin."
      : "Arakayı sattın. Emine kasayı pazara yolladı.",
    v.tea ? "Çaylar senden, sandalyeler Cemil’den." : "Cemil’e okeyde yardım ettin.",
    v.honey ? "İncirleri kendi balınla tatlandırdın." : "Naciye’nin kazanını birlikte çevirdiniz.",
    v.fish ? "Tuttuğun balık ortak sofraya gitti." : "Salih’in ağını onardın.",
    "Düğün kuruldu. Yarın yine bir komşunun işi var.",
  ];
  wA(
    "Köy hayatı",
    '<div class="v-cover"><small>YENİKÖY &nbsp; / &nbsp; ' +
      villageDay() +
      ". GÜN &nbsp; · &nbsp; ♥ " +
      v.hearts +
      "</small><h2>" +
      title +
      "</h2><p>" +
      (today
        ? "Meydanı gez veya sabah yeni bir işe uyan."
        : done
          ? p.person + " senden " + order.label + " bekliyor."
          : stop === 0
            ? "Düğün pilavına araka lazım. Emine’yi bul ve üç yeşil arakayı ayıkla. " +
              target.label + " · " + Math.round(c0(target.x, target.z)) + " m"
            : "Düğün için elden ele bir sofra kur. " + p.person + " seni bekliyor.") +
      "</p></div>" +
      (!today
        ? He(
            "visit",
            action ? p.person + " ile konuş" : p.person + " · " + target.label + " • Git",
            p.icon,
          ) +
          He(
            "track",
            v.following ? "Yönü gizle" : "Yürüyerek bul • " + Math.round(c0(target.x, target.z)) + " m",
            "Compass",
            "blue",
          )
        : "") +
      '<div class="grid">' +
      He("clock", "Köy saati", "Sun", "blue") +
      He("photo", "Kartpostal", "Camera", "blue") +
      "</div>" +
      He("coastCard", coastSummary(), "Waves", "blue") +
      (people.every((p) => p.phase === "coffee") && v.teaDay !== villageDay()
        ? He("serve", "Çay servisi • Oyna", "Heart")
        : "<small>18.20’de kahvede çay servisi • Rekor " + v.bestTea + "/5</small>") +
      '<div class="v-list">' +
      villagePlaces
        .map(
          (place, i) =>
            '<button data-phase="' +
            people[i].phase +
            '" data-x="' +
            people[i].x +
            '" data-z="' +
            people[i].z +
            '" data-key="place' +
            i +
            '" class="' +
            (i === stop && !today ? "active" : "") +
            '"><i>' +
            xr(place.icon) +
            "</i><span>" +
            place.person +
            " · " +
            people[i].label +
            "<small>" +
            (i < v.stage ? notes[i] : place.job) +
            "</small></span><b>" +
            (i < v.stage ? "✓" : "›") +
            "</b></button>",
        )
        .join("") +
      "</div>" +
      (done ? He("rest", "Çiftliğe dön ve uyu", "House", "blue") : "") +
      "<small>Komşular ve olaylar kurgudur. " +
      (done ? v.orders + " sipariş teslim ettin." : "İşler kaldığın yerden devam eder.") +
      "</small>",
    (key) => {
      if (key === "clock") return villageClock();
      if (key === "photo") return postcard();
      if (key === "coastCard") return coastCard();
      if (key === "serve") {
        if (c0(-144, 683) > 7) travelVillage("coffee");
        return coffeeRound();
      }
      if (key === "track") {
        v.following = !v.following;
        if (!v.following) v.guideDismissed = true;
        t0();
        return;
      }
      if (key === "visit") return action ? villageTalk(stop) : travelVillage(p.id);
      if (key === "rest")
        return wA(
          "Günü bitir",
          "<p>Sabah 08.00’de çiftlikte uyanırsın. Bugünün siparişi değişir.</p>" +
            He("sleep", "Sabaha geç", "Sun") +
            He("back", "Vazgeç", "", "blue"),
          (k) => {
            if (k !== "sleep") return villageBook();
            x.time = villageDay() * 720;
            v.following = false;
            e0(0);
            Yt("Günaydın! Yeni bir sipariş var.");
          },
        );
      travelVillage(villagePlaces[+key.slice(5)].id);
    },
  );
}
function giveProduce(item, qty) {
  if (x[item] < qty) return false;
  if (item === "fish") x.fishValue -= Math.round((x.fishValue * qty) / x.fish);
  if (item === "mel") {
    for (let n = 0; n < qty; n++) {
      const weight = Math.min(...Object.keys(x.weights).map(Number));
      if (--x.weights[weight] <= 0) delete x.weights[weight];
    }
    x.best = Math.max(0, ...Object.keys(x.weights).map(Number));
  }
  x[item] -= qty;
  return true;
}
function finishVillage(index, hearts, cash, reply) {
  const v = villageState();
  if (v.stage !== index) return;
  v.stage++;
  v.hearts += hearts;
  if (cash) hs(cash);
  if (v.stage === 5) v.following = false;
  $A();
  const next = villagePlaces[v.stage];
  wA(
    next ? "Eline sağlık!" : "Düğün başladı!",
    '<div class="v-cover"><small>♥ +' +
      hearts +
      " KOMŞULUK" +
      (cash ? " &nbsp; · &nbsp; +" + cash + " ₺" : "") +
      "</small><h2>" +
      villagePlaces[index].person +
      "</h2><p>" +
      reply +
      "</p></div>" +
      (next ? He("next", next.name + " • " + next.person, "MapPin") : He("close", "Meydana dön", "House")) +
      He("book", "Köy hayatı", "NotebookTabs", "blue") +
      (next ? He("close", "Burada kal", "", "blue") : ""),
    (k) =>
      k === "book"
        ? villageBook()
        : k === "next"
          ? travelVillage(next.id)
          : !next
            ? arriveAt(villagePlaces[4], -1, "Düğün başladı!")
            : t0(),
  );
}
function villageTalk(index, message = "") {
  if (index < 0 || nearbyVillager() !== index || PA || VA || bt || aA || zA) return;
  const p = villagePlaces[index],
    v = villageState();
  const talk = (line, controls, go) => {
    wA(
      p.person + " • " + residentsNow()[index].label,
      '<div class="v-quote"><i>' +
        xr(p.icon) +
        "</i><p>" +
        (residentsNow()[index].phase === "coffee"
          ? [
              "Şu deniz havası çayı da tatlandırıyor. ",
              "Bir sandalye de sana çekelim. ",
              "Bugün fırında kalanları masaya getirdim. ",
              "Ağları serdim, nihayet ayaklarımı uzattım. ",
              "Bir el daha oynarız, değil mi? ",
            ][index]
          : "") +
        line +
        "</p></div>" +
        (message ? '<div class="v-note">' + message + "</div>" : "") +
        controls +
        He("book", "Köy hayatı", "NotebookTabs", "blue"),
      (k) => (k === "book" ? villageBook() : go(k)),
    );
  };
  const again = (msg) => villageTalk(index, msg);
  if (v.stage !== index) {
    const day = villageDay(),
      order = villageOrders[index],
      seed = index === 0 && v.seeds && v.harvest !== day;
    const active = v.stage === 5 && currentStop() === index && v.served !== day;
    const memory = [
      v.seeds
        ? "Senin ayırdığın tohumdan çıkanlara bak. Komşunun bahçesine de ektik."
        : "Geçen günkü kasanın parasını verdiler. Bu yıl da kendimize yetecek kadar ekeriz.",
      v.tea
        ? "Geçen çaylar sendendi, bugün ben ısmarlıyorum."
        : "Dördüncü yine yok. Taşları karıştırsak mı?",
      v.honey ? "O balın kokusu incire pek yakıştı." : "Bir kavanozu da kışa sakladım. Kar yağınca açarız.",
      v.fish ? "Getirdiğin balığı çocuklar bir çırpıda bitirdi." : "Düğümün sıkıymış, ağ hâlâ sapasağlam.",
      "Bak, en öndeki sandalye senin. Bütün köy buradayız.",
    ];
    return talk(
      active
        ? order.text
        : index < v.stage
          ? memory[index]
          : "Önce " + villagePlaces[v.stage].person + " ile bir konuş. Ben buradayım.",
      (active
        ? qt(
            order.label,
            "Elinde " + x[order.item] + " • " + order.pay + " ₺",
            He("give", "Teslim et", "", "", x[order.item] < order.qty),
          ) + He("get", Lr[order.dest][0] + " • Git", "MapPin")
        : "") +
        (seed ? He("seed", "Bostandan yem al • +2", "Wheat") : "") +
        (index === 1 && v.stage > 1 ? He("tiles", "Bir el daha oyna", "MessagesSquare") : "") +
        He("bye", "Görüşürüz!", "", "blue"),
      (k) => {
        if (k === "tiles") return playTiles(true);
        if (k === "get") return e0(order.dest);
        if (k === "seed" && seed) {
          v.harvest = day;
          x.grain += 2;
          $A();
          return again("İki demet yem aldın. Yarın tekrar uğra.");
        }
        if (k === "give" && active && giveProduce(order.item, order.qty)) {
          v.served = day;
          v.orders++;
          v.hearts = Math.min(99, v.hearts + 1);
          v.following = false;
          hs(order.pay);
          $A();
          return again("Sağ ol komşu! +" + order.pay + " ₺ · ♥ +1");
        }
        t0();
      },
    );
  }
  if (index === 0) {
    const ready = v.pods === 7;
    return talk(
      ready
        ? "Eskiden bu araka çuvalla mezata giderdi. Elinde son bir avuç kaldı. Tohumluğa ayıralım mı?"
        : "İç bezelyeye burada araka deriz. Düğün pilavı için yeşilleri ayıkla. Sararmışları dalında bırakalım.",
      ready
        ? He("save", "Tohumluk ayır • ♥ 3", "Sprout") +
            He("sell", "Pazara gönder • 125 ₺ · ♥ 1", "ShoppingBasket", "blue")
        : '<div class="v-pods">' +
            [0, 3, 1, 4, 2]
              .map((n) => {
                const picked = n < 3 && v.pods & (1 << n);
                return (
                  '<button class="' +
                  (n > 2 ? "dry" : "") +
                  '" data-key="pod' +
                  n +
                  '" aria-label="' +
                  (n > 2 ? "Sarı" : "Yeşil") +
                  ' araka" ' +
                  (picked ? "disabled" : "") +
                  ">" +
                  (picked ? "✓" : "<b></b><b></b><b></b>") +
                  "</button>"
                );
              })
              .join("") +
            "</div>",
      (k) => {
        if (!ready) {
          const n = +k.slice(3);
          if (n > 2) return again("Bu sararmış. Dalında kalsın.");
          v.pods |= 1 << n;
          oA(470 + n * 140);
          $A();
          return again("");
        }
        v.seeds = k === "save";
        v.harvest = villageDay();
        finishVillage(
          index,
          v.seeds ? 3 : 1,
          v.seeds ? 0 : 125,
          (v.seeds ? "Yarın gel, saplarını da hayvanlara yem yaparız. " : "Pazar parası senin. ") +
            "Kahveye uğra da Cemil’e sandalye işini hatırlat.",
        );
      },
    );
  }
  if (index === 1)
    return talk(
      "Sandalyeyi alırsın da önce şu eli bitirsek? Bir taş eksik. Olmadı, masaya çay söyle de kalkalım.",
      He("play", "Istakaya bak", "MessagesSquare") +
        He("tea", "Çayları ısmarla • 30 ₺", "Heart", "blue", x.money < 30),
      (k) => {
        if (k === "play") return playTiles(false);
        if (x.money < 30) return;
        x.money -= 30;
        v.tea = true;
        finishVillage(1, 3, 0, "Şu ince bellileri ben toplarım. Sen Mimoza’ya çık, Naciye kazanı kurdu.");
      },
    );
  if (index === 2)
    return talk(
      "İncirleri sabah topladım. Kazanı ben karıştırırım. Sen bal getirdin mi, yoksa altını sen mi tutacaksın?",
      He("honey", "Kendi balını kat • 1 kavanoz", "Flower2", "", !x.honey) +
        He("fire", "Ateşi ayarla", "Sun") +
        He("get", "Kovanlara git", "MapPin", "blue"),
      (k) => {
        if (k === "get") return e0(10);
        if (k === "fire") return tendFire();
        if (giveProduce("honey", 1)) {
          v.honey = true;
          finishVillage(2, 3, 165, "Bu kavanozların payı senin. Birini de kıyıda Salih’e veriver.");
        }
      },
    );
  if (index === 3)
    return talk(
      "Reçel mi o? Eline sağlık! Şu ağın gözleri kaçmış. Akşama ya bu ağı yetiştireceğiz ya senin sepetten bir balık ayıracağız.",
      He("give", "Sofraya balık bırak • 1 adet", "Fish", "", !x.fish) +
        He("net", "Ağı onar", "Hand") +
        He("catch", "Mendireğe git", "Anchor", "blue"),
      (k) => {
        if (k === "catch") return e0(12);
        if (k === "net") return mendNet();
        if (giveProduce("fish", 1)) {
          v.fish = true;
          finishVillage(3, 3, 0, "Bereketli olsun. Murat meydanda bekliyor, ben de balığı alıp geliyorum.");
        }
      },
    );
  return talk(
    "Kahveden sandalyeler geldi. Ortayı boş bırakalım, oynayacak yer olsun. Şu çemberi tamamlayalım mı?",
    He(
      "chair",
      ["İlk sırayı diz", "Karşı sırayı diz", "Çemberi tamamla"][Math.min(2, v.chairs)] +
        " · " +
        v.chairs +
        "/3",
      "House",
    ),
    () => {
      v.chairs++;
      if (v.chairs >= 3) {
        const prize = v.hearts >= 9 ? 520 : 300;
        return finishVillage(
          4,
          2,
          prize,
          (v.hearts >= 9 ? "Herkes seni yanına çağırıyor! " : "") +
            "Emine pilavı getirdi, Naciye reçelleri açtı. Yarın komşuların yeni siparişleri var.",
        );
      }
      t0();
      Yt("Sandalyeler dizildi • " + v.chairs + "/3 • Devam etmek için konuş");
    },
  );
}

function playTiles(practice) {
  const num = 2 + Math.floor(Math.random() * 10);
  const colors = ["#ad3328", "#15669b", "#262e34"];
  const c = Math.floor(Math.random() * colors.length);
  const choices = [
    [num, c],
    [num, (c + 1) % 3],
    [num + 1, c],
    [num - 1, (c + 2) % 3],
  ];
  for (let i = choices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [choices[i], choices[j]] = [choices[j], choices[i]];
  }
  const tile = (n, c) => '<b style="color:' + colors[c] + '">' + n + "</b>";
  function deal(note) {
    wA(
      "Cemil • Okey",
      '<p>Aynı renkten art arda üç taş diz. Ortaya hangisi gelir?</p><div class="v-rack">' +
        tile(num - 1, c) +
        "<b>?</b>" +
        tile(num + 1, c) +
        "</div>" +
        '<div class="v-rack hand">' +
        choices
          .map(
            ([n, col], i) =>
              '<button data-key="' +
              i +
              '" aria-label="' +
              ["Kırmızı", "Mavi", "Siyah"][col] +
              " " +
              n +
              '">' +
              tile(n, col) +
              "</button>",
          )
          .join("") +
        "</div>" +
        (note ? '<div class="v-note">' + note + "</div>" : "") +
        He("back", "Masadan kalk", "", "blue"),
      (k) => {
        if (k === "back") return villageTalk(1);
        const [n, col] = choices[+k];
        if (col !== c || n !== num)
          return deal(col !== c ? "Renk tutmadı." : "Sayıları küçükten büyüğe sırala.");
        if (practice) return villageTalk(1, "El senin! Çaylar benden.");
        finishVillage(
          1,
          2,
          0,
          "Tam yerine koydun! Sandalyeleri Murat’a ben götürürüm. Sen Mimoza’ya, Naciye’nin yanına uğra.",
        );
      },
    );
  }
  deal("");
}
function tendFire() {
  // Oyunun saati diyalog açıkken durur. İbre kendi animasyon saatini kullanır.
  let hits = 0;
  wA(
    "Naciye • İncir kazanı",
    '<p>İbre yeşil alandayken iki kez karıştır. Acele etme, reçel ağır ağır koyulaşır.</p><div class="v-heat"><b></b></div><div class="v-note" aria-live="polite">0 / 2</div>' +
      He("stir", "Karıştır", "Hand") +
      He("back", "Kazanın başından ayrıl", "", "blue"),
    (k) => {
      if (k === "back") return villageTalk(2);
      const bar = document.querySelector(".v-heat"),
        needle = bar.firstElementChild;
      const v =
        (needle.getBoundingClientRect().x + needle.offsetWidth / 2 - bar.getBoundingClientRect().x) /
        bar.offsetWidth;
      const success = Math.abs(v - 0.5) <= 0.18;
      if (success && ++hits === 2)
        return finishVillage(
          2,
          2,
          80,
          "Kıvamı tam oldu! Al şu kavanozu, Salih’e götür. Sahilde ağ örüyor.",
        );
      if (success) {
        const motion = needle.getAnimations()[0];
        if (motion) motion.currentTime = 0;
      }
      document.querySelector(".v-note").textContent =
        (success ? "Mis gibi koktu! " : v < 0.5 ? "Daha ısınmadı. " : "Fazla kızdı. ") + hits + " / 2";
    },
  );
}
function mendNet() {
  const broken = new Set();
  while (broken.size < 3) broken.add(Math.floor(Math.random() * 12));
  function show(note) {
    wA(
      "Salih • Ağ tamiri",
      '<p>Kopuk üç düğümü bul ve bağla.</p><div class="v-net">' +
        Array.from(
          { length: 12 },
          (_, i) =>
            '<button class="' +
            (broken.has(i) ? "gap" : "") +
            '" data-key="' +
            i +
            '" aria-label="' +
            (broken.has(i) ? "Kopuk" : "Sağlam") +
            ' düğüm"></button>',
        ).join("") +
        '</div><div class="v-note">' +
        note +
        "</div>" +
        He("back", "Kıyıya dön", "", "blue"),
      (k) => {
        if (k === "back") return villageTalk(3);
        if (!broken.delete(+k)) return show("O sağlam. Halkası açık olanları ara.");
        if (!broken.size)
          return finishVillage(
            3,
            2,
            90,
            "Ağ tamam! Sen Murat’a yetiş, meydanda sandalyeleri diziyor. Ben de peşinden gelirim.",
          );
        show("Kalan düğüm • " + broken.size);
      },
    );
  }
  show("Açık halkalara dokun.");
}
function yenikoyBeach() {
  wA(
    "Yeniköy Sahili",
    "<p>Batıda mendirek, doğuda Salih’in balık sepetleri. Köye dönmek için haritadan Merkez’i seç.</p>" +
      He(
        "swim",
        "Şamandıra yarışı" +
          (villageState().swimBest ? " · " + swimTime(villageState().swimBest) : " · 24 m"),
        "Waves",
        "blue",
      ) +
      He("shore", "Salih’in yanına git", "Fish") +
      He("coastCard", coastSummary(), "Trophy", "blue") +
      He("pier", "Yeniköy Mendireği", "Anchor") +
      He("west", "Karaburun Plajı", "Waves", "blue"),
    (k) => {
      if (k === "coastCard") return coastCard();
      if (k === "swim") return beginSwim();
      if (k === "shore") return travelVillage(k);
      if (k === "pier") return e0(12);
      Fc();
    },
  );
}
Ze("village").onclick = villageBook;
