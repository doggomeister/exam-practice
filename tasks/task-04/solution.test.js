const { expect } = require('chai');
const { ExamUtils, task04Division } = require('./solution');

function captureAlert(fn) {
  const calls = [];
  const result = ExamUtils.handleWithAlert(fn, (message) => calls.push(message));
  return { result, calls };
}

describe('Задание 4. Деление A / B (5 тестов)', () => {
  it('1) целочисленное деление: 10 / 2 = 5', () => {
    expect(task04Division.divide(10, 2)).to.equal(5);
  });

  it('2) вещественный результат: 7 / 2 = 3.5', () => {
    expect(task04Division.divide(7, 2)).to.equal(3.5);
  });

  it('3) отрицательное значение: -9 / 3 = -3', () => {
    expect(task04Division.divide(-9, 3)).to.equal(-3);
  });

  it('4) деление на ноль: ошибка и alert-предупреждение', () => {
    expect(() => task04Division.divide(5, 0)).to.throw(ExamUtils.ValidationError, /Деление на ноль/);
    const { result, calls } = captureAlert(() => task04Division.divide(5, 0));
    expect(result.ok).to.equal(false);
    expect(calls[0]).to.include('Деление на ноль');
  });

  it('5) некорректный ввод: строка "abc" вызывает ошибку', () => {
    expect(() => task04Division.divide('abc', 2)).to.throw(ExamUtils.ValidationError, /корректным числом/);
  });
});
