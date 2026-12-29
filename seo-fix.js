(function () {
  var TITLE = "Адвокат и юрист в Волгограде — Полянский А.С. | 228 УК РФ, ДТП, бесплатная консультация 24/7";
  var DESC = "Адвокат и юрист в Волгограде: 228 УК РФ (наркотики), ДТП и лишение прав, уголовные, семейные, наследственные споры, банкротство. Бесплатная консультация 24/7. +7 (995) 587-00-00, пр. Университетский, 64.";
  var CANON = "https://advocat34.ru/";
  var SCHEMA = {
    "@context": "https://schema.org",
    "@type": "Attorney",
    "name": "Полянский Александр Сергеевич — адвокат и юрист в Волгограде",
    "description": DESC,
    "url": CANON,
    "image": "https://advocat34.ru/images/lawyer-photo.jpg",
    "telephone": "+7-995-587-00-00",
    "email": "advocat34@list.ru",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Волгоград",
      "streetAddress": "пр. Университетский, 64",
      "addressRegion": "Волгоградская область",
      "addressCountry": "RU"
    },
    "areaServed": [
      {"@type": "City", "name": "Волгоград"},
      {"@type": "AdministrativeArea", "name": "Волгоградская область"}
    ],
    "openingHours": "Mo-Su 00:00-24:00",
    "knowsAbout": [
      "Адвокат по 228 УК РФ",
      "Адвокат по наркотикам",
      "Адвокат по ДТП",
      "Юрист по ДТП",
      "Лишение водительских прав",
      "Уголовный адвокат",
      "Семейный юрист",
      "Адвокат по наследству",
      "Банкротство физических лиц",
      "Бесплатная консультация адвоката 24/7"
    ]
  };
  function setMeta(sel, val) {
    var el = document.head.querySelector(sel);
    if (!el) {
      el = document.createElement('meta');
      if (sel.indexOf('property=') !== -1) {
        el.setAttribute('property', sel.match(/property="([^"]+)"/)[1]);
      } else if (sel.indexOf('name=') !== -1) {
        el.setAttribute('name', sel.match(/name="([^"]+)"/)[1]);
      }
      document.head.appendChild(el);
    }
    el.setAttribute('content', val);
  }
  function fix() {
    try {
      document.title = TITLE;
      setMeta('meta[name="description"]', DESC);
      setMeta('meta[property="og:title"]', TITLE);
      setMeta('meta[property="og:description"]', DESC);
      setMeta('meta[property="og:url"]', CANON);
      setMeta('meta[property="og:image"]', "https://advocat34.ru/images/lawyer-photo.jpg");
      setMeta('meta[name="twitter:title"]', TITLE);
      setMeta('meta[name="twitter:description"]', DESC);
      setMeta('meta[name="twitter:image"]', "https://advocat34.ru/images/lawyer-photo.jpg");
      var canon = document.head.querySelector('link[rel="canonical"]');
      if (!canon) {
        canon = document.createElement('link');
        canon.rel = 'canonical';
        document.head.appendChild(canon);
      }
      canon.href = CANON;
      document.querySelectorAll('script[type="application/ld+json"]').forEach(function (s) { s.remove(); });
      var ld = document.createElement('script');
      ld.type = 'application/ld+json';
      ld.textContent = JSON.stringify(SCHEMA);
      document.head.appendChild(ld);
    } catch (e) {}
  }
  function run() {
    fix();
    setTimeout(fix, 250);
    setTimeout(fix, 800);
    setTimeout(fix, 1800);
    setTimeout(fix, 3500);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }
  window.addEventListener('load', run);
  try {
    var n = 0;
    var obs = new MutationObserver(function () {
      if (n++ < 20) fix();
    });
    obs.observe(document.head, { childList: true, subtree: true });
    setTimeout(function () { obs.disconnect(); }, 5000);
  } catch (e) {}
})();

(function () {
  function makeCriminalCardClickable() {
    var practices = document.getElementById('practices');
    if (!practices) return;
    var articles = practices.querySelectorAll('article');
    articles.forEach(function (art) {
      var h3 = art.querySelector('h3');
      if (!h3) return;
      var text = (h3.textContent || '').trim().toLowerCase();
      if (text.indexOf('уголовные дела') === -1) return;
      if (art.dataset.criminalLinkAdded === '1') return;
      art.dataset.criminalLinkAdded = '1';
      art.style.position = 'relative';
      var a = document.createElement('a');
      a.href = '/po-ugolovnym-delam/';
      a.setAttribute('aria-label', 'Уголовные дела — подробнее');
      a.style.position = 'absolute';
      a.style.inset = '0';
      a.style.zIndex = '2';
      a.style.borderRadius = '1rem';
      art.appendChild(a);
    });
  }
  function addCriminalFooterLink() {
    var nav = document.querySelector('footer nav[aria-label="Навигация в подвале"] ul');
    if (!nav) return;
    if (nav.querySelector('a[href="/po-ugolovnym-delam/"]')) return;
    var li = document.createElement('li');
    var a = document.createElement('a');
    a.href = '/po-ugolovnym-delam/';
    a.className = 'text-sm text-cream-300 transition hover:text-gold-300';
    a.textContent = 'Уголовные дела';
    li.appendChild(a);
    nav.appendChild(li);
  }
  function run() {
    makeCriminalCardClickable();
    addCriminalFooterLink();
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(run, 700); });
  } else {
    setTimeout(run, 700);
  }
  window.addEventListener('load', function () { setTimeout(run, 700); });
  setInterval(run, 2000);
})();
