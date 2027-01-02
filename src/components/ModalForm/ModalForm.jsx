import { useState, useEffect, useRef } from 'react';
import { track } from '../../utils/track';
import styles from './ModalForm.module.css';
import { t } from '../../utils/lang';

export default function ModalForm({ isOpen, onClose, style }) {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formValues, setFormValues] = useState({ name: '', contact: '', message: '' });
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [showTermsError, setShowTermsError] = useState(false);

  const nameInputRef = useRef(null);
  
  const resetFormState = () => {
    setSent(false);
    setLoading(false);
    setAcceptedTerms(false);
    setShowTermsError(false);
    setFormValues({ name: '', contact: '', message: '' });
  };

  const handleSimpleClose = () => {
    onClose();
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        handleSimpleClose();
      }
    };

    if (isOpen) {
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
      document.body.style.paddingRight = `${scrollbarWidth}px`;

      setTimeout(() => {
        nameInputRef.current?.focus();
      }, 100);
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
    };
  }, [isOpen]);

  const cleanContactInput = (input) => {
    let clean = input.trim();
    
    if (clean.includes('@') && clean.includes('.')) {
      return clean.toLowerCase();
    }
    
    clean = clean.replace(/^(https?:\/\/)?(www\.)?(instagram\.com|instagr\.am|t\.me)\//i, '');
    clean = clean.replace(/^@/, '');
    
    return clean;
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    
    if (!acceptedTerms) {
      setShowTermsError(true);
      return;
    }
    
    setShowTermsError(false);
    setLoading(true);

    const GOOGLE_SCRIPT_URL = import.meta.env.VITE_GOOGLE_SCRIPT_URL;
    
    const now = new Date();
    const formattedDate = now.toLocaleDateString('uk-UA', { day: '2-digit', month: '2-digit', year: 'numeric' });
    const formattedTime = now.toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit' });
    const fullDateTime = `${formattedDate} ${formattedTime}`;

    const finalData = {
      dateTime: fullDateTime,
      packageName: 'Зворотній звʼязок (загальний)',
      name: formValues.name.trim(),
      contact: cleanContactInput(formValues.contact),
      message: formValues.message.trim()
    };

    if (!finalData.name || !finalData.contact) {
      alert(t('Будь ласка, заповніть поля коректно.', 'Пожалуйста, заполни поля корректно.'));
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'cors',
        headers: { 'Content-Type': 'text/plain' }, 
        body: JSON.stringify(finalData),
      });

      if (response.ok) {
        setSent(true);
        track('generate_lead');
        setLoading(false);
        setTimeout(() => { 
          onClose();
          setTimeout(() => {
            resetFormState();
          }, 300);
        }, 4000);
      } else {
        throw new Error('Сервер повернув помилку');
      }

    } catch (error) {
      console.error('Помилка відправки форми:', error);
      alert(t("Помилка з'єднання. Спробуйте ще раз.", 'Ошибка соединения. Попробуй ещё раз.'));
      setLoading(false);
    }
  };

  return (
    <div className={`${styles.overlay} ${isOpen ? styles.overlayOpen : ''}`} onClick={handleSimpleClose} style={style}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeBtn} onClick={handleSimpleClose}>×</button>

        {sent ? (
          <div className={styles.successState}>
            <div className={styles.successIcon}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3>{t('Запит успішно надіслано!', 'Запрос успешно отправлен!')}</h3>
            <p>{t(
              "Антоніна вже отримала твої дані у Telegram і зв'яжеться з тобою найближчим часом.",
              'Антонина уже получила твои данные в Telegram и свяжется с тобой в ближайшее время.',
            )}</p>
          </div>
        ) : (
          <form className={styles.form} onSubmit={handleFormSubmit}>
            <div className={styles.formHeader}>
              <h3>{t("Зворотний зв'язок", 'Обратная связь')}</h3>
              <p>{t('Задай своє питання спікеру', 'Задай свой вопрос спикеру')}</p>
            </div>

            <label className={styles.fieldLabel}>
              {t("Ім'я", 'Имя')}
              <input 
                ref={nameInputRef}
                type="text" 
                placeholder={t('Як до тебе звертатись', 'Как к тебе обращаться')} 
                value={formValues.name} 
                onChange={(e) => setFormValues({...formValues, name: e.target.value})} 
                required 
                disabled={loading} 
                maxLength={60}
              />
            </label>

            <label className={styles.fieldLabel}>
              {t("Контакт для зв'язку", 'Контакт для связи')}
              <input 
                type="text" 
                placeholder={t('Твій Instagram нік, Telegram або email', 'Твой ник в Instagram, Telegram или email')} 
                value={formValues.contact} 
                onChange={(e) => setFormValues({...formValues, contact: e.target.value})} 
                required 
                disabled={loading} 
                maxLength={100}
              />
            </label>

            <label className={styles.fieldLabel}>
              {t('Твоє запитання', 'Твой вопрос')}
              <textarea 
                rows="4" 
                placeholder={t(
                  'Коротко про твій запит або життєву ситуацію...',
                  'Коротко о твоём запросе или жизненной ситуации...',
                )} 
                value={formValues.message} 
                onChange={(e) => setFormValues({...formValues, message: e.target.value})} 
                required 
                disabled={loading} 
                maxLength={800}
              />
            </label>
            
            <div className={styles.termsWrapper}>
              <div className={styles.termsCheckbox}>
                <input 
                  type="checkbox" 
                  id="terms" 
                  checked={acceptedTerms}
                  onChange={(e) => {
                    setAcceptedTerms(e.target.checked);
                    if(e.target.checked) setShowTermsError(false);
                  }}
                  disabled={loading}
                />
                <label htmlFor="terms" className={styles.termsLabel}>
                  {t('Я згоден(а) з ', 'Я согласен(на) с ')}<a href="/terms.html" target="_blank" rel="noreferrer">{t(
                    'Публічною офертою',
                    'Публичной офертой',
                  )}</a>{t(' та ', ' и ')}<a href="/privacy.html" target="_blank" rel="noreferrer">{t(
                    'Політикою конфіденційності',
                    'Политикой конфиденциальности',
                  )}</a>
                </label>
              </div>
              
              {showTermsError && (
                <span className={styles.errorMessage}>
                  {t(
                    '⚠️ Будь ласка, ознайомтеся та підтвердьте згоду з умовами.',
                    '⚠️ Пожалуйста, ознакомься с условиями и подтверди согласие.',
                  )}
                </span>
              )}
            </div>
            
            <button 
              type="submit" 
              className={styles.submitBtn} 
              disabled={loading}
            >
              {loading ? t('Надсилаю...', 'Отправляю...') : t('Надіслати запитання', 'Отправить вопрос')}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}