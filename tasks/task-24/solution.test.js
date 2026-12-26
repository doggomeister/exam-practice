const { expect } = require('chai');
const { ExamUtils, task19Min9 } = require('./solution');

function captureAlert(fn) {
  const calls = [];
  const result = ExamUtils.handleWithAlert(fn, (message) => calls.push(message));
  return { result, calls };
}

describe('Задание 24. Минимум в массиве из 9 элементов (7 тестов)', () => {
  it('1) [5, 3, 9, 1, 7, 2, 8, 4, 6] -> 1', () => {
    expect(task19Min9.findMin9([5, 3, 9, 1, 7, 2, 8, 4, 6])).to.equal(1);
  });

  it('2) отрицательные [-5, -20, -9, -1, -7, -3, -4, -6, -2] -> -20', () => {
    expect(task19Min9.findMin9([-5, -20, -9, -1, -7, -3, -4, -6, -2])).to.equal(-20);
  });

  it('3) дубликаты [4, 4, 4, 4, 4, 4, 4, 4, 4] -> 4', () => {
    expect(task19Min9.findMin9([4, 4, 4, 4, 4, 4, 4, 4, 4])).to.equal(4);
  });

  it('4) дробные значения [1.5, 0.2, 3, 4, 5, 6, 7, 8, 0.1] -> 0.1', () => {
    expect(task19Min9.findMin9([1.5, 0.2, 3, 4, 5, 6, 7, 8, 0.1])).to.equal(0.1);
  });

  it('5) массив не из 9 элементов: ошибка', () => {
    expect(() => task19Min9.findMin9([1, 2, 3, 4, 5, 6, 7, 8]))
      .to.throw(ExamUtils.ValidationError, /ровно из 9/);
  });

  it('6) нечисловой элемент: ошибка', () => {
    expect(() => task19Min9.findMin9([1, 2, 3, 4, 5, 6, 7, 8, '9']))
      .to.throw(ExamUtils.ValidationError, /должен быть числом/);
  });

  it('7) alert-предупреждение при неверной длине', () => {
    const { result, calls } = captureAlert(() => task19Min9.findMin9([1, 2, 3]));
    expect(result.ok).to.equal(false);
    expect(calls).to.have.length(1);
    expect(calls[0]).to.include('ровно из 9');
  });
});
