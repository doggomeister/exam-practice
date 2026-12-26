class ValidationError extends Error {}

function run(fn, notify) {
  try { return { ok: true, value: fn() }; }
  catch (e) {
    (notify || (typeof alert === 'function' ? alert : console.warn))(e.message);
    return { ok: false, error: e.message };
  }
}

const RE = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

function check(s) {
  if (typeof s !== 'string') throw new ValidationError('E-mail должен быть строкой');
  if (!s.includes('@')) throw new ValidationError('E-mail должен содержать символ @');
  if (!RE.test(s)) throw new ValidationError('E-mail должен состоять из символов английской раскладки');
  return true;
}

if (typeof module !== 'undefined' && module.exports) module.exports = { check, run, ValidationError };
