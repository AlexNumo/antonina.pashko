import { memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { track } from '../../utils/track';
import { BOOK } from '../bookConfig';
import Sigil from '../Sigil';
import Sparks from '../Sparks';
import cover from '../images/cover-front.webp';
import chapters from './chapters.json';
import useCopyGuard from './useCopyGuard';
import styles from './BookReader.module.css';
import { LANG, t } from '../../utils/lang';

const SCENES = import.meta.glob('./pages/*.webp', { eager: true, import: 'default' });
const SCENE_ALT = [
  t('Кейтон передає Мії оксамитовий мішечок', 'Кейтон передаёт Мие бархатный мешочек'),
  t('Мія зіштовхнулася з незнайомцем біля кафе', 'Мия столкнулась с незнакомцем у кафе'),
  t('Мія гладить рудого кота у холі', 'Мия гладит рыжего кота в холле'),
  t('Мія і кіт сплять поруч', 'Мия и кот спят рядом'),
  t('Мія і незнайомець у темряві', 'Мия и незнакомец в темноте'),
  t('Мія в кріслі навпроти срібної примари', 'Мия в кресле напротив серебряного призрака'),
];
const CHAPTERS = chapters
  .map((block, index) => ({ title: block.h, index }))
  .filter((chapter) => chapter.title);

const RATIO = 1189 / 840;
const TURN_MS = 850;
const FONT_STEPS = [15, 16.5, 18, 20, 22.5];

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

function measureStage() {
  const width = window.innerWidth;
  const height = window.innerHeight - 124;
  const spread = width >= 900 && width / height > 1.2;
  if (spread) {
    const pageHeight = Math.min(height, ((width - 150) / 2) * RATIO, 980);
    return { spread, pageWidth: Math.round(pageHeight / RATIO), pageHeight: Math.round(pageHeight) };
  }
  const pageWidth = Math.min(width - 20, 620);
  return { spread, pageWidth, pageHeight: Math.round(Math.min(height, pageWidth * 1.75)) };
}

const DEFAULT_ORDER = chapters.map((_, index) => index);

/**
 * Ілюстрація, що не влізла на сторінку, лишає по собі порожнє місце.
 * Пересуваємо її далі, доки текст не заповнить попередню сторінку.
 * Працює з копією колонок і повертає новий порядок блоків та їхні сторінки.
 */
function arrange(flow, pageWidth, gap) {
  const probe = flow.cloneNode(true);
  Array.from(probe.children, (node, i) => node.setAttribute('data-index', flow.children[i].dataset.index));
  flow.parentNode.append(probe);
  const scale = probe.getBoundingClientRect().width / probe.offsetWidth;
  const pageOf = (node) => Math.round(node.offsetLeft / pageWidth);
  const lastPageOf = (node) => {
    const rects = node.getClientRects();
    return Math.floor((rects[rects.length - 1].left - probe.getBoundingClientRect().left) / scale / pageWidth + 0.02);
  };
  probe.querySelectorAll('img').forEach((img) => {
    for (let moves = 0; moves < 14; moves += 1) {
      const next = img.nextElementSibling;
      if (next?.tagName !== 'P' || lastPageOf(img.previousElementSibling) === pageOf(img)) break;
      next.after(img);
    }
  });
  const order = Array.from(probe.children, (node) => Number(node.dataset.index));
  const blocks = [];
  Array.from(probe.children).forEach((node) => { blocks[node.dataset.index] = pageOf(node); });
  const count = Math.round((probe.scrollWidth + gap) / pageWidth);
  probe.remove();
  return { order, blocks, count };
}

const Flow = memo(function Flow({ flowRef, layout, fontSize, order = DEFAULT_ORDER, offset = 0 }) {
  const margin = Math.round(layout.pageWidth * 0.1);
  return (
    <div ref={flowRef} className={`${styles.flow} ${layout.spread ? styles.justified : ''}`} lang="ru"
      style={{
        left: margin,
        width: layout.pageWidth - margin * 2,
        height: layout.pageHeight - 104,
        columnWidth: layout.pageWidth - margin * 2,
        columnGap: margin * 2,
        fontSize,
        transform: offset ? `translateX(${-offset * layout.pageWidth}px)` : undefined,
      }}>
      {order.map((index) => {
        const block = chapters[index];
        if (block.h) return <h2 key={index} data-index={index}>{block.h}</h2>;
        if (block.img) {
          return (
            <img key={index} data-index={index} src={SCENES[`./pages/scene-${block.img}.webp`]} width={block.size[0]} height={block.size[1]}
              alt={SCENE_ALT[block.img - 1]} lang={LANG} decoding="sync" draggable="false" />
          );
        }
        if (typeof block === 'string') {
          // Буквиця лише там, де розділ починається зі слова, а не з репліки
          const opening = chapters[index - 1]?.h && !block.startsWith('—');
          return <p key={index} data-index={index} className={opening ? styles.opening : undefined}>{block}</p>;
        }
        return <p key={index} data-index={index}>{block.map(([text, italic], i) => (italic ? <em key={i}>{text}</em> : text))}</p>;
      })}
    </div>
  );
});

function Face({ face, side, layout, fontSize, order, buyHref, onBuy, hidden }) {
  if (face === undefined) return null;
  const className = `${styles.face} ${styles[side]}`;

  if (face === 'cover') {
    return (
      <div className={className} aria-hidden={hidden}>
        <img className={styles.coverArt} src={cover} alt={t(
          'Обкладинка книги «Камертон хаосу»',
          'Обложка книги «Камертон хаоса»',
        )} draggable="false" />
      </div>
    );
  }
  if (face === 'inside') {
    return (
      <div className={`${className} ${styles.navy}`} aria-hidden={hidden}>
        <Sigil className={styles.plate} />
        <p className={styles.plateAuthor}>{t('Антонія Вейра', 'Антония Вейра')}</p>
        <p className={styles.plateTitle}>{t('Камертон хаосу', 'Камертон хаоса')}</p>
        <p>{t('Перші три розділи, російською', 'Первые три главы')}</p>
      </div>
    );
  }
  if (face === 'end') {
    return (
      <div className={`${className} ${styles.navy}`} aria-hidden={hidden}>
        <div lang="ru">
          <h2 className={styles.endTitle}>А потом была глава четвёртая</h2>
          <p><em>Кто ждёт Мию на третьем уровне?</em></p>
          <p><em>Почему рядом с некоторыми людьми пусто?</em></p>
          <p><em>И чего хочет рыжий кот?</em></p>
        </div>
        <a className={styles.buy} href={buyHref} onClick={onBuy} tabIndex={hidden ? -1 : undefined}>{t(
          'Купити книгу',
          'Купить книгу',
        )}</a>
        <p>{BOOK.price}</p>
      </div>
    );
  }
  return (
    <div className={`${className} ${styles.sheet}`} aria-hidden={hidden}>
      {face !== 'blank' && (
        <>
          <Flow layout={layout} fontSize={fontSize} order={order} offset={face} />
          <p className={styles.folio}><span>{face + 1}</span><span>tonypashko.com/book</span></p>
        </>
      )}
    </div>
  );
}

export default function BookReader({ origin, buyHref, onClose }) {
  const dialogRef = useRef(null);
  const flyerRef = useRef(null);
  const bookRef = useRef(null);
  const flowRef = useRef(null);
  const frameRef = useRef(0);
  const dragRef = useRef(null);
  const anchorRef = useRef(0);
  const finishRef = useRef(null);
  const [layout, setLayout] = useState(measureStage);
  const [fontStep, setFontStep] = useState(() => (window.innerWidth < 700 ? 2 : 1));
  const [fontsReady, setFontsReady] = useState(false);
  const [pages, setPages] = useState({ count: 0, blocks: [], order: DEFAULT_ORDER });
  const [position, setPosition] = useState(0);
  const [turn, setTurn] = useState(null);
  const [veiled, unveil] = useCopyGuard();
  const fontSize = FONT_STEPS[fontStep];
  const { spread, pageWidth, pageHeight } = layout;

  const faces = useMemo(() => {
    const text = Array.from({ length: pages.count }, (_, i) => i);
    // У розвороті фінал має бути на звороті останнього аркуша
    const filler = spread && pages.count % 2 === 0 ? ['blank'] : [];
    return ['cover', ...(spread ? ['inside'] : []), ...text, ...filler, 'end'];
  }, [pages.count, spread]);
  const lastPosition = spread ? faces.length / 2 : faces.length - 1;
  const leftOf = (at) => (spread ? faces[at * 2 - 1] : undefined);
  const rightOf = (at) => faces[spread ? at * 2 : at];
  const positionOfPage = useCallback((page) => (spread ? Math.floor((page + 3) / 2) : page + 1), [spread]);

  // ---- Розкладка тексту по сторінках
  useLayoutEffect(() => {
    const next = arrange(flowRef.current, pageWidth, Math.round(pageWidth * 0.1) * 2);
    setPages(next);
    setPosition((current) => (current < 2 ? current : positionOfPage(next.blocks[anchorRef.current])));
  }, [pageWidth, pageHeight, fontSize, fontsReady, positionOfPage]);

  useEffect(() => {
    let alive = true;
    const load = Promise.all(['400 18px "PT Serif"', 'italic 400 18px "PT Serif"', '400 30px Forum']
      .map((font) => document.fonts.load(font, 'Абв')));
    const limit = new Promise((resolve) => { setTimeout(resolve, 2500); });
    Promise.race([load, limit]).catch(() => {}).then(() => alive && setFontsReady(true));
    const onResize = () => setLayout(measureStage());
    window.addEventListener('resize', onResize);
    return () => {
      alive = false;
      window.removeEventListener('resize', onResize);
    };
  }, []);

  // Запам'ятовуємо абзац, щоб не загубити місце після зміни розміру
  const remember = (at) => {
    const page = [leftOf(at), rightOf(at)].find((face) => typeof face === 'number');
    if (page === undefined) return;
    const block = pages.blocks.findIndex((value) => value >= page);
    anchorRef.current = Math.max(0, block);
  };

  // ---- Гортання: --turn іде від 0 до 1 повз React, щоб рух був плавним
  const paint = (lo, hi, progress) => {
    // Закрита книга стоїть по центру, розгорнута зсувається на пів сторінки
    const closed = lo === 0 ? 1 - progress : 0;
    const finished = hi === lastPosition ? progress : 0;
    const book = bookRef.current;
    book.style.setProperty('--turn', progress);
    book.style.setProperty('--shift', spread ? (finished - closed) / 2 : 0);
  };

  const settle = (lo, hi, from, to) => {
    const target = to === 1 ? hi : lo;
    const done = () => {
      cancelAnimationFrame(frameRef.current);
      finishRef.current = null;
      flushSync(() => {
        setTurn(null);
        setPosition(target);
      });
      remember(target);
    };
    finishRef.current = done;
    if (calm()) {
      paint(lo, hi, to);
      done();
      return;
    }
    const duration = TURN_MS * Math.max(0.35, Math.abs(to - from));
    let start;
    const step = (now) => {
      start ??= now;
      const t = Math.min((now - start) / duration, 1);
      paint(lo, hi, from + (to - from) * ease(t));
      if (t < 1) frameRef.current = requestAnimationFrame(step);
      else done();
    };
    frameRef.current = requestAnimationFrame(step);
  };

  const begin = (lo, hi, progress) => {
    flushSync(() => setTurn({ lo, hi }));
    paint(lo, hi, progress);
  };

  const goTo = (wanted) => {
    if (finishRef.current) return;
    const target = clamp(wanted, 0, lastPosition);
    if (target === position) return;
    const forward = target > position;
    const lo = forward ? position : target;
    const hi = forward ? target : position;
    begin(lo, hi, forward ? 0 : 1);
    settle(lo, hi, forward ? 0 : 1, forward ? 1 : 0);
  };

  // ---- Відкриття: книга вилітає зі свого місця на сторінці й розгортається
  const goToRef = useRef(goTo);
  useEffect(() => {
    goToRef.current = goTo;
  });

  useLayoutEffect(() => {
    dialogRef.current.showModal();
    dialogRef.current.focus();
    document.documentElement.style.overflow = 'hidden';
    if (origin.width && !calm()) {
      const target = bookRef.current.querySelector(`.${styles.right}`).getBoundingClientRect();
      const x = origin.left + origin.width / 2 - (target.left + target.width / 2);
      const y = origin.top + origin.height / 2 - (target.top + target.height / 2);
      flyerRef.current.animate(
        [{ transform: `translate(${x}px, ${y}px) scale(${origin.width / target.width})` }, { transform: 'none' }],
        { duration: 700, easing: 'cubic-bezier(0.3, 0.7, 0.2, 1)' },
      );
    }
    return () => {
      cancelAnimationFrame(frameRef.current);
      document.documentElement.style.overflow = '';
    };
  }, [origin]);

  useEffect(() => {
    if (!fontsReady) return undefined;
    const timer = setTimeout(() => goToRef.current(1), calm() ? 0 : 750);
    return () => clearTimeout(timer);
  }, [fontsReady]);

  useEffect(() => track('book_reader_open'), []);

  // Чи дочитують уривок до кінця
  const finished = position > 0 && position === lastPosition;
  useEffect(() => {
    if (finished) track('book_reader_finish');
  }, [finished]);

  // Кнопка «Назад» на телефоні закриває книгу, а не сторінку
  useEffect(() => {
    if (!window.history.state?.reader) window.history.pushState({ reader: true }, '');
    window.addEventListener('popstate', onClose);
    return () => window.removeEventListener('popstate', onClose);
  }, [onClose]);

  const close = () => {
    if (window.history.state?.reader) window.history.back();
    else onClose();
  };

  const onBuy = () => {
    // Запис читанки в історії замінюємо, щоб «Назад» не відкривало порожній крок
    window.history.replaceState(null, '');
    onClose();
  };

  const onKeyDown = (event) => {
    if (event.key === 'ArrowRight' || event.key === 'PageDown') goTo(position + 1);
    if (event.key === 'ArrowLeft' || event.key === 'PageUp') goTo(position - 1);
  };

  // ---- Свайп і потягування сторінки
  const onPointerDown = (event) => {
    if (veiled) unveil();
    if (event.target.closest('a, button') || finishRef.current || event.button > 0) return;
    dragRef.current = { x: event.clientX, y: event.clientY, at: event.timeStamp, turn: null };
  };

  const onPointerMove = (event) => {
    const drag = dragRef.current;
    if (!drag) return;
    const dx = event.clientX - drag.x;
    if (!drag.turn) {
      if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(event.clientY - drag.y)) return;
      const forward = dx < 0;
      const lo = forward ? position : position - 1;
      if (lo < 0 || lo >= lastPosition) return;
      event.currentTarget.setPointerCapture(event.pointerId);
      drag.turn = { lo, hi: lo + 1, forward, progress: forward ? 0 : 1 };
      begin(lo, lo + 1, drag.turn.progress);
    }
    const travel = clamp((drag.turn.forward ? -dx : dx) / (pageWidth * (spread ? 1.7 : 1)), 0, 1);
    drag.turn.progress = drag.turn.forward ? travel : 1 - travel;
    drag.travel = travel;
    paint(drag.turn.lo, drag.turn.hi, drag.turn.progress);
  };

  const onPointerUp = (event) => {
    const drag = dragRef.current;
    dragRef.current = null;
    if (!drag) return;
    if (drag.turn) {
      const quick = event.timeStamp - drag.at < 350 && drag.travel > 0.06;
      const complete = event.type !== 'pointercancel' && (quick || drag.travel > 0.3);
      settle(drag.turn.lo, drag.turn.hi, drag.turn.progress, drag.turn.forward === complete ? 1 : 0);
      return;
    }
    if (event.type === 'pointercancel' || Math.hypot(event.clientX - drag.x, event.clientY - drag.y) > 8) return;
    const box = bookRef.current.getBoundingClientRect();
    const share = (event.clientX - box.left) / box.width;
    goTo(position + (share > (spread ? 0.5 : 0.35) || position === 0 ? 1 : -1));
  };

  const lo = turn ? turn.lo : position;
  const hi = turn ? turn.hi : position;
  const faceProps = { layout, fontSize, order: pages.order, buyHref, onBuy };
  const textPage = [rightOf(position), leftOf(position)].find((face) => typeof face === 'number');
  const atEnd = position > 0 && position === lastPosition;
  const chapterAt = atEnd
    ? CHAPTERS.length - 1
    : CHAPTERS.findLastIndex((chapter) => pages.blocks[chapter.index] <= (textPage ?? -1));
  // Рахуємо в межах розділу: загальна кількість екранів на телефоні лякає
  const chapterStart = pages.blocks[CHAPTERS[chapterAt]?.index] ?? 0;
  const chapterEnd = pages.blocks[CHAPTERS[chapterAt + 1]?.index] ?? pages.count;
  const progress = textPage === undefined
    ? t('Гортайте сторінки', 'Листайте страницы')
    : `${t('Розділ', 'Глава')} ${chapterAt + 1}, ${t('сторінка', 'страница')} ${textPage - chapterStart + 1} ${t('з', 'из')} ${chapterEnd - chapterStart}`;
  const restShift = spread ? (position === 0 ? -0.5 : position === lastPosition ? 0.5 : 0) : 0;

  return (
    <dialog ref={dialogRef} className={styles.reader} aria-label={t(
      'Читання книги «Камертон хаосу»',
      'Чтение книги «Камертон хаоса»',
    )} tabIndex="-1"
      onCancel={(event) => { event.preventDefault(); close(); }} onKeyDown={onKeyDown}>
      <Sparks className={styles.sparks} />
      <Sigil className={styles.halo} />

      <div className={styles.bar}>
        <label className={styles.chapter}>
          <span className={styles.srOnly}>{t('Розділ', 'Глава')}</span>
          <select value={chapterAt} lang="ru"
            onChange={(event) => goTo(positionOfPage(pages.blocks[CHAPTERS[event.target.value].index]))}>
            {chapterAt < 0 && <option value={-1}>{t('Зміст', 'Содержание')}</option>}
            {CHAPTERS.map((chapter, index) => <option key={chapter.title} value={index}>{chapter.title}</option>)}
          </select>
        </label>
        <div className={styles.tools}>
          <button type="button" aria-label={t('Менший текст', 'Уменьшить текст')} disabled={fontStep === 0}
            onClick={() => setFontStep(fontStep - 1)}>А−</button>
          <button type="button" aria-label={t('Більший текст', 'Увеличить текст')} disabled={fontStep === FONT_STEPS.length - 1}
            onClick={() => setFontStep(fontStep + 1)}>А+</button>
          <button type="button" aria-label={t('Закрити книгу', 'Закрыть книгу')} onClick={close}>
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
      </div>

      <div className={styles.stage}>
        <div ref={flyerRef} className={styles.flyer}>
          <div ref={bookRef} className={`${styles.book} ${turn ? styles.turning : ''}`}
            style={{
              width: spread ? pageWidth * 2 : pageWidth,
              height: pageHeight,
              '--page': `${pageWidth}px`,
              '--shift': turn ? undefined : restShift,
            }}
            onPointerDown={onPointerDown} onPointerMove={onPointerMove}
            onPointerUp={onPointerUp} onPointerCancel={onPointerUp}>
            <div className={styles.measure} aria-hidden="true">
              <Flow flowRef={flowRef} layout={layout} fontSize={fontSize} />
            </div>
            <Face {...faceProps} face={leftOf(lo)} side="left" />
            <Face {...faceProps} face={rightOf(hi)} side="right" />
            {turn && (
              <div className={styles.leaf}>
                <Face {...faceProps} face={rightOf(turn.lo)} side="front" hidden />
                <Face {...faceProps} face={spread ? leftOf(turn.hi) : 'blank'} side="reverse" hidden />
              </div>
            )}
          </div>
        </div>
        {veiled && (
          <button type="button" className={styles.veil} onClick={unveil}>
            {t('Текст приховано. Натисніть, щоб читати далі', 'Текст скрыт. Нажмите, чтобы читать дальше')}
          </button>
        )}
      </div>

      <div className={`${styles.bar} ${styles.bottom}`}>
        <button type="button" onClick={() => goTo(position - 1)} disabled={position === 0} aria-label={t(
          'Попередня сторінка',
          'Предыдущая страница',
        )}>
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5l-7 7 7 7" /></svg>
        </button>
        <p aria-live="polite">
          {atEnd ? t('Кінець уривка', 'Конец отрывка') : progress}
        </p>
        <button type="button" onClick={() => goTo(position + 1)} disabled={position === lastPosition} aria-label={t(
          'Наступна сторінка',
          'Следующая страница',
        )}>
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>
    </dialog>
  );
}
