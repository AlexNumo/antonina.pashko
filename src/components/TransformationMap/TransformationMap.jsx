import styles from './TransformationMap.module.css';
import { t } from '../../utils/lang';

const steps = [
  {
    id: '1',
    before: t('Щось закінчилося, але ще незрозуміло що саме.', 'Что-то закончилось, но ещё непонятно, что именно.'),
    after: t(
      'Зі мною все гаразд — я на порозі масштабного нового.',
      'Со мной всё в порядке — я на пороге масштабного нового.',
    )
  },
  {
    id: '2',
    before: t('Звичний відпочинок більше не повертає сили.', 'Привычный отдых больше не возвращает силы.'),
    after: t(
      'Я чітко бачу, куди насправді витікає моя енергія.',
      'Я чётко вижу, куда на самом деле утекает моя энергия.',
    )
  },
  {
    id: '3',
    before: t(
      'Стало занадто складно зрозуміти, чого хочеться насправді.',
      'Стало слишком сложно понять, чего хочется на самом деле.',
    ),
    after: t(
      'Я знову чую свій внутрішній голос та справжні бажання.',
      'Я снова слышу свой внутренний голос и настоящие желания.',
    )
  },
  {
    id: '4',
    before: t('Важливі рішення роками відкладаються «на потім».', 'Важные решения годами откладываются «на потом».'),
    after: t('Я тотально довіряю собі та дію без сумнівів.', 'Я полностью доверяю себе и действую без сомнений.')
  },
  {
    id: '5',
    before: t(
      'Внутрішній крик: «Я більше не хочу і не буду так жити».',
      'Внутренний крик: «Я больше не хочу и не буду так жить».',
    ),
    after: t('Я знаю свій наступний чесний, автономний крок.', 'Я знаю свой следующий честный, самостоятельный шаг.')
  },
];

export default function TransformationMap() {
  return (
    <section className={styles.map}>
      <div className={styles.container}>
        
        <div className={styles.header}>
          <span className="section-label">{t('Трансформація', 'Трансформация')}</span>
          <h2>{t('Не нове життя за тиждень.', 'Не новая жизнь за неделю.')}<br />{t(
            'Ясність для твого наступного кроку.',
            'Ясность для твоего следующего шага.',
          )}</h2>
        </div>

        <div className={styles.track}>
          {steps.map((step) => (
            <div key={step.id} className={styles.card}>
              
              <div className={styles.stepNumber}>{step.id}</div>
              
              <div className={styles.cardContent}>
                <div className={styles.beforeState}>
                  <span className={styles.labelMuted}>{t('Ілюзія контролю', 'Иллюзия контроля')}</span>
                  <p>{step.before}</p>
                </div>

                <div className={styles.transitionDivider}>
                  <div className={styles.glowLine}></div>
                </div>

                <div className={styles.afterState}>
                  <span className={styles.labelGold}>{t('Нова опора', 'Новая опора')}</span>
                  <p>{step.after}</p>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}