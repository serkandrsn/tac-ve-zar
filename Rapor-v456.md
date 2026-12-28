# Taç ve Zar v4.5.6

## Çalıştırma

Çevrimdışı maç için TacVeZar-v456.html dosyasını doğrudan tarayıcıda açın. Görseller HTML içinde bulunur. Kaynak paketi açıldığında v456 klasöründe Node.js ile `node build.cjs` çalıştırmak HTML dosyasını yeniler. Yerel oda sunucusu `node server.cjs` ile çalışır. v455 klasörüne ve eski HTML dosyasına dokunulmadı. Farklı dosya adreslerinde tarayıcı eski kaydı otomatik göstermeyebilir.

## Görsel ve dosya eşleştirmesi

| Özgün kaynak | Paketteki adı | Uygulanan bileşenler | İlgili kod |
| --- | --- | --- | --- |
| Oyun Genel Görünüm(1).webp | src/design/d1.webp | Oyun başlığı, tahta çerçevesi ve tur şeridi, Yeşil Vadi’nin iki ana kalesi, oyuncu kartları, zar, taktikler, menü simgeleri ve geçmiş | src/page.html, src/interface/theme456.js, src/interface/theme456.css, src/interface/render.js, src/animation/board.js, src/animation/terrain.js, src/animation/notices.js |
| menü içerikleri - 1(1).webp | src/design/d2.webp | Ekonomi, Kale, Mağaza, Bölgeler, parşömen kartlar, bilgi şeritleri, bina ve ürün ikonları | src/interface/actions.js, src/interface/panels454.js, src/interface/theme456.js, src/interface/theme456.css |
| menü içerikleri - 2(1).webp | src/design/d3.webp | Diplomasi ve ticaret, Yetenek Ağacı, Envanter & Ekipman, İstatistikler ve Puan Tablosu | src/interface/actions.js, src/interface/panels454.js, src/interface/inventory.js, src/interface/equipment.js, src/interface/theme456.js, src/interface/theme456.css |
| Mitik itemlerin görünümleri(1).webp | src/design/d0.webp | Mitik silah, zırh ve kolye kartları, tam boy beşli ekipman görseli, ortak ekran çerçevesi | src/page.html, src/interface/equipment.js, src/interface/inventory.js, src/interface/theme456.js, src/interface/theme456.css |

Dört özgün WebP, HTML içinde birer kez yer alır. Kart ve düğme kenarları orijinal görselin yazısız bölümlerinden dokuz dilimle ölçeklenir. Değişken alanlar oyunun mevcut verilerini okur. Örneğin Dünya Bossu düğmesi yalnızca etkin bir boss olduğunda görünür.

## Ölüm ve izleme

- Oyuncu öldüğü karede kalır. Altın kesintisi ölüm anındaki bakiyenin %20’sidir. Kesirli kesinti aşağı yuvarlanır. Örneğin 413 altından 82 düşer.
- Oyuncunun kendisine gelecek sonraki iki sıra otomatik geçilir. Üçüncü sırada oyuncu aynı karede azami canının %50’siyle döner. Tek sayılı azami can yukarı yuvarlanır. 121 canın yarısı oyunda 61’dir.
- Bu sürede zar, savaş, alım satım, ekipman yönetimi, ihale, anlaşma, görev ödülü ve oda sohbetine yazma kapalıdır. Oyun akışı, geçmiş ve bilgi panelleri izlenebilir. Oyuncu kartı kalan süreyi gösterir.
- Mevcut otomatik gelir, kira ve borç taksitleri sürer. Yenilgi sigortası kesintiyi dönüşte bir kez öder. Bunlar mevcut ekonomi kurallarıyla uyum için seçildi. Kale yıkılması veya iflas hâlinde kalıcı elenme geçerlidir.
- Oyun durumu ve sıra geçişi src/engine/rules.js içinde, oda denetimi server.cjs içinde, eylem görünürlüğü src/interface/actions.js, inventory.js, render.js, theme456.js ve src/animation/board.js içindedir. Açıklamalar src/page.html ve Oku.txt dosyalarına işlendi.

## Tasarımdan kalan farklar

