const { expect } = require('chai');
const { similarRows, run, ValidationError } = require('./solution');
const alert = (fn) => { const calls = []; return { calls, r: run(fn, (m) => calls.push(m)) }; };

describe('Задание 23. Похожие строки матрицы m x n (6 тестов)', () => {

  it('1) [[1,2,3],[4,5,6],[3,2,1]] -> [[1,3]]', () => expect(similarRows([[1, 2, 3], [4, 5, 6], [3, 2, 1]])).to.deep.equal([[1, 3]]));
  it('2) похожих нет -> []', () => expect(similarRows([[1, 2, 3], [4, 5, 6]])).to.deep.equal([]));
  it('3) дубликаты внутри строки не мешают', () => expect(similarRows([[1, 1, 2], [2, 1, 1], [3, 4, 5]])).to.deep.equal([[1, 2]]));
  it('4) две пары -> [[1,2],[3,4]]', () => expect(similarRows([[1, 2], [2, 1], [3, 4], [4, 3]])).to.deep.equal([[1, 2], [3, 4]]));
  it('5) мало строк или не прямоугольная - ошибка', () => {
    expect(() => similarRows([[1, 2]])).to.throw(ValidationError, /минимум 2 строки/);
    expect(() => similarRows([[1, 2], [3, 4, 5]])).to.throw(ValidationError, /прямоугольной/);
  });
  it('6) нечисловой элемент и alert', () => {
    expect(() => similarRows([[1, '2'], [2, 1]])).to.throw(ValidationError, /числом/);
    const { r, calls } = alert(() => similarRows([]));
    expect(r.ok).to.equal(false);
    expect(calls[0]).to.include('минимум 2 строки');
  });
});
