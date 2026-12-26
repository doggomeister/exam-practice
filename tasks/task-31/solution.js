class ValidationError extends Error {}

function run(fn, notify) {
  try { return { ok: true, value: fn() }; }
  catch (e) {
    (notify || (typeof alert === 'function' ? alert : console.warn))(e.message);
    return { ok: false, error: e.message };
  }
}

function num(v, name = 'значение') {
  if (typeof v === 'string' && v.trim()) v = Number(v.replace(',', '.'));
  if (typeof v !== 'number' || !Number.isFinite(v)) {
    throw new ValidationError(`Поле «${name}» должно быть числом`);
  }
  return v;
}

function calc(op, a, b) {
  const x = num(a, 'A'), y = num(b, 'B');
  if (op === '+' || op === 'add') return x + y;
  if (op === '-' || op === 'subtract') return x - y;
  if (op === '*' || op === 'multiply') return x * y;
  if (op === '/' || op === 'divide') {
    if (y === 0) throw new ValidationError('Деление на ноль невозможно');
    return x / y;
  }
  throw new ValidationError('Неизвестная операция');
}

if (typeof module !== 'undefined' && module.exports) module.exports = { calc, run, ValidationError };
