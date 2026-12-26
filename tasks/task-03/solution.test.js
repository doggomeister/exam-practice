const { expect } = require('chai');
const { ExamUtils, task03Multiplication } = require('./solution');

function captureAlert(fn) {
  const calls = [];
  const result = ExamUtils.handleWithAlert(fn, (message) => calls.push(message));
  return { result, calls };
}

describe('Задание 3. Умножение A * B (7 тестов)', () => {
  it('1) положительные целые: 6 * 7 = 42', () => {
    expect(task03Multiplication.multiply(6, 7)).to.equal(42);
  });

  it('2) отрицательное на положительное: -4 * 5 = -20', () => {
    expect(task03Multiplication.multiply(-4, 5)).to.equal(-20);
  });

  it('3) два отрицательных: -3 * -6 = 18', () => {
    expect(task03Multiplication.multiply(-3, -6)).to.equal(18);
  });

  it('4) дробное число: 1.5 * 2 = 3', () => {
    expect(task03Multiplication.multiply(1.5, 2)).to.equal(3);
  });

  it('5) умножение на ноль: 0 * 100 = 0', () => {
    expect(task03Multiplication.multiply(0, 100)).to.equal(0);
  });

  it('6) некорректное A: строка "x" вызывает ошибку', () => {
    expect(() => task03Multiplication.multiply('x', 5)).to.throw(ExamUtils.ValidationError, /корректным числом/);
  });

  it('7) alert-предупреждение при некорректном вводе', () => {
    const { result, calls } = captureAlert(() => task03Multiplication.multiply(5, NaN));
    expect(result.ok).to.equal(false);
    expect(calls).to.have.length(1);
    expect(calls[0]).to.include('корректным числом');
  });
});
