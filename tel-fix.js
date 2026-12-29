(function () {
  var PHONE = '+7-995-587-00-00';
  var toast;

  function isDesktop() {
    try {
      return window.matchMedia('(hover: hover) and (pointer: fine)').matches && window.innerWidth >= 768;
    } catch (e) {
      return window.innerWidth >= 1024;
    }
  }

  function showToast(msg) {
    if (!toast || !document.body.contains(toast)) {
      toast = document.createElement('div');
      toast.id = 'tel-toast';
      toast.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:10001;max-width:90vw;padding:12px 18px;border-radius:12px;background:#0b1220;color:#f3ecdc;border:1px solid #c9a45c;font:600 14px/1.4 system-ui,sans-serif;text-align:center;box-shadow:0 12px 30px rgba(0,0,0,.45);';
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.style.opacity = '1';
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { toast.style.opacity = '0'; }, 2500);
  }

  function copyPhone(e) {
    if (!isDesktop()) return;
    e.preventDefault();
    e.stopPropagation();
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(PHONE).then(function () {
          showToast('Номер скопирован: ' + PHONE);
        }, function () {
          showToast('Телефон: ' + PHONE);
        });
      } else {
        showToast('Телефон: ' + PHONE);
      }
    } catch (err) {
      showToast('Телефон: ' + PHONE);
    }
  }

  function replaceCallText() {
    if (!isDesktop()) return;
    // Кнопки без иконки с текстом «Позвонить» / «Позвонить сейчас»
    document.querySelectorAll('a[href^="tel:"]').forEach(function (a) {
      if (a.dataset.telFixed === '1') return;
      var text = (a.textContent || '').trim().toLowerCase();
      var hasSvg = !!a.querySelector('svg');
      if ((text === 'позвонить' || text === 'позвонить сейчас') && !hasSvg) {
        a.dataset.telFixed = '1';
        a.textContent = PHONE;
      } else if (text === 'позвонить сейчас' && hasSvg) {
        // На главной/лендинге кнопка с иконкой: заменяем только текстовый узел
        var replaced = false;
        a.childNodes.forEach(function (node) {
          if (!replaced && node.nodeType === 3 && node.textContent.trim()) {
            node.textContent = ' ' + PHONE;
            replaced = true;
          }
        });
        a.dataset.telFixed = '1';
      }
      // Плавающая круглая кнопка без текста — оставляем иконку, но title/aria-label уже есть
    });
  }

  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href^="tel:"]') : null;
    if (!a) return;
    if (isDesktop()) copyPhone(e);
  }, true);

  function init() {
    replaceCallText();
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
  window.addEventListener('load', function () {
    setTimeout(replaceCallText, 400);
  });
  // На случай гидратации React
  setInterval(replaceCallText, 1500);
})();
