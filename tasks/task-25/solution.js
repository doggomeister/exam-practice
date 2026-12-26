class ValidationError extends Error {}

function run(fn, notify) {
  try { return { ok: true, value: fn() }; }
  catch (e) {
    (notify || (typeof alert === 'function' ? alert : console.warn))(e.message);
    return { ok: false, error: e.message };
  }
}

function max9(a) {
  if (!Array.isArray(a) || a.length !== 9) {
    throw new ValidationError('Нужен массив ровно из 9 элементов');
  }
  if (!a.every((v) => typeof v === 'number' && Number.isFinite(v))) {
    throw new ValidationError('Каждый элемент должен быть числом');
  }
  return Math.max(...a);
}

if (typeof module !== 'undefined' && module.exports) module.exports = { max9, run, ValidationError };
