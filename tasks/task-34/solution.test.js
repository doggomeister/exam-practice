const { expect } = require('chai');
const { ExamUtils, task09MathTest2 } = require('./solution');

function captureAlert(fn) {
  const calls = [];
  const result = ExamUtils.handleWithAlert(fn, (message) => calls.push(message));
  return { result, calls };
}

describe('Задание 34. mathTest(a) = 15 * a (5 тестов)', () => {
  it('1) a = 2: результат 30', () => {
    expect(task09MathTest2.mathTest(2)).to.equal(30);
  });

  it('2) a = 0: результат 0', () => {
    expect(task09MathTest2.mathTest(0)).to.equal(0);
  });

  it('3) a = -3: результат -45', () => {
    expect(task09MathTest2.mathTest(-3)).to.equal(-45);
  });

  it('4) дробное a = 0.5: результат 7.5', () => {
    expect(task09MathTest2.mathTest(0.5)).to.equal(7.5);
  });

  it('5) некорректный ввод и alert-предупреждение', () => {
    expect(() => task09MathTest2.mathTest('abc')).to.throw(ExamUtils.ValidationError, /корректным числом/);
    const { result, calls } = captureAlert(() => task09MathTest2.mathTest(null));
    expect(result.ok).to.equal(false);
    expect(calls).to.have.length(1);
    expect(calls[0]).to.include('корректным числом');
  });
});
