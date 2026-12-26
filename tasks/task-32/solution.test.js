const { expect } = require('chai');
const { mathTest, run, ValidationError } = require('./solution');
const alert = (fn) => { const calls = []; return { calls, r: run(fn, (m) => calls.push(m)) }; };

describe('Задание 32. mathTest(a) = a + 30 (5 тестов)', () => {

  it('1) a = 0 -> 30', () => expect(mathTest(0)).to.equal(30));
  it('2) a = 10 -> 40', () => expect(mathTest(10)).to.equal(40));
  it('3) a = -1.5 -> 28.5', () => expect(mathTest(-1.5)).to.equal(28.5));
  it('4) "abc" - ошибка', () => expect(() => mathTest('abc')).to.throw(ValidationError, /числом/));
  it('5) alert при ошибке', () => {
    const { r, calls } = alert(() => mathTest(''));
    expect(r.ok).to.equal(false);
    expect(calls[0]).to.include('числом');
  });
});
