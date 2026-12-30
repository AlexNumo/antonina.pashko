import styles from './Navbar.module.css';

const MENUS = {
  course: {
    links: [
      { href: '/#program', label: 'Програма', wideOnly: true },
      { href: '/#about', label: 'Спікер', wideOnly: true },
      { href: '/#faq', label: 'Питання', wideOnly: true },
      { href: '/book', label: 'Книга' },
    ],
    cta: { href: '/#packages', label: 'Записатися' },
  },
  book: {
    links: [
      { href: '/', label: 'Практикум' },
      { href: '/book', label: 'Книга', wideOnly: true, current: true },
    ],
    cta: { href: '#buy', label: 'Купити', wideLabel: ' книгу' },
  },
};

export default function Navbar({ page = 'course' }) {
  const { links, cta } = MENUS[page];

  return (
    <nav className={`${styles.siteNav} ${styles[page]}`} aria-label="Головна навігація">
      <a href="/#" className={styles.navLogo} aria-label="Антоніна Пашко — на головну">
        <div className={styles.logoMonogram} aria-hidden="true"></div>
        <span className={styles.logoText}>Антоніна Пашко</span>
      </a>

      <ul className={styles.navLinks}>
        {links.map(({ href, label, wideOnly, current }) => (
          <li key={href} className={wideOnly ? styles.wideOnly : undefined}>
            <a href={href} aria-current={current ? 'page' : undefined}>{label}</a>
          </li>
        ))}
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
