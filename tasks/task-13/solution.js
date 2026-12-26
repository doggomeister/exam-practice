class ValidationError extends Error {}

function run(fn, notify) {
  try { return { ok: true, value: fn() }; }
  catch (e) {
    (notify || (typeof alert === 'function' ? alert : console.warn))(e.message);
    return { ok: false, error: e.message };
  }
}

function max8(a) {
  if (!Array.isArray(a) || a.length !== 8) {
    throw new ValidationError('Нужен массив ровно из 8 элементов');
  }
  if (!a.every(Number.isInteger)) {
    throw new ValidationError('Каждый элемент должен быть целым числом');
  }
  return Math.max(...a);
}

if (typeof module !== 'undefined' && module.exports) module.exports = { max8, run, ValidationError };
