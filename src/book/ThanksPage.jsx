import { useEffect } from 'react';
import { track } from '../utils/track';
import TuningLine from './TuningLine';
import shustryk from './images/shustryk.webp';

export default function ThanksPage() {
  useEffect(() => track('payment_return', { product: 'book' }), []);

  return (
    <main className="thanks wrap">
      <img src={shustryk} width="900" height="900" alt="Рудий кіт Шустрик на підвіконні" />
      <div className="prose">
        <h1>Книга вже прямує до вас</h1>
        <TuningLine className="tuning" />
        <p>
          Щойно WayForPay підтвердить оплату, ми надішлемо «Камертон хаосу» у форматах EPUB і PDF на email,
          який ви вказали під час оплати. Зазвичай це кілька хвилин.
        </p>
        <p>
          Не бачите листа? Перевірте папки «Спам» і «Промоакції». Якщо його немає й там або ви помилилися
          в адресі, напишіть на <a href="mailto:book@tonypashko.com">book@tonypashko.com</a>, і ми
          надішлемо книгу ще раз.
        </p>
        <p><a href="/book">Повернутися на сторінку книги</a></p>
      </div>
    </main>
  );
}
