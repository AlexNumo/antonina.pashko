import Sigil from './Sigil';
import TuningLine from './TuningLine';

export default function BookFooter({ onRead }) {
  return (
    <footer className="footer">
      <TuningLine className="footer-string" />
      <div className="wrap footer-inner">
        <Sigil className="footer-sigil" />
        <div className="footer-brand">
          <p className="footer-title">Камертон хаосу</p>
          <p>Антоніна Пашко, псевдонім Антонія Вейра</p>
        </div>
        <nav aria-label="Книга і практикум">
          <button type="button" onClick={onRead}>Читати 3 розділи</button>
          <a href="#buy">Купити книгу</a>
          <a href="/">Практикум «Точка переходу»</a>
        </nav>
        <nav aria-label="Зв’язок">
          <a href="https://instagram.com/tonypashko" target="_blank" rel="noreferrer">@tonypashko</a>
          <a href="mailto:book@tonypashko.com">book@tonypashko.com</a>
        </nav>
        <nav aria-label="Документи">
          <a href="/terms.html">Публічна оферта</a>
          <a href="/privacy.html">Політика конфіденційності</a>
        </nav>
        <p className="footer-rights">© 2026 Антоніна Пашко. Усі права захищено</p>
      </div>
    </footer>
  );
}
