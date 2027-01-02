import styles from './Footer.module.css';
import { local, t } from '../../utils/lang';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        
        <div className={styles.brand}>
          <span>{t('Антоніна Пашко', 'Антонина Пашко')}</span>
          <a href="https://instagram.com/tonypashko" target="_blank" rel="noreferrer" className={styles.instagram}>
            @tonypashko
          </a>
        </div>

        <div className={styles.legal}>
          <a href={local('/book')}>{t('Роман «Камертон хаосу»', 'Роман «Камертон хаоса»')}</a>
          <a href="/privacy.html" target="_blank" rel="noreferrer">
            {t('Політика конфіденційності', 'Политика конфиденциальности (на украинском)')}
          </a>
          <a href="/terms.html" target="_blank" rel="noreferrer">
            {t('Публічна оферта', 'Публичная оферта (на украинском)')}
          </a>
        </div>
        
        <div className={styles.copyright}>
          <small>{t('© 2026 · Точка переходу', '© 2026 · Точка перехода')}</small>
          <small className={styles.allRights}>{t('Усі права захищено', 'Все права защищены')}</small>
        </div>

      </div>
    </footer>
  );
}