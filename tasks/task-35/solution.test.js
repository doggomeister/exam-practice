const { expect } = require('chai');
const { ExamUtils, task10EvenIncrement } = require('./solution');

function captureAlert(fn) {
  const calls = [];
  const result = ExamUtils.handleWithAlert(fn, (message) => calls.push(message));
  return { result, calls };
}

describe('Задание 35. Увеличение числа на чётные значения 5 раз (6 тестов)', () => {
  it('1) 0 + 2 + 4 + 6 + 8 + 10 = 30', () => {
    expect(task10EvenIncrement.increaseByEven(0)).to.equal(30);
  });

  it('2) 5 + 30 = 35', () => {
    expect(task10EvenIncrement.increaseByEven(5)).to.equal(35);
  });

  it('3) отрицательное число: -10 + 30 = 20', () => {
    expect(task10EvenIncrement.increaseByEven(-10)).to.equal(20);
  });

  it('4) дробное число: 1.5 + 30 = 31.5', () => {
    expect(task10EvenIncrement.increaseByEven(1.5)).to.equal(31.5);
  });

  it('5) некорректное значение "abc" вызывает ошибку', () => {
    expect(() => task10EvenIncrement.increaseByEven('abc')).to.throw(ExamUtils.ValidationError, /корректным числом/);
  });

  it('6) alert-предупреждение при некорректном вводе', () => {
    const { result, calls } = captureAlert(() => task10EvenIncrement.increaseByEven(undefined));
    expect(result.ok).to.equal(false);
    expect(calls).to.have.length(1);
    expect(calls[0]).to.include('корректным числом');
  });
});
