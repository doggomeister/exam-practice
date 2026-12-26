const { expect } = require('chai');
const { add, addWithAlert, ValidationError } = require('./solution');

describe('Задание 1. Сложение A + B (7 тестов)', () => {
  it('1) 2 + 3 = 5', () => expect(add(2, 3)).to.equal(5));
  it('2) -5 + 8 = 3', () => expect(add(-5, 8)).to.equal(3));
  it('3) 0.1 + 0.2 = 0.3', () => expect(add(0.1, 0.2)).to.be.closeTo(0.3, 1e-10));
  it('4) 0 + 0 = 0', () => expect(add(0, 0)).to.equal(0));

  it('5) строка "abc" — ошибка', () => {
    expect(() => add('abc', 1)).to.throw(ValidationError);
  });

  it('6) null — ошибка', () => {
    expect(() => add(1, null)).to.throw(ValidationError);
  });

  it('7) alert при ошибке', () => {
    let message = '';
    const result = addWithAlert('abc', 5, (text) => { message = text; });
    expect(result).to.equal(null);
    expect(message).to.include('корректным числом');
  });
});
