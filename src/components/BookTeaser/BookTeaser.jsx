import { useCallback, useState } from 'react';
import { BOOK } from '../../book/bookConfig';
import MagicBook from '../../book/reader/MagicBook';
import LazyReader from '../../book/reader/LazyReader';
import { loadReader } from '../../book/reader/loadReader';
import Sparks from '../../book/Sparks';
import styles from './BookTeaser.module.css';
import { local, t } from '../../utils/lang';

export default function BookTeaser() {
  const [origin, setOrigin] = useState(null);
  const closeReader = useCallback(() => setOrigin(null), []);

  return (
    <section className={styles.teaser} id="book" aria-labelledby="book-title">
      <Sparks className={styles.sparks} />
      <div className={styles.inner}>
        <MagicBook className={styles.cover} onOpen={setOrigin} onNear={loadReader} />
        <div>
          <p className={styles.intro}>
            {t(
              'Я пишу ще й романи, під псевдонімом Антонія Вейра.',
              'Я пишу ещё и романы, под псевдонимом Антония Вейра.',
            )}
          </p>
          <h2 id="book-title" className={styles.title}>{t('Камертон хаосу', 'Камертон хаоса')}</h2>
          <p className={styles.story}>
            {t(
              'Кризова психологиня Мія Лоранц чує чужий біль. На Зліт обдарованих вона їде із завданням, про яке не має знати ніхто.',
              'Кризисный психолог Мия Лоранц слышит чужую боль. На Слёт одарённых она едет с заданием, о котором не должен знать никто.',
            )}
          </p>
          <a href={local('/book')} className={styles.open}>{t('Відкрити книгу', 'Открыть книгу')}</a>
          <p className={styles.facts}>
            {t('Електронна книга російською, ', 'Электронная книга на русском, ')}{BOOK.price}{t(
              '. Український переклад та аудіо незабаром',
              '. Украинский перевод и аудио скоро',
            )}
          </p>
        </div>
      </div>
      <LazyReader origin={origin} buyHref={local('/book#buy')} onClose={closeReader} />
    </section>
  );
}
