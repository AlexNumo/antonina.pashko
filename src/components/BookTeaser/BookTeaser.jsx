import { useCallback, useState } from 'react';
import { BOOK } from '../../book/bookConfig';
import MagicBook from '../../book/reader/MagicBook';
import LazyReader from '../../book/reader/LazyReader';
import { loadReader } from '../../book/reader/loadReader';
import Sparks from '../../book/Sparks';
import styles from './BookTeaser.module.css';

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
            Я пишу ще й романи, під псевдонімом Антонія Вейра.
          </p>
          <h2 id="book-title" className={styles.title}>Камертон хаосу</h2>
          <p className={styles.story}>
            Кризова психологиня Мія Лоранц чує чужий біль. На Зліт обдарованих вона їде із завданням,
            про яке не має знати ніхто.
          </p>
          <a href="/book" className={styles.open}>Відкрити книгу</a>
          <p className={styles.facts}>
            Електронна книга російською, {BOOK.price}. Український переклад та аудіо незабаром
          </p>
        </div>
      </div>
      <LazyReader origin={origin} buyHref="/book#buy" onClose={closeReader} />
    </section>
  );
}
