const { expect } = require('chai');
const { mulAbs, run, ValidationError } = require('./solution');
const alert = (fn) => { const calls = []; return { calls, r: run(fn, (m) => calls.push(m)) }; };

describe('Задание 36. Умножение модулей |A| * |B| (6 тестов)', () => {

  it('1) |2| * |3| = 6', () => expect(mulAbs(2, 3)).to.equal(6));
  it('2) |-2| * |-3| = 6', () => expect(mulAbs(-2, -3)).to.equal(6));
  it('3) |-4| * |5| = 20', () => expect(mulAbs(-4, 5)).to.equal(20));
  it('4) |-7| * |0| = 0', () => expect(mulAbs(-7, 0)).to.equal(0));
  it('5) "abc" - ошибка', () => expect(() => mulAbs('abc', 3)).to.throw(ValidationError, /числом/));
  it('6) alert при ошибке', () => {
    const { r, calls } = alert(() => mulAbs(-4, null));
    expect(r.ok).to.equal(false);
    expect(calls[0]).to.include('числом');
  });
});
