import styles from './Sigil.module.css';

// Замкнена крива з пелюстками: r = base + swing * cos(θ * petals / turns)
function ring(base, swing, petals, turns) {
  let d = '';
  const steps = turns * 150;
  for (let i = 0; i <= steps; i += 1) {
    const angle = (i / steps) * turns * Math.PI * 2;
    const r = base + swing * Math.cos((angle * petals) / turns);
    d += `${i ? 'L' : 'M'}${(r * Math.cos(angle)).toFixed(1)} ${(r * Math.sin(angle)).toFixed(1)}`;
  }
  return `${d}Z`;
}

const OUTER = ring(166, 30, 21, 8);
const INNER = ring(104, 22, 13, 5);

/** Коло з переплетених ліній із третього розділу: проступає і повільно обертається. */
export default function Sigil({ className = '' }) {
  return (
    <svg className={`${styles.sigil} ${className}`} viewBox="-200 -200 400 400" fill="none" stroke="currentColor" aria-hidden="true">
      <g className={styles.outer}><path d={OUTER} pathLength="1" strokeWidth="0.7" /></g>
      <g className={styles.inner}><path d={INNER} pathLength="1" strokeWidth="0.6" /></g>
    </svg>
  );
}
