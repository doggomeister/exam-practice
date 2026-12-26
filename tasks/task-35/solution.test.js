const { expect } = require('chai');
const { increase, run, ValidationError } = require('./solution');
const alert = (fn) => { const calls = []; return { calls, r: run(fn, (m) => calls.push(m)) }; };

describe('Задание 35. Увеличение числа на чётные значения 5 раз (6 тестов)', () => {

  it('1) 0 -> 30', () => expect(increase(0)).to.equal(30));
  it('2) 5 -> 35', () => expect(increase(5)).to.equal(35));
  it('3) -10 -> 20', () => expect(increase(-10)).to.equal(20));
  it('4) 1.5 -> 31.5', () => expect(increase(1.5)).to.equal(31.5));
  it('5) "abc" - ошибка', () => expect(() => increase('abc')).to.throw(ValidationError, /числом/));
  it('6) alert при ошибке', () => {
    const { r, calls } = alert(() => increase(undefined));
    expect(r.ok).to.equal(false);
    expect(calls[0]).to.include('числом');
  });
});
