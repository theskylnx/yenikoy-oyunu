# Yeniköy ve Karaburun kıyı denetimi

## Neyi karşılaştırdık?

[OpenStreetMap harita verisi](https://api.openstreetmap.org/api/0.6/map.json?bbox=28.676,41.318,28.775,41.347) ile oyun haritasındaki düğümleri karşılaştırdık. © [OpenStreetMap katkıcıları](https://www.openstreetmap.org/copyright), ODbL. Oyun da OSM tabanlı. Dolayısıyla ölçülen fark **kaynağın oyuna aktarım hatasıdır**. Gerçek sahilde GPS ölçümü, güncel hava fotoğrafı doğrulaması veya bir yapı envanteri değildir.

- Batıda [Karaburun ve liman](https://www.openstreetmap.org/way/696508679/history/8), merkezde [Yeniköy sahili](https://www.openstreetmap.org/way/696513097/history/8), doğuda [devam eden kıyı](https://www.openstreetmap.org/way/696539681/history/7) kullanıldı.
- OSM mendirekleri 368257782–368257790, her biri sürüm 2. Limandaki [dış kol](https://www.openstreetmap.org/way/1526122193/history/1) ve [iç kol](https://www.openstreetmap.org/way/1526690793/history/1) da karşılaştırmaya dahil.
- Oyuna dönüşümde x = (boylam − 28,724667332224204) × 83711,13557981512 ve z = (41,32444207166938 − enlem) × 111078,912759648 kullanıldı. Bu yerel yaklaşım haritacılık hassasiyetinde değildir.

## Bulgular ve düzeltmeler

Oyuncunun x = −3720…1940 m aralığında, OSM ana kara kıyısının her düğümü ya kıyı çizgisinde ya da liman poligonunda bulundu. Liman gerisinde kalan iki yapay kapatma köşesi (z = −1850) fiziksel kıyı değildir. Batı sınırı dışındaki ada ve yarımada bu kapsama girmez. Dışarıdaki ek çizgi noktaları dahil, dizi tekrarları ve poligon kapanışları da sayılarak aşağıdaki düğümler eşleştirildi.

| Katman | Düğüm sayısı | Eski en büyük fark | Yeni en büyük fark |
| --- | ---: | ---: | ---: |
| Kıyı | 222 | 0,071 m altında | 0,007 m altında |
| Liman poligonu | 121 | 0,679 m altında | 0,007 m altında |
| 11 mendirek | 143 | 0,681 m altında | 0,007 m altında |

src/coast-corrections.json konumları oyun koordinatında iki ondalıkla tutuyor. Dizi sırası değişmedi. Önceki kaba yuvarlama bazı mendirek köşelerini yarım metreden fazla kaydırıyordu.

3B arazi ağı önceden doğuda 88 m aralıklı sütunlar kullanıyordu. Düzeltilmiş koordinatlarla 1 m aralıklı ortak kıyı örnekleri üzerinden eski ve yeni sütunlar arasında doğrusal kestirim karşılaştırıldı. Oynanabilir aralıkta 5661 örneğin en büyük z farkı 12,18 m iken yeni bölümlendirmeyle 0,35 m altına indi. Ortalama mutlak fark 0,345 m’den 0,016 m’ye indi. Sütun sayısı 700’den 795’e çıktı. Artık kum ve su altı yüzeyleri kıyı çizgisinde birleşiyor. Bu değerler değişken dalga yüzeyinin veya gerçek su sınırının ölçümü değildir.

## Açık kalanlar

Dalgalar, kumun yüksekliği, derinlik, tesis cepheleri, tekneler ve kıyı eşyaları temsili kalır. OSM düzenleme tarihi çekim tarihi sayılmaz. Özellikle bazı mendireklerin son düzenlemesi 2021 yılına ait. Güncel saha değişiklikleri, oyun performansı ve görsel uyum için ek doğrulama gerekir. Bu incelemede oyun çalıştırılmadı.
