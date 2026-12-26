// Практическое задание 31 (нумерация по разделу «Практические вопросы»)

var ExamUtils = (function () {
  class ValidationError extends Error {
    constructor(message) {
      super(message);
      this.name = 'ValidationError';
    }
  }

  function isFiniteNumber(value) {
    return typeof value === 'number' && Number.isFinite(value);
  }

  // Принимает число или числовую строку (в т.ч. с запятой), иначе бросает ValidationError.
  function parseNumber(value, fieldName) {
    const name = fieldName || 'значение';
    if (typeof value === 'number') {
      if (!Number.isFinite(value)) {
        throw new ValidationError(`Поле «${name}» должно быть корректным числом`);
      }
      return value;
    }
    if (typeof value === 'string') {
      const normalized = value.trim().replace(',', '.');
      if (normalized === '' || !/^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(normalized)) {
        throw new ValidationError(`Поле «${name}» должно быть корректным числом`);
      }
      const number = Number(normalized);
      if (!Number.isFinite(number)) {
        throw new ValidationError(`Поле «${name}» должно быть корректным числом`);
      }
      return number;
    }
    throw new ValidationError(`Поле «${name}» должно быть корректным числом`);
  }

  function ensureFiniteResult(value, message) {
    if (!Number.isFinite(value)) {
      throw new ValidationError(message || 'Результат вычисления не является конечным числом');
    }
    return value;
  }

  // Выполняет fn; при ошибке показывает alert и возвращает { ok: false, error }.
  // В браузере используется настоящий alert, в тестах можно передать свою функцию.
  function handleWithAlert(fn, alertFn) {
    try {
      return { ok: true, value: fn() };
    } catch (error) {
      const message = error && error.message ? error.message : String(error);
      const notify = typeof alertFn === 'function'
        ? alertFn
        : (typeof globalThis !== 'undefined' && typeof globalThis.alert === 'function'
          ? globalThis.alert.bind(globalThis)
          : function (text) { console.warn('[ALERT]', text); });
      notify(message);
      return { ok: false, error: message };
    }
  }

  return { ValidationError, parseNumber, ensureFiniteResult, handleWithAlert, isFiniteNumber };
})();

var task06Calculator = (function () {
  const { parseNumber, ensureFiniteResult, ValidationError } = ExamUtils;

  function calculate(operation, a, b) {
    const x = parseNumber(a, 'A');
    const y = parseNumber(b, 'B');
    switch (operation) {
      case '+':
      case 'add':
        return ensureFiniteResult(x + y, 'Результат сложения слишком велик');
      case '-':
      case 'subtract':
        return ensureFiniteResult(x - y, 'Результат вычитания слишком велик');
      case '*':
      case 'multiply':
        return ensureFiniteResult(x * y, 'Результат умножения слишком велик');
      case '/':
      case 'divide':
        if (y === 0) {
          throw new ValidationError('Деление на ноль невозможно');
        }
        return ensureFiniteResult(x / y, 'Результат деления слишком велик');
      default:
        throw new ValidationError('Неизвестная арифметическая операция');
    }
  }

  return { calculate };
})();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    ExamUtils: ExamUtils,
    task06Calculator: task06Calculator,
    ValidationError: ExamUtils.ValidationError,
    handleWithAlert: ExamUtils.handleWithAlert,
    parseNumber: ExamUtils.parseNumber,
    ensureFiniteResult: ExamUtils.ensureFiniteResult,
    isFiniteNumber: ExamUtils.isFiniteNumber
  };
}
