// Розкид літер до «налаштування»: зсув у em, поворот у градусах
const CHAOS = [
  [0.42, -14], [-0.35, 10], [0.2, 18], [-0.5, -8], [0.55, 12], [-0.18, -20], [0.38, 9],
  [-0.44, 15], [0.3, -17], [-0.25, 8], [0.5, -11], [-0.4, 16], [0.24, -9],
];

function Word({ text, start }) {
  return (
    <span className="tuned-word" aria-hidden="true">
      {Array.from(text, (letter, i) => {
        const [y, turn] = CHAOS[(start + i) % CHAOS.length];
        return <span key={i} style={{ '--y': `${y}em`, '--r': `${turn}deg`, '--i': start + i }}>{letter}</span>;
      })}
    </span>
  );
}

/** Літери стоять урізнобій і разом зі струною сходяться в рівний рядок. */
export default function TunedTitle({ children }) {
  const words = children.split(' ');
  return (
    <h1 className="tuned" aria-label={children}>
      {words.map((word, i) => [
        <Word key={word} text={word} start={words.slice(0, i).join('').length} />,
        ' ',
      ])}
    </h1>
  );
}
