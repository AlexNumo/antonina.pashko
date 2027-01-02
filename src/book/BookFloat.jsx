import { useEffect, useRef, useState } from 'react';
import { t } from '../utils/lang';

/** Плаваючий камертон: уривок, Instagram і пошта. */
export default function BookFloat({ onRead }) {
  const [open, setOpen] = useState(false);
  const [past, setPast] = useState(false);
  const rootRef = useRef(null);

  // На першому екрані є ті самі дії, тому кнопка з'являється після нього
  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > window.innerHeight * 0.4);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (event) => {
      if (!rootRef.current.contains(event.target)) setOpen(false);
    };
    const onKeyDown = (event) => event.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={`float ${open ? 'float-open' : ''} ${past ? '' : 'float-away'}`} inert={!past}>
      <ul id="float-menu" inert={!open}>
        <li>
          <button type="button" onClick={() => { setOpen(false); onRead(); }}>{t('Читати 3 розділи', 'Читать 3 главы')}</button>
        </li>
        <li><a href="https://instagram.com/tonypashko" target="_blank" rel="noreferrer">{t(
          'Написати в Instagram',
          'Написать в Instagram',
        )}</a></li>
        <li><a href="mailto:book@tonypashko.com">{t('Написати на пошту', 'Написать на почту')}</a></li>
      </ul>
      <button type="button" className="float-main" aria-expanded={open} aria-controls="float-menu"
        aria-label={open ? t('Закрити меню', 'Закрыть меню') : t(
          'Читати уривок або написати',
          'Читать отрывок или написать',
        )} onClick={() => setOpen(!open)}>
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M8.5 3v7a3.5 3.5 0 0 0 7 0V3M12 13.5V21M5 5.5v4M19 5.5v4" />}
        </svg>
      </button>
    </div>
  );
}
