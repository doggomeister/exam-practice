const { expect } = require('chai');
const { ExamUtils, task05Power } = require('./solution');

function captureAlert(fn) {
  const calls = [];
  const result = ExamUtils.handleWithAlert(fn, (message) => calls.push(message));
  return { result, calls };
}

describe('Задание 5. Возведение A в степень N (7 тестов)', () => {
  it('1) 2 ^ 3 = 8', () => {
    expect(task05Power.power(2, 3)).to.equal(8);
  });

  it('2) любое число в степени 0 равно 1: 5 ^ 0 = 1', () => {
    expect(task05Power.power(5, 0)).to.equal(1);
  });

  it('3) единица в большой степени: 1 ^ 100 = 1', () => {
    expect(task05Power.power(1, 100)).to.equal(1);
  });

  it('4) отрицательное основание: (-2) ^ 3 = -8', () => {
    expect(task05Power.power(-2, 3)).to.equal(-8);
  });

  it('5) некорректное основание: "abc" вызывает ошибку', () => {
    expect(() => task05Power.power('abc', 2)).to.throw(ExamUtils.ValidationError, /корректным числом/);
  });

  it('6) некорректная степень: -1 и 1.5 вызывают ошибку', () => {
    expect(() => task05Power.power(2, -1)).to.throw(ExamUtils.ValidationError, /целым неотрицательным/);
    expect(() => task05Power.power(2, 1.5)).to.throw(ExamUtils.ValidationError, /целым неотрицательным/);
  });

  it('7) alert-предупреждение при некорректной степени', () => {
    const { result, calls } = captureAlert(() => task05Power.power(2, 'три'));
    expect(result.ok).to.equal(false);
    expect(calls).to.have.length(1);
    expect(calls[0]).to.include('корректным числом');
  });
});
