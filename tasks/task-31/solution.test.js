const { expect } = require('chai');
const { ExamUtils, task06Calculator } = require('./solution');

function captureAlert(fn) {
  const calls = [];
  const result = ExamUtils.handleWithAlert(fn, (message) => calls.push(message));
  return { result, calls };
}

describe('Задание 31. Элементарные арифметические вычисления (6 тестов)', () => {
  it('1) сложение: 2 + 3 = 5', () => {
    expect(task06Calculator.calculate('+', 2, 3)).to.equal(5);
  });

  it('2) вычитание: 5 - 3 = 2', () => {
    expect(task06Calculator.calculate('-', 5, 3)).to.equal(2);
  });

  it('3) умножение: 4 * 3 = 12', () => {
    expect(task06Calculator.calculate('*', 4, 3)).to.equal(12);
  });

  it('4) деление: 8 / 2 = 4', () => {
    expect(task06Calculator.calculate('/', 8, 2)).to.equal(4);
  });

  it('5) деление на ноль: ошибка', () => {
    expect(() => task06Calculator.calculate('/', 8, 0)).to.throw(ExamUtils.ValidationError, /Деление на ноль/);
  });

  it('6) неизвестная операция и некорректный ввод + alert', () => {
    expect(() => task06Calculator.calculate('%', 8, 2)).to.throw(ExamUtils.ValidationError, /Неизвестная/);
    const { result, calls } = captureAlert(() => task06Calculator.calculate('+', 'abc', 2));
    expect(result.ok).to.equal(false);
    expect(calls[0]).to.include('корректным числом');
  });
});
