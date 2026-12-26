class ValidationError extends Error {}

function run(fn, notify) {
  try { return { ok: true, value: fn() }; }
  catch (e) {
    (notify || (typeof alert === 'function' ? alert : console.warn))(e.message);
    return { ok: false, error: e.message };
  }
}

function similarRows(m) {
  if (!Array.isArray(m) || m.length < 2) {
    throw new ValidationError('Матрица должна содержать минимум 2 строки');
  }
  const cols = Array.isArray(m[0]) ? m[0].length : 0;
  if (cols < 1) throw new ValidationError('Нужен минимум 1 столбец');
  for (const r of m) {
    if (!Array.isArray(r) || r.length !== cols) {
      throw new ValidationError('Матрица должна быть прямоугольной');
    }
    if (!r.every((v) => typeof v === 'number' && Number.isFinite(v))) {
      throw new ValidationError('Каждый элемент должен быть числом');
    }
  }
  const keys = m.map((r) => [...new Set(r)].sort((a, b) => a - b).join('|'));
  const out = [];
  for (let i = 0; i < keys.length; i++) {
    for (let j = i + 1; j < keys.length; j++) {
      if (keys[i] === keys[j]) out.push([i + 1, j + 1]);
    }
  }
  return out;
}

if (typeof module !== 'undefined' && module.exports) module.exports = { similarRows, run, ValidationError };
