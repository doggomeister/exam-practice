const { expect } = require('chai');
const { max9, run, ValidationError } = require('./solution');
const alert = (fn) => { const calls = []; return { calls, r: run(fn, (m) => calls.push(m)) }; };

describe('Задание 25. Максимум в массиве из 9 элементов (5 тестов)', () => {

  it('1) [5,3,9,1,7,2,8,4,6] -> 9', () => expect(max9([5, 3, 9, 1, 7, 2, 8, 4, 6])).to.equal(9));
  it('2) отрицательные -> -1', () => expect(max9([-5, -2, -9, -1, -7, -3, -4, -6, -8])).to.equal(-1));
  it('3) дубликаты -> 10', () => expect(max9([0, 10, 4, 10, 2, 3, 6, 10, 1])).to.equal(10));
  it('4) массив не из 9 - ошибка', () => expect(() => max9([1, 2, 3])).to.throw(ValidationError, /ровно из 9/));
  it('5) нечисловой элемент и alert', () => {
    expect(() => max9([1, 2, 3, 4, 5, 6, 7, 8, null])).to.throw(ValidationError, /числом/);
    const { r, calls } = alert(() => max9([1, 2, 3]));
    expect(r.ok).to.equal(false);
    expect(calls[0]).to.include('ровно из 9');
  });
});
