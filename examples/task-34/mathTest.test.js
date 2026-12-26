const { expect } = require('chai');
const { mathTest, mathTestWithAlert, ValidationError } = require('./mathTest');

describe('Задание 34. mathTest(a) = 15 * a (5 тестов)', () => {
  it('1) a = 2: результат 30', () => {
    expect(mathTest(2)).to.equal(30);
  });

  it('2) a = 0: результат 0', () => {
    expect(mathTest(0)).to.equal(0);
  });

  it('3) a = -3: результат -45', () => {
    expect(mathTest(-3)).to.equal(-45);
  });

  it('4) a = 0.5: результат 7.5', () => {
    expect(mathTest(0.5)).to.equal(7.5);
  });

  it('5) некорректный ввод: ошибка и alert', () => {
    expect(() => mathTest('abc')).to.throw(ValidationError, /корректным числом/);
    const messages = [];
    const result = mathTestWithAlert('abc', (message) => messages.push(message));
    expect(result).to.equal(null);
    expect(messages).to.have.length(1);
    expect(messages[0]).to.include('корректным числом');
  });
});
