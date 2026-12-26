const { expect } = require('chai');
const { min7, run, ValidationError } = require('./solution');
const alert = (fn) => { const calls = []; return { calls, r: run(fn, (m) => calls.push(m)) }; };

describe('Задание 12. Минимум в массиве из 7 целых чисел (5 тестов)', () => {

  it('1) [5,3,9,1,7,2,8] -> 1', () => expect(min7([5, 3, 9, 1, 7, 2, 8])).to.equal(1));
  it('2) отрицательные -> -9', () => expect(min7([-5, -2, -9, -1, -7, -3, -4])).to.equal(-9));
  it('3) дубликаты и ноль -> -1', () => expect(min7([0, 4, 4, -1, 2, 3, 6])).to.equal(-1));
  it('4) массив не из 7 - ошибка', () => expect(() => min7([1, 2, 3])).to.throw(ValidationError, /ровно из 7/));
  it('5) нецелый элемент и alert', () => {
    expect(() => min7([1, 2, 3, 4, 5, 6, '7'])).to.throw(ValidationError, /целым числом/);
    const { r, calls } = alert(() => min7([1, 2, 3]));
    expect(r.ok).to.equal(false);
    expect(calls[0]).to.include('ровно из 7');
  });
});
