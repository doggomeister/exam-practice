/* eslint-disable no-var */
/*
 * Практические задания к экзамену (Mocha + Chai).
 * Файл работает и в Node.js (require), и в браузере (обычный <script>):
 * все задания доступны как глобальные объекты task01..., task02... и т.д.
 *
 * Общий принцип обработки некорректных значений:
 *   - функции валидации/расчёта бросают ValidationError с понятным текстом;
 *   - обёртка ExamUtils.handleWithAlert(fn) ловит ошибку и показывает alert
 *     (в браузере — window.alert, в Node — переданный обработчик или console.warn).
 */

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

/* ============================================================
 * 1. Сложение A + B (7 юнит-тестов, alert при некорректном вводе)
 * ============================================================ */
var task01Addition = (function () {
  const { parseNumber, ensureFiniteResult } = ExamUtils;

  function add(a, b) {
    const x = parseNumber(a, 'A');
    const y = parseNumber(b, 'B');
    return ensureFiniteResult(x + y, 'Результат сложения слишком велик');
  }

  return { add };
})();

/* ============================================================
 * 2. Вычитание A - B (7 юнит-тестов, alert при некорректном вводе)
 * ============================================================ */
var task02Subtraction = (function () {
  const { parseNumber, ensureFiniteResult } = ExamUtils;

  function subtract(a, b) {
    const x = parseNumber(a, 'A');
    const y = parseNumber(b, 'B');
    return ensureFiniteResult(x - y, 'Результат вычитания слишком велик');
  }

  return { subtract };
})();

/* ============================================================
 * 3. Умножение A * B (7 юнит-тестов, alert при некорректном вводе)
 * ============================================================ */
var task03Multiplication = (function () {
  const { parseNumber, ensureFiniteResult } = ExamUtils;

  function multiply(a, b) {
    const x = parseNumber(a, 'A');
    const y = parseNumber(b, 'B');
    return ensureFiniteResult(x * y, 'Результат умножения слишком велик');
  }

  return { multiply };
})();

/* ============================================================
 * 4. Деление A / B (5 юнит-тестов, alert при делении на 0 и некорректном вводе)
 * ============================================================ */
var task04Division = (function () {
  const { parseNumber, ensureFiniteResult, ValidationError } = ExamUtils;

  function divide(a, b) {
    const x = parseNumber(a, 'A');
    const y = parseNumber(b, 'B');
    if (y === 0) {
      throw new ValidationError('Деление на ноль невозможно');
    }
    return ensureFiniteResult(x / y, 'Результат деления слишком велик');
  }

  return { divide };
})();

/* ============================================================
 * 5. Возведение A в степень N (7 юнит-тестов, обработка некорректных значений)
 * ============================================================ */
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

/* ============================================================
 * 6. Элементарные арифметические вычисления (add/subtract/multiply/divide)
 *    по одному юнит-тесту на каждое действие + обработка ошибок
 * ============================================================ */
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

/* ============================================================
 * 7. Умножение модулей |A| * |B| (6 юнит-тестов, alert при ошибке)
 * ============================================================ */
var task07AbsMultiplication = (function () {
  const { parseNumber, ensureFiniteResult } = ExamUtils;

  function multiplyAbs(a, b) {
    const x = parseNumber(a, 'A');
    const y = parseNumber(b, 'B');
    return ensureFiniteResult(Math.abs(x) * Math.abs(y), 'Результат умножения слишком велик');
  }

  return { multiplyAbs };
})();

/* ============================================================
 * 8. mathTest(a): result = a + sum(index*2, index=1..5) = a + 30
 *    5 юнит-тестов, alert при некорректном вводе
 * ============================================================ */
var task08MathTest1 = (function () {
  const { parseNumber, ensureFiniteResult } = ExamUtils;

  function mathTest(a) {
    let result = parseNumber(a, 'A');
    for (let index = 1; index <= 5; index++) {
      result = result + index * 2;
    }
    return ensureFiniteResult(result, 'Результат слишком велик');
  }

  return { mathTest };
})();

