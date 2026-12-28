import miaHall from './images/mia-hall.webp';

export default function FailedPage() {
  return (
    <main className="thanks wrap">
      <img src={miaHall} width="900" height="900" alt="Мія в холі озирається на рудого кота" />
      <div className="prose">
        <h1>Оплата не пройшла</h1>
        <p>
          Банк відхилив платіж або його було скасовано. Найчастіше причина в ліміті на інтернет-покупки
          чи нестачі коштів на картці. Перевірте це в застосунку банку й спробуйте ще раз.
        </p>
        <p><a className="buy" href="/book#buy">Спробувати ще раз</a></p>
        <p>
          Якщо гроші списали, а ви бачите цю сторінку, напишіть на{' '}
          <a href="mailto:book@tonypashko.com">book@tonypashko.com</a>, і ми все перевіримо.
        </p>
      </div>
    </main>
  );
}
