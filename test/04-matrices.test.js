const { expect } = require('chai');
const {
  ExamUtils,
  task22MatrixSum,
  task23MatrixRowsProduct,
  task24EvenRows,
  task25SimilarRows
} = require('../src/solutions');

function captureAlert(fn) {
  const calls = [];
  const result = ExamUtils.handleWithAlert(fn, (message) => calls.push(message));
  return { result, calls };
}

describe('Задание 22. 5x5: сумма модулей отрицательных нечётных элементов (7 тестов)', () => {
  const matrix = [
    [1, -3, 2, 4, -7],
    [-2, -4, 6, 8, 10],
    [-1, 0, -9, 3, 5],
    [2, 4, 6, 8, 10],
    [-5, -11, 2, -13, 14]
  ];

  it('1) смешанная матрица: |-3|+|-7|+|-1|+|-9|+|-5|+|-11|+|-13| = 49', () => {
    expect(task22MatrixSum.sumNegativeOddAbs(matrix)).to.equal(49);
  });

  it('2) нет отрицательных элементов: сумма 0', () => {
    const positive = Array.from({ length: 5 }, () => [1, 2, 3, 4, 5]);
    expect(task22MatrixSum.sumNegativeOddAbs(positive)).to.equal(0);
  });

  it('3) только отрицательные чётные элементы: сумма 0', () => {
    const evenNegatives = Array.from({ length: 5 }, () => [-2, -4, -6, -8, -10]);
    expect(task22MatrixSum.sumNegativeOddAbs(evenNegatives)).to.equal(0);
  });

  it('4) только положительные нечётные элементы: сумма 0', () => {
    const oddPositives = Array.from({ length: 5 }, () => [1, 3, 5, 7, 9]);
    expect(task22MatrixSum.sumNegativeOddAbs(oddPositives)).to.equal(0);
  });

  it('5) матрица не 5x5: ошибка', () => {
    expect(() => task22MatrixSum.sumNegativeOddAbs([[1, 2], [3, 4]]))
      .to.throw(ExamUtils.ValidationError, /5 строк/);
    expect(() => task22MatrixSum.sumNegativeOddAbs([[1, 2], [3, 4], [5, 6], [7, 8], [9, 10]]))
      .to.throw(ExamUtils.ValidationError, /5 элементов/);
  });

  it('6) нецелый элемент: ошибка', () => {
    const bad = Array.from({ length: 5 }, () => [1, 2, 3, 4, 5]);
    bad[2][3] = 2.5;
    expect(() => task22MatrixSum.sumNegativeOddAbs(bad))
      .to.throw(ExamUtils.ValidationError, /целым числом/);
  });

  it('7) alert-предупреждение при матрице неверного размера', () => {
    const { result, calls } = captureAlert(() => task22MatrixSum.sumNegativeOddAbs([[1, 2], [3, 4]]));
    expect(result.ok).to.equal(false);
    expect(calls).to.have.length(1);
    expect(calls[0]).to.include('5 строк');
  });
});

describe('Задание 23. Квадратная матрица: произведения строк без отрицательных элементов (6 тестов)', () => {
  it('1) [[1,2,3],[4,-5,6],[7,8,9]] -> [6, 504]', () => {
    expect(task23MatrixRowsProduct.productsOfNonNegativeRows([[1, 2, 3], [4, -5, 6], [7, 8, 9]]))
      .to.deep.equal([6, 504]);
  });

  it('2) во всех строках есть отрицательные элементы -> []', () => {
    expect(task23MatrixRowsProduct.productsOfNonNegativeRows([[-1, 2], [3, -4]]))
      .to.deep.equal([]);
  });

  it('3) строка с нулём без отрицательных элементов: произведение 0', () => {
    expect(task23MatrixRowsProduct.productsOfNonNegativeRows([[0, 5], [1, 2]]))
      .to.deep.equal([0, 2]);
  });

  it('4) матрица 1x1: произведение равно элементу', () => {
    expect(task23MatrixRowsProduct.productsOfNonNegativeRows([[5]])).to.deep.equal([5]);
  });

  it('5) неквадратная матрица: ошибка', () => {
    expect(() => task23MatrixRowsProduct.productsOfNonNegativeRows([[1, 2], [3, 4, 5]]))
      .to.throw(ExamUtils.ValidationError, /квадратной/);
  });

  it('6) нецелый элемент и alert-предупреждение', () => {
    expect(() => task23MatrixRowsProduct.productsOfNonNegativeRows([[1, 2.5], [3, 4]]))
      .to.throw(ExamUtils.ValidationError, /целым числом/);
    const { result, calls } = captureAlert(() => task23MatrixRowsProduct.productsOfNonNegativeRows([]));
    expect(result.ok).to.equal(false);
    expect(calls).to.have.length(1);
    expect(calls[0]).to.include('непустым');
  });
});

