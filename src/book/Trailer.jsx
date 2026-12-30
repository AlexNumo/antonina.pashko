import { useRef, useState } from 'react';
import { track } from '../utils/track';
import posterTall from './images/trailer-tall.webp';
import posterWide from './images/trailer-wide.webp';

const FILMS = {
  tall: { src: '/book/trailer-tall.mp4', poster: posterTall, width: 720, height: 1280 },
  wide: { src: '/book/trailer.mp4', poster: posterWide, width: 1920, height: 1080 },
};

/** На телефоні показуємо вертикальний ролик, на ширших екранах горизонтальний. */
export default function Trailer() {
  const videoRef = useRef(null);
  const [started, setStarted] = useState(false);
  const [film] = useState(() => FILMS[window.matchMedia('(max-width: 640px)').matches ? 'tall' : 'wide']);

  const play = () => {
    setStarted(true);
    track('trailer_play');
    videoRef.current.play();
    videoRef.current.focus();
  };

  return (
    <div className="trailer">
      <video ref={videoRef} {...film} controls={started} playsInline preload="none" tabIndex="-1" aria-label="Буктрейлер" />
      {!started && (
        <button type="button" onClick={play} aria-label="Дивитися буктрейлер">
          <svg viewBox="0 0 24 24" width="34" height="34" fill="currentColor" aria-hidden="true"><path d="M8 5l12 7-12 7z" /></svg>
        </button>
      )}
    </div>
  );
}
