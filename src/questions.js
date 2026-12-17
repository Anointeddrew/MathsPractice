export const OPERATIONS = [
  { id: 'add', label: 'Addition', symbol: '+' },
  { id: 'sub', label: 'Subtraction', symbol: '−' },
  { id: 'mul', label: 'Multiplication', symbol: '×' },
  { id: 'div', label: 'Division', symbol: '÷' },
  { id: 'mix', label: 'Mixed', symbol: '?' },
];

export const LEVELS = [
  { id: 'easy', label: 'Easy' },
  { id: 'medium', label: 'Medium' },
  { id: 'hard', label: 'Hard' },
];

// [min, max] for each operation and level
const RANGES = {
  add: { easy: [1, 10], medium: [10, 99], hard: [100, 999] },
  sub: { easy: [1, 10], medium: [10, 99], hard: [100, 999] },
  mul: { easy: [2, 5], medium: [2, 12], hard: [12, 25] },
  div: { easy: [2, 5], medium: [2, 12], hard: [6, 25] },
};

const rand = (min, max) => min + Math.floor(Math.random() * (max - min + 1));

function build(operation, level) {
  const op = operation === 'mix' ? ['add', 'sub', 'mul', 'div'][rand(0, 3)] : operation;
  const [min, max] = RANGES[op][level];
  let a = rand(min, max);
  let b = rand(min, max);

  if (op === 'add') return { text: `${a} + ${b}`, answer: a + b };
  if (op === 'sub') {
    if (b > a) [a, b] = [b, a]; // keep answers non-negative
    return { text: `${a} − ${b}`, answer: a - b };
  }
  if (op === 'mul') return { text: `${a} × ${b}`, answer: a * b };
  return { text: `${a * b} ÷ ${b}`, answer: a }; // always divides exactly
}

// Avoid showing the same question twice in a row
export function makeQuestion(operation, level, previousText) {
  let q = build(operation, level);
  while (q.text === previousText) q = build(operation, level);
  return q;
}
