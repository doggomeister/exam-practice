const { expect } = require('chai');
const { powerEach, run, ValidationError } = require('./solution');
const alert = (fn) => { const calls = []; return { calls, r: run(fn, (m) => calls.push(m)) }; };

describe('Задание 27. Возведение в степень каждого элемента массива из 5 чисел (5 тестов)', () => {

  it('1) [1,2,3,4,5]^2 -> [1,4,9,16,25]', () => expect(powerEach([1, 2, 3, 4, 5], 2)).to.deep.equal([1, 4, 9, 16, 25]));
  it('2) степень 0 -> [1,1,1,1,1]', () => expect(powerEach([2, 3, 4, 5, 6], 0)).to.deep.equal([1, 1, 1, 1, 1]));
  it('3) отрицательные в кубе', () => expect(powerEach([-1, -2, -3, -4, -5], 3)).to.deep.equal([-1, -8, -27, -64, -125]));
  it('4) массив не из 5 - ошибка', () => expect(() => powerEach([1, 2, 3], 2)).to.throw(ValidationError, /ровно из 5/));
  it('5) ошибки элемента и степени + alert', () => {
    expect(() => powerEach([1, 2, 3, 4, '5'], 2)).to.throw(ValidationError, /числом/);
    const { r, calls } = alert(() => powerEach([1, 2, 3, 4, 5], 'abc'));
    expect(r.ok).to.equal(false);
    expect(calls[0]).to.include('числом');
  });
});
