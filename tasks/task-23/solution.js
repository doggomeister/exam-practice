// Практическое задание 23 (нумерация по разделу «Практические вопросы»)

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

var task25SimilarRows = (function () {
  const { ValidationError, isFiniteNumber } = ExamUtils;

  function rowKey(row) {
    const unique = Array.from(new Set(row));
    unique.sort(function (a, b) { return a - b; });
    return unique.join('|');
  }

  function findSimilarRowPairs(matrix) {
    if (!Array.isArray(matrix) || matrix.length < 2) {
      throw new ValidationError('Матрица должна содержать минимум 2 строки');
    }
    const columns = Array.isArray(matrix[0]) ? matrix[0].length : -1;
    if (columns < 1) {
      throw new ValidationError('Матрица должна содержать не менее 1 столбца');
    }
    matrix.forEach(function (row, rowIndex) {
      if (!Array.isArray(row) || row.length !== columns) {
        throw new ValidationError('Матрица должна быть прямоугольной');
      }
      row.forEach(function (value, colIndex) {
        if (!isFiniteNumber(value)) {
          throw new ValidationError(`Элемент [${rowIndex + 1}][${colIndex + 1}] должен быть числом`);
        }
      });
    });

    const keys = matrix.map(rowKey);
    const pairs = [];
    for (let i = 0; i < keys.length; i++) {
      for (let j = i + 1; j < keys.length; j++) {
        if (keys[i] === keys[j]) {
          pairs.push([i + 1, j + 1]);
        }
      }
    }
    return pairs;
  }

  return { findSimilarRowPairs };
})();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    ExamUtils: ExamUtils,
    task25SimilarRows: task25SimilarRows,
    ValidationError: ExamUtils.ValidationError,
    handleWithAlert: ExamUtils.handleWithAlert,
    parseNumber: ExamUtils.parseNumber,
    ensureFiniteResult: ExamUtils.ensureFiniteResult,
    isFiniteNumber: ExamUtils.isFiniteNumber
  };
}
