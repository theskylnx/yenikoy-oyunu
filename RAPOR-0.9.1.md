# Yeniköy 0.9.1 · Beş uzman görüşü

## 1. Oyuncuya nasıl bir deneyim sunuyoruz?

Arkadaşına gönderdiğin oyunda ilk gün kendi karpuzunu toplasın, Emine’yi bulsun ve düğün pilavı için araka ayıklasın. Tohum ayırma veya satış kararını versin. Akşam köylülerle kahvede buluşsun. Köyün meydanı, bostanı ve sahili arasında dolaşırken kendi rotasını seçebilsin.

## 2. Hangi sorunları bulduk?

- Başarısız yazımdan sonra yalnızca bellekte kalan bir çiftlik, başka bir yuvadan veya ana menüden görüntü modu değiştirildiğinde kaybolabiliyordu. Artık bütün yuvalar için yazma yeniden deneniyor. Başarısızlıkta geçiş duruyor ve JSON yedek ekranı açılıyor.
- Depolama izni yokken dolu olabilecek yuva boş görünüyordu. Geçici oyun ayrı bir seçim oldu. Başka sekmede değiştiği saptanan kayıt otomatik yazımla ezilmiyor. Yalnız ayar veya geçersiz sayaç içeren veriler yeni çiftlik olarak açılmıyor.
- Emine sabah evindeyken açılış metni bostanda olduğunu söylüyordu. İlk hasatta mevcut yön oku hareketli hedefi izliyor. Köy hayatı menüsünde konum, mesafe ve üç yeşil araka hedefi var. Oyuncu oku kapatabiliyor.
- Cihaz depolaması çalışmıyorsa uygulamayı kapatmadan önce JSON yedeğini ayrıca almak gerekiyor.

## 3. Neleri koruyoruz?

Ortak dünya, saat ve görevler, isteğe bağlı Canvas 2D, WebGL 2 açılamadığında otomatik geçiş, dokunmatik ve klavye kontrolleri, üç kayıt yuvası, eski kayıtların yüklenmesi ve sadece boş yuvaya yedek aktarımı. Android uygulama kimliği, imza ve kayıt adresi aynı. Yeni model eklenmedi.

## 4. Yerel referanslar

[Arnavutköy Belediyesinin mahalle rehberi](https://arnavutkoy.bel.tr/arnavutkoy/mahalleler/yenikoy-mahallesi) iki ayrı camiden söz ediyor. Bina eşleşmesi kesinleşmeden meydandaki camiye yeni bir özel ad verilmedi. [Belediyenin festival haberi](https://www.arnavutkoy.bel.tr/haberler/1545/yenikoy-karpuz-festivali-lezzet-ve-coskuya-sahne-oldu) karpuz ağırlığı yarışına dayanak sağlıyor. Bu gelenek turdaki tarla durağına eklendi. Bu kaynaklarla her evin cephesi veya kıyının birebir doğruluğu kanıtlanamaz.

## 5. Hangi durumda tamam sayılır?

Aşağıdakiler kabul ölçütleridir. 0.9.1 üzerinde oyun testleri kullanıcı isteğiyle çalıştırılmadı.

- [ ] APK ilk kurulumdan sonra uçak modunda açılıyor. Yardım almadan hasat yapılıp Emine’nin ilk görevi tamamlanabiliyor.
- [ ] Kapatıp açınca çiftlik, konum, para, envanter ve görev aşaması korunuyor. 3B ve 2D aynı ilerlemeyi kullanıyor.
- [ ] Yazma engelliyken başka yuvaya dönüp mod değiştirme denemesi kaydı kaybetmiyor. JSON yedeği boş yuvaya geri yüklenebiliyor.
- [ ] WebGL kapalıyken Canvas 2D otomatik açılıyor. Dokunmatikte ve klavyede balık tutma, yüzme ve bisiklet turu oynanabiliyor.
- [ ] Windows ve Linux paketleri temiz profilde ağ olmadan açılıyor. Steam için ayrıca gerçek uygulama ve depo kimlikleri, kurulum kontrolü ve mağaza onayı gerekiyor.

Önceki sürümde 15 kontrol ve Windows ile mobil görünümlü Chrome çevrimdışı denemeleri geçti. Android ve Linux cihaz doğrulaması açık.
