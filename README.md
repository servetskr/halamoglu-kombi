# Halamoğlu Kombi Teknik Servis – halamoglukombi.com

Eskişehir / Polatlı kombi servisi için Google Ads uyumlu, mobil öncelikli tek sayfa site
(arıza bulucu + manometre paneli dahil). Statik HTML/CSS/JS, derleme yok. Yayın: GitHub Pages.

## Alan adını bağlama
1. `halamoglukombi.com` alınır.
2. Alan adı panelinde DNS kayıtları:

   | Tür   | Ad / Host | Değer |
   |-------|-----------|-------|
   | A     | @         | 185.199.108.153 |
   | A     | @         | 185.199.109.153 |
   | A     | @         | 185.199.110.153 |
   | A     | @         | 185.199.111.153 |
   | AAAA  | @         | 2606:50c0:8000::153 |
   | AAAA  | @         | 2606:50c0:8001::153 |
   | AAAA  | @         | 2606:50c0:8002::153 |
   | AAAA  | @         | 2606:50c0:8003::153 |
   | CNAME | www       | servetskr.github.io |

   Varsa eski A / CNAME kayıtları (park sayfası, yönlendirme) silinir.
3. `./alan-adi-bagla.sh` çalıştırılır: DNS'i kontrol eder, Pages'e alan adını tanımlar,
   SSL sertifikasını bekler ve HTTPS'i zorunlu yapar.

## Reklam ve ölçüm
- **Google Ads dönüşümleri:** `index.html` içindeki yorumdaki `AW-XXXXXXXXXX` kimliği girilir,
  `app.js` içindeki `DONUSUM` nesnesine telefon / WhatsApp / form etiketleri yazılır.
  Tüm `tel:` ve WhatsApp bağlantıları `data-conv` ile otomatik izlenir.
- **Search Console:** alan adı mülkü eklenir, `sitemap.xml` gönderilir.

## Dosyalar
- `index.html`, `style.css`, `app.js` – ana sayfa
- `gizlilik.html` – Gizlilik ve KVKK aydınlatma metni
- `404.html`, `robots.txt`, `sitemap.xml`, `site.webmanifest`
- `img/` – WebP görseller (`og.jpg` paylaşım önizlemesi, `hero-m.jpg` eski tarayıcı yedeği)
