const { expect } = require('chai');
const {
  evenRowsFirstGreaterLast,
  evenRowsFirstGreaterLastWithAlert,
  ValidationError
} = require('./matrix');

describe('Задание 22. Чётные строки, где первый элемент больше последнего (6 тестов)', () => {
  it('1) выводятся только подходящие чётные строки 2 и 4', () => {
    const matrix = [
      [9, 0, 1],
      [5, 1, 2],
      [7, 0, 8],
      [3, 2, 1]
    ];
    expect(evenRowsFirstGreaterLast(matrix)).to.deep.equal([
      [5, 1, 2],
      [3, 2, 1]
    ]);
  });

  it('2) первый равен последнему или меньше последнего: пустой результат', () => {
    const matrix = [
      [9, 0, 9],
      [3, 1, 3],
      [1, 0, 1],
      [1, 2, 5]
    ];
    expect(evenRowsFirstGreaterLast(matrix)).to.deep.equal([]);
  });

  it('3) в матрице только одна строка: пустой результат', () => {
    expect(evenRowsFirstGreaterLast([[5, 1]])).to.deep.equal([]);
  });

  it('4) нечётные строки удовлетворяют условию, но не выводятся', () => {
    const matrix = [
      [5, 1, 2],
      [1, 2, 3],
      [9, 0, 1]
    ];
    expect(evenRowsFirstGreaterLast(matrix)).to.deep.equal([]);
  });

  it('5) некорректная матрица: ошибка', () => {
    expect(() => evenRowsFirstGreaterLast([[1, 2], [3]]))
      .to.throw(ValidationError, /прямоугольной/);
    expect(() => evenRowsFirstGreaterLast([[1], [2]]))
      .to.throw(ValidationError, /не менее 2 столбцов/);
  });

  it('6) alert-предупреждение при пустой матрице', () => {
    const messages = [];
    const result = evenRowsFirstGreaterLastWithAlert([], (message) => messages.push(message));
    expect(result).to.equal(null);
    expect(messages).to.have.length(1);
    expect(messages[0]).to.include('непустым');
  });
});
