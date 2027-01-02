import { useState, useEffect } from 'react';
import styles from './Packages.module.css';
// import DiscountBadge from './DiscountBadge/DiscountBadge';
import { COURSE_CONFIG, COURSE_LANGUAGE_NOTE } from '../../config/courseConfig';
import { track } from '../../utils/track';
import BackgroundBTN from '../../assets/videos/background_btn_optimized.mp4';
import BackgroundCard from '../../assets/videos/Background_Card_optimized.mp4';
import { t } from '../../utils/lang';

export default function Packages() {
  const visiblePackages = Object.values(COURSE_CONFIG.packages).filter((pkg) => !pkg.hidden);
  
  // Стан для керування модальним вікном бонусів
  const [isModalOpen, setIsModalOpen] = useState(false);

  // НОВЕ: Слухач клавіші Escape для закриття модалки
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsModalOpen(false);
      }
    };

    if (isModalOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }

    // Чистимо слухач, коли компонент демонтується або модалка закривається
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isModalOpen]);

  // Словник посилань для кожного пакету
  const paymentLinks = {
    base: 'https://secure.wayforpay.com/button/b2860b6ba58a1',
    support: 'https://secure.wayforpay.com/button/b2a8990c0471e',
    vip: 'https://secure.wayforpay.com/button/b23ef4af753b2',
    // test: 'https://secure.wayforpay.com/button/b528bd94711f7'
  };

  const bonuses = [
    {
      id: 'meditation',
      text: t(
        'Авторська медитація **«Повернення до себе»** — 15 хвилин, які повертають контакт із собою для щоденних ритуалів.',
        'Авторская медитация **«Возвращение к себе»** — 15 минут, которые возвращают контакт с собой для ежедневных ритуалов.',
      )
    },
    {
      id: 'force-guide',
      text: t(
        'PDF-гайд **«Сила без напруги»** — 7 маркерів тотального контролю та 4 практики для повернення жіночого магнетизму.',
        'PDF-гайд **«Сила без напряжения»** — 7 маркеров тотального контроля и 4 практики для возвращения женского магнетизма.',
      )
    },
    {
      id: 'value-guide',
      text: t(
        'PDF-інтенсив **«7 ознак, що ти заслуговуєш свою цінність»** — практичний розбір для виходу із пастки доведення результату.',
        'PDF-интенсив **«7 признаков, что ты заслуживаешь свою ценность»** — практический разбор для выхода из ловушки доказывания результата.',
      )
    }
  ];

  // Динамічний виклик віджета або безпечний редирект, якщо скрипт заблоковано
  const handlePayment = (e, paymentUrl, pkg) => {
    e.preventDefault();
    const value = parseFloat(pkg.price);
    track('begin_checkout', {
      currency: 'EUR',
      value,
      items: [{ item_id: `course_${pkg.id}`, item_name: pkg.name, price: value }],
    });
    
    if (typeof window.Wayforpay !== 'undefined') {
      try {
        const wayforpay = new window.Wayforpay();
        wayforpay.invoice(paymentUrl);
      } catch (error) {
        console.error('Помилка віджета WayForPay, перенаправлення на пряме посилання:', error);
        window.open(paymentUrl, '_blank', 'noopener,noreferrer');
      }
    } else {
      window.open(paymentUrl, '_blank', 'noopener,noreferrer');
    }
  };

  // Допоміжна функція для безпечного парсингу **bold** тексту без використання сторонніх бібліотек
  const renderBonusText = (text) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={index}>{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  return (
    <section className={styles.packages} id="packages">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className="section-label">{t('Пакети участі', 'Пакеты участия')}</span>
          <h2>{t(
            'Обери формат, у якому тобі буде безпечно рухатися',
            'Выбери формат, в котором тебе будет безопасно двигаться',
          )}</h2>
          {COURSE_LANGUAGE_NOTE && <p className={styles.language}>{COURSE_LANGUAGE_NOTE}</p>}
        </div>

        <div className={styles.grid}>
          {visiblePackages.map((pkg) => {
            const hasPlacesLimit = pkg.availablePlaces !== undefined;
            const isSoldOut = hasPlacesLimit && pkg.availablePlaces <= 0;
            
            const isBase = pkg.id === 'base';
            const isSupport = pkg.id === 'support';
            const isVip = pkg.id === 'vip';
            
            const hasVideo = isSupport || isVip; 
            const paymentUrl = paymentLinks[pkg.id] || '#';

            return (
              <article 
                className={`
                  ${styles.card} 
                  ${isBase ? styles.baseCard : ''}
                  ${isSupport ? styles.flameCard : ''} 
                  ${isVip ? styles.vipCard : ''}
                  ${pkg.featured ? styles.featured : ''} 
                  ${isSoldOut ? styles.soldOutCard : ''}
                `} 
                key={pkg.id || pkg.name}
              >
                {hasVideo && (
                  <video 
                    src={BackgroundCard}
                    autoPlay 
                    loop 
                    muted 
                    playsInline 
                    className={styles.cardVideoBackground}
                  />
                )}

                {/* РОЗКОМЕНТОВАНО ТА ЗМІЩЕНО СЮДИ: Тепер бейдж лежить прямо в .card, де працює overflow: hidden */}
                {/* <DiscountBadge 
                  oldPrice={pkg.oldPrice} 
                  newPrice={pkg.price} 
                  variant={isVip ? 'vip' : isSupport ? 'flame' : 'base'} 
                /> */}

                <div className={styles.cardContent}>
                  <span className={styles.tag}>{pkg.tag}</span>
                  <h3>{pkg.name}</h3>
                  <p>{pkg.desc}</p>
                  
                  <div className={styles.price}>
                    <strong>{pkg.price}</strong>
                    <span>{pkg.oldPrice}</span>
                    <small>{t('ціна першого потоку', 'цена первого потока')}</small>
                  </div>

                  {hasPlacesLimit && (
                    <div className={`${styles.placesBadge} ${isSoldOut ? styles.placesOut : styles.placesLeft}`}>
                      {isSoldOut ? (
                        t('Місця закінчилися', 'Места закончились')
                      ) : (
                        <>
                          {t('Цей потік закривається після набору групи', 'Этот поток закрывается после набора группы')}
                        </>
                      )}
                    </div>
                  )}
{/* 
                  <div className={`${styles.bonusWrapper} ${styles.clickableBonus}`} onClick={() => setIsModalOpen(true)}>
                    <div className={styles.bonusHeader}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M20 12V22H4V12M22 7H2V12H22V7Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M12 22V7M12 7C12 5.5 10.5 3 8.5 3C6.5 3 6 5 6 6C6 7 8 7 12 7ZM12 7C12 5.5 13.5 3 15.5 3C17.5 3 18 5 18 6C18 7 16 7 12 7Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      <span>Тобі доступно 3 цінні бонуси-подарунки (натисни щоб переглянути)</span>
                    </div>
                  </div> */}

                  <ul>
                    {pkg.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>

                  {/* ЗМІНЕНО: Додано клас styles.pulsingGift для іконки подарунка */}
                  <div className={styles.giftBadgeAfterFeatures} onClick={() => setIsModalOpen(true)}>
                    <div className={`${styles.giftIconContainer} ${styles.pulsingGift}`}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M20 12V22H4V12M22 7H2V12H22V7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M12 22V7M12 7C12 5.5 10.5 3 8.5 3C6.5 3 6 5 6 6C6 7 8 7 12 7ZM12 7C12 5.5 13.5 3 15.5 3C17.5 3 18 5 18 6C18 7 16 7 12 7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <span className={styles.giftBadgeText}>{t(
                      '+ Спеціальний набір подарунків активовано',
                      '+ Специальный набор подарков активирован',
                    )}</span>
                  </div>

                  {isSoldOut ? (
                    <span className={styles.btnDisabled}>{t('Місць немає', 'Мест нет')}</span>
                  ) : (
                    <button 
                      onClick={(e) => handlePayment(e, paymentUrl, pkg)}
                      className={`
                        ${pkg.featured ? 'btn-light' : 'btn-primary'} 
                        ${hasVideo ? styles.videoBtn : styles.standardBtn}
                      `}
                      style={{ 
                        border: 'none', 
                        cursor: 'pointer', 
                        display: 'inline-flex', 
                        alignItems: 'center', 
                        justify: 'center',
                        textDecoration: 'none'
                      }}
                    >
                      {hasVideo && (
                        <video 
                          src={BackgroundBTN}
                          autoPlay 
                          loop 
                          muted 
                          playsInline 
                          className={styles.btnVideoBackground}
                        />
                      )}
                      <span className={hasVideo ? styles.videoBtnText : styles.btnText}>
                        {t('Оплатити', 'Оплатить')}
                      </span>
                    </button>
                  )}
                  {!isSoldOut && (
                    <small className={styles.phoneHint}>
                      {t(
                        'Під час оплати вкажи номер, до якого прив’язаний твій Telegram: за ним відкриється доступ.',
                        'Курс на украинском языке. При оплате укажи номер, к которому привязан твой Telegram: по нему откроется доступ.',
                      )}
                    </small>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <p className={styles.note}>
          {t('Залишилися питання щодо тарифів? Запитай у ', 'Остались вопросы о тарифах? Спроси у ')}<a href="https://instagram.com/tonypashko" target="_blank" rel="noreferrer"> @tonypashko </a>в Instagram.
        </p>
      </div>

      {/* Модальне вікно */}
      {isModalOpen && (
        <div className={styles.modalOverlay} onClick={() => setIsModalOpen(false)}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <button className={styles.modalClose} onClick={() => setIsModalOpen(false)}>
              &times;
            </button>
            <div className={styles.modalHeader}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 12V22H4V12M22 7H2V12H22V7Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M12 22V7M12 7C12 5.5 10.5 3 8.5 3C6.5 3 6 5 6 6C6 7 8 7 12 7ZM12 7C12 5.5 13.5 3 15.5 3C17.5 3 18 5 18 6C18 7 16 7 12 7Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <h3>{t('Твої ексклюзивні бонуси', 'Твои эксклюзивные бонусы')}</h3>
            </div>
            <p className={styles.modalSubtitle}>{t(
              'Вони вже включені у вартість кожного пакету та стануть доступні відразу після старту:',
              'Они уже включены в стоимость каждого пакета и станут доступны сразу после старта:',
            )}</p>
            <ul className={styles.modalBonusList}>
              {bonuses.map((bonus) => (
                <li key={bonus.id} className={styles.modalBonusItem}>
                  {renderBonusText(bonus.text)}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
}