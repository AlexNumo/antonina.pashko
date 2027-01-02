import Navbar from '../components/Navbar/Navbar';
import { useCallback, useEffect, useState } from 'react';
import { BOOK, EXCERPT, TEAM } from './bookConfig';
import BookFloat from './BookFloat';
import BookFooter from './BookFooter';
import MagicBook from './reader/MagicBook';
import LazyReader from './reader/LazyReader';
import { loadReader } from './reader/loadReader';
import Sigil from './Sigil';
import Sparks from './Sparks';
import { track } from '../utils/track';
import Film from './Film';
import TunedTitle from './TunedTitle';
import TuningLine from './TuningLine';
import useReveal from './useReveal';
import portrait from '../assets/antonina-portrait.jpeg';
import dance from './images/dance.webp';
import danceSmall from './images/dance-small.webp';
import mia from './images/mia.webp';
import reviewAgain from './images/review-again.webp';
import reviewYulia from './images/review-yulia.webp';
import shustryk from './images/shustryk-portrait.webp';
import spread from './images/spread.webp';
import teo from './images/teo.webp';

// Віджет WayForPay, а якщо його заблоковано — сторінка оплати в новій вкладці
function openPayment() {
  const value = parseFloat(BOOK.price);
  track('begin_checkout', { currency: 'UAH', value, items: [{ item_id: 'book', item_name: 'Камертон хаосу', price: value }] });
  try {
    new window.Wayforpay().invoice(BOOK.paymentUrl);
  } catch {
    window.open(BOOK.paymentUrl, '_blank', 'noopener,noreferrer');
  }
}

function BuyButton() {
  return (
    <button type="button" className="buy" onClick={openPayment}>
      Купити книгу
    </button>
  );
}

