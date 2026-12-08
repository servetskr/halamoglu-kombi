# Halamoğlu Kombi Servisi – Web Sitesi (Demo)

Eskişehir / Polatlı kombi servisi için Google Ads uyumlu, mobil öncelikli tek sayfa site (arıza bulucu + manometre paneli dahil).
Statik HTML/CSS/JS — derleme yok, herhangi bir hostinge olduğu gibi yüklenebilir.

## Dosyalar
- `index.html` – ana sayfa (LocalBusiness/HVACBusiness şeması dahil)
- `gizlilik.html` – Gizlilik ve KVKK aydınlatma metni (Google Ads için gerekli)
- `style.css`, `app.js`, `img/`

## Yayına almadan önce
1. **Google Ads dönüşüm etiketi:** `index.html` içindeki yorum satırındaki `AW-XXXXXXXXXX` kimliğini girin,
   `app.js` içindeki `DONUSUM` nesnesine telefon / WhatsApp / form dönüşüm etiketlerini yazın.
   Tüm `tel:` ve WhatsApp bağlantıları `data-conv` ile otomatik izlenir.
2. **Alan adı:** `eskisehirkombiciservisi.com` bağlanınca `index.html` içindeki canonical, og:image ve
   şema `url` adreslerini yeni alan adıyla değiştirin.
3. Fiyatlar (1.500 TL bakım, 3.000 TL petek) Instagram kampanyasından alınmıştır; güncelliğini teyit edin.
