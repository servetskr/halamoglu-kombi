(function () {
  'use strict';

  var WA_NUMARA = '905528312626';

  /*
   * GOOGLE ADS DÖNÜŞÜM ETİKETLERİ
   * Reklam hesabında "Telefon tıklaması" ve "WhatsApp tıklaması" dönüşümleri
   * oluşturulunca send_to değerlerini buraya yazın (örn. 'AW-123456789/AbCdEf').
   */
  var DONUSUM = {
    call: '',      // telefon tıklaması
    whatsapp: '',  // WhatsApp tıklaması
    form: '',      // form gönderimi
    email: ''
  };

  function donusum(tur) {
    try {
      if (typeof window.gtag === 'function' && DONUSUM[tur]) {
        window.gtag('event', 'conversion', { send_to: DONUSUM[tur] });
      }
      (window.dataLayer = window.dataLayer || []).push({ event: 'iletisim_' + tur });
    } catch (e) { /* sessiz */ }
  }

  // Tıklama dönüşümleri
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-conv]');
    if (a) donusum(a.getAttribute('data-conv'));
  });

  // Mobil menü
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  function menu(ac) {
    nav.classList.toggle('open', ac);
    burger.setAttribute('aria-expanded', ac ? 'true' : 'false');
    burger.setAttribute('aria-label', ac ? 'Menüyü kapat' : 'Menüyü aç');
    burger.querySelector('use').setAttribute('href', ac ? '#i-x' : '#i-menu');
  }
  if (burger && nav) {
    burger.addEventListener('click', function () { menu(!nav.classList.contains('open')); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) menu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') menu(false); });
  }

  // Kaydırınca başlık gölgesi
  var hdr = document.getElementById('hdr');
  function gol() { hdr && hdr.classList.toggle('is-scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', gol, { passive: true }); gol();

  // Form → WhatsApp mesajı
  document.querySelectorAll('[data-form]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = new FormData(f);
      var tel = String(d.get('tel') || '').replace(/\D/g, '');
      if (tel.length < 10) {
        var inp = f.querySelector('[name=tel]');
        inp.setCustomValidity('Lütfen geçerli bir telefon numarası girin.');
        inp.reportValidity();
        inp.addEventListener('input', function () { inp.setCustomValidity(''); }, { once: true });
        return;
      }
      var satir = ['Merhaba, web sitenizden servis talebi:'];
      var alan = { ad: 'Ad Soyad', tel: 'Telefon', hizmet: 'Hizmet', marka: 'Kombi', semt: 'Semt', mesaj: 'Not' };
      Object.keys(alan).forEach(function (k) {
        var v = String(d.get(k) || '').trim();
        if (v) satir.push(alan[k] + ': ' + v);
      });
      donusum('form');
      window.open('https://wa.me/' + WA_NUMARA + '?text=' + encodeURIComponent(satir.join('\n')), '_blank', 'noopener');
    });
  });

  // Yıl
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // Görünür olunca yumuşak giriş
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var hedef = document.querySelectorAll('.svc__c, .fault, .steps li, .about__img, .about__txt, .faq details, .price, .trust__i');
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    hedef.forEach(function (el) { el.classList.add('rv'); io.observe(el); });
  }
})();
