const { expect } = require('chai');
const { rowProducts, run, ValidationError } = require('./solution');
const alert = (fn) => { const calls = []; return { calls, r: run(fn, (m) => calls.push(m)) }; };

describe('Задание 18. Произведения строк без отрицательных элементов (6 тестов)', () => {

  it('1) [[1,2,3],[4,-5,6],[7,8,9]] -> [6,504]', () => expect(rowProducts([[1, 2, 3], [4, -5, 6], [7, 8, 9]])).to.deep.equal([6, 504]));
  it('2) везде есть отрицательные -> []', () => expect(rowProducts([[-1, 2], [3, -4]])).to.deep.equal([]));
  it('3) строка с нулём -> [0,2]', () => expect(rowProducts([[0, 5], [1, 2]])).to.deep.equal([0, 2]));
  it('4) матрица 1x1 -> [5]', () => expect(rowProducts([[5]])).to.deep.equal([5]));
  it('5) неквадратная матрица - ошибка', () => expect(() => rowProducts([[1, 2], [3, 4, 5]])).to.throw(ValidationError, /квадратной/));
  it('6) дробный элемент и alert', () => {
    expect(() => rowProducts([[1, 2.5], [3, 4]])).to.throw(ValidationError, /целым числом/);
    const { r, calls } = alert(() => rowProducts([]));
    expect(r.ok).to.equal(false);
    expect(calls[0]).to.include('непуст');
  });
});
