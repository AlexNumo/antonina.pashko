// Мови сайту. Українська — за звичайними адресами, російська — за тими самими з /ru на початку.
// Яку з них показати на звичайній адресі, вирішує autoLang.js.
// Обидва варіанти тексту стоять поруч: t('українською', 'російською'), тож змінювати треба одразу два.

// Сюди повертає WayForPay, адреса одна для всіх, тому мову пам'ятаємо з попередньої сторінки
const RETURN_PAGE = /^\/(success|failure|book\/thanks|book\/failed)/;
const KEY = 'site-lang';

const path = window.location.pathname;
export const isReturnPage = RETURN_PAGE.test(path);

function detect() {
  try {
    if (isReturnPage) return localStorage.getItem(KEY) === 'ru' ? 'ru' : 'uk';
    const lang = /^\/ru(\/|$)/.test(path) ? 'ru' : 'uk';
    localStorage.setItem(KEY, lang);
    return lang;
  } catch {
    // Сховище браузера вимкнено
    return /^\/ru(\/|$)/.test(path) ? 'ru' : 'uk';
  }
}

export const LANG = detect();
document.documentElement.lang = LANG;

export const t = (uk, ru) => (LANG === 'ru' ? ru : uk);

const address = (lang, page) => (lang === 'ru' ? `/ru${page}`.replace(/^\/ru\/(?=$|#)/, '/ru') : page);

/** Адреса сторінки поточною мовою: local('/book') → /book або /ru/book */
export const local = (page) => address(LANG, page);

/** Вибір у перемикачі важливіший за мову браузера */
export function rememberChoice(lang) {
  try {
    localStorage.setItem('site-lang-choice', lang);
  } catch { /* сховище вимкнено: лишається адреса сторінки */ }
}

/** Ця сама сторінка іншою мовою */
export const inLanguage = (lang) => address(lang, /\/book(\/|$)/.test(path) ? '/book' : '/');
