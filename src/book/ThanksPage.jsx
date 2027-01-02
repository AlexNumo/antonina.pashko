import { useEffect } from 'react';
import { track } from '../utils/track';
import TuningLine from './TuningLine';
import shustryk from './images/shustryk.webp';
import { local, t } from '../utils/lang';

document.title = t(document.title, 'Спасибо за покупку — Камертон хаоса');

export default function ThanksPage() {
  useEffect(() => track('payment_return', { product: 'book' }), []);

  return (
    <main className="thanks wrap">
      <img src={shustryk} width="900" height="900" alt={t(
        'Рудий кіт Шустрик на підвіконні',
        'Рыжий кот Шустрик на подоконнике',
      )} />
      <div className="prose">
        <h1>{t('Книга вже прямує до вас', 'Книга уже спешит к вам')}</h1>
        <TuningLine className="tuning" />
        <p>
          {t(
            'Щойно WayForPay підтвердить оплату, ми надішлемо «Камертон хаосу» у форматах EPUB і PDF на email, який ви вказали під час оплати. Зазвичай це кілька хвилин.',
            'Как только WayForPay подтвердит оплату, мы отправим «Камертон хаоса» в форматах EPUB и PDF на email, который вы указали при оплате. Обычно это занимает несколько минут.',
          )}
        </p>
        <p>
          {t(
            'Не бачите листа? Перевірте папки «Спам» і «Промоакції». Якщо його немає й там або ви помилилися в адресі, напишіть на ',
            'Не видите письма? Проверьте папки «Спам» и «Промоакции». Если его нет и там или вы ошиблись в адресе, напишите на ',
          )}<a href="mailto:book@tonypashko.com">book@tonypashko.com</a>{t(
            ', і ми надішлемо книгу ще раз.',
            ', и мы отправим книгу ещё раз.',
          )}
        </p>
        <p><a href={local('/book')}>{t('Повернутися на сторінку книги', 'Вернуться на страницу книги')}</a></p>
      </div>
    </main>
  );
}
