import styles from './CTA.module.css';

export default function CTA() {
  return (
    <section className={styles.cta}>
      <span className="section-label">Перший крок</span>
      <h2>Ти вже знаєш, що хочеш по-іншому</h2>
      <p>
        7+1 днів. 25–35 хвилин на день. Без надриву і без обіцянки, що все зміниться
        за тиждень. З першим чесним кроком до себе справжньої.
      </p>
      <div className={styles.actions}>
        <a href="#packages" className="btn-primary">Обрати формат</a>
        <a href="https://instagram.com/tonypashko" target="_blank" rel="noreferrer" className="btn-secondary">Запитати в Instagram</a>
      </div>
    </section>
  );
}
