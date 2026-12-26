class ValidationError extends Error {}

function run(fn, notify) {
  try { return { ok: true, value: fn() }; }
  catch (e) {
    (notify || (typeof alert === 'function' ? alert : console.warn))(e.message);
    return { ok: false, error: e.message };
  }
}

function matrixSum(m) {
  if (!Array.isArray(m) || m.length !== 5) {
    throw new ValidationError('Нужно 5 строк матрицы');
  }
  let sum = 0;
  for (const r of m) {
    if (!Array.isArray(r) || r.length !== 5) {
      throw new ValidationError('В каждой строке должно быть 5 элементов');
    }
    for (const v of r) {
      if (!Number.isInteger(v)) throw new ValidationError('Каждый элемент должен быть целым числом');
      if (v < 0 && Math.abs(v) % 2 === 1) sum += Math.abs(v);
    }
  }
  return sum;
}

if (typeof module !== 'undefined' && module.exports) module.exports = { matrixSum, run, ValidationError };
