import { useEffect, useRef } from 'react';

const WIDTH = 1200;
const HEIGHT = 80;
const SETTLE_MS = 3200;

// chaos: 1 — безладний шум, 0 — чиста хвиля камертона
function buildPath(chaos, time) {
  let d = '';
  for (let x = 0; x <= WIDTH; x += 6) {
    const edge = Math.sin((x / WIDTH) * Math.PI);
    const tone = Math.sin(x * 0.042) * 9;
    const noise =
      Math.sin(x * 0.11 + time * 0.021) * 14 +
      Math.sin(x * 0.27 - time * 0.034) * 11 +
      Math.sin(x * 0.053 + time * 0.013) * 12;
    const y = HEIGHT / 2 + edge * (tone * (1 - chaos) + noise * chaos);
    d += `${x ? 'L' : 'M'}${x} ${y.toFixed(1)}`;
  }
  return d;
}

/** Струна: коли з'являється на екрані або її зачепили курсором, дзвенить і заспокоюється. */
export default function TuningLine({ className }) {
  const svgRef = useRef(null);
  const pathRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const svg = svgRef.current;
    let frame = 0;
    let start = 0;
    let strength = 0;

    const draw = (now) => {
      const progress = Math.min((now - start) / SETTLE_MS, 1);
      pathRef.current.setAttribute('d', buildPath(strength * (1 - progress) ** 2, now));
      frame = progress < 1 ? requestAnimationFrame(draw) : 0;
    };
    const ring = (power) => {
      strength = power;
      start = performance.now();
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const pluck = () => ring(0.8);

    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      ring(1);
      seen.disconnect();
    });
    seen.observe(svg);
    svg.addEventListener('pointerenter', pluck);
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      svg.removeEventListener('pointerenter', pluck);
    };
  }, []);

  return (
    <svg ref={svgRef} className={className} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none" aria-hidden="true"
      style={{ pointerEvents: 'all' }}>
      <path ref={pathRef} d={buildPath(0, 0)} fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
