// WayForPay повертає покупця POST-запитом, а статичні сторінки приймають лише GET (інакше помилка 405).
// Ця функція приймає обидва й перенаправляє на потрібну сторінку: /api/payment-return?page=book
const PAGES = {
  book: '/book/thanks',
  'book-failed': '/book/failed',
  course: '/success',
  failure: '/failure',
};

export default function handler(req, res) {
  const page = new URL(req.url, 'https://www.tonypashko.com').searchParams.get('page');
  res.statusCode = 303;
  res.setHeader('Location', Object.hasOwn(PAGES, page) ? PAGES[page] : '/');
  res.setHeader('Cache-Control', 'no-store');
  res.end();
}
