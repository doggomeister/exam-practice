const { expect } = require('chai');
const { ExamUtils, task23MatrixRowsProduct } = require('./solution');

function captureAlert(fn) {
  const calls = [];
  const result = ExamUtils.handleWithAlert(fn, (message) => calls.push(message));
  return { result, calls };
}

describe('Задание 18. Квадратная матрица: произведения строк без отрицательных элементов (6 тестов)', () => {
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
