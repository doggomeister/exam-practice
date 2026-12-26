class ValidationError extends Error {}

function run(fn, notify) {
  try { return { ok: true, value: fn() }; }
  catch (e) {
    (notify || (typeof alert === 'function' ? alert : console.warn))(e.message);
    return { ok: false, error: e.message };
  }
}

function secondNegative(a) {
  if (!Array.isArray(a) || a.length !== 9) {
    throw new ValidationError('Нужен массив ровно из 9 элементов');
  }
  if (!a.every((v) => typeof v === 'number' && Number.isFinite(v))) {
    throw new ValidationError('Каждый элемент должен быть числом');
  }
  let count = 0;
  for (let i = 0; i < 9; i++) if (a[i] < 0 && ++count === 2) return i;
  throw new ValidationError('В массиве должно быть не менее двух отрицательных значений');
}

if (typeof module !== 'undefined' && module.exports) module.exports = { secondNegative, run, ValidationError };
