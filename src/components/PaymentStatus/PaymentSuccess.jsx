import { useEffect } from 'react';
import { track } from '../../utils/track';
import styles from './PaymentStatus.module.css';

export default function PaymentSuccess() {
  useEffect(() => track('payment_return', { product: 'course' }), []);

  const BOT_URL = "https://t.me/tochka_perehodu_bot?start=paid";

  return (
    <section className={styles.statusSection}>
      <div className={styles.card}>
        <div className={`${styles.icon} ${styles.successIcon}`}>✓</div>
        <h2>Оплата успішна!</h2>
        <p>Дякуємо за довіру. Твій шлях у <strong>«Точку переходу»</strong> розпочався.</p>
        
        <div className={styles.instructions}>
          <p><strong>Як отримати матеріали та розпочати:</strong></p>
          <ul>
            <li>Практикум, щоденні уроки, аудіопрактики та робочі зошити проходять у нашому <strong>Telegram-боті</strong>.</li>
            <li>Натисніть кнопку нижче, щоб відкрити бота.</li>
            <li>У боті натисніть <strong>«Поділитися контактом»</strong> (з тим самим номером телефону, що ви вказали при оплаті).</li>
            <li>Бот автоматично відкриє доступ до всіх 8 днів, надішле Робочий зошит та подарунки! ✨</li>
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
            🚀 Перейти до практикуму в Telegram
          </a>

          <a 
            href="/" 
            style={{ 
              color: '#c2b9a4', 
              fontSize: '14px', 
              textDecoration: 'underline', 
              opacity: 0.75,
              transition: 'opacity 0.2s ease'
            }}
          >
            Повернутися на головну
          </a>
        </div>
      </div>
    </section>
  );
}
