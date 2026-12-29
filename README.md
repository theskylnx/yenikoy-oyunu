# Yeniköy – Karadeniz Çiftliği

İstanbul Arnavutköy’de çiftlik işleri, komşuluk ve Karadeniz kıyısını konu alan tarayıcı oyunu.

## Oynama

- `dist/index.html` tek başına açılabilir. Yerel HTTP sunucusu için depo kökünde `python -m http.server 8000 --directory dist` çalıştırın.
- [Standart görünüm](http://localhost:8000/) WebGL 2 ile açılır. Bağlam veya sahne başlatılamazsa otomatik olarak Canvas 2D devreye girer.
- [Hafif görünüm](http://localhost:8000/?mode=2d) doğrudan Canvas 2D kullanır. Bu modda 3B sahne veya GPU bağlamı kurulmaz. Her iki görünümde aynı HTML indirilir.
- Ayarlardan görünüm değiştirilebilir. Aynı site adresinde ve tarayıcı profilinde üç kayıt yuvası iki mod arasında paylaşılır. Ayrı bir alan adına veya cihaza kayıtlar kendiliğinden taşınmaz.
- WASD veya ok tuşlarıyla yürü, fare veya parmağınla sürükleyerek yön değiştir. E veya boşluk etkileşim, F traktör, R sahilde bisiklet, T sohbet, C kuzey, M harita, K köy hayatı, B çiftlik defteri, Esc menü. Dokunmatik ekranda sol kol ve sağdaki eylem düğmeleri kullanılabilir.

## Oyun

Köy hayatı düğmesiyle Emine’yi bulun. Beş komşunun evi, işi ve yürüyüş güzergâhı ayrı. Yolda olan komşuya gidebilir veya varışını bekleyebilirsiniz. Köy saati ile günü ileri sarın. 18.20’de kahvede çay servisi açılır. Her gün değişen beş siparişi hatırlayın. Kartpostal düğmesi o anki oyun görüntüsünü PNG olarak indirir.

Haritadaki Sokak rehberi, Yeniköy ve çevresindeki 50 adlandırılmış yola ve okula götürür. Tabelalar yol geometrisine göre yerleştirilmiştir. Ev atamaları, okul kapısı ve karakter rotaları temsili olarak tasarlanmıştır. [MEB](https://arnavutkoyyenikoyilkokulu.meb.k12.tr/) okulun adını Yeniköy İlkokulu, adresini Hilim Sokak No 6 olarak veriyor. [Arnavutköy Belediyesi](https://arnavutkoy.bel.tr/arnavutkoy/mahalleler/yenikoy-mahallesi) mahalledeki okullar ve camileri listeliyor.

 Köy kahvesi, Mimoza Sokağı ve kıyıda yapılan seçimler meydandaki düğünü ve sonraki siparişleri etkiler. Yön oku hedefin kuş uçuşu yönünü verir. Haritada 336K sekmesinden durak seçip duraktaki 336K düğmesiyle yolculuğa çıkabilirsiniz.

Dokuz çiftlik ve kıyı görevine sol üstteki karttan ulaşılır. Yeni sezon para, hayvanlar, ürünler, komşuluk ve balık rekorlarını korur.

## Merkez turu

Harita menüsünde Yeniköy veya Merkez sekmesini açın. ŞOK Market, Dükkânlar, Cami avlusu ve Karaağaç Cd. düğmeleri iki görünümde aynı konuma gider. Market ve cami dışarıdan görülebilir.

Mayıs 2024 Street View görsel referansları [Özgürlük Caddesi](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=41.3179579,28.7225124&heading=66), [kavşak](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=41.3182181,28.7229551&heading=313) ve [Karaağaç Caddesi](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=41.318446,28.7231107&heading=259). Yedi binanın kat sayısı ve cephesi için tahminler src/centre-data.js içinde. Market için eklenen yaklaşık bina ve sokak adı düzeltmesi çalışma sırasında uygulanır. Ham veri dosyası değişmez. Dükkânların bugünkü faaliyeti, kat yükseklikleri ve görünmeyen yüzler doğrulanmadı.

## Kaynaklar ve sınırlar

Görsel referanslar arasında [Sahil Caddesi panoraması](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=41.3263509,28.7223337) (Lika Tanıtım, Eylül 2023), [Özgürlük Caddesi panoraması](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=41.3179579,28.7225124) (Google Street View, Mayıs 2024) ve [Yeniköy uydu görünümü](https://www.google.com/maps/@?api=1&map_action=map&center=41.322,28.722&zoom=15&basemap=satellite) bulunuyor. Panorama ve Google uydu görselleri oyun paketine eklenmedi. Oyun kendi harita verisindeki 1.008 bina izini ve Sentinel katmanını kullanıyor. Kat sayıları, çatı tipleri, balkonlar, sokak aydınlatması, bordürler ve plaj donanımı temsili. Sokak adları ve bina izleri güncel durumdan farklı olabilir.

- Yayımlanmış üçüncü sürümün haritası kullanılır. Yol ve kıyı geometrisi © [OpenStreetMap katkıcıları](https://www.openstreetmap.org/copyright), ek bina izleri [Microsoft](https://github.com/microsoft/GlobalMLBuildingFootprints) (ODbL). Yükseklikler Copernicus DEM GLO-30. Modified Copernicus DEM data (2021). Contains modified Copernicus Sentinel data 2025 (22.07.2025).
- [Ceylin Arslan, Yıkmak ve Yaratmak Arasında, Yeniköy Örneği](https://dergipark.org.tr/en/download/article-file/4415122#page=21) araka ve yerel üretimle ilgili saha verileri içerir. [İstanbul Üniversitesi tezindeki köy gözlemleri](https://nek.istanbul.edu.tr/ekos/TEZ/59701.pdf) kahve, incir reçeli ve düğün sahnelerine esin verdi.
- [İETT 336K](https://iett.istanbul/RouteDetail?hkod=336K) hattının ilk beş durağı oyunda temsil edilir. Durakların konumu, binaların cepheleri, yükseklikleri ve etkileşim yerleri yaklaşık olarak modellenmiştir. Karakterler ve siparişler kurgu, sefer süreleri oyun içindir. Oyun gerçek ulaşım, avlanma veya yüzme rehberi olarak kullanılamaz.

## Geliştirme

`node build.cjs` komutu `src` dizinindeki oyun kodunu, CSS’i ve arazi bölümlerini `dist/index.html` içindeki işaretlenmiş alanlara yerleştirir ve JavaScript sözdizimini denetler. HTML aynı zamanda özgün gömülü motor, harita, sesler, dokular ve fontlar için ana şablondur. Derlemeden önce silmeyin. `dist/yenikoy-map.json` gömülü haritanın inceleme kopyasıdır.

Tarayıcı testleri için Node.js, Chrome ve `npm install --no-save --no-package-lock playwright-core` gerekir. `node --test --test-concurrency=1 tests/game.cjs tests/linux.cjs` ile çalıştırın. Chrome standart konumda değilse CHROME_PATH değişkenini ayarlayın. Her test geçici bir tarayıcı profili açar.

Her geliştirici ayrı bir dalda çalışır. Test edilen değişiklikler Pull Request ile main dalına alınır. GitHub ve Sites yayınları birbirinden bağımsızdır.
