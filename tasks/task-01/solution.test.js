const { expect } = require('chai');
const { ExamUtils, task01Addition } = require('./solution');

function captureAlert(fn) {
  const calls = [];
  const result = ExamUtils.handleWithAlert(fn, (message) => calls.push(message));
  return { result, calls };
}

describe('Задание 1. Сложение A + B (7 тестов)', () => {
  it('1) положительные целые: 2 + 3 = 5', () => {
    expect(task01Addition.add(2, 3)).to.equal(5);
  });

  it('2) отрицательное и положительное: -5 + 8 = 3', () => {
    expect(task01Addition.add(-5, 8)).to.equal(3);
  });

  it('3) дробные числа: 0.1 + 0.2 = 0.3', () => {
    expect(task01Addition.add(0.1, 0.2)).to.be.closeTo(0.3, 1e-10);
  });

  it('4) сложение с нулём: 0 + 0 = 0', () => {
    expect(task01Addition.add(0, 0)).to.equal(0);
  });

  it('5) некорректное A: строка "abc" вызывает ошибку', () => {
    expect(() => task01Addition.add('abc', 1)).to.throw(ExamUtils.ValidationError, /корректным числом/);
  });

  it('6) некорректное B: null вызывает ошибку', () => {
    expect(() => task01Addition.add(1, null)).to.throw(ExamUtils.ValidationError, /корректным числом/);
  });

  it('7) alert-предупреждение при некорректном вводе', () => {
    const { result, calls } = captureAlert(() => task01Addition.add('', 5));
    expect(result.ok).to.equal(false);
    expect(calls).to.have.length(1);
    expect(calls[0]).to.include('корректным числом');
  });
});
