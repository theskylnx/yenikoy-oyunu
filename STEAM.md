# Yeniköy – Karadeniz Çiftliği | Steam yayın kontrol listesi

**Durum • 29 Aralık 2026** — Tarayıcı oyunu için Windows ve Linux Electron paketleme yolu, SteamPipe dosya üreticisi ve Türkçe mağaza taslağı hazırlandı. Steam istemcisinden kurulum ve ilk başlatma henüz doğrulanmadı. Web yayını ile GitHub gönderimi Steam yayınından bağımsız. Steamworks hesabı, ödeme, AppID, yüklemeler ve onayların durumu bilinmiyor. Boş kutular doğrulama bekliyor.

**Öncelik sırası** — Önce hesap ve dağıtım haklarını doğrulayın. Paralelde çevrimdışı çalışan bir masaüstü paketi çıkarın ve gerçek oynanışı kaydedin. Mağaza sayfasını incelemeye gönderin. Ardından sürümü Steam üzerinden doğrulayın. Son kararda uygulamanın kendi Steamworks kontrol listesini esas alın.

## 1. Hesap ve takvim

- [ ] **Zorunlu** — Hak sahibi kişi veya kuruluş adına Steamworks sözleşmelerini, kimliği, banka ve vergi bilgilerini doğrulayın. Banka hesap sahibinin adı yasal adla uyuşmalı. Belgeleri depoya koymayın. Başvurunun işlenmesi için Valve 15–30 gün öngörüyor. [Steam Direct](https://partner.steamgames.com/steamdirect/)
- [ ] **Zorunlu** — Bu oyun için mevcut uygulama kredisi ve AppID olup olmadığını kontrol edin. Gerekliyse ürün başına 100 ABD doları Steam Direct ücretini ödeyin ve uygulamayı oluşturun. Ücret iade edilmez. Steam mağazası ve oyun içi satışlardan düzeltilmiş brüt gelir 1.000 ABD dolarına ulaştığında Valve bunu ödeme hesabına yansıtır. [Ücret koşulları](https://partner.steamgames.com/doc/gettingstarted/appfee)
- [ ] **Zorunlu** — İlk birkaç oyun için uygulama ücretinin ödenmesinden çıkışa kadar **21 gün** geçmeli. Yeni ürünün onaylı **Yakında** sayfası en az **14 gün** herkese açık kalmalı. Başlangıç tarihleri farklıdır ve süreler örtüşebilir. [Başvuru koşulları](https://partner.steamgames.com/doc/gettingstarted/onboarding) · [Yakında sayfası](https://partner.steamgames.com/doc/store/coming_soon)
- [ ] **Zorunlu** — Sayfayı ve oyunu yayımlayacak hesapta hem `Publish app changes to Steam` hem `Manage pricing and discounts` yetkisini doğrulayın. [Yayın yetkileri](https://partner.steamgames.com/doc/store/releasing)
- [ ] **Planlama önerisi** — Hedef sayfa tarihinden en az 7 iş günü önce mağaza incelemesini başlatın. Sürüm düzeltmeleri için de takvimde pay bırakın. En erken çıkış gününü hesaplarken uygulanabilir bekleme sürelerinin en geç bitişini, onayları ve Steamworks panelindeki izin verilen tarihi birlikte kontrol edin. [İnceleme süreci](https://partner.steamgames.com/doc/store/review_process)

| İzlenecek bilgi | Doğrulanan değer |
| --- | --- |
| AppID, depo ve mağaza paket numaraları | Bekliyor |
| Ücret tarihi ve uygulanıyorsa 21. gün | Bekliyor |
| Yakında sayfasının ilk herkese açık günü ve 14 günlük sürenin sonu | Bekliyor |
| Mağaza, fiyat ve oyun sürümü onayları | Bekliyor |
| Çıkış sürümünün Git kimliği ve Steam BuildID | Bekliyor |

## 2. Dağıtım hakları ve içerik beyanı

- [ ] **Zorunlu** — Oyun kodu, grafikler, üç boyutlu modeller, harita verileri, ses, yazı tipleri, bağımlılıklar ve tanıtım malzemeleri için yeterli dağıtım haklarını doğrulayın. [Valve içerik kuralları](https://partner.steamgames.com/doc/gettingstarted/onboarding)
- [ ] **Projeye özel inceleme** — [Kaynak notlarındaki](README.md) OpenStreetMap katkıları, eski ve yeni Microsoft bina verileri, Copernicus DEM ve Sentinel katmanlarını kaynak ve sürüm bazında ayırın. Atıf, lisans metni ve varsa uyarlanmış veri tabanını sağlama yükümlülüklerini kontrol edin. [CDLA metnini](dist/CDLA-Permissive-2.0.txt) koruyun. Gömülü motor, doku, font ve seslerin lisanslarını da kayda bağlayın.
- [ ] **Projeye özel inceleme** — Gerçek işletme tabelaları, kurum adları ve görsel referansların kullanımlarını kontrol edin. ŞOK, İETT veya belediye ile resmî anlaşma izlenimi vermeyin. Street View ve uydu ekran görüntülerini mağaza görseli olarak kullanmayın. Hakları belirsiz varlıkları açıklığa kavuşturun veya özgün alternatifle değiştirin.
- [ ] **Zorunlu** — İncelemelerden önce [içerik anketinin](https://partner.steamgames.com/doc/gettingstarted/contentsurvey) genel içerik, yetişkinlere yönelik içerik ve üretken yapay zekâ bölümlerini tamamlayın. Bu projede yapay zekâ desteğiyle hazırlanan, oyuncunun gördüğü metin ve görselleri son paket üzerinden değerlendirin. Önceden üretilen içerik ile çalışırken içerik üreten sistemleri ayrı beyan edin. Çalışma anında üretim varsa güvenlik önlemlerini açıklayın. Standart oyun rastgeleliği ve kurallı çizimi tek başına canlı yapay zekâ üretimi saymayın.

## 3. Masaüstü sürümü ve kayıtlar

[Derleme aracı](build.cjs) gömülü motor ve görselleri de barındıran [HTML dosyasını](dist/index.html) günceller. Bu dosyayı derlemeden önce silmeyin. Depo kökünden Node.js 24 ile çalıştırın.

```sh
node build.cjs
npm ci --prefix desktop
npm run pack --prefix desktop
```

Electron paketinin tüm klasörünü birlikte tutun. İki platform Steam’de aynı kurulum klasörüne, ayrı işletim sistemi filtreli depolardan kurulur. Başlatma seçeneklerine ilgili işletim sistemini ve x64 mimarisini atayın.

| Platform | Yerel paket ve program | Steam göreli başlatma yolu |
| --- | --- | --- |
| Windows x64 | `release/win32-x64/Yenikoy.exe` | `Yenikoy.exe` |
| Linux x64 | `release/linux-x64/Yenikoy` | `Yenikoy` |

- [ ] **Zorunlu sonuç** — Desteklenecek her işletim sistemi için Steam’den kurulup doğru çalıştırılabilir dosyayla açılan ürün hazırlayın. Açılış için gereken tüm bileşenleri Steam üzerinden teslim edin. Oyun açılırken haricî siteden zorunlu içerik veya ayrı kurucu indirtmeyin. [Valve sürüm incelemesi](https://partner.steamgames.com/doc/store/review_process)
- [ ] **Paket testi** — Linux arşivini çalıştırma izinlerini koruyarak açın. [Ubuntu iş akışı](.github/workflows/linux.yml) tarayıcı testlerini tanımlar. Her platformda temiz makinede doğrulama tamamlandığında ilgili desteği mağazaya ekleyin. WebGL 2 açılamazsa Canvas 2D’ye geçişi ve elle seçimi koruyun.
- [ ] **Önerilen kayıt önlemi** — [Kayıt sistemi](src/state.js) üç yuvayı `yenikoy_save_1`–`yenikoy_save_3`, seçimi `yenikoy_slot`, ayarları `yenikoy_settings` anahtarlarında yerel olarak saklıyor. Electron verisi paket klasörü dışında, `app.getPath("appData")/Yenikoy/profiles/<profil>` altında tutulur. Sayısal Steam oyuncu kimliği varsa ilgili profil, yoksa `local` kullanılır. Aynı işletim sistemi hesabında kimlik sağlanmayan oturumlar yerel profili paylaşır. Steam tarafından sağlanan kimliği ve paketi taşıdıktan sonra kayıtların erişilebilirliğini sınayın. Aynı bilgisayarda farklı oyuncuların kayıtlarını ayırın. Web kayıtları masaüstüne kendiliğinden geçmez. Taşıma sunulacaksa yedekleme, doğrulama ve geri yüklemeyi sınayın.
- [ ] **Önerilen güvenlik ve kullanım kontrolleri** — Dış bağlantıları güvenli biçimde sistem tarayıcısına yönlendirin. Oyun içindeki dış sayfalara sistem erişimi vermeyin. PNG kartpostal indirmesini ve çevrimdışı oynanışı doğrulayın. Steam kimlik bilgilerini ve geliştirici araçlarını dağıtım dışında tutun.
- [ ] **İsteğe bağlı** — Başarımlar, Steam Cloud, Steam Input ve diğer API özelliklerini ancak uygulayıp sınadıktan sonra duyurun. İçerik yükleme araçları için [Steamworks SDK](https://partner.steamgames.com/doc/sdk) kullanılır. Oyun içi API entegrasyonları isteğe bağlıdır.

### Yerel SteamPipe hazırlığı

[Üretici](steam/generate.cjs) yalnızca VDF yapılandırması hazırlar. SteamCMD çalıştırmaz, giriş bilgisi istemez ve hiçbir dalı etkinleştirmez. Uygulama numarasını ve iki deponun oyuna ait olduğunu Steamworks panelinde ayrıca doğrulayın.

**Kimlik veya paket gerektirmeyen kontrol** — Deneme kimlikleri yalnızca bellekte kullanılır. VDF dosyası yazılmaz. Bu kontrol SteamCMD’nin dosya manifestini doğrulamaz.

```sh
node steam/generate.cjs --dry-run
node --test steam/generate.test.cjs
```

**Gerçek kimliklerle hazırlık** — İki paket de hazır olunca aşağıdaki PowerShell komutunda kullanılan üç ortam değişkenine paneldeki sayısal değerleri verin. Hesap parolası, Steam Guard kodu veya erişim anahtarı kullanılmaz.

```powershell
node steam/generate.cjs --app-id $env:STEAM_APP_ID --windows-depot $env:STEAM_WINDOWS_DEPOT --linux-depot $env:STEAM_LINUX_DEPOT
```

1. Üretici kimlik biçimini, iki depo numarasının birbirinden farklı oluşunu, programları ve temel Electron dosyalarını kontrol eder. Sembolik bağlantılar ve olası gizli dosyalar için de tarama yapar. Son dosya listesini elle gözden geçirin.
2. `steam/generated/preview/` içinde bir uygulama ve iki depo VDF’si yazılır. [Valve önizlemesi](https://partner.steamgames.com/doc/sdk/uploading) için `Preview` değeri `1` olur. Klasörleri taşımayın. Göreli kaynak konumu `../../../release` olarak ayarlandı. Her deponun dosya eşlemesi kendi platform klasörünün içeriğini kurulum köküne yerleştirir.
3. Yetkili SteamCMD oturumunda `run_app_build` ile önizleme uygulama VDF’sini çalıştırıp `output` içindeki manifestleri kontrol edin. Her depoda yalnızca kendi platformunun dosyaları, motoru ve oyunu bulunmalı. Geliştirici kayıtları, kişisel veriler ve anahtarlar dağıtıma girmemeli.
4. Yükleme hazırlığına geçildiğinde aynı Node komutuna `--prepare-upload` eklemek ayrı bir `steam/generated/upload/` klasöründe `Preview` değeri `0` olan yapılandırmayı yazar. Bu dosyayı SteamCMD’ye vermek gerçek yükleme başlatır. Üretici bunu yapmaz. Otomatik dal yayını için `SetLive` tanımlanmaz. Çıktılar Git dışında kalır.

## 4. Mağaza sayfası ve tanıtım

[Türkçe mağaza metni](steam/magaza-tr.md) kısa açıklama, oyun tanıtımı ve inceleme notlarını içerir. [Önizleme klasöründe](steam-preview/) 1920 × 1080 boyutunda sekiz örnek bulunuyor. Bunlar hazırlanmış yerel test kayıtları kullanılarak tarayıcı oyunundan alındı. Yayın öncesi son Steam paketiyle karşılaştırın. [Görsel klasöründeki](steam-art/) dosyaları aşağıdaki ölçülerle karşılaştırın. Yayın onayı ve yükleme durumunu Steamworks üzerinden kontrol edin.

- [ ] **Zorunlu** — Oyun adını İngilizce ad alanı dahil her yerde tutarlı girin. Türkçe ad korunabilir. Geliştirici ve yayıncı adlarını, destek iletişimini, kısa ve uzun açıklamayı, çıkış tarihini, etiketleri, desteklenen dilleri, işletim sistemlerini ve gerçek donanım gereksinimlerini tamamlayın. [Mağaza inceleme ölçütleri](https://partner.steamgames.com/doc/store/review_process)
- [ ] **Önerilen anlatım** — Türkçe, tek oyunculu köy yaşamı, çiftçilik ve balıkçılığı öne çıkarın. Gerçek yol ve bina verileriyle temsili cepheler, kurgusal komşular ve günlük yaşam arasındaki ayrımı belirtin. Haritanın birebir veya fotogerçekçi olduğu iddiasından kaçının. Denenmemiş kontrolcü, Steam Deck, çok oyunculu mod veya seslendirme desteği belirtmeyin.
- [ ] **Zorunlu** — Aşağıdaki [mağaza görsellerini](https://partner.steamgames.com/doc/store/assets/standard), [kütüphane görsellerini](https://partner.steamgames.com/doc/store/assets/libraryassets) ve [simgeleri](https://partner.steamgames.com/doc/store/assets) hazırlayıp ilgili alanlara yükleyin. Temel kapsüllerde oyun görseli ve okunaklı ad kullanın. İndirim, puan veya reklam metni eklemeyin.

| Dosya | Piksel ve diğer ölçütler |
| --- | --- |
| Mağaza üst, küçük, ana, dikey kapsülleri | Sırasıyla 920 × 430, 462 × 174, 1232 × 706, 748 × 896 |
| Gerçek oynanış ekran görüntüleri | En az 5 farklı kare, 16∶9, en az 1920 × 1080 |
| Kütüphane kapsülü ve üst görseli | 600 × 900 ve 920 × 430 |
| Kütüphane arka planı | 3840 × 1240 PNG, yazısız. Önemli alanı ortadaki 860 × 380 içinde tutun |
| Kütüphane logosu | Şeffaf PNG, genişlik 1280 veya yükseklik 720 olabilir. En az bir boyut belirtilen ölçüyle eşleşmeli |
| Kısayol ve uygulama simgesi | 256 × 256 ICO veya PNG ve 184 × 184 JPG |

- [ ] **Oyun sürümünün incelemesi için zorunlu** — En az bir gerçek oynanış fragmanını `Gameplay` olarak işaretleyin. İşlenmesini bekleyin ve mağazada görünürlüğünü açın. Yakında sayfası aşamasında fragman önerilir. [Fragman incelemesi](https://partner.steamgames.com/doc/store/review_process) · [Yakında gereksinimleri](https://partner.steamgames.com/doc/store/coming_soon)
- [ ] **Önerilen çekim planı** — Hasatla başlayın. Merkezde yürüyüş, kahve servisi, Karaburun’da oltayı çekme, sahilde bisiklet ve 2D oynanışı gösterin. 1080p, 16∶9, 30 veya 60 kare/sn, H.264 ve varsa AAC ses tercih edin. Ekran görüntülerini doğrudan oyundan alın. Çerçeveli kartpostalları ayrı tanıtım malzemesi olarak saklayın. [Valve fragman kılavuzu](https://partner.steamgames.com/doc/store/trailer)

## 5. SteamPipe ve inceleme sırası

1. [ ] **Mağaza** — `Store Presence` listesini tamamlayın ve önce mağaza sayfasını `Mark as ready for review` ile gönderin. Onaydan sonra Yakında sayfasını yayına alın, herkese açık olduğunu doğrulayıp tarihini kaydedin. Ücretli çıkışta mağaza paketi için fiyatları onaya gönderip onaylanan fiyatları yayımlayın. [Yayın sırası](https://partner.steamgames.com/doc/store/releasing)
2. [ ] **Kurulum** — Uygulama kimliğine bağlı en az bir içerik deposu tanımlayın. Kurulum dizinini, platformlara göre başlatma yollarını, dil kapsamını ve gereken ortak çalışma zamanı bileşenlerini ayarlayın. Mağaza paketiyle `Developer Comp` aynı depoları içermeli. Tüm depoları uygun paketlere bağlayıp değişiklikleri yayımlayın. [İnceleme listesi](https://partner.steamgames.com/doc/store/review_process)
3. [ ] **Yükleme** — Gerçek AppID ve DepotID ile uygulama ve depo VDF dosyalarını hazırlayın. [SteamPipe yükleme kılavuzuna](https://partner.steamgames.com/doc/sdk/uploading) göre SteamCMD ile yükleyin. Özel bir test dalında kontrol önerilir. İnceleme için özellikleri tamamlanmış tam sürümü SteamPipe’ın `default` dalında etkinleştirin. Git dalı ayrı bir ayardır.
4. [ ] **Steam üzerinden oynama** — Steam istemcisinden kurun, yeşil Oyna düğmesiyle başlatın ve en az 5 dakika oynayın. Valve son 7 günü, son yükleme daha eskiyse o yüklemeden sonraki zamanı dikkate alır. Steamworks’te adımın tamamlandığını kontrol edin. [Oynama gereksinimi](https://partner.steamgames.com/doc/store/review_process)
5. [ ] **Oyun incelemesi** — `Game Build` listesini tamamlayıp sürümü incelemeye gönderin. İnceleme notlarına harita için M, komşular için K, etkileşim için E ve 2D’ye geçiş yolunu ekleyin. İstenen düzeltmeleri yapıp her iki onayı doğrulayın.
6. [ ] **Çıkış** — Yetkili hesap, onaylar ve süreler tamamlandığında `Release App → Publish Now → Release Now` adımlarını uygular. Planlanan tarih geldiğinde yayın elle başlatılır. [Valve yayın adımları](https://partner.steamgames.com/doc/store/releasing)

## 6. Tarayıcı testleri ve Steam sürümünün doğrulanması

Windows üzerinde Chrome ile 13 otomatik test geçti. Karpuz dilimleme, tüketimden vazgeçme, tarla satın alma onayı, çift verim için sulama ve yeniden yüklemeden sonra tapunun korunması iki görünümde de kontrol edildi. 3B ve 2B arasında bahçe kaydı, köylülerin rutinleri, dokunmatik yüzme ve WebGL açılamadığında geçiş de test edildi. Dokunmatik kontroller tarayıcıda taklit edildi. Bu koşu fiziksel telefon, Linux ve Steam kurulumu hakkında sonuç vermez.

Sürümü hazırlarken yeni kaynak dosyalarını, veri düzeltmelerini, lisans metinlerini ve testleri sürüm kontrolüne alın. Temiz bir kopyadan aynı çıktıyı doğrulayın. Güncel sürümde üç ek tarla kurgusaldır.


Tarayıcı regresyon testi için Node.js ve Chrome bulunan geliştirme ortamında depo kökünden çalıştırın.

```sh
npm install --no-save --no-package-lock --ignore-scripts playwright-core@1.66.1
node build.cjs
node --test --test-concurrency=1 tests/game.cjs tests/linux.cjs
```

Aşağıdaki kontrolleri her hedef Steam paketinde yineleyin. BuildID, işletim sistemi, ekran kartı, çözünürlük ve sonucu kaydedin.

- [ ] Temiz kurulumdan sonra Steam ile açılış, çevrimdışı açılış, pencere boyutu, tam ekran, odak kaybı, ses ve oyundan çıkış.
- [ ] WebGL 2 ile 3B, elle 2D, WebGL devre dışıyken otomatik 2D. İki görünümde aynı kayıt, harita, saat, köylü rotası ve görev ilerlemesi.
- [ ] Hasat, arıcılık, bahçe sulama, komşu teslimatları, 18.20 çay servisi, otobüs, bisiklet, yüzme ve iki av noktasında balıkçılık.
- [ ] Üç yuvada kayıt ve yeniden açılış. Bozuk kayıt, yazma hatası, sürüm yükseltme, farklı Steam kullanıcıları, PNG kaydı ve dış bağlantılar.
- [ ] Mağazada gösterilen her özelliğin dağıtılan pakette çalışması. Düşük donanımda merkez ve liman performansı. Farklı ekran oranlarında metin, fare, klavye ve vaat edilen diğer girişler.
- [ ] Çıkıştan önce önceki çalışan BuildID’yi saklayın. Yayından sonra müşteri paketinin kurulabildiğini, güncellemeyi ve destek kanalını doğrulayın.
