import { useEffect, useRef, useState } from 'react';
import { LANG, inLanguage, rememberChoice, t } from '../../utils/lang';
import styles from './LanguageMenu.module.css';

const LANGUAGES = [
  { code: 'uk', short: 'UA', name: 'Українська' },
  { code: 'ru', short: 'RU', name: 'Русский' },
];

/** Прапор лише в української, російська позначена літерами: так вирішив власник сайту. */
function Mark({ code, short }) {
  if (code !== 'uk') return <span className={styles.mark} aria-hidden="true">{short}</span>;
  return (
    <svg className={styles.mark} viewBox="0 0 24 16" aria-hidden="true">
      <path fill="#0057b7" d="M0 0h24v8H0z" />
      <path fill="#ffd700" d="M0 8h24v8H0z" />
    </svg>
  );
}

export default function LanguageMenu() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const buttonRef = useRef(null);
  const current = LANGUAGES.find(({ code }) => code === LANG);

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (event) => {
      if (!rootRef.current.contains(event.target)) setOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      buttonRef.current.focus();
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={styles.root}>
      <button ref={buttonRef} type="button" className={styles.button} aria-expanded={open} aria-controls="language-menu"
        aria-label={`${t('Мова сайту', 'Язык сайта')}: ${current.name}`} onClick={() => setOpen(!open)}>
        <svg className={styles.globe} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.6 2.6 3.9 5.6 3.9 9s-1.3 6.4-3.9 9c-2.6-2.6-3.9-5.6-3.9-9S9.4 5.6 12 3z" />
        </svg>
        {current.short}
        <svg className={styles.chevron} viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8"
          strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M2.5 4.5L6 8l3.5-3.5" />
        </svg>
      </button>

      <ul id="language-menu" className={styles.menu} hidden={!open}>
        {LANGUAGES.map(({ code, short, name }) => (
          <li key={code}>
            <a href={inLanguage(code)} hrefLang={code} lang={code} aria-current={code === LANG ? 'true' : undefined}
              onClick={() => rememberChoice(code)}>
              <Mark code={code} short={short} />
              {name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
