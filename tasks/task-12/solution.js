class ValidationError extends Error {}

function run(fn, notify) {
  try { return { ok: true, value: fn() }; }
  catch (e) {
    (notify || (typeof alert === 'function' ? alert : console.warn))(e.message);
    return { ok: false, error: e.message };
  }
}

function min7(a) {
  if (!Array.isArray(a) || a.length !== 7) {
    throw new ValidationError('Нужен массив ровно из 7 элементов');
  }
  if (!a.every(Number.isInteger)) {
    throw new ValidationError('Каждый элемент должен быть целым числом');
  }
  return Math.min(...a);
}

if (typeof module !== 'undefined' && module.exports) module.exports = { min7, run, ValidationError };
