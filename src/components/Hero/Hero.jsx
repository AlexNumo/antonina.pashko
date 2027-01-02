import heroPhoto from '../../assets/antonina-city.jpg';
import styles from './Hero.module.css';
import { COURSE_CONFIG, COURSE_LANGUAGE_NOTE } from '../../config/courseConfig';
import { t } from '../../utils/lang';

export default function Hero() {
  const basePkg = COURSE_CONFIG.packages.base;

  return (
    <section className={styles.hero}>
      <div className={styles.copy}>
        <span className="section-label">{COURSE_CONFIG.subtitle}</span>
        <h1>{COURSE_CONFIG.title}</h1>
        
        <p className={styles.lead}>
          {t(
            'Зовні справляєшся. Всередині — давно відчуваєш — хочеться іншого.',
            'Внешне справляешься. Внутри — давно чувствуешь — хочется другого.',
          )}
        </p>
        <p className={styles.body}>
          {t(
            "Для жінок, у яких зовні все ніби добре, але всередині все частіше з'являється чесне відчуття: так більше не хочу.",
            'Для женщин, у которых снаружи всё вроде бы хорошо, но внутри всё чаще появляется честное чувство: так больше не хочу.',
          )}
        </p>

        <div className={styles.facts} aria-label={t('Ключові параметри курсу', 'Ключевые параметры курса')}>
          <span>{t('7+1 днів', '7+1 дней')}</span>
          <span>{t('25–35 хв на день', '25–35 мин в день')}</span>
          <span>{t('доступ назавжди', 'доступ навсегда')}</span>
        </div>

        {COURSE_LANGUAGE_NOTE && <p className={styles.language}>{COURSE_LANGUAGE_NOTE}</p>}

        {/* НОВИЙ БЛОК: Інформація про три формати навчання */}
        <div className={styles.formatsBadge}>
          <span className={styles.formatsTitle}>{t('Три формати — від 20€', 'Три формата — от 20€')}</span>
          <span className={styles.formatsList}>{t(
            'Самостійно · З супроводом · VIP',
            'Самостоятельно · С сопровождением · VIP',
          )}</span>
        </div>

        <div className={styles.priceContainer}>
          <div className={styles.priceDetails}>
            <span className={styles.current}>{basePkg.price}</span>
            <span className={styles.old}>{basePkg.oldPrice}</span>
            <span className={styles.note}>{t('ціна першого потоку', 'цена первого потока')}</span>
          </div>
        </div>

        <div className={styles.actions}>
          {/* Кнопка-якір замість звичайної кнопки для скролу до пакетів */}
          <a href="#packages" className={styles.primaryBtn}>
            {t('Обрати формат', 'Выбрать формат')}
          </a>
          <a href="#program" className={styles.secondaryBtn}>{t('Подивитись програму', 'Посмотреть программу')}</a>
        </div>
      </div>
      
      <div className={styles.visual}>
        <img src={heroPhoto} alt={t('Антоніна Пашко', 'Антонина Пашко')} />
        <div className={styles.quote}>
          <p>{t('Це не криза. Це точка переходу.', 'Это не кризис. Это точка перехода.')}</p>
          <span>{t(
            'Не більше зусиль — а зупинка і чесна розмова із собою.',
            'Не больше усилий — а остановка и честный разговор с собой.',
          )}</span>
        </div>
      </div>
    </section>
  );
}