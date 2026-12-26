const { expect } = require('chai');
const { ExamUtils, task22MatrixSum } = require('./solution');

function captureAlert(fn) {
  const calls = [];
  const result = ExamUtils.handleWithAlert(fn, (message) => calls.push(message));
  return { result, calls };
}

describe('Задание 28. 5x5: сумма модулей отрицательных нечётных элементов (7 тестов)', () => {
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
