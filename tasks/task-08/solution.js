class ValidationError extends Error {}

function run(fn, notify) {
  try { return { ok: true, value: fn() }; }
  catch (e) {
    (notify || (typeof alert === 'function' ? alert : console.warn))(e.message);
    return { ok: false, error: e.message };
  }
}

const SPECIAL = '!/?$&@%';

function check(p) {
  if (typeof p !== 'string') throw new ValidationError('Пароль должен быть строкой');
  if (p.length < 9) throw new ValidationError('Пароль должен быть не менее 9 символов');
  if ([...p].filter((c) => SPECIAL.includes(c)).length < 2) {
    throw new ValidationError('Нужно минимум 2 спецсимвола');
  }
  return true;
}

if (typeof module !== 'undefined' && module.exports) module.exports = { check, run, ValidationError };
