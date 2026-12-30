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
      'background:#ffffff',
      'color:#111111',
      'border-top:1px solid #e5e7eb',
      'box-shadow:0 -10px 30px rgba(0,0,0,0.18)',
      'font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif'
    ].join(';');

    var inner = document.createElement('div');
    inner.style.cssText = [
      'max-width:680px',
      'margin:0 auto',
      'padding:22px 20px calc(22px + env(safe-area-inset-bottom))',
      'font-size:17px',
      'line-height:1.55',
      'color:#111111'
    ].join(';');

    var text = document.createElement('div');
    text.style.cssText = 'margin:0 0 18px 0;';
    text.innerHTML =
      'На сайте используются файлы cookies, осуществляется обработка сведений посредством метрических программ. ' +
      'Продолжая использование сайта и нажимая кнопку «Принять», вы даете свое ' +
      '<a href="/privacy/#soglasie" target="_blank" rel="noopener" style="color:#186ade;text-decoration:none;">согласие</a> ' +
      'на обработку персональных данных в файлах cookies и посредством метрических программ. ' +
      'Подробности об обработке ваших данных — ' +
      '<a href="/privacy/" target="_blank" rel="noopener" style="color:#186ade;text-decoration:none;">в политике конфиденциальности и обработки персональных данных</a>.';

    var accept = document.createElement('button');
    accept.type = 'button';
    accept.id = 'cookie-accept';
    accept.textContent = 'Принять';
    accept.style.cssText = [
      'display:block',
      'width:100%',
      'min-height:52px',
      'padding:14px 18px',
      'border:0',
      'border-radius:4px',
      'background:#186ade',
      'color:#ffffff',
      'font-weight:600',
      'font-size:18px',
      'line-height:1.2',
      'cursor:pointer',
      'text-align:center'
    ].join(';');

    accept.addEventListener('click', function () {
      setStored('accepted');
      removeBanner();
      loadMetrika();
    });

    inner.appendChild(text);
    inner.appendChild(accept);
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
    link.style.cssText = 'background:none;border:0;padding:0;margin:0;color:inherit;opacity:.75;font:inherit;text-decoration:underline;cursor:pointer;';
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
    } else if (stored !== 'declined') {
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
