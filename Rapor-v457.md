# Taç ve Zar v4.5.7

## Kullanım

- Tek kişi veya aynı cihaz için TacVeZar-v457.html dosyasını aç. Adını yaz. Dört ana seçenek sırasıyla aynı cihaz, bilgisayara karşı, oda oluşturma ve kodla katılım. Önceki yerel kayıtlar bulunduğunda ilgili devam düğmeleri bunların altında görünür.
- Ayrı cihazlarda oynamak için TacVeZar-v457.zip arşivini çıkart. Node.js 20 veya üzeri kurulu bir Windows bilgisayarda güvenilir yerel ağ için Agda-Baslat.cmd dosyasını çalıştır. Herkes aynı ağda, ekranda listelenen aynı yerel ağ adresini tarayıcıda açmalı. Sunucu penceresi maç boyunca açık kalmalı. Baslat.cmd yalnızca sunucunun kurulu olduğu bilgisayara hizmet verir.
- Oda sahibi adını yazıp “Oda oluştur”a tıklayınca kod çıkar. Arkadaşlar aynı oyun sunucusundan “Kod girip odaya katıl” ile bağlanabilir. Oda şifresi isteniyorsa kod paylaşılmadan önce ayarlanmalı. Şifre değişikliği sonraki katılımları kapsar. İnternet üzerinden ortak sunucu kurulmadı. Yerel sunucuyu doğrudan internete açma.
- Tek HTML dosyası tarayıcının izin verdiği ölçüde aynı tarayıcıdaki sekmeler arasında oda kurabilir. Bu kullanımda ev sahibi sekme kapanınca oda kapanır. Ayrı cihazlar için ortak sunucu gerekir. Sunucu odaları bellekte tutar. Sunucu kapanırsa odalar silinir.
- Her koltuğa insan ya da bot gerekir. Botlar hazır gelir. Ad değişikliğini “Adı kaydet” ile onayla. Oda sahibi dahil bütün insanlar “Hazırım”a bastığında “Oyunu başlat” açılır. Sonraki ekran karakter seçimidir.

## Bulduğum hatalar ve yaptığım değişiklikler

| Bölüm | Önceki sorun | v4.5.7 |
|---|---|---|
| Masaüstü | Açık menü geçmiş sütununa genişliyor ve geçmişi gizliyordu. | Menü kendi sütununda kalıyor. İç kartlar masaüstünde küçültüldü. Dar ekranlarda geçmiş aşağıda kalıyor. |
| Simgeler | Kaynak sayfalardan kesilen küçük simgelerde dikdörtgen zemin kalıyordu. | Kenara bağlı benzer renkteki pikseller saydamlaştırılıyor. Sonuçlar bellekte tekrar kullanılıyor. Kaynak çizimler, portreler ve eşya çerçeveleri korundu. |
| Ayarlar | Ses, müzik, duraklat ve çıkış farklı yerlerdeydi. | Dört kontrol dişlide. Yerel maçı durdurup devam ettirebilir veya kaydederek çıkabilirsin. Ağda bireysel duraklatma önceki sürümde de yoktu. |
| İstatistikler | Aynı ekrana iki düğme gidiyordu. Metin dar sütunlara sıkışıyordu. | Tek düğme, oyuncu isimleriyle geçiş, geniş istatistik kartları ve altta karşılaştırma tablosu. Ağda ilk açılışta kişinin kendi verileri seçili. |
| Ekipman | Bütün işlemler her zaman görünüyordu. | Kartın kendisi, adı veya görseli işlemleri açıp kapatır. Ad üzerinde Enter ve boşluk da çalışır. Atölye ve mitik görsel düğmesi ilgili kart açılınca gösterilir. |
| Bölgeler | Tek sütun çok uzundu. | 751 piksel ve üzeri iki sütun. Dar telefonlarda tek sütun. Daralan kartlarda işlem düğmeleri sonraki satıra geçebilir. |
| Görevler | Özet solda, başarım yazısı zemine yakın renkteydi. | İsimler, seçilen oyuncunun özeti, görevler, başarımlar sırasına geçti. Koyu zeminler ve beyaz yazı, kazanılanlarda dolu yıldız ve altın kenar. |
| Ana menü | Ad kontrolü ilk aşamada yoktu. Oda ayarları ve özel masa ayrıydı. | Büyük resim korunarak oyun içi görsel dilde düğmeler eklendi. Boş adla geçiş durur. Harita ve mod açılır liste. Mod hedefi ve harita bilgisi ayrı kartta. |
| Oda | Herkes hazır olunca oyun otomatik başlıyordu. Ayarlar ve koltuklar oda içinde yönetilemiyordu. | Kod hemen oluşur. Ayarlar ve başlatma sunucuda sahip yetkisiyle denetlenir. Boş kartlar, ad ve zorluk seçilebilen botlar, ayrı hazır ve başlat aşamaları eklendi. |

## Ayrıca onay almadan verdiğim kararlar