describe('Задание 24. Чётные строки, где первый элемент больше последнего (6 тестов)', () => {
  it('1) выводятся только подходящие чётные строки 2 и 4', () => {
    const matrix = [
      [9, 0, 1],
      [5, 1, 2],
      [7, 0, 8],
      [3, 2, 1]
    ];
    expect(task24EvenRows.evenRowsFirstGreaterLast(matrix)).to.deep.equal([
      [5, 1, 2],
      [3, 2, 1]
    ]);
  });

  it('2) первый равен последнему или меньше последнего: пустой результат', () => {
    const matrix = [
      [9, 0, 9],
      [3, 1, 3],
      [1, 0, 1],
      [1, 2, 5]
    ];
    expect(task24EvenRows.evenRowsFirstGreaterLast(matrix)).to.deep.equal([]);
  });

  it('3) в матрице только одна строка: пустой результат', () => {
    expect(task24EvenRows.evenRowsFirstGreaterLast([[5, 1]])).to.deep.equal([]);
  });

  it('4) нечётные строки удовлетворяют условию, но не выводятся', () => {
    const matrix = [
      [5, 1, 2],
      [1, 2, 3],
      [9, 0, 1]
    ];
    // строки 1 и 3 нечётные; строка 4 отсутствует
    expect(task24EvenRows.evenRowsFirstGreaterLast(matrix)).to.deep.equal([]);
  });

  it('5) некорректная матрица: ошибка', () => {
    expect(() => task24EvenRows.evenRowsFirstGreaterLast([[1, 2], [3]]))
      .to.throw(ExamUtils.ValidationError, /прямоугольной/);
    expect(() => task24EvenRows.evenRowsFirstGreaterLast([[1], [2]]))
      .to.throw(ExamUtils.ValidationError, /не менее 2 столбцов/);
  });

  it('6) alert-предупреждение при пустой матрице', () => {
    const { result, calls } = captureAlert(() => task24EvenRows.evenRowsFirstGreaterLast([]));
    expect(result.ok).to.equal(false);
    expect(calls).to.have.length(1);
    expect(calls[0]).to.include('непустым');
  });
});

describe('Задание 25. Похожие строки матрицы m x n (6 тестов)', () => {
  it('1) [[1,2,3],[4,5,6],[3,2,1]] -> пара строк [1, 3]', () => {
    expect(task25SimilarRows.findSimilarRowPairs([[1, 2, 3], [4, 5, 6], [3, 2, 1]]))
      .to.deep.equal([[1, 3]]);
  });

  it('2) похожих строк нет -> []', () => {
    expect(task25SimilarRows.findSimilarRowPairs([[1, 2, 3], [4, 5, 6]])).to.deep.equal([]);
  });

  it('3) дубликаты внутри строки не мешают: [[1,1,2],[2,1,1]] -> [[1,2]]', () => {
    expect(task25SimilarRows.findSimilarRowPairs([[1, 1, 2], [2, 1, 1], [3, 4, 5]]))
      .to.deep.equal([[1, 2]]);
  });

  it('4) две пары похожих строк -> [[1,2],[3,4]]', () => {
    expect(task25SimilarRows.findSimilarRowPairs([[1, 2], [2, 1], [3, 4], [4, 3]]))
      .to.deep.equal([[1, 2], [3, 4]]);
  });

  it('5) менее двух строк или некорректная матрица: ошибка', () => {
    expect(() => task25SimilarRows.findSimilarRowPairs([[1, 2]]))
      .to.throw(ExamUtils.ValidationError, /минимум 2 строки/);
    expect(() => task25SimilarRows.findSimilarRowPairs([[1, 2], [3, 4, 5]]))
      .to.throw(ExamUtils.ValidationError, /прямоугольной/);
  });

  it('6) нечисловой элемент и alert-предупреждение', () => {
    expect(() => task25SimilarRows.findSimilarRowPairs([[1, '2'], [2, 1]]))
      .to.throw(ExamUtils.ValidationError, /должен быть числом/);
    const { result, calls } = captureAlert(() => task25SimilarRows.findSimilarRowPairs([]));
    expect(result.ok).to.equal(false);
    expect(calls).to.have.length(1);
    expect(calls[0]).to.include('минимум 2 строки');
  });
});
