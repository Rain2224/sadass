# Karakoncolos: Kışın Gölgesindeki Efsane

Dijital etnografya müzesi + "Kalandar Gecesi" oyunu. Saf HTML, CSS ve JavaScript; sunucu veya kurulum gerekmez.

## 7/24 yayınlama (GitHub Pages, ücretsiz)

GitHub Pages siteyi sürekli açık tutar; kendi sunucunuzu çalıştırmanız gerekmez.

1. github.com'da yeni bir depo (repo) oluşturun, örneğin `sadass`. Depoyu **Public** yapın.
2. Bu klasörün **içindeki** her şeyi (index.html, style.css, assets klasörü, .nojekyll dahil) depoya yükleyin (Add file → Upload files). Klasörün kendisini değil, içindekileri yükleyin; `index.html` deponun en üstünde olmalı.
3. Depoda **Settings → Pages → Build and deployment → Source: Deploy from a branch**. Branch: `main`, klasör: `/ (root)`. Kaydedin.
4. 1-2 dakika sonra adres hazır olur:
   `https://KULLANICI-ADINIZ.github.io/sadass/`
5. Siteyi o adreste açın. Sayfanın en altındaki **"Telefonunda aç"** bölümündeki QR kod, açık olan adresi otomatik alır. "PNG indir" ile görseli kaydedin ya da "Yazdırılabilir afiş" ile A4 afişini yazdırın.

Not: QR kod, adresi içine yazar. Depo adını veya kullanıcı adını sonradan değiştirirseniz adres değişir ve QR kodunu yeniden oluşturmanız gerekir.

## Dosyalar

| Dosya | Görevi |
|---|---|
| index.html | Ana sayfa, tüm bölümler |
| style.css | Tüm tasarım (sıcak akşam teması, karanlık gece teması, mobil, yazdırma) |
| data.js | Metinler, kaynakça, galeri listesi, maniler, ritüeller |
| ayar.js | Ayarlar paneli, sesli anlatım |
| galeri.js | Galeri ve lightbox |
| mani.js | Mani köşesi, ezgili okuma |
| qr.js | QR kod üretici (internet gerektirmez) |
| game.js | Kalandar Gecesi oyunu (3D, Three.js ile) |
| afis.html | Yazdırılabilir QR afişi |
| assets/ | Görseller (WebP) ve video |
| model3d.js | Eski 3D galeri kodu; sayfada kullanılmıyor, silinmedi |

## İçerik eklemek

- **Mani eklemek:** `data.js` içinde `MANI` listesine yeni bir nesne ekleyin (anlatıcı, yöre ve izin bilgisini `not` alanına yazın). Mani köşesinde otomatik görünür ve ezgili okunur.
- **Galeri görseli:** Görseli `assets/images/` klasörüne koyun, `data.js` içindeki `GALERI` listesine ekleyin (dosya adı, genişlik, yükseklik, kategori, tür: `foto` ya da `sanat`).
- **Video:** `assets/videos/` klasörüne koyup `data.js` içindeki `VIDEO` listesine ekleyin.
- **Kaynakça:** `data.js` başındaki `KAYNAKCA` nesnesine yeni kod ekleyin.

## Yayından önce kontrol edin

- Galerideki ve mani kartındaki görsellerin kaynağı ve kullanım izni doğrulanmadı. Yayın izni olmayanları kaldırın.
- Kaynakça künyeleri arama sonuçlarından derlendi; asıl makalelerden kontrol edin.
- Oyun için Three.js, cdnjs adresinden internetle yüklenir; internet yoksa oyun 3D çizemez.
