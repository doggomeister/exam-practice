const { expect } = require('chai');
const { ExamUtils, task18Max8 } = require('./solution');

function captureAlert(fn) {
  const calls = [];
  const result = ExamUtils.handleWithAlert(fn, (message) => calls.push(message));
  return { result, calls };
}

describe('Задание 13. Максимум в массиве из 8 целых чисел (5 тестов)', () => {
  it('1) [5, 3, 9, 1, 7, 2, 8, 4] -> 9', () => {
    expect(task18Max8.findMax8([5, 3, 9, 1, 7, 2, 8, 4])).to.equal(9);
  });

  it('2) все отрицательные [-5, -2, -9, -1, -7, -3, -4, -6] -> -1', () => {
    expect(task18Max8.findMax8([-5, -2, -9, -1, -7, -3, -4, -6])).to.equal(-1);
  });

  it('3) дубликаты и ноль [0, 4, 4, 10, 2, 3, 6, 10] -> 10', () => {
    expect(task18Max8.findMax8([0, 4, 4, 10, 2, 3, 6, 10])).to.equal(10);
  });

  it('4) массив не из 8 элементов [1, 2, 3]: ошибка', () => {
    expect(() => task18Max8.findMax8([1, 2, 3]))
      .to.throw(ExamUtils.ValidationError, /ровно из 8/);
  });

  it('5) нецелый/строковый элемент: ошибка и alert-предупреждение', () => {
    expect(() => task18Max8.findMax8([1, 2, 3, 4, 5, 6, 7, 8.5]))
      .to.throw(ExamUtils.ValidationError, /целым числом/);
    const { result, calls } = captureAlert(() => task18Max8.findMax8([1, 2, 3]));
    expect(result.ok).to.equal(false);
    expect(calls).to.have.length(1);
    expect(calls[0]).to.include('ровно из 8');
  });
});