/* ============================================================
 * 9. mathTest(a): b = sum(index*a, index=1..5) = 15*a
 *    5 юнит-тестов, alert при некорректном вводе
 * ============================================================ */
var task09MathTest2 = (function () {
  const { parseNumber, ensureFiniteResult } = ExamUtils;

  function mathTest(a) {
    let b = 0;
    const x = parseNumber(a, 'A');
    for (let index = 1; index <= 5; index++) {
      b = index * x + b;
    }
    return ensureFiniteResult(b, 'Результат слишком велик');
  }

  return { mathTest };
})();

/* ============================================================
 * 10. Последовательное увеличение числа на чётные значения, цикл ровно 5 раз
 *     (прибавляем 2, 4, 6, 8, 10 => a + 30). 5+ юнит-тестов, alert.
 * ============================================================ */
var task10EvenIncrement = (function () {
  const { parseNumber, ensureFiniteResult } = ExamUtils;

  function increaseByEven(a) {
    let result = parseNumber(a, 'A');
    for (let step = 1; step <= 5; step++) {
      result += step * 2;
    }
    return ensureFiniteResult(result, 'Результат слишком велик');
  }

  return { increaseByEven };
})();

/* ============================================================
 * 11. Пароль: STRING, длина не менее 8 (эквивалентное разбиение + граничные значения)
 *     7 юнит-тестов
 * ============================================================ */
var task11PasswordLength = (function () {
  const { ValidationError } = ExamUtils;

  function validatePasswordLength(password) {
    if (typeof password !== 'string') {
      throw new ValidationError('Пароль должен быть строкой');
    }
    if (password.length < 8) {
      throw new ValidationError('Пароль должен содержать не менее 8 символов');
    }
    return true;
  }

  return { validatePasswordLength };
})();

/* ============================================================
 * 12. Пароль: не менее 8 символов, минимум одна заглавная и одна строчная
 *     латинская буква. 7 юнит-тестов
 * ============================================================ */
var task12PasswordCase = (function () {
  const { ValidationError } = ExamUtils;

  function validatePasswordCase(password) {
    if (typeof password !== 'string') {
      throw new ValidationError('Пароль должен быть строкой');
    }
    if (password.length < 8) {
      throw new ValidationError('Пароль должен содержать не менее 8 символов');
    }
    if (!/[A-Z]/.test(password)) {
      throw new ValidationError('Пароль должен содержать хотя бы одну заглавную латинскую букву (A-Z)');
    }
    if (!/[a-z]/.test(password)) {
      throw new ValidationError('Пароль должен содержать хотя бы одну строчную латинскую букву (a-z)');
    }
    return true;
  }

  return { validatePasswordCase };
})();

/* ============================================================
 * 13. Пароль: не менее 9 символов и минимум 2 спецсимвола из ! / ? $ & @ %
 *     7 юнит-тестов, alert при ошибке
 * ============================================================ */
var task13PasswordSpecial = (function () {
  const { ValidationError } = ExamUtils;
  const SPECIAL_RE = /[!/?$&@%]/g;

  function validatePasswordSpecial(password) {
    if (typeof password !== 'string') {
      throw new ValidationError('Пароль должен быть строкой');
    }
    if (password.length < 9) {
      throw new ValidationError('Пароль должен содержать не менее 9 символов');
    }
    const matches = password.match(SPECIAL_RE) || [];
    if (matches.length < 2) {
      throw new ValidationError('Пароль должен содержать как минимум 2 спецсимвола (!, /, ?, $, &, @, %)');
    }
    return true;
  }

  return { validatePasswordSpecial };
})();

/* ============================================================
 * 14. Логин: не более 15 символов, латиница, цифры только в конце
 *     7 юнит-тестов
 * ============================================================ */
