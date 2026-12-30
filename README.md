# Yeniköy – Karadeniz Çiftliği

İstanbul Arnavutköy’de çiftlik işleri, komşuluk ve Karadeniz kıyısını konu alan tarayıcı oyunu.

## Oynama

- `dist/index.html` tek başına açılabilir. Yerel HTTP sunucusu için depo kökünde `python -m http.server 8000 --directory dist` çalıştırın.
- [Standart görünüm](http://localhost:8000/) WebGL 2 ile açılır. Bağlam veya sahne başlatılamazsa otomatik olarak Canvas 2D devreye girer.
- [Hafif görünüm](http://localhost:8000/?mode=2d) doğrudan Canvas 2D kullanır. Bu modda 3B sahne veya GPU bağlamı kurulmaz. Her iki görünümde aynı HTML indirilir.
- Ayarlardan görünüm değiştirilebilir. Aynı site adresinde ve tarayıcı profilinde üç kayıt yuvası iki mod arasında paylaşılır. Ayrı bir alan adına veya cihaza kayıtlar kendiliğinden taşınmaz.
- WASD veya ok tuşlarıyla yürü, fare veya parmağınla sürükleyerek yön değiştir. E veya boşluk etkileşim, F traktör, R sahilde bisiklet, T sohbet, C kuzey, M harita, K köy hayatı, B çiftlik defteri, Esc menü. Dokunmatik ekranda sol kol ve sağdaki eylem düğmeleri kullanılabilir.

## Oyun

- **Karpuz molası** için bir karpuz toplayıp çantadan Dilimle’yi seçin. Beyaz çizgi hedefteyken üç kez kesin. Ye düğmesi en hafif karpuzu tüketir ve isabet sayısına göre 35–65 saniyeliğine %25 yürüme hızı kazandırır. Vazgeçmek ücretsizdir.
- **Tarla pazarı** haritada ve çiftlik defterindedir. Batı tarlası, Ahır arkası ve Festival ovası oyun içi parsellerdir. Karpuz çantaya, mısır yemliğe gider. Ayçiçeği hasatta satılır. Sulama verimi ikiye katlar. Tapular ve ekimler kayıt yuvasında saklanır.

- Çiftlik defterinden **Sebze bahçesi** bölümünü açın. Araka, domates ve biber ekin. Bir kez sulanan sıra 15 saniye erken olgunlaşır ve beş kasa verir. Traktörün arka püskürtücüsü de sıraları sulayabilir. Her gün seçilen sebzenin ilk teslimatına 50 ₺ prim verilir.
- Yeniköy Sahili’nde **Sahil → Şamandıra yarışı** ile üç kapıdan geçin. Kişisel rekor aynı kayıt yuvasında korunur. Yardım düğmesi cankurtaranı çağırır.
- Sekiz balık türünün çıkma olasılığı saate ve av yerine göre değişir. Balık vurduktan sonra ilk 0,70 saniyede çekmek %30 prim kazandırır.

Köy hayatı düğmesiyle Emine’yi bulun. Beş komşunun evi, işi ve yürüyüş güzergâhı ayrı. Yolda olan komşuya gidebilir veya varışını bekleyebilirsiniz. Köy saati ile günü ileri sarın. 18.20’de kahvede çay servisi açılır. Her gün değişen beş siparişi hatırlayın. Kartpostal düğmesi o anki oyun görüntüsünü PNG olarak indirir.

Haritadaki Sokak rehberi, Yeniköy ve çevresindeki 50 adlandırılmış yola ve okula götürür. Tabelalar yol geometrisine göre yerleştirilmiştir. Ev atamaları, okul kapısı ve karakter rotaları temsili olarak tasarlanmıştır. [MEB](https://arnavutkoyyenikoyilkokulu.meb.k12.tr/) okulun adını Yeniköy İlkokulu, adresini Hilim Sokak No 6 olarak veriyor. [Arnavutköy Belediyesi](https://arnavutkoy.bel.tr/arnavutkoy/mahalleler/yenikoy-mahallesi) mahalledeki okullar ve camileri listeliyor.

 Köy kahvesi, Mimoza Sokağı ve kıyıda yapılan seçimler meydandaki düğünü ve sonraki siparişleri etkiler. Yön oku hedefin kuş uçuşu yönünü verir. Haritada 336K sekmesinden durak seçip duraktaki 336K düğmesiyle yolculuğa çıkabilirsiniz.

Dokuz çiftlik ve kıyı görevine sol üstteki karttan ulaşılır. Yeni sezon para, hayvanlar, ürünler, komşuluk ve balık rekorlarını korur.

## Merkez turu

Harita menüsünde Yeniköy veya Merkez sekmesini açın. ŞOK Market, Dükkânlar, Cami avlusu ve Karaağaç Cd. düğmeleri iki görünümde aynı konuma gider. Market ve cami dışarıdan görülebilir.

Mayıs 2024 Street View görsel referansları [Özgürlük Caddesi](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=41.3179579,28.7225124&heading=66), [kavşak](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=41.3182181,28.7229551&heading=313) ve [Karaağaç Caddesi](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=41.318446,28.7231107&heading=259). Yedi binanın kat sayısı ve cephesi için tahminler src/centre-data.js içinde. Market için eklenen yaklaşık bina ve sokak adı düzeltmesi çalışma sırasında uygulanır. Ham veri dosyası değişmez. Dükkânların bugünkü faaliyeti, kat yükseklikleri ve görünmeyen yüzler doğrulanmadı.

## Kaynaklar ve sınırlar

Görsel referanslar arasında [Sahil Caddesi panoraması](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=41.3263509,28.7223337) (Lika Tanıtım, Eylül 2023), [Özgürlük Caddesi panoraması](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=41.3179579,28.7225124) (Google Street View, Mayıs 2024) ve [Yeniköy uydu görünümü](https://www.google.com/maps/@?api=1&map_action=map&center=41.322,28.722&zoom=15&basemap=satellite) bulunuyor. Panorama ve Google uydu görselleri oyun paketine eklenmedi. Oyun 1.235 bina izi ile Sentinel katmanını kullanıyor. Bu sayıya yaklaşık market izi ve kıyı gerisindeki 191 yeni yapı dahil. Kat sayıları, çatı tipleri, balkonlar, sokak aydınlatması, bordürler ve plaj donanımı temsili. Sokak adları ve bina izleri güncel durumdan farklı olabilir.

- Yayımlanmış üçüncü sürümün haritası kullanılır. Yol ve kıyı geometrisi © [OpenStreetMap katkıcıları](https://www.openstreetmap.org/copyright), ek bina izleri [Microsoft](https://github.com/microsoft/GlobalMLBuildingFootprints) (ODbL). Yükseklikler Copernicus DEM GLO-30. Modified Copernicus DEM data (2021). Contains modified Copernicus Sentinel data 2025 (22.07.2025).
- [Ceylin Arslan, Yıkmak ve Yaratmak Arasında, Yeniköy Örneği](https://dergipark.org.tr/en/download/article-file/4415122#page=21) araka ve yerel üretimle ilgili saha verileri içerir. [İstanbul Üniversitesi tezindeki köy gözlemleri](https://nek.istanbul.edu.tr/ekos/TEZ/59701.pdf) kahve, incir reçeli ve düğün sahnelerine esin verdi.
- [İETT 336K](https://iett.istanbul/RouteDetail?hkod=336K) hattının ilk beş durağı oyunda temsil edilir. Durakların konumu, binaların cepheleri, yükseklikleri ve etkileşim yerleri yaklaşık olarak modellenmiştir. Karakterler ve siparişler kurgu, sefer süreleri oyun içindir. Oyun gerçek ulaşım, avlanma veya yüzme rehberi olarak kullanılamaz.

## Bina verisi

İki görünüm aynı 1.235 planı kullanır. Bir yatay oyun birimi bir metredir. [Binaları GeoJSON olarak aç](dist/yenikoy-buildings.geojson). Coğrafi dönüşüm 899 ortak bina merkezinden hesaplanmıştır. Metrekareler poligonun yatay alanını gösterir. Kadastro ölçümü değildir.

- src/additional-outlines.json içindeki ilk üç iz [OpenStreetMap](https://www.openstreetmap.org/copyright) katkıcılarından, devamındaki 39 iz [Microsoft Global ML Building Footprints](https://github.com/microsoft/GlobalMLBuildingFootprints) Türkiye 120323222 parçasından gelir. Yeni Microsoft verileri için [CDLA Permissive 2.0](dist/CDLA-Permissive-2.0.txt) geçerlidir.
- Üst üste gelen, yolları kesen ve küçük boyutlu bazı adaylar dışarıda tutuldu. Bu kaynaklar Yeniköy sınırları içinde eksiksiz bir envanter sunmaz. Harita yakın çevreyi de kapsar.
- src/plans.js çatı yönünü yapı sınırlarından, olası ana girişi yol yakınlığı ve cephe yönünden çıkarır. Veri setinde kat veya yükseklik bulunmadığında merkezdeki görsel tahminler, kalan yerlerde bina boyutlarına göre kurallar kullanılır. Çatı, kapı, renk ve pencere özellikleri modellenmiştir. Google görüntüleri paketlenmez.

İlk 1.051 adaydan aynı yapıyı temsil ettiği tahmin edilen yedi örtüşen iz oyun katmanında elendi. Kalan 18 izin kesişen kısımları komşu sınıra kırpıldı. `src/outline-fixes.json` anahtarları ilk haritadaki sıra numaralarıdır. İlk bina dizileri korunur. Derleme sırasında yinelenen köşe kümeleri ve kesişen kenarlar denetlenir.

[Kıyı gerisindeki 191 yeni iz](src/coastal-buildings.json) Microsoft Global ML Building Footprints Türkiye verisinden seçildi. K-001 ile K-191 arasındaki kimlikler oyun içi kayıtlardır. Her iz kendi poligonunu ve kaynak güven puanını taşır. Puan binanın sınıflandırmasına aittir, konum hassasiyetini ölçmez. 24–1.400 m² aralığındaki adaylarda en az 0,82 güven puanı arandı. Mevcut yapılar, yollar, bisiklet hattı, rıhtım, çiftlik ve etkinlik alanları ile çakışma riski taşıyan adaylar elendi. Bu ek katman çoğunlukla Karaburun tarafında, kıyının 260 oyun metresine kadar güneyindeki bir kuşağı kapsar.

## Kıyı

[Kıyı çizgisi ve 11 mendireğin ölçümleri](KIYI.md) · [Liman ve plaj yerleşim raporu](SAHIL-YAPILARI.md)

**Sahil karnesi** için Köy hayatı menüsünü aç. Aynı oyun gününde Yeniköy’de üç şamandıra kapısından geç, mendirekte ve Karaburun Limanı’nda birer balık tut. Üç damga için 240 ₺ alırsın. Arka arkaya tamamladığın her üçüncü günde ödül 360 ₺ olur. Karnenin ilerlemesi ve kişisel yüzme rekorun 2D ve 3B’de aynı kayıtla sürer.


[Belediyenin tesis tanıtımındaki](https://arnavutkoy.bel.tr/arnavutkoy/tesislerimiz/sosyal-tesisler/karaburun-liman-sosyal-tesisi) kat sayısı ve [OSM kıyı çizgisi](https://www.openstreetmap.org/way/696513097) referans alındı. Karaburun Limanı, mendirekler ve Sahil Caddesi harita koordinatlarını kullanır. [Arnavutköy Belediyesi 2022 faaliyet raporundaki liman görünümü](https://www.arnavutkoy.bel.tr/uploads/dokumanlar/88e9d4c50082c8ed1a9f3b0d1916122c64a.pdf#page=190) genel yerleşime referanstır. Tekne sayısı, palamarlar, balık kasaları, banklar ve pergolalar temsili oyun ayrıntılarıdır. Deniz rengi kıyıya uzaklığa göre değişir. Gerçek derinlik verisi kullanılmaz.

[Steam yayın kontrol listesi](STEAM.md)

## Geliştirme

`node build.cjs` komutu `src` dizinindeki oyun kodunu, CSS’i ve arazi bölümlerini `dist/index.html` içindeki işaretlenmiş alanlara yerleştirir ve JavaScript sözdizimini denetler. HTML aynı zamanda özgün gömülü motor, harita, sesler, dokular ve fontlar için ana şablondur. Derlemeden önce silmeyin. `dist/yenikoy-map.json` gömülü haritanın inceleme kopyasıdır.

Tarayıcı testleri için Node.js, Chrome ve `npm install --no-save --no-package-lock playwright-core` gerekir. `node --test --test-concurrency=1 tests/game.cjs tests/linux.cjs` ile çalıştırın. Chrome standart konumda değilse CHROME_PATH değişkenini ayarlayın. Her test geçici bir tarayıcı profili açar.

Her geliştirici ayrı bir dalda çalışır. Test edilen değişiklikler Pull Request ile main dalına alınır. GitHub ve Sites yayınları birbirinden bağımsızdır.

## İnternetsiz oynama

- [Android APK](downloads/Yenikoy-Android.apk) Android 8 veya üstü ve güncel Android System WebView gerektirir. Oyun dosyaları pakettedir. Manifest internet izni istemez. Yüklemek için Android dosya yöneticisinden APK’yi açın. Bu paket henüz Android cihazda denenmedi.
- [Tarayıcı arşivi](dist/Yenikoy-Cevrimdisi.zip) için tüm dosyaları bir klasöre çıkarıp index.html dosyasını Chrome ile açın. Kayıtlar aynı tarayıcı profili ve klasörde tutulur.
- Cihaz değiştirmeden veya uygulamayı silmeden önce Ayarlar → Kayıt taşı ile JSON yedeği alın. Yeni cihazda aynı menüden dosyayı seçerek boş bir yuvaya aktarın.

## Uygulama paketlerini üretme

Masaüstü için Node.js 24+, Windows tar veya Linux unzip ve curl gerekir. Proje kökünde sırasıyla `node build.cjs`, `npm ci --prefix desktop --ignore-scripts`, `node desktop/pack.cjs` çalıştırın. İlk derlemede Electron arşivleri indirilir. Hedef olarak web, win32 veya linux verilebilir. Masaüstü uygulamasını 2D açmak için `--2d` parametresini kullanın.

Android için JDK 21, Android SDK Platform 35 ve Build Tools 35.0.0 gereklidir. JAVA_HOME ve ANDROID_HOME tanımlıyken `node android/build.cjs` komutu release/Yenikoy-Android.apk üretir. İlk derlemede oluşan .yenikoy-signing klasörünü güvenli ve özel bir yerde yedekleyin. Üzerine güncelleme için aynı anahtar ve artan versionCode gerekir. Anahtar ve parolası Git'e eklenmez.
## 0.9.3 · Sokaklar ve yatay ekran

[Fotoğraf kaynakları ve modelleme sınırları](SOKAKLAR-0.9.3.md). Dokunmatik ekranda Ayarlar → Yatay oyna ile yönü kilitleyebilirsin. Tarayıcı kilit sunmuyorsa cihazda otomatik döndürmeyi açıp ekranı yan çevir. Android uygulamasında Otomatik döndür ile tekrar dikey görünüme dönebilirsin.
