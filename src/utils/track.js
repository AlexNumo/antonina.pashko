/** Подія для Google Analytics. Блокувальник реклами може прибрати gtag, тоді нічого не робимо. */
export function track(name, params) {
  window.gtag?.('event', name, params);
}