var task14Login = (function () {
  const { ValidationError } = ExamUtils;

  function validateLogin(login) {
    if (typeof login !== 'string') {
      throw new ValidationError('Логин должен быть строкой');
    }
    if (login.length === 0) {
      throw new ValidationError('Логин не может быть пустым');
    }
    if (login.length > 15) {
      throw new ValidationError('Логин должен содержать не более 15 символов');
    }
    if (!/^[A-Za-z]+[0-9]*$/.test(login)) {
      throw new ValidationError('Логин должен состоять из латинских букв; цифры допускаются только в конце');
    }
    return true;
  }

  return { validateLogin };
})();

/* ============================================================
 * 15. E-mail: обязателен «@», символы английской раскладки
 *     7 юнит-тестов, alert при ошибке
 * ============================================================ */
var task15Email = (function () {
  const { ValidationError } = ExamUtils;
  const EMAIL_RE = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

  function validateEmail(email) {
    if (typeof email !== 'string') {
      throw new ValidationError('E-mail должен быть строкой');
    }
    if (!email.includes('@')) {
      throw new ValidationError('E-mail должен содержать символ «@»');
    }
    if (!EMAIL_RE.test(email)) {
      throw new ValidationError('E-mail должен состоять из символов английской раскладки и иметь вид name@domain.ru');
    }
    return true;
  }

  return { validateEmail };
})();

/* ============================================================
 * 16. Номер телефона: только цифры, ровно 10 символов (без кода страны)
 *     7 юнит-тестов, alert при ошибке
 * ============================================================ */
var task16Phone = (function () {
  const { ValidationError } = ExamUtils;

  function validatePhone(phone) {
    if (typeof phone !== 'string') {
      throw new ValidationError('Номер телефона должен быть строкой');
    }
    if (!/^\d+$/.test(phone)) {
      throw new ValidationError('Номер телефона должен содержать только цифры');
    }
    if (phone.length !== 10) {
      throw new ValidationError('Номер телефона должен содержать ровно 10 цифр');
    }
    return true;
  }

  return { validatePhone };
})();

/* ============================================================
 * 17. Минимум в массиве из 7 целых чисел. 5 юнит-тестов, alert
 * ============================================================ */
var task17Min7 = (function () {
  const { ValidationError } = ExamUtils;

  function findMin7(array) {
    if (!Array.isArray(array) || array.length !== 7) {
      throw new ValidationError('Необходимо передать массив ровно из 7 элементов');
    }
    array.forEach(function (value, index) {
      if (typeof value !== 'number' || !Number.isInteger(value)) {
        throw new ValidationError(`Элемент №${index + 1} должен быть целым числом`);
      }
    });
    return Math.min.apply(null, array);
  }

  return { findMin7 };
})();

/* ============================================================
 * 18. Максимум в массиве из 8 целых чисел. 5 юнит-тестов, alert
 * ============================================================ */
var task18Max8 = (function () {
  const { ValidationError } = ExamUtils;

  function findMax8(array) {
    if (!Array.isArray(array) || array.length !== 8) {
      throw new ValidationError('Необходимо передать массив ровно из 8 элементов');
    }
    array.forEach(function (value, index) {
      if (typeof value !== 'number' || !Number.isInteger(value)) {
        throw new ValidationError(`Элемент №${index + 1} должен быть целым числом`);
      }
    });
    return Math.max.apply(null, array);
  }

  return { findMax8 };
})();

/* ============================================================
 * 19. Минимум в массиве из 9 элементов (7 тестов; покрывает и вариант с 5 тестами)
 * ============================================================ */
var task19Min9 = (function () {
  const { ValidationError, isFiniteNumber } = ExamUtils;

  function findMin9(array) {
    if (!Array.isArray(array) || array.length !== 9) {
      throw new ValidationError('Необходимо передать массив ровно из 9 элементов');
    }
    array.forEach(function (value, index) {
      if (!isFiniteNumber(value)) {
        throw new ValidationError(`Элемент №${index + 1} должен быть числом`);
      }
    });
    return Math.min.apply(null, array);
  }

  return { findMin9 };
})();

