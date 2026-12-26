const { expect } = require('chai');
const { multiply, run, ValidationError } = require('./solution');
const alert = (fn) => { const calls = []; return { calls, r: run(fn, (m) => calls.push(m)) }; };

describe('Задание 3. Умножение A * B (7 тестов)', () => {

  it('1) 6 * 7 = 42', () => expect(multiply(6, 7)).to.equal(42));
  it('2) -4 * 5 = -20', () => expect(multiply(-4, 5)).to.equal(-20));
  it('3) -3 * -6 = 18', () => expect(multiply(-3, -6)).to.equal(18));
  it('4) 1.5 * 2 = 3', () => expect(multiply(1.5, 2)).to.equal(3));
  it('5) 0 * 100 = 0', () => expect(multiply(0, 100)).to.equal(0));
  it('6) "x" - ошибка', () => expect(() => multiply('x', 5)).to.throw(ValidationError, /числом/));
  it('7) alert при ошибке', () => {
    const { r, calls } = alert(() => multiply(5, NaN));
    expect(r.ok).to.equal(false);
    expect(calls[0]).to.include('числом');
  });
});
