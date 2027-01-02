import { faqItems, faqLabel, faqTitle } from '../../config/faqData';
import { track } from '../../utils/track';
import styles from './Faq.module.css';
import { t } from '../../utils/lang';

export default function Faq({ onOpenFeedback }) {
  return (
    <section className={styles.faq} id="faq">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className="section-label">{faqLabel}</span>
          <h2>{faqTitle}</h2>
          <p>{t(
            'Не знайшла свого питання? Напиши його, і ми відповімо.',
            'Не нашла свой вопрос? Напиши его, и мы ответим.',
          )}</p>
          <button type="button" className={styles.ask} onClick={onOpenFeedback}>{t('Задати питання', 'Задать вопрос')}</button>
        </div>

        <div>
          {faqItems.map(({ id, question, answer, link }) => (
            // Спільне ім'я: відкрита лише одна відповідь
            <details key={id} name="faq" className={styles.item}
              onToggle={(event) => event.currentTarget.open && track('faq_open', { question: id })}>
              <summary>{question}</summary>
              <p>
                {answer}
                {link && <> <a href={link.href}>{link.label}</a></>}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
