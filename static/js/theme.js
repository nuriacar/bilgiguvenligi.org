// Sayfa çizilmeden önce kayıtlı görünüm tercihlerini uygular (tema parlamasını önler)
(function () {
  var html = document.documentElement;
  var get = function (k) {
    try { return localStorage.getItem(k); } catch (e) { return null; }
  };
  var mode = get('mode');
  if (mode !== 'dark' && mode !== 'light') {
    mode = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  html.setAttribute('data-mode', mode);
  if (get('high-contrast') === 'true') html.setAttribute('data-high-contrast', '');
  if (get('easy-read') === 'true') html.setAttribute('data-easy-read', '');
  var size = get('font-size');
  if (size === 'small' || size === 'large') html.setAttribute('data-font-size', size);
})();
