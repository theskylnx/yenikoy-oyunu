# Sahil yapıları ve yerleşim kontrolü

Bu inceleme harita geometrisi ile oyun yerleşimlerini karşılaştırır. Android, Windows, Linux veya tarayıcı çalıştırılmadı. Tablodaki metre değerleri oyun düzleminde hesaplandı. Yuvarlama ve kaynak verinin konum hatası nedeniyle bunlar arazi ölçümü yerine kullanılamaz.

## Dayanaklar

- [OpenStreetMap katkıcıları](https://www.openstreetmap.org/copyright) tarafından sağlanan veriden türetilen `src/coast-corrections.json` dosyasında kıyı, rıhtım ve 11 mendirek çokgeni bulunuyor. Yerleşim kontrolünde ayrıca `dist/yenikoy-map.json` yol eksenleri ve genişlikleri kullanıldı.
- [Arnavutköy Belediyesi](https://arnavutkoy.bel.tr/arnavutkoy/tesislerimiz/sosyal-tesisler/karaburun-liman-sosyal-tesisi) Karaburun Liman Sosyal Tesisi için Tahlisiye Caddesi No. 4 adresini, üç katı ve restoran kullanımını doğruluyor. Masa, sandalye, korkuluk ve saksı düzeni tasviridir.

## Bulgular ve değişiklikler

| Nesne | Ölçüm ve sonuç |
|---|---|
| Altı rıhtım lambası | Son direk (-3416, -2226) düzeltilmiş duvar çizgisinin 0,47 m dışındaydı. X değeri -3417,4 olunca ayak merkezi 0,93 m içeri geçti. Altı merkezin yeni duvar payları sırayla 6,39 / 5,95 / 1,98 / 1,41 / 0,70 / 0,93 m. |
| Yedi can simidi ve balık kasası grubu | Merkezler rıhtımın içinde. En yakın kenara mesafeleri sırasıyla 1,48 / 2,89 / 3,12 / 3,01 / 2,62 / 2,58 / 2,44 m. |
| İki fener ve sosyal tesis | Kırmızı ve yeşil fener merkezleri rıhtım içinde. Kenar payları 14,10 ve 8,26 m. Tesis merkezinin en yakın kenara mesafesi 32,24 m. |
| 23 tekne | Her gövde için yerel enine üç ve boyuna beş noktadan oluşan 15 örnek, teknenin yönüyle döndürülerek çokgenlerle karşılaştırıldı. İlk iki sıra için en büyük olası ölçek kullanıldı. Örnekler arasında en küçük rıhtım mesafesi dördüncü teknede 1,52 m. 21 halat kıç küpeşteye alındı. Kuzeydeki 11 bağlama babası rıhtımın 28 ve 29 numaralı düğümleri arasındaki çizgiye göre içeriden yerleştirildi. |
| Sahil Caddesi üzerinde 12 dinlenme durağı | Her durakta kanopi ve donatı çevresindeki örnek noktaların yol eksenine dik uzaklığından ilgili yolun yarı genişliği çıkarıldı. En küçük kalan pay yaklaşık 2,19 m. Bank ve pergola ayakları eğime göre ayrı ayrı ayarlandı. |
| Yeniköy plajında 15 bank, 26 şemsiye ve bir cankurtaran kulesi | Merkezlerin en yakın yol kenarına asgari uzaklıkları sırayla 79,53 / 86,17 / 95,79 m. Kıyıya aynı X doğrultusundaki kara payları en az 24 / 11,26 / 9,32 m. Ot kümeleri bank ve saksılardan uzaklaştırıldı. |

Yol ölçümleri en yakın doğru parçasına izdüşüm, rıhtım ölçümleri ise çokgen içinde kalma ve en yakın kenar hesabıyla yapıldı. Bu kontroller örneklenen nesnelerle sınırlı. Dalgalar sırasında görünen su yüzeyi, cihazdaki görüntü, gerçek tekne konumları, cephe ölçüleri ve tüm kıyı donatılarının güncel hali için ayrıca yerinde ölçüm veya konumu doğrulanmış güncel görüntüler gerekir.
