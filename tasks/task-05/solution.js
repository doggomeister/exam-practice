// Практическое задание 5 (нумерация по разделу «Практические вопросы»)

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

var task05Power = (function () {
  const { parseNumber, ensureFiniteResult, ValidationError } = ExamUtils;

  function power(a, n) {
    const base = parseNumber(a, 'A');
    const exponent = parseNumber(n, 'N');
    if (!Number.isInteger(exponent) || exponent < 0) {
      throw new ValidationError('Степень N должна быть целым неотрицательным числом');
    }
    if (exponent > 1000) {
      throw new ValidationError('Степень N слишком велика');
    }
    return ensureFiniteResult(Math.pow(base, exponent), 'Результат возведения в степень слишком велик');
  }

  return { power };
})();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    ExamUtils: ExamUtils,
    task05Power: task05Power,
    ValidationError: ExamUtils.ValidationError,
    handleWithAlert: ExamUtils.handleWithAlert,
    parseNumber: ExamUtils.parseNumber,
    ensureFiniteResult: ExamUtils.ensureFiniteResult,
    isFiniteNumber: ExamUtils.isFiniteNumber
  };
}
