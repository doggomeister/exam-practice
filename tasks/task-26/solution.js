class ValidationError extends Error {}

function run(fn, notify) {
  try { return { ok: true, value: fn() }; }
  catch (e) {
    (notify || (typeof alert === 'function' ? alert : console.warn))(e.message);
    return { ok: false, error: e.message };
  }
}

function avg5(a) {
  if (!Array.isArray(a) || a.length !== 5) {
    throw new ValidationError('Нужен массив ровно из 5 элементов');
  }
  if (!a.every((v) => typeof v === 'number' && Number.isFinite(v))) {
    throw new ValidationError('Каждый элемент должен быть числом');
  }
  return a.reduce((s, v) => s + v, 0) / 5;
}

if (typeof module !== 'undefined' && module.exports) module.exports = { avg5, run, ValidationError };
