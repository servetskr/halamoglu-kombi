(function () {
  'use strict';

  var WA = '905528312626';

  /*
   * GOOGLE ADS DÖNÜŞÜM ETİKETLERİ
   * Reklam hesabında dönüşümler oluşturulunca send_to değerlerini yazın
   * (örn. 'AW-123456789/AbCdEf'). Tüm tel: ve WhatsApp bağlantıları data-conv ile izlenir.
   */
  var DONUSUM = { call: '', whatsapp: '', form: '', email: '' };

  function donusum(tur) {
    try {
      if (typeof window.gtag === 'function' && DONUSUM[tur]) {
        window.gtag('event', 'conversion', { send_to: DONUSUM[tur] });
      }
      (window.dataLayer = window.dataLayer || []).push({ event: 'iletisim_' + tur });
    } catch (e) { /* sessiz */ }
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-conv]');
    if (a) donusum(a.getAttribute('data-conv'));
  });

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var azHareket = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Üst bar + menü ---------- */
  var hdr = $('#hdr'), nav = $('#nav'), burger = $('#burger'), dock = $('#dock');
  function ust() { hdr.classList.toggle('is-solid', window.scrollY > 40); }
  window.addEventListener('scroll', ust, { passive: true }); ust();

  function menu(ac) {
    nav.classList.toggle('open', ac);
    hdr.classList.toggle('is-open', ac);
    burger.setAttribute('aria-expanded', ac ? 'true' : 'false');
    burger.setAttribute('aria-label', ac ? 'Menüyü kapat' : 'Menüyü aç');
    $('use', burger).setAttribute('href', ac ? '#i-x' : '#i-menu');
    document.body.style.overflow = ac ? 'hidden' : '';
    if (dock) dock.style.visibility = ac ? 'hidden' : '';
  }
  burger.addEventListener('click', function () { menu(!nav.classList.contains('open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) menu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) menu(false); });
  window.matchMedia('(min-width: 1000px)').addEventListener('change', function (m) { if (m.matches) menu(false); });

  /* ---------- Sabit arama çubuğu: hero butonları görünmezken çıkar ---------- */
  var heroCta = $('#hero-cta');
  if (dock && heroCta && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        dock.classList.toggle('show', !en.isIntersecting && en.boundingClientRect.top < 0);
      });
    }).observe(heroCta);
  } else if (dock) { dock.classList.add('show'); }

  /* ---------- Manometre ---------- */
  var NS = 'http://www.w3.org/2000/svg';
  var MAX = 4, A0 = -135, A1 = 135;
  function aci(bar) { return A0 + (Math.max(0, Math.min(MAX, bar)) / MAX) * (A1 - A0); }
  function nokta(deg, r) { var t = (deg - 90) * Math.PI / 180; return [60 + r * Math.cos(t), 60 + r * Math.sin(t)]; }
  function yay(b0, b1, r) {
    var a = aci(b0), b = aci(b1), p = nokta(a, r), q = nokta(b, r);
    return 'M' + p[0].toFixed(2) + ' ' + p[1].toFixed(2) + ' A' + r + ' ' + r + ' 0 ' + (b - a > 180 ? 1 : 0) + ' 1 ' + q[0].toFixed(2) + ' ' + q[1].toFixed(2);
  }
  function el(ad, at) { var e = document.createElementNS(NS, ad); for (var k in at) e.setAttribute(k, at[k]); return e; }
  var arcs = $('[data-gauge-arcs]'), ticks = $('[data-gauge-ticks]'), needle = $('[data-needle]');
  if (arcs) {
    [[0, 4, '#e3e8ee'], [0, .8, '#cf450a'], [1, 2, '#50d1eb'], [2.5, 4, '#cf450a']].forEach(function (z) {
      arcs.appendChild(el('path', { d: yay(z[0], z[1], 47), fill: 'none', stroke: z[2], 'stroke-width': 7, 'stroke-linecap': 'butt' }));
    });
    for (var v = 0; v <= MAX + 0.001; v += 0.5) {
      var d = aci(v), tam = Math.abs(v % 1) < 0.01, p = nokta(d, 41), q = nokta(d, tam ? 34 : 37);
      ticks.appendChild(el('line', { x1: p[0], y1: p[1], x2: q[0], y2: q[1], stroke: '#0b1626', 'stroke-width': tam ? 1.8 : 1, 'stroke-linecap': 'round' }));
      if (tam) { var l = nokta(d, 27), t = el('text', { x: l[0], y: l[1] + 3, 'text-anchor': 'middle', 'class': 'gauge__lbl' }); t.textContent = v; ticks.appendChild(t); }
    }
  }
  function ibre(bar) { if (needle) needle.style.transform = 'rotate(' + aci(bar) + 'deg)'; }

  /* ---------- Arıza bulucu ---------- */
  var ARIZA = {
    basinc: { lcd: '0.4 BAR', msg: 'BASINÇ DÜŞÜK', bar: .4, alev: '',
      t: 'Su basıncı sürekli düşüyor',
      s: 'Tesisatta küçük bir kaçak, genleşme tankının havasının bitmesi ya da emniyet ventilinin su kaçırması.',
      n: 'Doldurma musluğundan basıncı 1,5 bar’a getirebilirsiniz. Birkaç gün içinde yine düşüyorsa sorun büyümeden servis çağırın.' },
    sicaksu: { lcd: '-- °C', msg: 'SICAK SU YOK', bar: 1.5, alev: '',
      t: 'Musluktan sıcak su gelmiyor',
      s: 'Üç yollu vana, akış sensörü ya da kireçlenmiş plaka eşanjör.',
      n: 'Kalorifer çalışıyor ama sıcak su gelmiyorsa arıza sıcak su devresindedir. Yerinde tespit gerekir; bizi arayın.' },
    petek: { lcd: '38 °C', msg: 'PETEK ILIK', bar: 1.2, alev: 'on',
      t: 'Petekler ısınmıyor',
      s: 'Peteklerde hava, tesisatta tortu ve çamur birikmesi ya da zayıflamış sirkülasyon pompası.',
      n: 'Önce peteklerin havasını alın. Altı soğuk kalıyorsa ilaçlı petek temizliği gerekir.' },
    ates: { lcd: 'ARIZA', msg: 'ATEŞLEME YOK', bar: 1.5, alev: 'blink',
      t: 'Kombi yanmıyor ya da arıza kodu veriyor',
      s: 'Gaz gelmemesi, ateşleme elektrodu, iyonizasyon sensörü veya gaz valfi arızası.',
      n: 'Kombiyi bir kez resetleyin. Yine arıza veriyorsa ekrandaki kodun fotoğrafını WhatsApp’tan gönderin.' },
    ses: { lcd: 'POMPA/FAN', msg: 'ANORMAL SES', bar: 1.5, alev: 'on',
      t: 'Kombi ses yapıyor',
      s: 'Pompada hava, fan rulmanının yıpranması ya da eşanjörde kireçlenme.',
      n: 'Sesin ne zaman geldiğini not edin. Erken müdahale, parça masrafını küçültür.' },
    damla: { lcd: '2.8 BAR', msg: 'BASINÇ YÜKSEK', bar: 2.8, alev: '',
      t: 'Kombi su damlatıyor',
      s: 'Basınç 2,5 bar’ı geçince emniyet ventili su atar. Conta ya da bağlantı kaçağı da olabilir.',
      n: 'Altına bir kap koyun, suyun elektrik bağlantısına gelmediğinden emin olun ve bizi arayın.' }
  };
  var lcd = $('.lcd'), lcdVal = $('[data-lcd]'), lcdMsg = $('[data-lcdmsg]'), alev = $('[data-flame]');
  var res = $('[data-result]'), waBtn = $('[data-wa]');
  function alevDurum(d) { alev.classList.remove('on', 'blink'); if (d) alev.classList.add(d); }
  function sec(k) {
    var a = ARIZA[k]; if (!a) return;
    $$('.key').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.key === k ? 'true' : 'false'); });
    lcd.classList.remove('swap'); void lcd.offsetWidth; lcd.classList.add('swap');
    lcdVal.textContent = a.lcd; lcdMsg.textContent = a.msg; alevDurum(a.alev); ibre(a.bar);
    $('[data-title]').textContent = a.t; $('[data-cause]').textContent = a.s; $('[data-tip]').textContent = a.n;
    waBtn.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent('Merhaba, kombimde sorun var: ' + a.t.toLowerCase() + '. Fotoğrafını gönderiyorum.');
    if (!azHareket) { res.classList.remove('flash'); void res.offsetWidth; res.classList.add('flash'); }
  }
  $$('.key').forEach(function (b) { b.addEventListener('click', function () { sec(b.dataset.key); }); });

  // Başlangıç: ibre 0'da; panel görününce 1,5 bar'a yükselir
  ibre(0); alevDurum('on');
  var panel = $('[data-panel]');
  if (panel && 'IntersectionObserver' in window && !azHareket) {
    var io = new IntersectionObserver(function (es) {
      if (es[0].isIntersecting) { setTimeout(function () { if (!$('.key[aria-pressed="true"]')) ibre(1.5); }, 250); io.disconnect(); }
    }, { threshold: .35 });
    io.observe(panel);
  } else { ibre(1.5); }

  /* ---------- Hizmet kaydırıcısı noktaları ---------- */
  var rail = $('[data-rail]'), dots = $('[data-dots]');
  if (rail && dots) {
    var kartlar = $$('.card', rail);
    kartlar.forEach(function () { dots.appendChild(document.createElement('i')); });
    var noktalar = $$('i', dots);
    function guncelle() {
      var w = kartlar[0].getBoundingClientRect().width + 12;
      var i = Math.round(rail.scrollLeft / w);
      if (rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4) i = kartlar.length - 1;
      noktalar.forEach(function (n, j) { n.classList.toggle('on', j === i); });
    }
    rail.addEventListener('scroll', guncelle, { passive: true }); guncelle();
  }

  /* ---------- Form → WhatsApp ---------- */
  $$('[data-form]').forEach(function (f) {
    var err = $('[data-err]', f);
    function hata(m, alan) {
      err.textContent = m; err.hidden = false;
      if (alan) { alan.classList.add('bad'); alan.focus(); alan.addEventListener('input', function () { alan.classList.remove('bad'); err.hidden = true; }, { once: true }); }
    }
    f.addEventListener('submit', function (e) {
      e.preventDefault(); err.hidden = true;
      var d = new FormData(f);
      if (!String(d.get('ad') || '').trim()) return hata('Adınızı yazın.', f.ad);
      if (String(d.get('tel') || '').replace(/\D/g, '').length < 10) return hata('Telefon numaranızı 05xx xxx xx xx biçiminde yazın.', f.tel);
      if (!f.kvkk.checked) return hata('Devam etmek için aydınlatma metnini onaylayın.');
      var satir = ['Merhaba, web sitenizden servis talebi:'];
      var alan = { ad: 'Ad Soyad', tel: 'Telefon', hizmet: 'Hizmet', semt: 'Semt', mesaj: 'Not' };
      Object.keys(alan).forEach(function (k) { var v = String(d.get(k) || '').trim(); if (v) satir.push(alan[k] + ': ' + v); });
      donusum('form');
      window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(satir.join('\n')), '_blank', 'noopener');
    });
  });

  $$('[data-year]').forEach(function (e) { e.textContent = new Date().getFullYear(); });
})();
