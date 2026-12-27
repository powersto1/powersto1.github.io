(function () {
  var ENDPOINT = "https://formspree.io/f/mqpbwozr";
  var METRIKA_ID = 115996132;
  var sending = false, toast;

  function showToast(msg, ok) {
    if (!toast || !document.body.contains(toast)) {
      toast = document.createElement('div');
      toast.id = 'form-toast';
      toast.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:9999;max-width:90vw;padding:14px 20px;border-radius:12px;font:600 14px/1.4 system-ui,sans-serif;text-align:center;box-shadow:0 10px 30px rgba(0,0,0,.45);transition:opacity .3s;';
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.style.background = ok ? '#14532d' : '#7f1d1d';
    toast.style.color = '#fff';
    toast.style.border = ok ? '1px solid #22c55e' : '1px solid #ef4444';
    toast.style.opacity = '1';
    clearTimeout(toast._t);
    if (ok) toast._t = setTimeout(function () { toast.style.opacity = '0'; }, 5000);
  }
  function reachGoal(name) {
    try { if (typeof ym === 'function') ym(METRIKA_ID, 'reachGoal', name); } catch (e) {}
  }
  function setReactValue(el, val) {
    if (!el) return;
    var proto = el.tagName === 'TEXTAREA' ? window.HTMLTextAreaElement.prototype : window.HTMLInputElement.prototype;
    Object.getOwnPropertyDescriptor(proto, 'value').set.call(el, val);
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
    if (els.phone.value.replace(/\D/g, '').length < 10) return 'Укажите корректный телефон';
    if (!els.consent || !els.consent.checked) return 'Поставьте галочку согласия на обработку данных';
    return '';
  }
  function send(els) {
    var err = validate(els);
    if (err) { showToast(err, false); return; }
    if (sending) return;
    sending = true;
    if (els.btn) els.btn.textContent = 'Отправляем...';
    var fd = new FormData();
    fd.append('name', els.name.value.trim());
    fd.append('phone', els.phone.value.trim());
    fd.append('message', els.message ? els.message.value.trim() : '');
    fd.append('consent', els.consent && els.consent.checked ? 'Да' : 'Нет');
    fd.append('_subject', 'Заявка с сайта advocat34.ru');
    fd.append('_gotcha', '');
    fetch(ENDPOINT, { method: 'POST', body: fd, headers: { 'Accept': 'application/json' } })
      .then(function (r) {
        if (r.ok) {
          showToast('Спасибо! Заявка отправлена — адвокат перезвонит вам в ближайшее время.', true);
          reachGoal('FORM_SUBMIT');
          try {
            setReactValue(els.name, '');
            setReactValue(els.phone, '+7');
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
      });
  }
  document.addEventListener('click', function (e) {
    var els = getEls();
    if (!els || !els.form || !els.btn) return;
    if (e.target === els.btn || els.btn.contains(e.target)) {
      e.preventDefault();
      e.stopImmediatePropagation();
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
  function enableBtn() {
    var els = getEls();
    if (els && els.btn) {
      if (els.btn.disabled) els.btn.disabled = false;
      if (els.btn.hasAttribute('disabled')) els.btn.removeAttribute('disabled');
    }
  }
  document.addEventListener('input', enableBtn, true);
  document.addEventListener('change', enableBtn, true);
  setInterval(enableBtn, 700);
  enableBtn();
})();
