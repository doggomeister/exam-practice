const { expect } = require('chai');
const { ExamUtils, task08MathTest1 } = require('./solution');

function captureAlert(fn) {
  const calls = [];
  const result = ExamUtils.handleWithAlert(fn, (message) => calls.push(message));
  return { result, calls };
}

describe('Задание 32. mathTest(a) = a + 30 (5 тестов)', () => {
  it('1) a = 0: результат 30', () => {
    expect(task08MathTest1.mathTest(0)).to.equal(30);
  });

  it('2) a = 10: результат 40', () => {
    expect(task08MathTest1.mathTest(10)).to.equal(40);
  });

  it('3) дробное отрицательное a = -1.5: результат 28.5', () => {
    expect(task08MathTest1.mathTest(-1.5)).to.equal(28.5);
  });

  it('4) некорректное a: строка "abc" вызывает ошибку', () => {
    expect(() => task08MathTest1.mathTest('abc')).to.throw(ExamUtils.ValidationError, /корректным числом/);
  });

  it('5) alert-предупреждение при некорректном вводе', () => {
    const { result, calls } = captureAlert(() => task08MathTest1.mathTest(''));
    expect(result.ok).to.equal(false);
    expect(calls).to.have.length(1);
    expect(calls[0]).to.include('корректным числом');
  });
});
