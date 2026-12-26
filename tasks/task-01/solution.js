// Задание 1. Сложение A + B, 7 тестов, alert при ошибке

class ValidationError extends Error {}

function parseNumber(value, name) {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value === 'string') {
    const s = value.trim().replace(',', '.');
    if (s !== '' && /^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(s)) return Number(s);
  }
  throw new ValidationError(`Поле «${name}» должно быть корректным числом`);
}

function add(a, b) {
  return parseNumber(a, 'A') + parseNumber(b, 'B');
}

function addWithAlert(a, b, notify) {
  try {
    return add(a, b);
  } catch (error) {
    const show = notify || (typeof alert === 'function' ? alert : console.warn);
    show(error.message);
    return null;
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { add, addWithAlert, ValidationError };
}
