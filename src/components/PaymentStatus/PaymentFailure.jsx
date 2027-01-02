import styles from './PaymentStatus.module.css';
import { local, t } from '../../utils/lang';

export default function PaymentFailure() {
  return (
    <section className={styles.statusSection}>
      <div className={styles.card}>
        <div className={`${styles.icon} ${styles.failureIcon}`}>!</div>
        <h2>{t('Оплата не пройшла', 'Оплата не прошла')}</h2>
        <p>{t(
          'На жаль, транзакцію було скасовано або відхилено банком.',
          'К сожалению, транзакция была отменена или отклонена банком.',
        )}</p>
        <div className={styles.instructions}>
          <p><strong>{t('Можливі причини:', 'Возможные причины:')}</strong></p>
          <ul>
            <li>{t(
              'Недостатньо коштів на картці або встановлено низький ліміт для інтернет-покупок.',
              'Недостаточно средств на карте или установлен низкий лимит для интернет-покупок.',
            )}</li>
            <li>{t(
              'Картка не підтримує подвійну конвертацію (якщо оплата з-за кордону).',
              'Карта не поддерживает двойную конвертацию (если оплата из-за границы).',
            )}</li>
          </ul>
        </div>
        <div className={styles.actions}>
          {/* Змінюємо на явне повернення на головну до блоку пакетів */}
          <a href={local('/#packages')} className="btn-primary">{t('Спробувати ще раз', 'Попробовать ещё раз')}</a>
          <a href="https://instagram.com/tonypashko" target="_blank" rel="noreferrer" className="btn-light">
            {t('Написати в Instagram', 'Написать в Instagram')}
          </a>
        </div>
      </div>
    </section>
  );
}