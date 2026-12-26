// Задание 22: матрица — вывести чётные строки, у которых первый элемент больше последнего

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
  throw new ValidationError(`Элемент «${name}» должен быть корректным числом`);
}

// Проверяет, что matrix — непустая прямоугольная матрица чисел минимум из 2 столбцов
function validateMatrix(matrix) {
  if (!Array.isArray(matrix) || matrix.length === 0) {
    throw new ValidationError('Матрица должна быть непустым двумерным массивом');
  }

  const columns = Array.isArray(matrix[0]) ? matrix[0].length : -1;
  if (columns < 2) {
    throw new ValidationError('Матрица должна содержать не менее 2 столбцов');
  }

  matrix.forEach(function (row, rowIndex) {
    if (!Array.isArray(row) || row.length !== columns) {
      throw new ValidationError('Матрица должна быть прямоугольной');
    }
    row.forEach(function (value, colIndex) {
      if (typeof value !== 'number' || !Number.isFinite(value)) {
        throw new ValidationError(
          `Элемент [${rowIndex + 1}][${colIndex + 1}] должен быть числом`
        );
      }
    });
  });

  return columns;
}

// Основная функция: возвращает массив подходящих строк
function evenRowsFirstGreaterLast(matrix) {
  validateMatrix(matrix);

  const result = [];
  matrix.forEach(function (row, rowIndex) {
    // Номера строк в условии начинаются с 1; чётные — это rowIndex 1, 3, 5...
    if ((rowIndex + 1) % 2 === 0 && row[0] > row[row.length - 1]) {
      result.push(row.slice());
    }
  });
  return result;
}

// Разбирает текст из textarea в матрицу чисел (строки — построчно, числа через пробел)
function parseMatrix(text) {
  if (typeof text !== 'string' || text.trim() === '') {
    throw new ValidationError('Введите матрицу: хотя бы одну строку с числами');
  }

  const lines = text
    .trim()
    .split(/\r?\n/)
    .map(function (line) { return line.trim(); })
    .filter(function (line) { return line !== ''; });

  return lines.map(function (line, rowIndex) {
    const parts = line.split(/[\s,;]+/).filter(Boolean);
    return parts.map(function (part, colIndex) {
      return parseNumber(part, `[${rowIndex + 1}][${colIndex + 1}]`);
    });
  });
}

// Обёртка: ловит ошибку и показывает alert (в браузере) или вызывает переданную функцию
function evenRowsFirstGreaterLastWithAlert(matrix, notify) {
  try {
    return evenRowsFirstGreaterLast(matrix);
  } catch (error) {
    const show = notify || (typeof alert === 'function' ? alert : console.warn);
    show(error.message);
    return null;
  }
}

// Чтобы файл можно было подключить в Node.js через require
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    evenRowsFirstGreaterLast,
    evenRowsFirstGreaterLastWithAlert,
    parseMatrix,
    validateMatrix,
    parseNumber,
    ValidationError
  };
}
