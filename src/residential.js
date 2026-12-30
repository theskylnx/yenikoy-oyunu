// Ham bina numaraları (build + outlines, düzeltmelerden önce).
// Mayıs 2024 Street View, 8 Karaağaç Cd. ve 4 Karaağaç Cd.
// https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=41.318446,28.7231107&heading=181
// https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=41.3182895,28.7230167&heading=340
// Renkler görsel tahmindir. Eğimli yolda görünen katlar esas alındı.
const observedHomes = {
  // Uydu, Yeniköy Cd. güneyi. Harita etiketinde Cabir Ali yerine
  // Atatürk Cd. görünüyor. Yol tarifinden çok kavşak geometrisi esas alındı.
  // https://www.google.com/maps/@?api=1&map_action=map&center=41.31775,28.7234&zoom=19&basemap=satellite
  // Görüntü çekim tarihi belirtilmemiş. Yalnız çatı tonu gözlenebiliyor.
  // Batı sırası, açık gri – kiremit – koyu gri.
  85: { roof: 0x877e79 },
  86: { roof: 0xaf7962 },
  73: { roof: 0x676d74 },
  // Doğu sırasındaki L biçimli örtü, ardından koyu kırmızı çatı.
  71: { roof: 0xb6785c },
  72: { roof: 0x934e4b },
  // Arslan Sokak başlangıcında, Yeniköy Caddesi'nin güneyinde
  // yan yana uzanan kahve tonlu ve açık kiremit renkli iki çatı.
  65: { roof: 0x936855 },
  684: { roof: 0xb6795f },
  // Cami karşısı, ağaç arkasındaki eski sıva ve kırmızı kiremitli çatı.
  // Kuzey kanatta iki pencere sırası görülüyor. Güney kanat da aynı harita
  // poligonuna dahil olduğu için tüm yapının kat sayısına güven orta.
  397: { twinRoof: true, levels: 2, wall: 0xb3a487, roof: 0xa35136 },
  // Karaağaç ile Yeniköy Caddesi'nin birleşimindeki pembe-bej köşe.
  // Mevcut üç kat tahmini korunuyor. Uyduda kahverengi çatıyla koyu bir
  // bölüm yan yana görünüyor. Tek çatı renginde güven orta.
  613: { levels: 3, wall: 0xd4ac94, roof: 0x8b6258 },
};