/* ============================================================
 * 20. Максимум в массиве из 9 элементов. 5 юнит-тестов, alert
 * ============================================================ */
var task20Max9 = (function () {
  const { ValidationError, isFiniteNumber } = ExamUtils;

  function findMax9(array) {
    if (!Array.isArray(array) || array.length !== 9) {
      throw new ValidationError('Необходимо передать массив ровно из 9 элементов');
    }
    array.forEach(function (value, index) {
      if (!isFiniteNumber(value)) {
        throw new ValidationError(`Элемент №${index + 1} должен быть числом`);
      }
    });
    return Math.max.apply(null, array);
  }

  return { findMax9 };
})();

/* ============================================================
 * 21. Среднее значение массива из 5 вещественных чисел
 *     7 тестов (покрывает и вариант с 5 тестами), alert
 * ============================================================ */
var task21Average5 = (function () {
  const { ValidationError, isFiniteNumber } = ExamUtils;

  function average5(array) {
    if (!Array.isArray(array) || array.length !== 5) {
      throw new ValidationError('Необходимо передать массив ровно из 5 элементов');
    }
    let sum = 0;
    array.forEach(function (value, index) {
      if (!isFiniteNumber(value)) {
        throw new ValidationError(`Элемент №${index + 1} должен быть числом`);
      }
      sum += value;
    });
    return sum / 5;
  }

  return { average5 };
})();

/* ============================================================
 * 22. Двумерный массив 5x5: сумма модулей отрицательных нечётных элементов
 *     (задания 16 и 28 — дубликаты). 7 тестов, alert
 * ============================================================ */
var task22MatrixSum = (function () {
  const { ValidationError } = ExamUtils;

  function sumNegativeOddAbs(matrix) {
    if (!Array.isArray(matrix) || matrix.length !== 5) {
      throw new ValidationError('Матрица должна состоять из 5 строк');
    }
    let sum = 0;
    matrix.forEach(function (row, rowIndex) {
      if (!Array.isArray(row) || row.length !== 5) {
        throw new ValidationError(`Строка №${rowIndex + 1} должна содержать 5 элементов`);
      }
      row.forEach(function (value, colIndex) {
        if (typeof value !== 'number' || !Number.isInteger(value)) {
          throw new ValidationError(`Элемент [${rowIndex + 1}][${colIndex + 1}] должен быть целым числом`);
        }
        if (value < 0 && Math.abs(value) % 2 === 1) {
          sum += Math.abs(value);
        }
      });
    });
    return sum;
  }

  return { sumNegativeOddAbs };
})();

/* ============================================================
 * 23. Целочисленная квадратная матрица: произведения элементов строк,
 *     которые не содержат отрицательных элементов. 6 тестов, alert
 * ============================================================ */
var task23MatrixRowsProduct = (function () {
  const { ValidationError } = ExamUtils;

  function productsOfNonNegativeRows(matrix) {
    if (!Array.isArray(matrix) || matrix.length === 0) {
      throw new ValidationError('Матрица должна быть непустым двумерным массивом');
    }
    const n = matrix.length;
    const results = [];
    matrix.forEach(function (row, rowIndex) {
      if (!Array.isArray(row) || row.length !== n) {
        throw new ValidationError('Матрица должна быть квадратной (число строк равно числу столбцов)');
      }
      let product = 1;
      let hasNegative = false;
      row.forEach(function (value, colIndex) {
        if (typeof value !== 'number' || !Number.isInteger(value)) {
          throw new ValidationError(`Элемент [${rowIndex + 1}][${colIndex + 1}] должен быть целым числом`);
        }
        if (value < 0) {
          hasNegative = true;
        }
        product *= value;
      });
      if (!hasNegative) {
        results.push(product);
      }
    });
    return results;
  }

  return { productsOfNonNegativeRows };
})();

/* ============================================================
 * 24. Матрица: вывести все чётные строки (по номеру), у которых
 *     первый элемент больше последнего. 6 тестов, alert
 * ============================================================ */
