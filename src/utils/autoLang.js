// Вибір мови під час заходу на звичайну адресу. vite.config.js вставляє цей код у <head>,
// тому перехід відбувається до появи сторінки. Адреси з /ru людина відкрила свідомо, їх не чіпаємо.
(function () {
  if (!/^\/(book\/?)?$/.test(location.pathname)) return;
  // Пошуковики й прев'ю в месенджерах мають бачити саме ту адресу, яку просили
  if (/bot|crawl|spider|slurp|facebookexternalhit|whatsapp|preview|lighthouse/i.test(navigator.userAgent)) return;

  var choice;
  try { choice = localStorage.getItem('site-lang-choice'); } catch { /* сховище вимкнено */ }
  if (!choice) {
    // Українська, якщо вона є серед мов браузера або людина в Україні, інакше російська.
    // Виняток для України вимагає закон про мову (стаття 27, частина 6), прибирати його не можна.
    var zone = '';
    try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch { /* старий браузер */ }
    var inUkraine = /^Europe\/(Kyiv|Kiev|Uzhgorod|Zaporozhye)$/.test(zone);
    var languages = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''];
    choice = inUkraine || languages.some(function (code) { return /^uk\b/i.test(code); }) ? 'uk' : 'ru';
  }
  if (choice === 'ru') {
    location.replace('/ru' + location.pathname.replace(/\/$/, '') + location.search + location.hash);
  }
})();
