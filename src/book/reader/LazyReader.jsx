import { lazy, Suspense } from 'react';
import { loadReader } from './loadReader';

const BookReader = lazy(loadReader);

/** origin — місце обкладинки на сторінці, звідки вилітає книга; null — читанку закрито. */
export default function LazyReader({ origin, buyHref, onClose }) {
  if (!origin) return null;
  return (
    <Suspense fallback={null}>
      <BookReader origin={origin} buyHref={buyHref} onClose={onClose} />
    </Suspense>
  );
}
