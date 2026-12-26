const { expect } = require('chai');
const { mathTest, run, ValidationError } = require('./solution');
const alert = (fn) => { const calls = []; return { calls, r: run(fn, (m) => calls.push(m)) }; };

describe('Задание 34. mathTest(a) = 15 * a (5 тестов)', () => {

  it('1) a = 2 -> 30', () => expect(mathTest(2)).to.equal(30));
  it('2) a = 0 -> 0', () => expect(mathTest(0)).to.equal(0));
  it('3) a = -3 -> -45', () => expect(mathTest(-3)).to.equal(-45));
  it('4) a = 0.5 -> 7.5', () => expect(mathTest(0.5)).to.equal(7.5));
  it('5) ошибка "abc" и alert на null', () => {
    expect(() => mathTest('abc')).to.throw(ValidationError, /числом/);
    const { r, calls } = alert(() => mathTest(null));
    expect(r.ok).to.equal(false);
    expect(calls[0]).to.include('числом');
  });
});
