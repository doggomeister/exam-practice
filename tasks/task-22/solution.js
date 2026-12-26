class ValidationError extends Error {}

function run(fn, notify) {
  try { return { ok: true, value: fn() }; }
  catch (e) {
    (notify || (typeof alert === 'function' ? alert : console.warn))(e.message);
    return { ok: false, error: e.message };
  }
}

function evenRows(m) {
  if (!Array.isArray(m) || m.length === 0) {
    throw new ValidationError('Матрица должна быть непустой');
  }
  const cols = Array.isArray(m[0]) ? m[0].length : 0;
  if (cols < 2) throw new ValidationError('В матрице должно быть не менее 2 столбцов');
  const out = [];
  m.forEach((r, i) => {
    if (!Array.isArray(r) || r.length !== cols) {
      throw new ValidationError('Матрица должна быть прямоугольной');
    }
    if (!r.every((v) => typeof v === 'number' && Number.isFinite(v))) {
      throw new ValidationError('Каждый элемент должен быть числом');
    }
    if ((i + 1) % 2 === 0 && r[0] > r[cols - 1]) out.push([...r]);
  });
  return out;
}

if (typeof module !== 'undefined' && module.exports) module.exports = { evenRows, run, ValidationError };
