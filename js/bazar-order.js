/* Заявки з форм сайту -> Worker bazar-order -> закрита спільнота «Базар сайт повідомлення» у Голоснику.
   Токенів тут немає: ключ бота зберігається лише в секретах Worker. */
(function () {
  var T0 = Date.now();
  var URL = 'https://bazar-order.bazartoloka.workers.dev/';
  window.bzOrder = function (kind, title, fields) {
    var hp = '';
    document.querySelectorAll('input[name="hp"]').forEach(function (el) { if (el.value) hp = el.value; });
    var clean = {};
    Object.keys(fields || {}).forEach(function (k) {
      var v = fields[k] == null ? '' : String(fields[k]).trim();
      if (v) clean[k] = v;
    });
    return fetch(URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ kind: kind, title: title || '', fields: clean, page: location.pathname, hp: hp, t: Date.now() - T0 })
    });
  };
})();