- v4.5.6 üzerine yazmadım. Önceki sürüme dönüş için v4.5.7'yi ayrı oluşturdum. Oyun kurallarını içeren src/engine/rules.js dosyasının iki sürümdeki SHA-256 değeri aynı.
- Hazır onayı sadece görülen ayarlara aittir. Kadro veya ayar değişirse herkes yeniden onay verir. Çevrimdışı kalan kişinin onayı düşer. Odayı kilitlememesi için ev sahibi yaklaşık 30 saniye sonra bağlantısı kopan kişinin koltuğunu boşaltabilir. Bağlı oyuncunun koltuğunu silemez.
- Oda içinde adlar benzersizdir. 1–12 karakterlik mevcut karakter adı kuralını ilk ekrana taşıdım. Karakter seçerken ağdaki ad sabit kalır. Oyunun insan koltuklarını önde beklemesi nedeniyle başlatıldığında botlar sona alınır. İnsanların isim ve oturum eşleşmesi korunur.
- Aynı cihazda birden çok kişiyle oynama kaybolmasın diye o akışta yerel kişi, bot sayısı ve harita/mod seçimini de korudum. Oda kodu, şifre ve hamle süresi ağ odasına aittir.
- Başarımlarda hazır bir zorluk derecesi yoktu. İlk galibiyeti yeşil, bölge sahibi ve efsanevi eşyayı lacivert, boss avcısı, kaleyi yıkan ve maç galibini bordo yaptım. Bu sınıflandırma görseldir. Kazanma koşulları, ödüller ve diğer oyun dengeleri değişmedi.
- Güvenilir yerel ağ için isteğe bağlı ayrı başlatıcı ekledim. Varsayılan başlatıcıyı yerel bıraktım. Herhangi bir yayınlama, port yönlendirme veya güvenlik duvarı değişikliği yapmadım.

## Yalnızca değişen alanlarda doğrulama

| Kontrol | Sonuç |
|---|---|
| node build.cjs ve HTML içindeki betikler | Derleme ve sözdizimi geçti. Çözülmemiş kaynak etiketi kalmadı. |
| node test-oda457.cjs | Geçti. Son çalıştırmada 47 HTTP isteği. Sayı bot yanıt süresine göre değişebilir. Üç insan ve bir bot, kod, şifre, ad, koltuk, hazır sıfırlama, yetki, doluluk, erken başlatmayı engelleme, harita ve modun maça aktarılması, bot adı, oyundan önce ayrılma ve kapatma denendi. |
| node test-sekme457.cjs | İki bağımsız JavaScript bağlamıyla BroadcastChannel üzerinden odaya giriş, hazır onayı ve başlatma geçti. Gerçek file erişim izinleri tarayıcıya bağlı. |
| İki tarayıcı oturumu | Kodla katılım, üçüncü kart, bot ekleme, Zor ayarı ve Hızlı maç bilgisinin misafire ulaşması, misafir alanlarının kilitli kalması ve sahibin başlatması geçti. |
| Masaüstü | 1366×768'de geçmiş açıkken oyuncu istatistiği değiştirildi. 1280×800'de dört oyunculu test verisiyle uzun isim, tam bölge ve işlem kartları incelendi. 1100 ve 1024 piksel genişlikte bölge kartlarında yatay taşma saptanmadı. |
| Kartlar ve ayarlar | Ay kılıcı ile mitik kolye kartları açılıp kapatıldı. İşlem ve atölye kontrolleri gizlendi. Altı başarımın hesaplanan renkleri, ses ve müzik anahtarları, yerel duraklat ve çıkış kontrol edildi. |
| Mobil | 390×844 tarayıcı görünümünde ana resim, oda, envanter ve bölge genişliği kontrol edildi. Sayfada yatay taşma yoktu. Dört kişilik profil şeridi kendi içinde kaydırılıyor. |

Fiziksel telefonlar veya ayrı bilgisayarlar arasında ağ testi yapılmadı. Tüm simgeler için piksel karşılaştırması yapılmadı. İstek üzerine tam oyun regresyonu çalıştırılmadı.

## Kaynak dosyalar

- src/page.html, src/interface/render.js, session.js ve options455.js ana menü, ad, ayarlar, oturum ve ekran geçişlerini yönetiyor.
- src/interface/lobby457.js, src/engine/room457.js ve server.cjs oda ekranı, sunucu ve koltuk yönetimini içeriyor.
- src/interface/menu457.css, theme456.css, theme456.js, icons457.js, panels454.js ve inventory.js menü düzeni, ikonlar, istatistikler, görevler ve ekipman kartlarını içeriyor. Mevcut src/design/d0.webp mitik görsellerde, d1.webp ana düğmeler ve HUD'da, d2.webp açık kartlarda, d3.webp koyu kartlarda kullanılıyor.
- build.cjs tek HTML dosyasını üretir. Agda-Baslat.cmd isteğe bağlı ağ başlatıcısıdır. test-oda457.cjs ve test-sekme457.cjs yeni oda testleridir.
