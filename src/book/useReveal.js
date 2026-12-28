import { useEffect } from 'react';

/** Додає клас .seen елементам із data-reveal, коли вони з'являються на екрані. */
export default function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.filter((entry) => entry.isIntersecting).forEach(({ target }) => {
        target.classList.add('seen');
        observer.unobserve(target);
      });
    }, { threshold: 0.2 });
    document.querySelectorAll('[data-reveal]').forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
}
