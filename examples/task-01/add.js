// Задание 1: сложение A + B с проверкой ввода и alert

class ValidationError extends Error {}

// Принимает число или числовую строку, иначе выбрасывает ValidationError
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

// Основная функция: возвращает C = A + B
function add(a, b) {
  const x = parseNumber(a, 'A');
  const y = parseNumber(b, 'B');
  return x + y;
}

// Обёртка: ловит ошибку и показывает alert (в браузере) или вызывает переданную функцию
function addWithAlert(a, b, notify) {
  try {
    return add(a, b);
  } catch (error) {
    const show = notify || (typeof alert === 'function' ? alert : console.warn);
    show(error.message);
    return null;
  }
}

// Чтобы файл можно было подключить в Node.js через require
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { add, addWithAlert, parseNumber, ValidationError };
}
