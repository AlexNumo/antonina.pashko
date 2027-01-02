import { isReturnPage, local, t } from '../../utils/lang';
import LanguageMenu from './LanguageMenu';
import styles from './Navbar.module.css';

const MENUS = {
  course: {
    links: [
      { href: local('/#program'), label: t('Програма', 'Программа'), wideOnly: true },
      { href: local('/#about'), label: t('Спікер', 'Спикер'), wideOnly: true },
      { href: local('/#faq'), label: t('Питання', 'Вопросы'), wideOnly: true },
      { href: local('/book'), label: 'Книга' },
    ],
    cta: { href: local('/#packages'), label: t('Записатися', 'Записаться') },
  },
  book: {
    links: [
      { href: local('/'), label: 'Практикум' },
      { href: local('/book'), label: 'Книга', wideOnly: true, current: true },
    ],
    cta: { href: '#buy', label: t('Купити', 'Купить'), wideLabel: ' книгу' },
  },
};

export default function Navbar({ page = 'course' }) {
  const { links, cta } = MENUS[page];
  const name = t('Антоніна Пашко', 'Антонина Пашко');

  return (
    <nav className={`${styles.siteNav} ${styles[page]}`} aria-label={t('Головна навігація', 'Главная навигация')}>
      <a href={local('/#')} className={styles.navLogo} aria-label={`${name} — ${t('на головну', 'на главную')}`}>
        <div className={styles.logoMonogram} aria-hidden="true"></div>
        <span className={styles.logoText}>{name}</span>
      </a>

      <ul className={styles.navLinks}>
        {links.map(({ href, label, wideOnly, current }) => (
          <li key={href} className={wideOnly ? styles.wideOnly : undefined}>
            <a href={href} aria-current={current ? 'page' : undefined}>{label}</a>
          </li>
        ))}
        {/* Після оплати мову не перемикаємо: адреса тих сторінок одна для обох */}
        {!isReturnPage && (
          <li>
            <LanguageMenu />
          </li>
        )}
        <li>
          <a href={cta.href} className={styles.navCta}>
            {cta.label}
            {cta.wideLabel && <span className={styles.wideOnly}>{cta.wideLabel}</span>}
          </a>
        </li>
      </ul>
    </nav>
  );
}
