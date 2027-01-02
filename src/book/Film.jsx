import { useRef, useState } from 'react';
import { track } from '../utils/track';
import poster from './images/promo-poster.webp';
import { t } from '../utils/lang';

/** Буктрейлер: запускається лише натисканням, наприкінці пропонує купити книгу або читати далі. */
export default function Film({ onRead, buyButton }) {
  const videoRef = useRef(null);
  const [state, setState] = useState('idle');

  const play = () => {
    setState('playing');
    track('trailer_play');
    videoRef.current.currentTime = 0;
    videoRef.current.play();
    videoRef.current.focus();
  };

  const finish = () => {
    // На весь екран кнопок після відео не було б видно
    if (document.fullscreenElement) document.exitFullscreen();
    else if (videoRef.current.webkitDisplayingFullscreen) videoRef.current.webkitExitFullscreen();
    setState('ended');
  };

  return (
    <section className="film wrap">
      <div className="film-screen">
        <video ref={videoRef} src="/book/promo.mp4" poster={poster} width="720" height="1280"
          controls={state === 'playing'} playsInline preload="none" tabIndex="-1" aria-label="Буктрейлер"
          onEnded={finish} />
        {state === 'idle' && (
          <button type="button" className="film-play" onClick={play} aria-label={t(
            'Дивитися буктрейлер',
            'Смотреть буктрейлер',
          )}>
            <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor" aria-hidden="true"><path d="M8 5l12 7-12 7z" /></svg>
          </button>
        )}
        {state === 'ended' && (
          <div className="film-after">
            {buyButton}
            <button type="button" className="quiet-link" onClick={onRead}>{t('Читати 3 розділи', 'Читать 3 главы')}</button>
            <button type="button" className="quiet-link" onClick={play}>{t('Дивитися ще раз', 'Посмотреть ещё раз')}</button>
          </div>
        )}
      </div>
      <div className="prose">
        <h2>{t('«Нікому не кажи, звідки в тебе перстень»', '«Никому не говори, откуда у тебя перстень»')}</h2>
        <p>
          {t(
            'Так починається історія Мії. Далі на неї чекають рудий кіт, який сам її обрав, і чоловік, який приходить лише уві сні.',
            'Так начинается история Мии. Дальше её ждут рыжий кот, который сам её выбрал, и мужчина, который приходит только во сне.',
          )}
        </p>
        <p>{t('Відео російською, зі звуком.', 'Видео на русском, со звуком.')}</p>
      </div>
    </section>
  );
}
