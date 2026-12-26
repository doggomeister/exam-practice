const { expect } = require('chai');
const { ExamUtils, task21Average5 } = require('./solution');

function captureAlert(fn) {
  const calls = [];
  const result = ExamUtils.handleWithAlert(fn, (message) => calls.push(message));
  return { result, calls };
}

describe('Задание 15. Среднее значение массива из 5 вещественных чисел (5 тестов)', () => {
  it('1) [1, 2, 3, 4, 5] -> 3', () => {
    expect(task21Average5.average5([1, 2, 3, 4, 5])).to.equal(3);
  });

  it('2) [1.5, 2.5, 3.5, 4.5, 5.5] -> 3.5', () => {
    expect(task21Average5.average5([1.5, 2.5, 3.5, 4.5, 5.5])).to.equal(3.5);
  });

  it('3) отрицательные [-1, -2, -3, -4, -5] -> -3', () => {
    expect(task21Average5.average5([-1, -2, -3, -4, -5])).to.equal(-3);
  });

  it('4) массив не из 5 элементов: ошибка', () => {
    expect(() => task21Average5.average5([1, 2, 3, 4]))
      .to.throw(ExamUtils.ValidationError, /ровно из 5/);
  });

  it('5) alert-предупреждение при неверной длине массива', () => {
    const { result, calls } = captureAlert(() => task21Average5.average5([1, 2, 3]));
    expect(result.ok).to.equal(false);
    expect(calls).to.have.length(1);
    expect(calls[0]).to.include('ровно из 5');
  });
});
