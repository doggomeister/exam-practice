const { expect } = require('chai');
const { subtract, run, ValidationError } = require('./solution');
const alert = (fn) => { const calls = []; return { calls, r: run(fn, (m) => calls.push(m)) }; };

describe('Задание 2. Вычитание A - B (7 тестов)', () => {

  it('1) 10 - 4 = 6', () => expect(subtract(10, 4)).to.equal(6));
  it('2) 3 - 7 = -4', () => expect(subtract(3, 7)).to.equal(-4));
  it('3) 5.5 - 2.2 = 3.3', () => expect(subtract(5.5, 2.2)).to.be.closeTo(3.3, 1e-10));
  it('4) 7 - 0 = 7', () => expect(subtract(7, 0)).to.equal(7));
  it('5) "abc" - ошибка', () => expect(() => subtract('abc', 2)).to.throw(ValidationError, /числом/));
  it('6) undefined - ошибка', () => expect(() => subtract(2, undefined)).to.throw(ValidationError, /числом/));
  it('7) alert при ошибке', () => {
    const { r, calls } = alert(() => subtract(10, 'xyz'));
    expect(r.ok).to.equal(false);
    expect(calls[0]).to.include('числом');
  });
});