- Referanslarda ayrı katman, font dosyası ve tasarım değişkenleri yoktu. Canlı metinlerde sistem yazı tipleri kullanıldı. Metin eni, kalınlığı, gölge ve satır sonları işletim sistemine göre değişebilir. Başlıktaki sürüm 4.5.6 olarak güncellendi.
- Arka planın ince geometrik çizgileri, karelerin içeriği, karakter çizimleri ve bazı çerçeve gölgeleri örnekten farklıdır. Harita, piyonlar, rastgele kareler, takımlar, gündüz ve gece gerçek maçtan çizilir. Yeşil Vadi’de üst ve alt ana kalelerde referans kırpımları kullanılır. Başka haritalar, yan kaleler, diğer karakterler ve örnekte karşılığı bulunmayan seçenekler mevcut görsellerini korur.
- Menü paftalarındaki dört panel ayrı ayrı açılır. İstatistik ve puan karşılaştırması masaüstünde yan yana görünür. Geniş menü açıkken geçmişe ayrılan alanı kullanır. Aynı başlığa basınca ana düzen geri gelir.
- Oyunda ayrı asa ve kalkan yuvası bulunmuyor. Miğfer ve yüzük kendi simgesini korur. Mitik bir eşyanın görseline tıklamak beş öğeli özgün paftayı gösterir. Tekrar tıklamak veya Esc ile kapatmak mümkündür. İllüstrasyon durağan WebP olduğu için ışık değişimi CSS ile verilir. Hareket azaltma tercihinde bu efekt kapalıdır.
- Mobilde tahta yukarıda, kontroller ve geçmiş aşağıdadır. Çok oyunculu kartlar yatay kayar. Çok uzun adlar ve açıklamalar satır kırar. Fiziksel telefon ve konsol testi yapılmadı.

## Doğrulama

| Kontrol | Sonuç |
| --- | --- |
| Tarayıcıda gerçek yerel maç | Barbar ve Büyücü seçimi, ad girişi, oyuna başlama, çıkış ve devam seçeneği doğrulandı. |
| Ekran kontrolleri | 2048×1152, 1920×1080, 1536×864, 1440×810, 1280×800, 1024×768, 390×844, 360×800 ve 360×740 örnekleri incelendi. Dört kişilik senaryoda 12 karakterlik ad ve izleyici kartı denendi. Ölçülen sayfalarda yatay sayfa taşması görülmedi. |
| Referans konumları | 2048×1152 görünümde tarayıcı kaydırma çubuğu sonrasında kullanılabilir genişlik 2033 pikseldi. Tahta 889×899, ana panel 652×626, geçmiş 311×925 piksel ölçüldü. Referans değerleri sırasıyla yaklaşık 896×906, 657×638 ve 313×932 pikseldi. |
| Arayüz | Mağaza kartları, bölge işlemleri, kale, diplomasi, özel zar, yetenekler, envanter, mitik görsel, istatistikler ve puan tablosu test maçında açıldı. Zar atışından savaşa geçiş denendi. Tarayıcı konsol kontrolünde hata görülmedi. |
| Görsel doğrulama yöntemi | Ekran görüntüsüyle gözle karşılaştırma ve DOM ölçümü yapıldı. Otomatik piksel farkı hesaplanmadı. |
| `node death456.cjs` | 36 oyuncu, bot ve mod birleşimiyle kayıt ve geri dönüş, savunanın ölümü, toplu bekleme, sigorta, son tur ve ihale kontrolleri geçti. Ölüm animasyonu kapanmadan ekipman değişikliği de engellendi. |
| `node check-all.js` | 50 komutun tamamı geçti. Kombinasyon testi 7 harita, 4 mod, 3 zorluk ve geçerli oyuncu/bot sayılarında 756 maçı ve 237.978 eylemi kapsadı. Çevrimiçi oda testleri geçti. Ayrıntılar final456.txt dosyasında. |

Denemelerde kullanılan örnek durumlar oyun dosyasına eklenmedi. Derleme hedefi build.cjs ile TacVeZar-v456.html olarak güncellendi. Test komutlarının dosya hedefleri yeni sürüme taşındı. arena.cjs, clone.cjs, multi.cjs ve verify.cjs içindeki eski yenilgi beklentileri güncellendi. verify.cjs güncel HTML dosyasına ve mevcut muhafız değerlerine göre çalışır. Yeni ölüm testleri death456.cjs dosyasındadır.



## Güncellenen test dosyaları

arena.cjs, audio362.cjs, balance.cjs, boss.cjs, clone.cjs, death456.cjs, dice.cjs, economy.cjs, expansion.cjs, features-ui.cjs, illustrations450.cjs, maps.cjs, matrix454.cjs, menu.cjs, menus403.cjs, mobile362.cjs, monsterhp.cjs, multi.cjs, perks.cjs, play.cjs, play4.cjs, presentation.cjs, profile.cjs, rotation.cjs, rpg.cjs, save.cjs, solo.cjs, strategy.cjs, surface405.cjs, test.cjs, themes404.cjs, timeline.cjs, verify.cjs, visual36.cjs, world4.cjs
