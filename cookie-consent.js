(function () {
  var STORAGE_KEY = 'cookie_consent_v1';
  var METRIKA_ID = 115996132;
  var BANNER_ID = 'cookie-consent-banner';
  var HTML = document.documentElement;
  var bannerObserver = null;
  var resizeHandler = null;

  function getStored() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }
  function setStored(val) {
    try { localStorage.setItem(STORAGE_KEY, val); } catch (e) {}
  }

  function loadMetrika() {
    if (window.__ymLoaded) return;
    window.__ymLoaded = true;
    (function (m, e, t, r, i, k, a) {
      m[i] = m[i] || function () { (m[i].a = m[i].a || []).push(arguments); };
      m[i].l = 1 * new Date();
      for (var j = 0; j < document.scripts.length; j++) {
        if (document.scripts[j].src === r) { return; }
      }
      k = e.createElement(t);
      a = e.getElementsByTagName(t)[0];
      k.async = 1;
      k.src = r;
      a.parentNode.insertBefore(k, a);
    })(window, document, 'script', 'https://mc.yandex.ru/metrika/tag.js?id=' + METRIKA_ID, 'ym');

    if (typeof window.ym === 'function') {
      window.ym(METRIKA_ID, 'init', {
        ssr: true,
        webvisor: true,
        clickmap: true,
        ecommerce: 'dataLayer',
        referrer: document.referrer,
        url: location.href,
        accurateTrackBounce: true,
        trackLinks: true
      });
    }
  }

  function updateBannerHeight() {
    var b = document.getElementById(BANNER_ID);
    if (!b) {
      HTML.style.removeProperty('--cookie-banner-height');
      return;
    }
    var h = Math.ceil(b.getBoundingClientRect().height || b.offsetHeight || 0);
    HTML.style.setProperty('--cookie-banner-height', h + 'px');
  }

  function setBannerOpen(open) {
    if (open) {
      HTML.classList.add('cookie-consent-open');
      requestAnimationFrame(updateBannerHeight);
      setTimeout(updateBannerHeight, 60);
      setTimeout(updateBannerHeight, 250);
      setTimeout(updateBannerHeight, 800);
    } else {
      HTML.classList.remove('cookie-consent-open');
      HTML.style.removeProperty('--cookie-banner-height');
    }
  }

  function removeBanner() {
    if (bannerObserver) {
      bannerObserver.disconnect();
      bannerObserver = null;
    }
    if (resizeHandler) {
      window.removeEventListener('resize', resizeHandler);
      resizeHandler = null;
    }
    var b = document.getElementById(BANNER_ID);
    if (b && b.parentNode) b.parentNode.removeChild(b);
    setBannerOpen(false);
  }

  function showBanner() {
    if (document.getElementById(BANNER_ID)) return;

    var wrap = document.createElement('div');
    wrap.id = BANNER_ID;
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-live', 'polite');
    wrap.setAttribute('aria-label', 'Уведомление об использовании файлов cookie');
    wrap.style.cssText = [
      'position:fixed',
      'left:0',
      'right:0',
      'bottom:0',
      'z-index:10000',
      'padding:14px 16px calc(14px + env(safe-area-inset-bottom))',
      'background:rgba(6,16,36,0.97)',
      'border-top:1px solid rgba(201,164,92,0.55)',
      'box-shadow:0 -12px 30px rgba(0,0,0,0.45)',
      'backdrop-filter:blur(8px)',
      '-webkit-backdrop-filter:blur(8px)',
      'color:#f3ecdc',
      'font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif',
      'font-size:14px',
      'line-height:1.45'
    ].join(';');

    var inner = document.createElement('div');
    inner.style.cssText = 'max-width:1120px;margin:0 auto;display:flex;gap:14px;align-items:center;justify-content:space-between;flex-wrap:wrap;';

    var text = document.createElement('div');
    text.style.cssText = 'flex:1 1 320px;min-width:240px;';
    text.innerHTML =
      '<div style="font-weight:700;color:#e2c07a;margin-bottom:4px;">Мы используем файлы cookie</div>' +
      '<div>Сайт использует файлы cookie сервиса Яндекс.Метрика для анализа посещаемости и улучшения работы. ' +
      'Нажимая «Принять», вы даёте согласие на обработку файлов cookie. ' +
      'Подробнее — в <a href="/privacy/" target="_blank" rel="noopener" style="color:#e2c07a;text-decoration:underline;">Политике конфиденциальности</a>.</div>';

    var btns = document.createElement('div');
    btns.style.cssText = 'display:flex;gap:10px;flex-wrap:wrap;flex:0 0 auto;';

    var decline = document.createElement('button');
    decline.type = 'button';
    decline.id = 'cookie-decline';
    decline.textContent = 'Отклонить';
    decline.style.cssText = [
      'min-height:42px',
      'padding:10px 16px',
      'border-radius:10px',
      'border:1px solid rgba(243,236,220,0.3)',
      'background:transparent',
      'color:#f3ecdc',
      'font-weight:600',
      'font-size:14px',
      'cursor:pointer'
    ].join(';');

    var accept = document.createElement('button');
    accept.type = 'button';
    accept.id = 'cookie-accept';
    accept.textContent = 'Принять';
    accept.style.cssText = [
      'min-height:42px',
      'padding:10px 18px',
      'border-radius:10px',
      'border:1px solid #c9a45c',
      'background:#c9a45c',
      'color:#061024',
      'font-weight:700',
      'font-size:14px',
      'cursor:pointer'
    ].join(';');

    decline.addEventListener('click', function () {
      setStored('declined');
      removeBanner();
      if (window.__ymLoaded) {
        location.reload();
      }
    });

    accept.addEventListener('click', function () {
      setStored('accepted');
      removeBanner();
      loadMetrika();
    });

    btns.appendChild(decline);
    btns.appendChild(accept);
    inner.appendChild(text);
    inner.appendChild(btns);
    wrap.appendChild(inner);

    document.body.appendChild(wrap);
    setBannerOpen(true);

    resizeHandler = function () { updateBannerHeight(); };
    window.addEventListener('resize', resizeHandler);

    if ('ResizeObserver' in window) {
      bannerObserver = new ResizeObserver(function () { updateBannerHeight(); });
      bannerObserver.observe(wrap);
    }
  }

  function addFooterSettingsLink() {
    if (document.getElementById('cookie-settings-link')) return;
    var footer = document.querySelector('footer');
    if (!footer) return;

    var link = document.createElement('button');
    link.type = 'button';
    link.id = 'cookie-settings-link';
    link.textContent = 'Настройки cookie';
    link.style.cssText = 'background:none;border:0;padding:0;margin:0;color:#f3ecdc;opacity:.75;font:inherit;text-decoration:underline;cursor:pointer;';
    link.addEventListener('click', function (e) {
      e.preventDefault();
      try { localStorage.removeItem(STORAGE_KEY); } catch (err) {}
      if (window.__ymLoaded) {
        location.reload();
      } else {
        showBanner();
      }
    });

    var privacyLink = footer.querySelector('a[href*="/privacy"]');
    if (privacyLink && privacyLink.parentNode) {
      privacyLink.parentNode.appendChild(link);
    } else {
      footer.appendChild(link);
    }
  }

  function init() {
    var stored = getStored();
    if (stored === 'accepted') {
      loadMetrika();
    } else if (!stored) {
      setTimeout(showBanner, 350);
    }
    setTimeout(addFooterSettingsLink, 500);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
  window.addEventListener('load', function () {
    setTimeout(function () {
      if (!document.getElementById(BANNER_ID) && !getStored()) {
        showBanner();
      }
      addFooterSettingsLink();
      if (document.getElementById(BANNER_ID)) {
        updateBannerHeight();
      }
    }, 600);
  });
})();
