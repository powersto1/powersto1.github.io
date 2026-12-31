(function () {
  var ENDPOINT = "https://formspree.io/f/mqpbwozr";
  var METRIKA_ID = 115996132;
  var sending = false, toast;
  var initialized = false;

  function injectStyle() {
    if (document.getElementById('formspree-btn-style')) return;
    var st = document.createElement('style');
    st.id = 'formspree-btn-style';
    st.textContent = [
      '.form-btn-locked, .form-btn-locked:hover, .form-btn-locked:focus {',
      '  background-color: #475569 !important;',
      '  color: #cbd5e1 !important;',
      '  box-shadow: none !important;',
      '  opacity: .8 !important;',
      '  cursor: not-allowed !important;',
      '  border-color: transparent !important;',
      '}',
      '.form-btn-ready:not([disabled]) {',
      '  cursor: pointer !important;',
      '  opacity: 1 !important;',
      '  background-color: #c9a45c !important;',
      '  color: #0b1220 !important;',
      '  transition: background-color .2s ease, color .2s ease, opacity .2s ease !important;',
      '}',
      '.form-btn-ready:not([disabled]):hover {',
      '  background-color: #e2c07a !important;',
      '  color: #0b1220 !important;',
      '}'
    ].join('\n');
    (document.head || document.documentElement).appendChild(st);
  }

  function showToast(msg, ok) {
    if (!toast || !document.body.contains(toast)) {
      toast = document.createElement('div');
      toast.id = 'form-toast';
      toast.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:9999;max-width:90vw;padding:14px 20px;border-radius:12px;font:600 14px/1.4 system-ui,sans-serif;text-align:center;box-shadow:0 10px 30px rgba(0,0,0,.45);transition:opacity .3s;cursor:pointer;';
      toast.addEventListener('click', function () {
        toast.style.opacity = '0';
        clearTimeout(toast._t);
      });
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.style.background = ok ? '#14532d' : '#7f1d1d';
    toast.style.color = '#fff';
    toast.style.border = ok ? '1px solid #22c55e' : '1px solid #ef4444';
    toast.style.opacity = '1';
    clearTimeout(toast._t);
    // Автоскрытие любого уведомления (и ошибки, и успеха) через 2.8 сек
    toast._t = setTimeout(function () { toast.style.opacity = '0'; }, 2800);
  }

  function reachGoal(name) {
    try { if (typeof ym === 'function') ym(METRIKA_ID, 'reachGoal', name); } catch (e) {}
  }

  function setReactValue(el, val) {
    if (!el) return;
    var proto = el.tagName === 'TEXTAREA'
      ? window.HTMLTextAreaElement.prototype
      : window.HTMLInputElement.prototype;
    var setter = Object.getOwnPropertyDescriptor(proto, 'value').set;
    setter.call(el, val);
    el.dispatchEvent(new Event('input', { bubbles: true }));
  }

  function getEls() {
    var form = document.querySelector('#contacts form');
    if (!form) return null;
    return {
      form: form,
      name: document.getElementById('name'),
      phone: document.getElementById('phone'),
      message: document.getElementById('message'),
      consent: form.querySelector('input[type="checkbox"]'),
      btn: form.querySelector('button[type="submit"]')
    };
  }

  function validate(els) {
    if (!els || !els.name || !els.phone) return 'Форма не найдена';
    if (els.name.value.trim().length < 2) return 'Укажите ваше имя';
    var _pd = els.phone.value.replace(/\D/g, '');
    if (_pd.length !== 11 || _pd.charAt(0) !== '7') return 'Укажите корректный телефон';
    if (!els.consent || !els.consent.checked) return 'Поставьте галочку согласия на обработку данных';
    return '';
  }

  function isFormValid(els) {
    if (!els || !els.name || !els.phone) return false;
    return validate(els) === '';
  }

  function updateButtonState(els) {
    if (!els || !els.btn) return;
    injectStyle();
    var valid = isFormValid(els);

    if (valid) {
      els.btn.disabled = false;
      if (els.btn.hasAttribute('disabled')) els.btn.removeAttribute('disabled');
      els.btn.classList.add('form-btn-ready');
      els.btn.classList.remove('form-btn-locked');
      els.btn.setAttribute('aria-disabled', 'false');
    } else {
      els.btn.disabled = true;
      els.btn.setAttribute('disabled', 'disabled');
      els.btn.classList.add('form-btn-locked');
      els.btn.classList.remove('form-btn-ready');
      els.btn.setAttribute('aria-disabled', 'true');
    }
  }

  function send(els) {
    var err = validate(els);
    if (err) {
      showToast(err, false);
      updateButtonState(els);
      return;
    }
    if (sending) return;
    sending = true;

    if (els.btn) {
      els.btn.disabled = true;
      els.btn.setAttribute('disabled', 'disabled');
      els.btn.classList.add('form-btn-locked');
      els.btn.classList.remove('form-btn-ready');
      els.btn.textContent = 'Отправляем...';
    }

    var fd = new FormData();
    fd.append('name', els.name.value.trim());
    fd.append('phone', els.phone.value.trim());
    fd.append('message', els.message ? els.message.value.trim() : '');
    fd.append('consent', els.consent && els.consent.checked ? 'Да' : 'Нет');
    fd.append('_subject', 'Заявка с сайта advocat34.ru');
    fd.append('_gotcha', '');

    fetch(ENDPOINT, {
      method: 'POST',
      body: fd,
      headers: { 'Accept': 'application/json' }
    })
    .then(function (r) {
      if (r.ok) {
        showToast('Спасибо! Заявка отправлена — адвокат перезвонит вам в ближайшее время.', true);
        reachGoal('FORM_SUBMIT');
        try {
          setReactValue(els.name, '');
          setReactValue(els.phone, '+7 ');
          if (els.message) setReactValue(els.message, '');
          if (els.consent) {
            els.consent.checked = false;
            els.consent.dispatchEvent(new Event('change', { bubbles: true }));
          }
        } catch (e) {}
      } else {
        return r.json().catch(function () { return {}; }).then(function (data) {
          var m = data && data.errors && data.errors[0] && data.errors[0].message;
          throw new Error(m || ('HTTP ' + r.status));
        });
      }
    })
    .catch(function (e) {
      showToast('Не удалось отправить заявку (' + e.message + '). Позвоните: +7-995-587-00-00', false);
    })
    .finally(function () {
      sending = false;
      if (els.btn) els.btn.textContent = 'Жду звонка адвоката';
      updateButtonState(els);
    });
  }

  document.addEventListener('click', function (e) {
    var els = getEls();
    if (!els || !els.form || !els.btn) return;
    if (e.target === els.btn || els.btn.contains(e.target)) {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (els.btn.disabled) {
        showToast(validate(els) || 'Заполните форму', false);
        return;
      }
      send(els);
    }
  }, true);

  document.addEventListener('submit', function (e) {
    var els = getEls();
    if (els && e.target === els.form) {
      e.preventDefault();
      e.stopImmediatePropagation();
      send(els);
    }
  }, true);

  function handleInput() {
    var els = getEls();
    if (els) updateButtonState(els);
  }
  document.addEventListener('input', handleInput, true);
  document.addEventListener('change', handleInput, true);

  function init() {
    if (initialized) return;
    initialized = true;
    injectStyle();
    var els = getEls();
    if (els) updateButtonState(els);
    // Страховка от гидратации Next.js / перерисовок React
    setInterval(function () {
      var e = getEls();
      if (e) updateButtonState(e);
    }, 500);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
  window.addEventListener('load', function () {
    var els = getEls();
    if (els) updateButtonState(els);
  });
})();
