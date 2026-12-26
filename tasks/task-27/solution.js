// Практическое задание 27 (нумерация по разделу «Практические вопросы»)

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

var task27PowerArray = (function () {
  const { ValidationError, isFiniteNumber, parseNumber, ensureFiniteResult } = ExamUtils;

  function powerEach(array, power) {
    if (!Array.isArray(array) || array.length !== 5) {
      throw new ValidationError('Необходимо передать массив ровно из 5 элементов');
    }
    const exponent = power === undefined ? 2 : parseNumber(power, 'Степень');
    const result = array.map(function (value, index) {
      if (!isFiniteNumber(value)) {
        throw new ValidationError(`Элемент №${index + 1} должен быть числом`);
      }
      return ensureFiniteResult(Math.pow(value, exponent), 'Результат возведения в степень слишком велик');
    });
    return result;
  }

  return { powerEach };
})();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    ExamUtils: ExamUtils,
    task27PowerArray: task27PowerArray,
    ValidationError: ExamUtils.ValidationError,
    handleWithAlert: ExamUtils.handleWithAlert,
    parseNumber: ExamUtils.parseNumber,
    ensureFiniteResult: ExamUtils.ensureFiniteResult,
    isFiniteNumber: ExamUtils.isFiniteNumber
  };
}
