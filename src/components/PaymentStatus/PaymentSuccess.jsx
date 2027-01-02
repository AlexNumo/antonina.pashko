import { useEffect } from 'react';
import { track } from '../../utils/track';
import styles from './PaymentStatus.module.css';
import { local, t } from '../../utils/lang';

export default function PaymentSuccess() {
  useEffect(() => track('payment_return', { product: 'course' }), []);

  const BOT_URL = "https://t.me/tochka_perehodu_bot?start=paid";

  return (
    <section className={styles.statusSection}>
      <div className={styles.card}>
        <div className={`${styles.icon} ${styles.successIcon}`}>✓</div>
        <h2>{t('Оплата успішна!', 'Оплата прошла успешно!')}</h2>
        <p>{t('Дякуємо за довіру. Твій шлях у ', 'Спасибо за доверие. Твой путь в ')}<strong>{t(
          '«Точку переходу»',
          '«Точку перехода»',
        )}</strong>{t(' розпочався.', ' начался.')}</p>
        
        <div className={styles.instructions}>
          <p><strong>{t('Як отримати матеріали та розпочати:', 'Как получить материалы и начать:')}</strong></p>
          <ul>
            <li>{t(
              'Практикум, щоденні уроки, аудіопрактики та робочі зошити проходять у нашому ',
              'Практикум, ежедневные уроки, аудиопрактики и рабочие тетради проходят в нашем ',
            )}<strong>{t('Telegram-боті', 'Telegram-боте')}</strong>.</li>
            <li>{t(
              'Натисніть кнопку нижче, щоб відкрити бота.',
              'Нажмите кнопку ниже, чтобы открыть бота. Он пишет на украинском.',
            )}</li>
            <li>{t('У боті натисніть ', 'В боте нажмите ')}<strong>{t(
              '«Поділитися контактом»',
              '«Поділитися контактом» (поделиться контактом)',
            )}</strong>{t(
              ' (з тим самим номером телефону, що ви вказали при оплаті).',
              ' (с тем же номером телефона, который вы указали при оплате).',
            )}</li>
            <li>{t(
              'Бот автоматично відкриє доступ до всіх 8 днів, надішле Робочий зошит та подарунки! ✨',
              'Бот автоматически откроет доступ ко всем 8 дням, пришлёт рабочую тетрадь и подарки! ✨',
            )}</li>
          </ul>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', alignItems: 'center' }}>
          <a 
            href={BOT_URL} 
            className="btn-primary" 
            style={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              gap: '10px', 
              padding: '16px 36px', 
              fontSize: '15px',
              fontWeight: '800',
              textDecoration: 'none',
              width: '100%',
              maxWidth: '420px'
            }}
          >
            {t('🚀 Перейти до практикуму в Telegram', '🚀 Перейти к практикуму в Telegram')}
          </a>

          <a 
            href={local('/')} 
            style={{ 
              color: '#c2b9a4', 
              fontSize: '14px', 
              textDecoration: 'underline', 
              opacity: 0.75,
              transition: 'opacity 0.2s ease'
            }}
          >
            {t('Повернутися на головну', 'Вернуться на главную')}
          </a>
        </div>
      </div>
    </section>
  );
}
