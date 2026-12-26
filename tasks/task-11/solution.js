class ValidationError extends Error {}

function run(fn, notify) {
  try { return { ok: true, value: fn() }; }
  catch (e) {
    (notify || (typeof alert === 'function' ? alert : console.warn))(e.message);
    return { ok: false, error: e.message };
  }
}

function check(s) {
  if (typeof s !== 'string') throw new ValidationError('Телефон должен быть строкой');
  if (!/^\d+$/.test(s)) throw new ValidationError('Телефон должен содержать только цифры');
  if (s.length !== 10) throw new ValidationError('Телефон должен содержать ровно 10 цифр');
  return true;
}

if (typeof module !== 'undefined' && module.exports) module.exports = { check, run, ValidationError };
