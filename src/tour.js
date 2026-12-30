let tourActive = false, tourStart, tourIndex;
const postcards = [
  ["Yeniköy Meydanı", "Camiden çıkınca kahveye uğra. Akşam köylüler burada buluşuyor.", -146.6, 688.6, -.482, -.28, 115],
  ["Özgürlük Caddesi", "Meydanın köşesinden Ece Sokak’a bak. Kepenklerin üzerinde tuğla duvarlar yükseliyor.", -143.34, 691.36, 1.12, -.22, 139],
  ["Okul bahçesi", "Yerdeki sarı halka, saha çizgileri ve pota… Teneffüs zili çalsa ilk hangi oyuna koşardın?", -257, 586, -.46, -.08, 172],
  ["Karpuz tarlası", "Yeniköy Karpuz Festivali’nde en ağır karpuz yarışır. İrisini ayır, birini de dilimleyip ye.", 0, 0, 0, .15, 220],
  ["Sahil Büfe", "Sahil Caddesi’nde yeşil çatının yanında kısa bir mola. Arkasında Karadeniz var.", -246, -239, .46, -.05, 342],
  ["Karaburun Limanı", "Oltanı al, mendirekte bir yer seç. Balık vurunca hemen çek.", -3417.5, -2179, -1.38, .14, 390],
  ["Yeniköy sahili", "Kumdan suya doğru yürü. Şamandıraların arasında yüzme turu seni bekliyor.", 19, Dt(19)+6, 1.26, .03, 505],
  ["Karadeniz’de gün batımı", "Yeniköy’de bir gün bitti. Şimdi kendi hikâyeni başlat.", -112, Dt(-112)+1.5, 1.3, -.17, 689],
];
const tourPanel = document.createElement("section");
tourPanel.id = "postcards";
tourPanel.hidden = true;
tourPanel.innerHTML = '<small></small><strong></strong><p></p><div><button>Geri</button><button>İleri</button><button>Menü</button></div>';
document.body.append(tourPanel);
Ze("files").insertAdjacentHTML("afterend", '<button id="villageTour">Köy turu</button>');
const tourRow = document.createElement("div");
tourRow.id = "tourRow";
Ze("files").before(tourRow);
tourRow.append(Ze("files"), Ze("villageTour"));
function tourShow(n) {
  tourIndex = (n+postcards.length)%postcards.length;
  tourStart = performance.now();
  const [title, line, px, pz, yaw, pitch, time] = postcards[tourIndex];
  ze = px; Ve = pz; Ft = yaw; _A = pitch; x.time = time;
  tourPanel.children[0].textContent = "ARNAVUTKÖY  •  İSTANBUL     " + (tourIndex+1) + " / " + postcards.length;
  tourPanel.children[1].textContent = title;
  tourPanel.children[2].textContent = line;
}
function tourTick() {
  const t = (performance.now()-tourStart)/1000;
  if (t >= 8) return tourShow(tourIndex+1);
  Ft = postcards[tourIndex][4] - .14*Math.cos(t*Math.PI/8);
}
Ze("villageTour").onclick = () => {
  tourActive = true;
  Ze("intro").hidden = true;
  tourPanel.hidden = false;
  tourShow(0);
};
function tourClose() {
  tourActive = false;
  tourPanel.hidden = true;
  Kc();
}
const tourButtons = tourPanel.querySelectorAll("button");
tourButtons[0].onclick = () => tourShow(tourIndex-1);
tourButtons[1].onclick = () => tourShow(tourIndex+1);
tourButtons[2].onclick = tourClose;

