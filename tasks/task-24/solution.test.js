const { expect } = require('chai');
const { min9, run, ValidationError } = require('./solution');
const alert = (fn) => { const calls = []; return { calls, r: run(fn, (m) => calls.push(m)) }; };

describe('Задание 24. Минимум в массиве из 9 элементов (7 тестов)', () => {

  it('1) [5,3,9,1,7,2,8,4,6] -> 1', () => expect(min9([5, 3, 9, 1, 7, 2, 8, 4, 6])).to.equal(1));
  it('2) отрицательные -> -20', () => expect(min9([-5, -20, -9, -1, -7, -3, -4, -6, -2])).to.equal(-20));
  it('3) дубликаты -> 4', () => expect(min9([4, 4, 4, 4, 4, 4, 4, 4, 4])).to.equal(4));
  it('4) дробные -> 0.1', () => expect(min9([1.5, 0.2, 3, 4, 5, 6, 7, 8, 0.1])).to.equal(0.1));
  it('5) массив не из 9 - ошибка', () => expect(() => min9([1, 2, 3, 4, 5, 6, 7, 8])).to.throw(ValidationError, /ровно из 9/));
  it('6) нечисловой элемент - ошибка', () => expect(() => min9([1, 2, 3, 4, 5, 6, 7, 8, '9'])).to.throw(ValidationError, /числом/));
  it('7) alert при неверной длине', () => {
    const { r, calls } = alert(() => min9([1, 2, 3]));
    expect(r.ok).to.equal(false);
    expect(calls[0]).to.include('ровно из 9');
  });
});
