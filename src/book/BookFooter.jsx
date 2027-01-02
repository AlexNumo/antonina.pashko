import Sigil from './Sigil';
import TuningLine from './TuningLine';
import { local, t } from '../utils/lang';

export default function BookFooter({ onRead }) {
  return (
    <footer className="footer">
      <TuningLine className="footer-string" />
      <div className="wrap footer-inner">
        <Sigil className="footer-sigil" />
        <div className="footer-brand">
          <p className="footer-title">{t('Камертон хаосу', 'Камертон хаоса')}</p>
          <p>{t('Антоніна Пашко, псевдонім Антонія Вейра', 'Антонина Пашко, псевдоним Антония Вейра')}</p>
        </div>
        <nav aria-label={t('Книга і практикум', 'Книга и практикум')}>
          <button type="button" onClick={onRead}>{t('Читати 3 розділи', 'Читать 3 главы')}</button>
          <a href="#buy">{t('Купити книгу', 'Купить книгу')}</a>
          <a href={local('/')}>{t('Практикум «Точка переходу»', 'Практикум «Точка перехода»')}</a>
        </nav>
        <nav aria-label={t('Зв’язок', 'Связь')}>
          <a href="https://instagram.com/tonypashko" target="_blank" rel="noreferrer">@tonypashko</a>
          <a href="mailto:book@tonypashko.com">book@tonypashko.com</a>
        </nav>
        <nav aria-label={t('Документи', 'Документы')}>
          <a href="/terms.html">{t('Публічна оферта', 'Публичная оферта (на украинском)')}</a>
          <a href="/privacy.html">{t('Політика конфіденційності', 'Политика конфиденциальности (на украинском)')}</a>
        </nav>
        <p className="footer-rights">{t(
          '© 2026 Антоніна Пашко. Усі права захищено',
          '© 2026 Антонина Пашко. Все права защищены',
        )}</p>
      </div>
    </footer>
  );
}
