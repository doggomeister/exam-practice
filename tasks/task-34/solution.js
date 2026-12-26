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

function mathTest(a) {
  let b = 0;
  const x = num(a, 'A');
  for (let i = 1; i <= 5; i++) b += i * x;
  return b;
}

if (typeof module !== 'undefined' && module.exports) module.exports = { mathTest, run, ValidationError };
