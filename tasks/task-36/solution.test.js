const { expect } = require('chai');
const { ExamUtils, task07AbsMultiplication } = require('./solution');

function captureAlert(fn) {
  const calls = [];
  const result = ExamUtils.handleWithAlert(fn, (message) => calls.push(message));
  return { result, calls };
}

describe('Задание 36. Умножение модулей |A| * |B| (6 тестов)', () => {
  it('1) оба положительные: |2| * |3| = 6', () => {
    expect(task07AbsMultiplication.multiplyAbs(2, 3)).to.equal(6);
  });

  it('2) оба отрицательные: |-2| * |-3| = 6', () => {
    expect(task07AbsMultiplication.multiplyAbs(-2, -3)).to.equal(6);
  });

  it('3) разные знаки: |-4| * |5| = 20', () => {
    expect(task07AbsMultiplication.multiplyAbs(-4, 5)).to.equal(20);
  });

  it('4) умножение на ноль: |-7| * |0| = 0', () => {
    expect(task07AbsMultiplication.multiplyAbs(-7, 0)).to.equal(0);
  });

  it('5) некорректное значение: "abc" вызывает ошибку', () => {
    expect(() => task07AbsMultiplication.multiplyAbs('abc', 3)).to.throw(ExamUtils.ValidationError, /корректным числом/);
  });

  it('6) alert-предупреждение при некорректном вводе', () => {
    const { result, calls } = captureAlert(() => task07AbsMultiplication.multiplyAbs(-4, null));
    expect(result.ok).to.equal(false);
    expect(calls).to.have.length(1);
    expect(calls[0]).to.include('корректным числом');
  });
});
