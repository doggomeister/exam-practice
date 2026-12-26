const { expect } = require('chai');
const { power, run, ValidationError } = require('./solution');
const alert = (fn) => { const calls = []; return { calls, r: run(fn, (m) => calls.push(m)) }; };

describe('Задание 5. Возведение A в степень N (7 тестов)', () => {

  it('1) 2 ^ 3 = 8', () => expect(power(2, 3)).to.equal(8));
  it('2) 5 ^ 0 = 1', () => expect(power(5, 0)).to.equal(1));
  it('3) 1 ^ 100 = 1', () => expect(power(1, 100)).to.equal(1));
  it('4) (-2) ^ 3 = -8', () => expect(power(-2, 3)).to.equal(-8));
  it('5) основание "abc" - ошибка', () => expect(() => power('abc', 2)).to.throw(ValidationError, /числом/));
  it('6) степень -1 и 1.5 - ошибка', () => {
    expect(() => power(2, -1)).to.throw(ValidationError, /целым неотрицательным/);
    expect(() => power(2, 1.5)).to.throw(ValidationError, /целым неотрицательным/);
  });
  it('7) alert при ошибке', () => {
    const { r, calls } = alert(() => power(2, 'три'));
    expect(r.ok).to.equal(false);
    expect(calls[0]).to.include('числом');
  });
});
