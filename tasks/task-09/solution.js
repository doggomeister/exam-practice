class ValidationError extends Error {}

function run(fn, notify) {
  try { return { ok: true, value: fn() }; }
  catch (e) {
    (notify || (typeof alert === 'function' ? alert : console.warn))(e.message);
    return { ok: false, error: e.message };
  }
}

function check(s) {
  if (typeof s !== 'string') throw new ValidationError('Логин должен быть строкой');
  if (!s) throw new ValidationError('Логин не может быть пустым');
  if (s.length > 15) throw new ValidationError('Логин должен быть не более 15 символов');
  if (!/^[A-Za-z]+[0-9]*$/.test(s)) throw new ValidationError('Латиница, цифры только в конце');
  return true;
}

if (typeof module !== 'undefined' && module.exports) module.exports = { check, run, ValidationError };
