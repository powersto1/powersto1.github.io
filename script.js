/* ============================================================
   Интерактив статической версии: меню, FAQ, форма, кнопка звонка
   ============================================================ */
(function () {
  "use strict";

  /* ---------- Мобильное меню ---------- */
  var menuBtn = document.getElementById("menuBtn");
  var mobileNav = document.getElementById("mobileNav");

  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", function () {
      var open = mobileNav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      menuBtn.innerHTML = open
        ? '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>'
        : '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/></svg>';
      menuBtn.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
    });

    // Закрытие меню при клике по ссылке
    mobileNav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        mobileNav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- FAQ-аккордеон ---------- */
  document.querySelectorAll(".faq-q").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var item = btn.closest(".faq-item");
      var open = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });

  /* ---------- Плавающая кнопка звонка ---------- */
  var floatCall = document.getElementById("floatCall");
  if (floatCall) {
    var onScroll = function () {
      floatCall.classList.toggle("visible", window.scrollY > 500);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Форма обратной связи ---------- */
  var form = document.getElementById("leadForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var name = form.elements.name.value.trim();
      var phone = form.elements.phone.value.trim();
      var consent = form.elements.consent.checked;
      var err = document.getElementById("formError");

      if (!name || !phone) {
        err.textContent = "Заполните имя и номер телефона.";
        err.classList.add("show");
        return;
      }
      if (!consent) {
        err.textContent = "Необходимо согласие на обработку персональных данных.";
        err.classList.add("show");
        return;
      }
      err.classList.remove("show");

      /* ============================================================
         ТОЧКА ИНТЕГРАЦИИ (включите перед публикацией):
         сейчас форма работает в демо-режиме — данные не отправляются.
         Варианты интеграции:
         1) fetch на свой бэкенд:
            fetch("/api/lead.php", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ name: name, phone: phone, message: form.elements.message.value })
            });
         2) уведомление в Telegram через Bot API;
         3) сервис форм хостинга (Formspree, Bitrix24 и т.п.).
         ============================================================ */

      var success = document.getElementById("formSuccess");
      var nameSpan = document.getElementById("successName");
      if (nameSpan) nameSpan.textContent = name;
      form.style.display = "none";
      if (success) success.classList.add("show");
    });
  }

  /* ---------- Год в футере ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
