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
