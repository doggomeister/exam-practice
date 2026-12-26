const { expect } = require('chai');
const { calc, run, ValidationError } = require('./solution');
const alert = (fn) => { const calls = []; return { calls, r: run(fn, (m) => calls.push(m)) }; };

describe('Задание 31. Элементарные арифметические вычисления (6 тестов)', () => {

  it('1) 2 + 3 = 5', () => expect(calc('+', 2, 3)).to.equal(5));
  it('2) 5 - 3 = 2', () => expect(calc('-', 5, 3)).to.equal(2));
  it('3) 4 * 3 = 12', () => expect(calc('*', 4, 3)).to.equal(12));
  it('4) 8 / 2 = 4', () => expect(calc('/', 8, 2)).to.equal(4));
  it('5) деление на 0 - ошибка', () => expect(() => calc('/', 8, 0)).to.throw(ValidationError, /Деление на ноль/));
  it('6) неизвестная операция и alert', () => {
    expect(() => calc('%', 8, 2)).to.throw(ValidationError, /Неизвестная/);
    const { r, calls } = alert(() => calc('+', 'abc', 2));
    expect(r.ok).to.equal(false);
    expect(calls[0]).to.include('числом');
  });
});
