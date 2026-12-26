const { expect } = require('chai');
const { ExamUtils, task26SecondNegativeIndex } = require('./solution');

function captureAlert(fn) {
  const calls = [];
  const result = ExamUtils.handleWithAlert(fn, (message) => calls.push(message));
  return { result, calls };
}

describe('Задание 20. Индекс второго отрицательного значения в массиве из 9 элементов (5 тестов)', () => {
  it('1) [1, -2, 3, -4, 5, -6, 7, 8, 9] -> индекс 3', () => {
    expect(task26SecondNegativeIndex.findSecondNegativeIndex([1, -2, 3, -4, 5, -6, 7, 8, 9])).to.equal(3);
  });

  it('2) [-1, -2, -3, 1, 2, 3, 4, 5, 6] -> индекс 1', () => {
    expect(task26SecondNegativeIndex.findSecondNegativeIndex([-1, -2, -3, 1, 2, 3, 4, 5, 6])).to.equal(1);
  });

  it('3) только одно отрицательное значение: ошибка', () => {
    expect(() => task26SecondNegativeIndex.findSecondNegativeIndex([1, -2, 3, 4, 5, 6, 7, 8, 9]))
      .to.throw(ExamUtils.ValidationError, /не менее двух/);
  });

  it('4) массив не из 9 элементов: ошибка', () => {
    expect(() => task26SecondNegativeIndex.findSecondNegativeIndex([1, -2, -3]))
      .to.throw(ExamUtils.ValidationError, /ровно из 9/);
  });

  it('5) нечисловой элемент и alert-предупреждение', () => {
    expect(() => task26SecondNegativeIndex.findSecondNegativeIndex([1, -2, 'x', 4, 5, 6, 7, 8, 9]))
      .to.throw(ExamUtils.ValidationError, /должен быть числом/);
    const { result, calls } = captureAlert(() => task26SecondNegativeIndex.findSecondNegativeIndex([1, 2, 3]));
    expect(result.ok).to.equal(false);
    expect(calls).to.have.length(1);
    expect(calls[0]).to.include('ровно из 9');
  });
});
