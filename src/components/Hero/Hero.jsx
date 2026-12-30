import heroPhoto from '../../assets/antonina-city.jpg';
import styles from './Hero.module.css';
import { COURSE_CONFIG } from '../../config/courseConfig';

export default function Hero() {
  const basePkg = COURSE_CONFIG.packages.base;

  return (
    <section className={styles.hero}>
      <div className={styles.copy}>
        <span className="section-label">{COURSE_CONFIG.subtitle}</span>
        <h1>{COURSE_CONFIG.title}</h1>
        
        <p className={styles.lead}>
          Зовні справляєшся. Всередині — давно відчуваєш — хочеться іншого.
        </p>
        <p className={styles.body}>
          Для жінок, у яких зовні все ніби добре, але всередині все частіше з'являється чесне відчуття: так більше не хочу.
        </p>

        <div className={styles.facts} aria-label="Ключові параметри курсу">
          <span>7+1 днів</span>
          <span>25–35 хв на день</span>
          <span>доступ назавжди</span>
        </div>

        {/* НОВИЙ БЛОК: Інформація про три формати навчання */}
        <div className={styles.formatsBadge}>
          <span className={styles.formatsTitle}>Три формати — від 20€</span>
          <span className={styles.formatsList}>Самостійно · З супроводом · VIP</span>
        </div>

        <div className={styles.priceContainer}>
          <div className={styles.priceDetails}>
            <span className={styles.current}>{basePkg.price}</span>
            <span className={styles.old}>{basePkg.oldPrice}</span>
            <span className={styles.note}>ціна першого потоку</span>
          </div>
        </div>

        <div className={styles.actions}>
          {/* Кнопка-якір замість звичайної кнопки для скролу до пакетів */}
          <a href="#packages" className={styles.primaryBtn}>
            Обрати формат
          </a>
          <a href="#program" className={styles.secondaryBtn}>Подивитись програму</a>
        </div>
      </div>
      
      <div className={styles.visual}>
        <img src={heroPhoto} alt="Антоніна Пашко" />
        <div className={styles.quote}>
          <p>Це не криза. Це точка переходу.</p>
          <span>Не більше зусиль — а зупинка і чесна розмова із собою.</span>
        </div>
      </div>
    </section>
  );
}