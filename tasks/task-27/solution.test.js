const { expect } = require('chai');
const { ExamUtils, task27PowerArray } = require('./solution');

function captureAlert(fn) {
  const calls = [];
  const result = ExamUtils.handleWithAlert(fn, (message) => calls.push(message));
  return { result, calls };
}

describe('Задание 27. Возведение в степень каждого элемента массива из 5 чисел (5 тестов)', () => {
  it('1) [1, 2, 3, 4, 5] в квадрат -> [1, 4, 9, 16, 25]', () => {
    expect(task27PowerArray.powerEach([1, 2, 3, 4, 5], 2)).to.deep.equal([1, 4, 9, 16, 25]);
  });

  it('2) любое число в степени 0 -> [1, 1, 1, 1, 1]', () => {
    expect(task27PowerArray.powerEach([2, 3, 4, 5, 6], 0)).to.deep.equal([1, 1, 1, 1, 1]);
  });

  it('3) отрицательные числа в кубе [-1, -2, -3, -4, -5] ^ 3', () => {
    expect(task27PowerArray.powerEach([-1, -2, -3, -4, -5], 3)).to.deep.equal([-1, -8, -27, -64, -125]);
  });

  it('4) массив не из 5 элементов: ошибка', () => {
    expect(() => task27PowerArray.powerEach([1, 2, 3], 2))
      .to.throw(ExamUtils.ValidationError, /ровно из 5/);
  });

  it('5) некорректный элемент/степень и alert-предупреждение', () => {
    expect(() => task27PowerArray.powerEach([1, 2, 3, 4, '5'], 2))
      .to.throw(ExamUtils.ValidationError, /должен быть числом/);
    const { result, calls } = captureAlert(() => task27PowerArray.powerEach([1, 2, 3, 4, 5], 'abc'));
    expect(result.ok).to.equal(false);
    expect(calls).to.have.length(1);
    expect(calls[0]).to.include('корректным числом');
  });
});
