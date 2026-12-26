const { expect } = require('chai');
const { matrixSum, run, ValidationError } = require('./solution');
const alert = (fn) => { const calls = []; return { calls, r: run(fn, (m) => calls.push(m)) }; };

describe('Задание 28. 5x5: сумма модулей отрицательных нечётных элементов (7 тестов)', () => {

  const m = [[1, -3, 2, 4, -7], [-2, -4, 6, 8, 10], [-1, 0, -9, 3, 5], [2, 4, 6, 8, 10], [-5, -11, 2, -13, 14]];
  it('1) смешанная матрица -> 49', () => expect(matrixSum(m)).to.equal(49));
  it('2) нет отрицательных -> 0', () => {
    const a = Array.from({ length: 5 }, () => [1, 2, 3, 4, 5]);
    expect(matrixSum(a)).to.equal(0);
  });
  it('3) отрицательные чётные -> 0', () => {
    const a = Array.from({ length: 5 }, () => [-2, -4, -6, -8, -10]);
    expect(matrixSum(a)).to.equal(0);
  });
  it('4) положительные нечётные -> 0', () => {
    const a = Array.from({ length: 5 }, () => [1, 3, 5, 7, 9]);
    expect(matrixSum(a)).to.equal(0);
  });
  it('5) матрица не 5x5 - ошибка', () => {
    expect(() => matrixSum([[1, 2], [3, 4]])).to.throw(ValidationError, /5 строк/);
    expect(() => matrixSum([[1, 2], [3, 4], [5, 6], [7, 8], [9, 10]])).to.throw(ValidationError, /5 элементов/);
  });
  it('6) дробный элемент - ошибка', () => {
    const a = Array.from({ length: 5 }, () => [1, 2, 3, 4, 5]);
    a[2][3] = 2.5;
    expect(() => matrixSum(a)).to.throw(ValidationError, /целым числом/);
  });
  it('7) alert при ошибке', () => {
    const { r, calls } = alert(() => matrixSum([[1, 2], [3, 4]]));
    expect(r.ok).to.equal(false);
    expect(calls[0]).to.include('5 строк');
  });
});
