(function () {
  var ID = 115996132;
  function goal(name) {
    try { if (typeof ym === 'function') ym(ID, 'reachGoal', name); } catch (e) {}
  }
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (href.indexOf('tel:') === 0) {
      goal('CLICK_PHONE');
    } else if (href.indexOf('t.me') !== -1 || href.indexOf('telegram') !== -1 || href.indexOf('max.ru') !== -1) {
      goal('CLICK_MESSENGER');
    }
  }, true);
})();
