class ValidationError extends Error {}

function run(fn, notify) {
  try { return { ok: true, value: fn() }; }
  catch (e) {
    (notify || (typeof alert === 'function' ? alert : console.warn))(e.message);
    return { ok: false, error: e.message };
  }
}

function rowProducts(m) {
  if (!Array.isArray(m) || m.length === 0) {
    throw new ValidationError('Матрица должна быть непустой');
  }
  const out = [];
  for (const r of m) {
    if (!Array.isArray(r) || r.length !== m.length) {
      throw new ValidationError('Матрица должна быть квадратной');
    }
    if (!r.every(Number.isInteger)) {
      throw new ValidationError('Каждый элемент должен быть целым числом');
    }
    if (!r.some((v) => v < 0)) out.push(r.reduce((p, v) => p * v, 1));
  }
  return out;
}

if (typeof module !== 'undefined' && module.exports) module.exports = { rowProducts, run, ValidationError };
