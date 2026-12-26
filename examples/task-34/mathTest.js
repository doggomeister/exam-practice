// Задание 34: mathTest(a) = 15 * a с проверкой ввода и alert

class ValidationError extends Error {}

function parseNumber(value, name) {
  if (typeof value === 'number') {
    if (Number.isFinite(value)) return value;
  } else if (typeof value === 'string') {
    const normalized = value.trim().replace(',', '.');
    if (normalized !== '' && /^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(normalized)) {
      const number = Number(normalized);
      if (Number.isFinite(number)) return number;
    }
  }
  throw new ValidationError(`Поле «${name}» должно быть корректным числом`);
}

function mathTest(a) {
  const x = parseNumber(a, 'A');
  let b = 0;
  for (let index = 1; index <= 5; index++) {
    b = index * x + b;
  }
  return b;
}

function mathTestWithAlert(a, notify) {
  try {
    return mathTest(a);
  } catch (error) {
    const show = notify || (typeof alert === 'function' ? alert : console.warn);
    show(error.message);
    return null;
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { mathTest, mathTestWithAlert, parseNumber, ValidationError };
}