export default function BookPage() {
  const [origin, setOrigin] = useState(null);
  const closeReader = useCallback(() => setOrigin(null), []);
  const read = () => setOrigin({});
  useReveal();

  // Перехід на /book#buy з іншої сторінки: браузер шукає якір раніше, ніж React його намалює
  useEffect(() => {
    if (window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }, []);

  return (
    <>
      <header>
        <Navbar page="book" />
      </header>

      <main>
        <section className="hero">
          <picture className="hero-art">
            <source media="(max-width: 760px)" srcSet={danceSmall} />
            <img src={dance} width="1536" height="1024" fetchPriority="high"
              alt="Мія і Тео танцюють на вечірній набережній, з парапету за ними стежить рудий кіт" />
          </picture>
          <Sparks className="hero-sparks" />
          <div className="hero-text">
            <TunedTitle>Камертон хаосу</TunedTitle>
            <TuningLine className="tuning" />
            <p className="author">Антонія Вейра</p>
            <p className="slogan">За межами видимого</p>
            <p className="series">Перша книга серії «Рішення Вищого Рівня»</p>
            <p className="genre">Романтичне фентезі. Кохання, змова і дар без жодного фаєрбола</p>
            <p className="lead">
              Дар — це не завжди вогонь чи блискавки. Іноді це здатність почути чужий біль.
            </p>
            <div className="hero-actions">
              <BuyButton />
              <button type="button" className="quiet-link" onClick={read} onPointerEnter={loadReader}>
                Читати 3 розділи
              </button>
            </div>
            <p className="format">
              Електронна книга російською, {BOOK.price}. Покупцям російської версії український переклад
              у подарунок, щойно він вийде.
            </p>
          </div>
        </section>

        <section className="story wrap">
          <div className="cover">
            <Sigil className="cover-sigil" />
            <MagicBook onOpen={setOrigin} onNear={loadReader} />
          </div>
          <div className="prose">
            <h2>Просто спостерігати не вийде</h2>
            <p>
              Мія Лоранц — кризова психологиня, яка звикла гасити чужі внутрішні пожежі. На Зліт обдарованих
              вона їде як незалежна дослідниця. Та ще й із завданням, про яке не має знати ніхто.
            </p>
            <p>
              Елідор зустрічає її давніми таємницями, суворим поділом на обраних і тих, кому дар не дістався,
              та «Сірими» — людьми, яких не відрізнити від решти. Поки не відчуєш, що поруч із ними порожньо.
            </p>
            <p>
              Щоб вижити й докопатися до правди, Мії доведеться зібрати команду, заради якої варто ризикувати,
              і не втратити голову поруч із Тео Монте. А ще зрозуміти, хто приходить до неї у снах
              і чому знає про неї більше, ніж вона сама.
            </p>
          </div>
        </section>

        <section className="soon" id="excerpt">
          <div className="wrap soon-inner">
            <div className="prose">
              <h2>Знайомство почалося з каблука</h2>
              <p>
                Перша зустріч Мії з чоловіком, поруч із яким їй краще не втрачати голову.
                Гідність вона втратила одразу.
              </p>
              <p>
                <button type="button" className="quiet-link" onClick={read} onPointerEnter={loadReader}>Читати 3 розділи</button>
              </p>
            </div>
            <article className="page">
              <h3>У тіні натовпу</h3>
              <p className="page-note">Уривок із першого розділу, український переклад</p>
              {EXCERPT.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </article>
          </div>
        </section>

        <Film onRead={read} buyButton={<BuyButton />} />

        <section className="cast wrap">
          <h2>Кого ви зустрінете</h2>
          <div className="leads">
            <figure data-reveal>
              <img src={mia} width="720" height="960" loading="lazy" alt="Мія Лоранц усміхається, темні кучері зібрані, шавлієва сукня" />
              <figcaption>
                <h3>Мія Лоранц</h3>
                <p>За три хвилини заспокоїть чужу паніку і зовсім не вміє приймати турботу про себе.</p>
              </figcaption>
            </figure>
            <figure data-reveal>
              <img src={shustryk} width="720" height="960" loading="lazy" alt="Рудий кіт із синіми очима" />
              <figcaption>
                <h3>Шустрик</h3>
                <p>Тиждень чекав біля під’їзду й сам обрав Мію. Любить тунця. Має власні секрети.</p>
              </figcaption>
            </figure>
            <figure data-reveal>
              <img src={teo} width="720" height="960" loading="lazy" alt="Тео Монте, зеленоокий темноволосий чоловік у блакитній сорочці" />
              <figcaption>
                <h3>Тео Монте</h3>
                <p>Прораховує все на кілька ходів уперед. Поруч із ним серце б’ється частіше. Питання лише, від чого.</p>
              </figcaption>
            </figure>
          </div>
          <ul className="team">
            {TEAM.map((person) => (
              <li key={person.name} data-reveal>
                <img src={person.image} width="720" height="960" loading="lazy" alt="" />
                <h3>{person.name}</h3>
                <p>{person.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="behind wrap">
          <img className="author-photo" src={portrait} loading="lazy" alt="Антоніна Пашко" />
          <div className="prose">
            <h2>«Цю книгу я написала під час війни»</h2>
            <p>
              Уже багато років я допомагаю людям знайти опору в найважчі моменти їхнього життя. А коли опора
              знадобилася мені самій, я знайшла її тут — в історії про жінку, яка чує чужий біль і вчиться
              не віддавати себе всю.
            </p>
            <p>
              Сама історія далека від війни. Вона приведе вас в Елідор, місто біля моря, де дрони-кур’єри
              літають над куполами старих храмів, а будинки й мости світяться зсередини. Увечері на набережній
              пахне смаженими горіхами, хтось танцює просто неба, а рудий кіт іде попереду всієї компанії,
              ніби решта тут — його почет.
            </p>
            <p>
              Дар у цьому місті схожий на те, що ви, мабуть, і самі за собою помічали: заходите до кімнати
              й одразу відчуваєте, що хвилину тому тут сварилися.
            </p>
            <p>
              Відкрийте книгу ввечері, коли всі нарешті дадуть вам спокій. Посмієтеся, закохаєтеся,
              кілька разів запідозрите не того. І, може, згадаєте, коли востаннє робили щось просто для себе.
            </p>
            <p>Перші три розділи відкриті. Спробуйте зупинитися на другому.</p>
            <div className="hero-actions">
              <BuyButton />
              <button type="button" className="quiet-link" onClick={read} onPointerEnter={loadReader}>Читати 3 розділи</button>
            </div>
            <p className="signature">
              Антоніна Пашко, психологиня з понад 17 роками практики. Романи пишу як Антонія Вейра.
            </p>
          </div>
        </section>

        {/* Справжні повідомлення читачок, згоду на публікацію отримала Антоніна */}
        <section className="reviews wrap">
          <h2>Перші відгуки</h2>
          <figure>
            <img src={reviewYulia} width="900" height="812" loading="lazy" alt="Повідомлення читачки російською, оригінал" />
            <div>
              <blockquote>
                «Це та книга, яку хочеться перечитувати знову і знову. І щоразу читається як уперше. Епізоди
                відкриваються по-новому, з різних боків. Уся історія тримає в приємному тонусі. Тут і магія,
                і психологія, і чари, і почуття, і любов. Моя особлива симпатія — найзагадковішому коту».
              </blockquote>
              <figcaption>Юля, читачка. Поруч її повідомлення в оригіналі</figcaption>
            </div>
          </figure>
          <figure>
            <img src={reviewAgain} width="760" height="70" loading="lazy" alt="Повідомлення російською: Хочу еще раз прочитать" />
            <div>
              <blockquote>«Хочу ще раз прочитати 😍»</blockquote>
              <figcaption>З повідомлення авторці</figcaption>
            </div>
          </figure>
          <div className="reviews-text">
            <figure>
              <blockquote>
                «З першої ж сторінки книга мене так захопила, що я просто не могла відірватися! І це, мабуть,
                її єдиний мінус для мене — справи ніхто не скасовував, а читати хотілося далі. 😊»
              </blockquote>
              <figcaption>Світлана</figcaption>
            </figure>
            <figure>
              <blockquote>
                «Здається, вже здогадалася, що буде далі, аж раптом — зовсім інший поворот!
                І це постійно тримає інтригу».
              </blockquote>
              <figcaption>Юлія Б.</figcaption>
            </figure>
          </div>
        </section>

        <section className="purchase" id="buy">
          <div className="wrap purchase-inner">
            <img src={spread} width="1300" height="1000" loading="lazy" alt="Розгорнута книга з ілюстрацією на сторінці" />
            <div>
              <h2>Камертон хаосу</h2>
              <ul className="facts">
                <li>Електронна книга у форматах EPUB і PDF, обидва файли надійдуть на ваш email після оплати</li>
                <li>Мова: {BOOK.language}</li>
                <li>33 розділи та епілог</li>
                <li>Ілюстрації до історії</li>
                <li>Наприкінці тест «Який дар спить у вас?»</li>
              </ul>
              {BOOK.price && <p className="price">{BOOK.price}</p>}
              <p className="bonus">
                Купуєте книгу російською й отримуєте в подарунок її український переклад, щойно він вийде.
              </p>
              <BuyButton />
              <p className="after">
                Оплата через WayForPay. Уважно вкажіть email: на нього прийде книга. Є запитання? Напишіть{' '}
                <a href="https://instagram.com/tonypashko" target="_blank" rel="noreferrer">@tonypashko</a> в Instagram.
              </p>
            </div>
          </div>
        </section>

        <section className="after-book wrap">
          <div className="prose">
            <h2>Незабаром українською і в аудіо</h2>
            <p>
              Український переклад та аудіокнига вже готуються. Переклад продаватиметься окремо, а тим, хто
              купив книгу російською, надійде безкоштовно. Новини про книгу в Instagram:{' '}
              <a href="https://instagram.com/tonypashko" target="_blank" rel="noreferrer">@tonypashko</a>.
            </p>
          </div>
          <aside className="course">
            <h3>Точка переходу</h3>
            <p>Мій онлайн-практикум для жінок, які стоять на межі змін.</p>
            <a href="/">Про практикум</a>
          </aside>
        </section>
      </main>

      <BookFooter onRead={read} />
      <BookFloat onRead={read} />
      <LazyReader origin={origin} buyHref="#buy" onClose={closeReader} />
    </>
  );
}
