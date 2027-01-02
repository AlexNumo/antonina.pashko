import { useRef } from 'react';
import cover from '../images/cover-front.webp';
import styles from './MagicBook.module.css';
import { t } from '../../utils/lang';

const PULL = 150;
const PULL_TO_OPEN = 45;

/** Книга, яку можна відкрити натисканням або потягнувши обкладинку. */
export default function MagicBook({ onOpen, onNear, className = '' }) {
  const rootRef = useRef(null);
  const coverRef = useRef(null);
  const pullRef = useRef(null);

  const open = () => onOpen(coverRef.current.getBoundingClientRect());

  const setPull = (amount) => {
    if (amount === null) rootRef.current.style.removeProperty('--pull');
    else rootRef.current.style.setProperty('--pull', `${amount * -70}deg`);
  };

  const onPointerDown = (event) => {
    onNear?.();
    pullRef.current = { x: event.clientX, moved: false };
  };

  const onPointerMove = (event) => {
    const pull = pullRef.current;
    if (!pull) return;
    const distance = pull.x - event.clientX;
    if (Math.abs(distance) > 8) pull.moved = true;
    setPull(Math.min(1, Math.max(0, distance / PULL)));
    if (distance > PULL_TO_OPEN) {
      pullRef.current = { done: true };
      setPull(null);
      open();
    }
  };

  const onPointerEnd = () => {
    if (!pullRef.current?.done) setPull(null);
    if (!pullRef.current?.moved && !pullRef.current?.done) pullRef.current = null;
  };

  const onClick = () => {
    // Після потягування браузер надсилає ще й click
    const pulled = pullRef.current;
    pullRef.current = null;
    if (!pulled?.moved && !pulled?.done) open();
  };

  return (
    <button ref={rootRef} type="button" className={`${styles.root} ${className}`}
      onClick={onClick} onPointerEnter={onNear} onFocus={onNear}
      onPointerDown={onPointerDown} onPointerMove={onPointerMove}
      onPointerUp={onPointerEnd} onPointerLeave={onPointerEnd} onPointerCancel={onPointerEnd}>
      <span className={styles.scene}>
        <span className={styles.book}>
          <span className={styles.back} />
          <span className={styles.edge} />
          <span className={styles.paper} />
          <span ref={coverRef} className={styles.cover}>
            <img src={cover} width="840" height="1189" loading="lazy" draggable="false"
              alt={t('Обкладинка книги «Камертон хаосу»', 'Обложка книги «Камертон хаоса»')} />
          </span>
        </span>
        <span className={styles.arrow} aria-hidden="true">
          <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </span>
      </span>
      <span className={styles.caption}>{t('Розгорнути і читати 3 розділи', 'Открыть и читать 3 главы')}</span>
    </button>
  );
}
