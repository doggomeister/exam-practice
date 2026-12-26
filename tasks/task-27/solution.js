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

function powerEach(a, p = 2) {
  if (!Array.isArray(a) || a.length !== 5) {
    throw new ValidationError('Нужен массив ровно из 5 элементов');
  }
  const e = num(p, 'Степень');
  if (!a.every((v) => typeof v === 'number' && Number.isFinite(v))) {
    throw new ValidationError('Каждый элемент должен быть числом');
  }
  return a.map((v) => v ** e);
}

if (typeof module !== 'undefined' && module.exports) module.exports = { powerEach, run, ValidationError };
