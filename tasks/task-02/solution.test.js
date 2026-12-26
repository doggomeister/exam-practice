const { expect } = require('chai');
const { ExamUtils, task02Subtraction } = require('./solution');

function captureAlert(fn) {
  const calls = [];
  const result = ExamUtils.handleWithAlert(fn, (message) => calls.push(message));
  return { result, calls };
}

describe('Задание 2. Вычитание A - B (7 тестов)', () => {
  it('1) положительные целые: 10 - 4 = 6', () => {
    expect(task02Subtraction.subtract(10, 4)).to.equal(6);
  });

  it('2) результат отрицательный: 3 - 7 = -4', () => {
    expect(task02Subtraction.subtract(3, 7)).to.equal(-4);
  });

  it('3) дробные числа: 5.5 - 2.2 = 3.3', () => {
    expect(task02Subtraction.subtract(5.5, 2.2)).to.be.closeTo(3.3, 1e-10);
  });

  it('4) вычитание нуля: 7 - 0 = 7', () => {
    expect(task02Subtraction.subtract(7, 0)).to.equal(7);
  });

  it('5) некорректное A: строка "abc" вызывает ошибку', () => {
    expect(() => task02Subtraction.subtract('abc', 2)).to.throw(ExamUtils.ValidationError, /корректным числом/);
  });

  it('6) некорректное B: undefined вызывает ошибку', () => {
    expect(() => task02Subtraction.subtract(2, undefined)).to.throw(ExamUtils.ValidationError, /корректным числом/);
  });

  it('7) alert-предупреждение при некорректном вводе', () => {
    const { result, calls } = captureAlert(() => task02Subtraction.subtract(10, 'xyz'));
    expect(result.ok).to.equal(false);
    expect(calls).to.have.length(1);
    expect(calls[0]).to.include('корректным числом');
  });
});
