const { expect } = require('chai');
const { avg5, run, ValidationError } = require('./solution');
const alert = (fn) => { const calls = []; return { calls, r: run(fn, (m) => calls.push(m)) }; };

describe('Задание 26. Среднее массива из 5 вещественных чисел (7 тестов)', () => {

  it('1) [1,2,3,4,5] -> 3', () => expect(avg5([1, 2, 3, 4, 5])).to.equal(3));
  it('2) дробные -> 3.5', () => expect(avg5([1.5, 2.5, 3.5, 4.5, 5.5])).to.equal(3.5));
  it('3) отрицательные -> -3', () => expect(avg5([-1, -2, -3, -4, -5])).to.equal(-3));
  it('4) нули -> 0', () => expect(avg5([0, 0, 0, 0, 0])).to.equal(0));
  it('5) массив не из 5 - ошибка', () => expect(() => avg5([1, 2, 3, 4])).to.throw(ValidationError, /ровно из 5/));
  it('6) нечисловой элемент - ошибка', () => {
    expect(() => avg5([1, 2, NaN, 4, 5])).to.throw(ValidationError, /числом/);
    expect(() => avg5([1, 2, '3', 4, 5])).to.throw(ValidationError, /числом/);
  });
  it('7) alert при неверной длине', () => {
    const { r, calls } = alert(() => avg5([1, 2, 3]));
    expect(r.ok).to.equal(false);
    expect(calls[0]).to.include('ровно из 5');
  });
});
