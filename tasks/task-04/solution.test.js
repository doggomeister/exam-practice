const { expect } = require('chai');
const { divide, run, ValidationError } = require('./solution');
const alert = (fn) => { const calls = []; return { calls, r: run(fn, (m) => calls.push(m)) }; };

describe('Задание 4. Деление A / B (5 тестов)', () => {

  it('1) 10 / 2 = 5', () => expect(divide(10, 2)).to.equal(5));
  it('2) 7 / 2 = 3.5', () => expect(divide(7, 2)).to.equal(3.5));
  it('3) -9 / 3 = -3', () => expect(divide(-9, 3)).to.equal(-3));
  it('4) деление на 0: ошибка и alert', () => {
    expect(() => divide(5, 0)).to.throw(ValidationError, /Деление на ноль/);
    const { r, calls } = alert(() => divide(5, 0));
    expect(r.ok).to.equal(false);
    expect(calls[0]).to.include('Деление на ноль');
  });
  it('5) "abc" - ошибка', () => expect(() => divide('abc', 2)).to.throw(ValidationError, /числом/));
});
