(function () {
  var MAX_DIGITS = 10;
  var PREFIX = '+7 ';

  function formatDigits(digits) {
    if (!digits) return '';
    if (digits.length <= 3) return digits;
    if (digits.length <= 6) return digits.slice(0, 3) + '-' + digits.slice(3);
    if (digits.length <= 8) return digits.slice(0, 3) + '-' + digits.slice(3, 6) + '-' + digits.slice(6);
    return digits.slice(0, 3) + '-' + digits.slice(3, 6) + '-' + digits.slice(6, 8) + '-' + digits.slice(8, 10);
  }

  function extractDigits(raw) {
    if (!raw) return '';
    var s = raw;
    if (s.charAt(0) === '+') s = s.slice(1);
    if (s.charAt(0) === '7' || s.charAt(0) === '8') s = s.slice(1);
    var digits = s.replace(/\D/g, '');
    return digits.slice(0, MAX_DIGITS);
  }

  function applyFormat(raw) {
    var digits = extractDigits(raw);
    if (!digits) return PREFIX;
    return PREFIX + formatDigits(digits);
  }

  function setNativeValue(el, val) {
    var proto = window.HTMLInputElement.prototype;
    var setter = Object.getOwnPropertyDescriptor(proto, 'value').set;
    setter.call(el, val);
    el.dispatchEvent(new Event('input', { bubbles: true }));
  }

  function setup(phone) {
    if (!phone || phone.dataset.phoneSetup === '1') return;
    phone.dataset.phoneSetup = '1';
    phone.setAttribute('maxlength', '16');
    phone.setAttribute('inputmode', 'tel');
    phone.setAttribute('autocomplete', 'tel');

    // Сразу приводим значение к формату
    var initial = applyFormat(phone.value);
    if (phone.value !== initial) {
      setNativeValue(phone, initial);
    }

    phone.addEventListener('input', function () {
      var formatted = applyFormat(phone.value);
      if (phone.value !== formatted) {
        setNativeValue(phone, formatted);
        try { phone.setSelectionRange(formatted.length, formatted.length); } catch (e) {}
      }
    });

    phone.addEventListener('keydown', function (e) {
      var start = phone.selectionStart;
      var end = phone.selectionEnd;

      if (e.key === 'Backspace') {
        if (start === end) {
          // курсор внутри или сразу после "+7 " (позиция 0..3) — не даём стирать префикс
          if (start <= PREFIX.length) e.preventDefault();
        } else {
          // выделение задевает префикс — запрещаем удаление
          if (start < PREFIX.length) e.preventDefault();
        }
      } else if (e.key === 'Delete') {
        if (start < PREFIX.length) e.preventDefault();
      }
    });

    phone.addEventListener('paste', function (e) {
      var clipboard = e.clipboardData || window.clipboardData;
      if (!clipboard) return;
      var text = clipboard.getData('text') || '';
      e.preventDefault();
      setNativeValue(phone, applyFormat(text));
    });
  }

  function init() {
    document.querySelectorAll('input[type="tel"]').forEach(setup);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
  window.addEventListener('load', function () { setTimeout(init, 300); });

  // Страховка от гидратации React и позднего монтирования
  setInterval(function () {
    document.querySelectorAll('input[type="tel"]').forEach(function (phone) {
      if (phone.dataset.phoneSetup === '1') {
        var formatted = applyFormat(phone.value);
        if (phone.value !== formatted) {
          setNativeValue(phone, formatted);
        }
      } else {
        setup(phone);
      }
    });
  }, 800);
})();
