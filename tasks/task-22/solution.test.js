const { expect } = require('chai');
const { evenRows, run, ValidationError } = require('./solution');
const alert = (fn) => { const calls = []; return { calls, r: run(fn, (m) => calls.push(m)) }; };

describe('Задание 22. Чётные строки, где первый элемент больше последнего (6 тестов)', () => {

  it('1) строки 2 и 4 подходят', () => expect(evenRows([[9, 0, 1], [5, 1, 2], [7, 0, 8], [3, 2, 1]])).to.deep.equal([[5, 1, 2], [3, 2, 1]]));
  it('2) первый не больше последнего -> []', () => expect(evenRows([[9, 0, 9], [3, 1, 3], [1, 0, 1], [1, 2, 5]])).to.deep.equal([]));
  it('3) одна строка -> []', () => expect(evenRows([[5, 1]])).to.deep.equal([]));
  it('4) нечётные строки не выводятся', () => expect(evenRows([[5, 1, 2], [1, 2, 3], [9, 0, 1]])).to.deep.equal([]));
  it('5) некорректная матрица - ошибка', () => {
    expect(() => evenRows([[1, 2], [3]])).to.throw(ValidationError, /прямоугольной/);
    expect(() => evenRows([[1], [2]])).to.throw(ValidationError, /не менее 2 столбцов/);
  });
  it('6) alert при пустой матрице', () => {
    const { r, calls } = alert(() => evenRows([]));
    expect(r.ok).to.equal(false);
    expect(calls[0]).to.include('непуст');
  });
});
