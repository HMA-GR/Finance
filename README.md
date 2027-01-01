# Finance

GitHub Pages için statik piyasa panosu. S&P 500 hisse seçimini, altın ve gümüşün USD/troy ons spot göstergelerini ve USD, EUR, TRY arasındaki altı döviz paritesini gösterir.

## Yerelde çalıştırma

Depo kökünden `python3 -m http.server 3000 --bind 127.0.0.1 --directory docs` çalıştır ve tarayıcıda `http://127.0.0.1:3000/` adresini aç. Fiyat bileşenlerinin yüklenmesi için tarayıcının TradingView’e erişmesi gerekir.

## GitHub Pages yayını

GitHub’da **Settings → Pages → Build and deployment** bölümünde **Deploy from a branch** seç. Kaynak olarak **main** ve **/docs** seçip kaydet. Yayın tamamlandığında GitHub bu bölümde site adresini gösterir. Özel alan adı daha sonra aynı ayarlardan eklenebilir.

## Hisse seçimi ve veri güncelliği

- `docs/companies.json`, S&P 500'ün piyasa değerine göre sıralanmış 10 şirketini içerir. Listeyi güncellemek için [Stock Analysis S&P 500 tablosunu](https://stockanalysis.com/list/sp-500-stocks/) **Market Cap** sütununa göre büyükten küçüğe sırala. Birden fazla hisse sınıfı olan şirket için yalnızca bir temsilci sembolü seç. TradingView sembollerini sırasıyla yaz ve `verifiedOn` alanına YYYY-MM-DD biçiminde kontrol tarihini gir. Liste kendiliğinden yeniden sıralanmaz.
- TradingView fiyat bileşenleri ziyaretçinin tarayıcısında yüklenir. Site fiyat verisi toplamaz, depolamaz veya yayımlamak için GitHub Actions çalıştırmaz. API anahtarı gerekmez.
- Veri sağlayıcısının gecikmesi ve piyasa kapanışları fiyatın güncelliğini etkiler. Bileşenler her satır için doğrulanabilir bir fiyat zaman damgası sunmadığından uygulama 15 dakikalık bir üst sınır uygulamaz. Bu sınırın zorunlu olduğu bir sürüm için kullanım izni ve fiyat zaman damgası olan bir veri akışı gerekir.

## Fiyat grafikleri

Tablonun üstündeki sembol bağlantısı, Finance içindeki grafik sayfasını açar. Grafik için 1 dakika, 1 saat, günlük, haftalık ve aylık mum seçilebilir. Açılış, en yüksek, en düşük, kapanış ve değişim bilgisi seçili mum için grafiğin üstünde görünür. Mumun başlangıç zamanını Türkiye saatiyle görmek için imleci mumun üzerine getir. Mum zamanı, son kotasyonun kaynak zamanından farklıdır.
