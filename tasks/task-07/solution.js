class ValidationError extends Error {}

function run(fn, notify) {
  try { return { ok: true, value: fn() }; }
  catch (e) {
    (notify || (typeof alert === 'function' ? alert : console.warn))(e.message);
    return { ok: false, error: e.message };
  }
}

function check(p) {
  if (typeof p !== 'string') throw new ValidationError('Пароль должен быть строкой');
  if (p.length < 8) throw new ValidationError('Пароль должен быть не менее 8 символов');
  if (!/[A-Z]/.test(p)) throw new ValidationError('Нужна заглавная латинская буква');
  if (!/[a-z]/.test(p)) throw new ValidationError('Нужна строчная латинская буква');
  return true;
}

if (typeof module !== 'undefined' && module.exports) module.exports = { check, run, ValidationError };