var task24EvenRows = (function () {
  const { ValidationError, isFiniteNumber } = ExamUtils;

  function evenRowsFirstGreaterLast(matrix) {
    if (!Array.isArray(matrix) || matrix.length === 0) {
      throw new ValidationError('Матрица должна быть непустым двумерным массивом');
    }
    const columns = Array.isArray(matrix[0]) ? matrix[0].length : -1;
    if (columns < 2) {
      throw new ValidationError('Матрица должна содержать не менее 2 столбцов');
    }
    const result = [];
    matrix.forEach(function (row, rowIndex) {
      if (!Array.isArray(row) || row.length !== columns) {
        throw new ValidationError('Матрица должна быть прямоугольной');
      }
      row.forEach(function (value, colIndex) {
        if (!isFiniteNumber(value)) {
          throw new ValidationError(`Элемент [${rowIndex + 1}][${colIndex + 1}] должен быть числом`);
        }
      });
      // Номера строк по условию начинаются с 1; чётные номера — это rowIndex 1, 3, 5...
      if ((rowIndex + 1) % 2 === 0 && row[0] > row[row.length - 1]) {
        result.push(row.slice());
      }
    });
    return result;
  }

  return { evenRowsFirstGreaterLast };
})();

/* ============================================================
 * 25. Похожие строки матрицы m x n (совпадают множества чисел в строках).
 *     Возвращает пары номеров строк (1-based). 6 тестов, alert
 * ============================================================ */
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

/* ============================================================
 * 26. Индекс второго отрицательного значения в массиве из 9 элементов
 *     (индексация с 0). 5 тестов, alert
 * ============================================================ */
var task26SecondNegativeIndex = (function () {
  const { ValidationError, isFiniteNumber } = ExamUtils;

  function findSecondNegativeIndex(array) {
    if (!Array.isArray(array) || array.length !== 9) {
      throw new ValidationError('Необходимо передать массив ровно из 9 элементов');
    }
    array.forEach(function (value, index) {
      if (!isFiniteNumber(value)) {
        throw new ValidationError(`Элемент №${index + 1} должен быть числом`);
      }
    });
    let negativeCount = 0;
    for (let i = 0; i < array.length; i++) {
      if (array[i] < 0) {
        negativeCount++;
        if (negativeCount === 2) {
          return i;
        }
      }
    }
    throw new ValidationError('В массиве должно быть не менее двух отрицательных значений');
  }

  return { findSecondNegativeIndex };
})();

/* ============================================================
 * 27. Возведение в степень каждого элемента массива из 5 чисел
 *     (по умолчанию — квадрат). 5 тестов, alert
 * ============================================================ */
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
    task01Addition: task01Addition,
    task02Subtraction: task02Subtraction,
    task03Multiplication: task03Multiplication,
    task04Division: task04Division,
    task05Power: task05Power,
    task06Calculator: task06Calculator,
    task07AbsMultiplication: task07AbsMultiplication,
    task08MathTest1: task08MathTest1,
    task09MathTest2: task09MathTest2,
    task10EvenIncrement: task10EvenIncrement,
    task11PasswordLength: task11PasswordLength,
    task12PasswordCase: task12PasswordCase,
    task13PasswordSpecial: task13PasswordSpecial,
    task14Login: task14Login,
    task15Email: task15Email,
    task16Phone: task16Phone,
    task17Min7: task17Min7,
    task18Max8: task18Max8,
    task19Min9: task19Min9,
    task20Max9: task20Max9,
    task21Average5: task21Average5,
    task22MatrixSum: task22MatrixSum,
    task23MatrixRowsProduct: task23MatrixRowsProduct,
    task24EvenRows: task24EvenRows,
    task25SimilarRows: task25SimilarRows,
    task26SecondNegativeIndex: task26SecondNegativeIndex,
    task27PowerArray: task27PowerArray
  };
}
