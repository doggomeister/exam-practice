const { expect } = require('chai');
const { max8, run, ValidationError } = require('./solution');
const alert = (fn) => { const calls = []; return { calls, r: run(fn, (m) => calls.push(m)) }; };

describe('Задание 13. Максимум в массиве из 8 целых чисел (5 тестов)', () => {

  it('1) [5,3,9,1,7,2,8,4] -> 9', () => expect(max8([5, 3, 9, 1, 7, 2, 8, 4])).to.equal(9));
  it('2) отрицательные -> -1', () => expect(max8([-5, -2, -9, -1, -7, -3, -4, -6])).to.equal(-1));
  it('3) дубликаты и ноль -> 10', () => expect(max8([0, 4, 4, 10, 2, 3, 6, 10])).to.equal(10));
  it('4) массив не из 8 - ошибка', () => expect(() => max8([1, 2, 3])).to.throw(ValidationError, /ровно из 8/));
  it('5) нецелый элемент и alert', () => {
    expect(() => max8([1, 2, 3, 4, 5, 6, 7, 8.5])).to.throw(ValidationError, /целым числом/);
    const { r, calls } = alert(() => max8([1, 2, 3]));
    expect(r.ok).to.equal(false);
    expect(calls[0]).to.include('ровно из 8');
  });
});
