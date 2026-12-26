const { expect } = require('chai');
const { ExamUtils, task17Min7 } = require('./solution');

function captureAlert(fn) {
  const calls = [];
  const result = ExamUtils.handleWithAlert(fn, (message) => calls.push(message));
  return { result, calls };
}

describe('Задание 12. Минимум в массиве из 7 целых чисел (5 тестов)', () => {
  it('1) [5, 3, 9, 1, 7, 2, 8] -> 1', () => {
    expect(task17Min7.findMin7([5, 3, 9, 1, 7, 2, 8])).to.equal(1);
  });

  it('2) все отрицательные [-5, -2, -9, -1, -7, -3, -4] -> -9', () => {
    expect(task17Min7.findMin7([-5, -2, -9, -1, -7, -3, -4])).to.equal(-9);
  });

  it('3) дубликаты и ноль [0, 4, 4, -1, 2, 3, 6] -> -1', () => {
    expect(task17Min7.findMin7([0, 4, 4, -1, 2, 3, 6])).to.equal(-1);
  });

  it('4) массив не из 7 элементов [1, 2, 3]: ошибка', () => {
    expect(() => task17Min7.findMin7([1, 2, 3]))
      .to.throw(ExamUtils.ValidationError, /ровно из 7/);
  });

  it('5) нецелый элемент: ошибка и alert-предупреждение', () => {
    expect(() => task17Min7.findMin7([1, 2, 3, 4, 5, 6, '7']))
      .to.throw(ExamUtils.ValidationError, /целым числом/);
    const { result, calls } = captureAlert(() => task17Min7.findMin7([1, 2, 3]));
    expect(result.ok).to.equal(false);
    expect(calls).to.have.length(1);
    expect(calls[0]).to.include('ровно из 7');
  });
});
