import styles from './CTA.module.css';
import { t } from '../../utils/lang';

export default function CTA() {
  return (
    <section className={styles.cta}>
      <span className="section-label">{t('Перший крок', 'Первый шаг')}</span>
      <h2>{t('Ти вже знаєш, що хочеш по-іншому', 'Ты уже знаешь, что хочешь по-другому')}</h2>
      <p>
        {t(
          '7+1 днів. 25–35 хвилин на день. Без надриву і без обіцянки, що все зміниться за тиждень. З першим чесним кроком до себе справжньої.',
          '7+1 дней. 25–35 минут в день. Без надрыва и без обещания, что всё изменится за неделю. С первым честным шагом к себе настоящей.',
        )}
      </p>
      <div className={styles.actions}>
        <a href="#packages" className="btn-primary">{t('Обрати формат', 'Выбрать формат')}</a>
        <a href="https://instagram.com/tonypashko" target="_blank" rel="noreferrer" className="btn-secondary">{t(
          'Запитати в Instagram',
          'Спросить в Instagram',
        )}</a>
      </div>
    </section>
  );
}
