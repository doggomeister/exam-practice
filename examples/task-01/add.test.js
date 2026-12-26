const { expect } = require('chai');
const { add, addWithAlert, ValidationError } = require('./add');

describe('Задание 1. Сложение A + B (7 тестов)', () => {
  it('1) положительные целые: 2 + 3 = 5', () => {
    expect(add(2, 3)).to.equal(5);
  });

  it('2) отрицательное и положительное: -5 + 8 = 3', () => {
    expect(add(-5, 8)).to.equal(3);
  });

  it('3) дробные числа: 0.1 + 0.2 = 0.3', () => {
    expect(add(0.1, 0.2)).to.be.closeTo(0.3, 1e-10);
  });

  it('4) сложение с нулём: 0 + 0 = 0', () => {
    expect(add(0, 0)).to.equal(0);
  });

  it('5) некорректное A: строка "abc" вызывает ошибку', () => {
    expect(() => add('abc', 1)).to.throw(ValidationError, /корректным числом/);
  });

  it('6) некорректное B: null вызывает ошибку', () => {
    expect(() => add(1, null)).to.throw(ValidationError, /корректным числом/);
  });

  it('7) alert-предупреждение при некорректном вводе', () => {
    const messages = [];
    const result = addWithAlert('abc', 5, (message) => messages.push(message));
    expect(result).to.equal(null);
    expect(messages).to.have.length(1);
    expect(messages[0]).to.include('корректным числом');
  });
});
