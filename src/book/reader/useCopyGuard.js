import { useEffect, useState } from 'react';
import { t } from '../../utils/lang';

const BLOCKED_KEYS = new Set(['c', 'x', 'a', 's', 'p', 'u']);

/**
 * Ускладнює копіювання: вимикає виділення, контекстне меню, друк і гарячі клавіші,
 * а під час спроби зробити знімок ховає текст. Знімок на телефоні сайт заборонити не може.
 */
export default function useCopyGuard() {
  const [veiled, setVeiled] = useState(false);

  useEffect(() => {
    const stop = (event) => event.preventDefault();
    const veil = () => setVeiled(true);

    const onKeyDown = (event) => {
      const key = event.key.toLowerCase();
      if ((event.ctrlKey || event.metaKey) && BLOCKED_KEYS.has(key)) event.preventDefault();
      // Win+Shift+S, Cmd+Shift+3/4/5, PrintScreen
      if (key === 'printscreen' || (event.metaKey && event.shiftKey)) veil();
    };
    const onKeyUp = (event) => {
      if (event.key !== 'PrintScreen') return;
      veil();
      navigator.clipboard?.writeText(t(
        'Камертон хаосу, Антонія Вейра: https://www.tonypashko.com/book',
        'Камертон хаоса, Антония Вейра: https://www.tonypashko.com/ru/book',
      )).catch(() => {});
    };
    const onVisibility = () => document.hidden && veil();

    const blocked = ['copy', 'cut', 'contextmenu', 'dragstart', 'selectstart'];
    blocked.forEach((name) => document.addEventListener(name, stop));
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('keyup', onKeyUp);
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('blur', veil);
    window.addEventListener('beforeprint', veil);
    document.documentElement.classList.add('no-print');
    return () => {
      blocked.forEach((name) => document.removeEventListener(name, stop));
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('keyup', onKeyUp);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('blur', veil);
      window.removeEventListener('beforeprint', veil);
      document.documentElement.classList.remove('no-print');
    };
  }, []);

  return [veiled, () => setVeiled(false)];
}
