const { expect } = require('chai');
const { ExamUtils, task20Max9 } = require('./solution');

function captureAlert(fn) {
  const calls = [];
  const result = ExamUtils.handleWithAlert(fn, (message) => calls.push(message));
  return { result, calls };
}

describe('Задание 25. Максимум в массиве из 9 элементов (5 тестов)', () => {
  it('1) [5, 3, 9, 1, 7, 2, 8, 4, 6] -> 9', () => {
    expect(task20Max9.findMax9([5, 3, 9, 1, 7, 2, 8, 4, 6])).to.equal(9);
  });

  it('2) все отрицательные [-5, -2, -9, -1, -7, -3, -4, -6, -8] -> -1', () => {
    expect(task20Max9.findMax9([-5, -2, -9, -1, -7, -3, -4, -6, -8])).to.equal(-1);
  });

  it('3) дубликаты [0, 10, 4, 10, 2, 3, 6, 10, 1] -> 10', () => {
    expect(task20Max9.findMax9([0, 10, 4, 10, 2, 3, 6, 10, 1])).to.equal(10);
  });

  it('4) массив не из 9 элементов: ошибка', () => {
    expect(() => task20Max9.findMax9([1, 2, 3]))
      .to.throw(ExamUtils.ValidationError, /ровно из 9/);
  });

  it('5) нечисловой элемент и alert-предупреждение', () => {
    expect(() => task20Max9.findMax9([1, 2, 3, 4, 5, 6, 7, 8, null]))
      .to.throw(ExamUtils.ValidationError, /должен быть числом/);
    const { result, calls } = captureAlert(() => task20Max9.findMax9([1, 2, 3]));
    expect(result.ok).to.equal(false);
    expect(calls).to.have.length(1);
    expect(calls[0]).to.include('ровно из 9');
  });
});
