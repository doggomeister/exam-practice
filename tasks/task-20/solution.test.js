const { expect } = require('chai');
const { secondNegative, run, ValidationError } = require('./solution');
const alert = (fn) => { const calls = []; return { calls, r: run(fn, (m) => calls.push(m)) }; };

describe('Задание 20. Индекс второго отрицательного в массиве из 9 элементов (5 тестов)', () => {

  it('1) [1,-2,3,-4,5,-6,7,8,9] -> 3', () => expect(secondNegative([1, -2, 3, -4, 5, -6, 7, 8, 9])).to.equal(3));
  it('2) [-1,-2,-3,1,2,3,4,5,6] -> 1', () => expect(secondNegative([-1, -2, -3, 1, 2, 3, 4, 5, 6])).to.equal(1));
  it('3) одно отрицательное - ошибка', () => expect(() => secondNegative([1, -2, 3, 4, 5, 6, 7, 8, 9])).to.throw(ValidationError, /не менее двух/));
  it('4) массив не из 9 - ошибка', () => expect(() => secondNegative([1, -2, -3])).to.throw(ValidationError, /ровно из 9/));
  it('5) нечисловой элемент и alert', () => {
    expect(() => secondNegative([1, -2, 'x', 4, 5, 6, 7, 8, 9])).to.throw(ValidationError, /числом/);
    const { r, calls } = alert(() => secondNegative([1, 2, 3]));
    expect(r.ok).to.equal(false);
    expect(calls[0]).to.include('ровно из 9');
  });
});
