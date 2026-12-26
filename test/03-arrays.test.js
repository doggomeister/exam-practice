const { expect } = require('chai');
const {
  ExamUtils,
  task17Min7,
  task18Max8,
  task19Min9,
  task20Max9,
  task21Average5,
  task26SecondNegativeIndex,
  task27PowerArray
} = require('../src/solutions');

function captureAlert(fn) {
  const calls = [];
  const result = ExamUtils.handleWithAlert(fn, (message) => calls.push(message));
  return { result, calls };
}

describe('Задание 17. Минимум в массиве из 7 целых чисел (5 тестов)', () => {
  it('1) [5, 3, 9, 1, 7, 2, 8] -> 1', () => {
    expect(task17Min7.findMin7([5, 3, 9, 1, 7, 2, 8])).to.equal(1);
  });

  it('2) все отрицательные [-5, -2, -9, -1, -7, -3, -4] -> -9', () => {
    expect(task17Min7.findMin7([-5, -2, -9, -1, -7, -3, -4])).to.equal(-9);
  });

  it('3) дубликаты и ноль [0, 4, 4, -1, 2, 3, 6] -> -1', () => {
    expect(task17Min7.findMin7([0, 4, 4, -1, 2, 3, 6])).to.equal(-1);
  });

  it('4) массив не из 7 элементов [1, 2, 3]: ошибка', () => {
    expect(() => task17Min7.findMin7([1, 2, 3]))
      .to.throw(ExamUtils.ValidationError, /ровно из 7/);
  });

  it('5) нецелый элемент: ошибка и alert-предупреждение', () => {
    expect(() => task17Min7.findMin7([1, 2, 3, 4, 5, 6, '7']))
      .to.throw(ExamUtils.ValidationError, /целым числом/);
    const { result, calls } = captureAlert(() => task17Min7.findMin7([1, 2, 3]));
    expect(result.ok).to.equal(false);
    expect(calls).to.have.length(1);
    expect(calls[0]).to.include('ровно из 7');
  });
});

describe('Задание 18. Максимум в массиве из 8 целых чисел (5 тестов)', () => {
  it('1) [5, 3, 9, 1, 7, 2, 8, 4] -> 9', () => {
    expect(task18Max8.findMax8([5, 3, 9, 1, 7, 2, 8, 4])).to.equal(9);
  });

  it('2) все отрицательные [-5, -2, -9, -1, -7, -3, -4, -6] -> -1', () => {
    expect(task18Max8.findMax8([-5, -2, -9, -1, -7, -3, -4, -6])).to.equal(-1);
  });

  it('3) дубликаты и ноль [0, 4, 4, 10, 2, 3, 6, 10] -> 10', () => {
    expect(task18Max8.findMax8([0, 4, 4, 10, 2, 3, 6, 10])).to.equal(10);
  });

  it('4) массив не из 8 элементов [1, 2, 3]: ошибка', () => {
    expect(() => task18Max8.findMax8([1, 2, 3]))
      .to.throw(ExamUtils.ValidationError, /ровно из 8/);
  });

  it('5) нецелый/строковый элемент: ошибка и alert-предупреждение', () => {
    expect(() => task18Max8.findMax8([1, 2, 3, 4, 5, 6, 7, 8.5]))
      .to.throw(ExamUtils.ValidationError, /целым числом/);
    const { result, calls } = captureAlert(() => task18Max8.findMax8([1, 2, 3]));
    expect(result.ok).to.equal(false);
    expect(calls).to.have.length(1);
    expect(calls[0]).to.include('ровно из 8');
  });
});

describe('Задание 19. Минимум в массиве из 9 элементов (7 тестов)', () => {
  it('1) [5, 3, 9, 1, 7, 2, 8, 4, 6] -> 1', () => {
    expect(task19Min9.findMin9([5, 3, 9, 1, 7, 2, 8, 4, 6])).to.equal(1);
  });

  it('2) отрицательные [-5, -20, -9, -1, -7, -3, -4, -6, -2] -> -20', () => {
    expect(task19Min9.findMin9([-5, -20, -9, -1, -7, -3, -4, -6, -2])).to.equal(-20);
  });

  it('3) дубликаты [4, 4, 4, 4, 4, 4, 4, 4, 4] -> 4', () => {
    expect(task19Min9.findMin9([4, 4, 4, 4, 4, 4, 4, 4, 4])).to.equal(4);
  });

  it('4) дробные значения [1.5, 0.2, 3, 4, 5, 6, 7, 8, 0.1] -> 0.1', () => {
    expect(task19Min9.findMin9([1.5, 0.2, 3, 4, 5, 6, 7, 8, 0.1])).to.equal(0.1);
  });

  it('5) массив не из 9 элементов: ошибка', () => {
    expect(() => task19Min9.findMin9([1, 2, 3, 4, 5, 6, 7, 8]))
      .to.throw(ExamUtils.ValidationError, /ровно из 9/);
  });

  it('6) нечисловой элемент: ошибка', () => {
    expect(() => task19Min9.findMin9([1, 2, 3, 4, 5, 6, 7, 8, '9']))
      .to.throw(ExamUtils.ValidationError, /должен быть числом/);
  });

  it('7) alert-предупреждение при неверной длине', () => {
    const { result, calls } = captureAlert(() => task19Min9.findMin9([1, 2, 3]));
    expect(result.ok).to.equal(false);
    expect(calls).to.have.length(1);
    expect(calls[0]).to.include('ровно из 9');
  });
});

describe('Задание 20. Максимум в массиве из 9 элементов (5 тестов)', () => {
  it('1) [5, 3, 9, 1, 7, 2, 8, 4, 6] -> 9', () => {
    expect(task20Max9.findMax9([5, 3, 9, 1, 7, 2, 8, 4, 6])).to.equal(9);
  });

  it('2) все отрицательные [-5, -2, -9, -1, -7, -3, -4, -6, -8] -> -1', () => {
    expect(task20Max9.findMax9([-5, -2, -9, -1, -7, -3, -4, -6, -8])).to.equal(-1);
  });

  it('3) дубликаты [0, 10, 4, 10, 2, 3, 6, 10, 1] -> 10', () => {
    expect(task20Max9.findMax9([0, 10, 4, 10, 2, 3, 6, 10, 1])).to.equal(10);
  });

  it('4) массив не из 9 элементов: ошибка', () => {
    expect(() => task20Max9.findMax9([1, 2, 3]))
      .to.throw(ExamUtils.ValidationError, /ровно из 9/);
  });

  it('5) нечисловой элемент и alert-предупреждение', () => {
    expect(() => task20Max9.findMax9([1, 2, 3, 4, 5, 6, 7, 8, null]))
      .to.throw(ExamUtils.ValidationError, /должен быть числом/);
    const { result, calls } = captureAlert(() => task20Max9.findMax9([1, 2, 3]));
    expect(result.ok).to.equal(false);
    expect(calls).to.have.length(1);
    expect(calls[0]).to.include('ровно из 9');
  });
});

describe('Задание 21. Среднее значение массива из 5 вещественных чисел (7 тестов)', () => {
  it('1) [1, 2, 3, 4, 5] -> 3', () => {
    expect(task21Average5.average5([1, 2, 3, 4, 5])).to.equal(3);
  });

  it('2) [1.5, 2.5, 3.5, 4.5, 5.5] -> 3.5', () => {
    expect(task21Average5.average5([1.5, 2.5, 3.5, 4.5, 5.5])).to.equal(3.5);
  });

  it('3) отрицательные [-1, -2, -3, -4, -5] -> -3', () => {
    expect(task21Average5.average5([-1, -2, -3, -4, -5])).to.equal(-3);
  });

  it('4) нули [0, 0, 0, 0, 0] -> 0', () => {
    expect(task21Average5.average5([0, 0, 0, 0, 0])).to.equal(0);
  });

  it('5) массив не из 5 элементов: ошибка', () => {
    expect(() => task21Average5.average5([1, 2, 3, 4]))
      .to.throw(ExamUtils.ValidationError, /ровно из 5/);
  });

  it('6) нечисловой элемент / NaN: ошибка', () => {
    expect(() => task21Average5.average5([1, 2, NaN, 4, 5]))
      .to.throw(ExamUtils.ValidationError, /должен быть числом/);
    expect(() => task21Average5.average5([1, 2, '3', 4, 5]))
      .to.throw(ExamUtils.ValidationError, /должен быть числом/);
  });

  it('7) alert-предупреждение при неверной длине массива', () => {
    const { result, calls } = captureAlert(() => task21Average5.average5([1, 2, 3]));
    expect(result.ok).to.equal(false);
    expect(calls).to.have.length(1);
    expect(calls[0]).to.include('ровно из 5');
  });
});

describe('Задание 26. Индекс второго отрицательного значения в массиве из 9 элементов (5 тестов)', () => {
  it('1) [1, -2, 3, -4, 5, -6, 7, 8, 9] -> индекс 3', () => {
    expect(task26SecondNegativeIndex.findSecondNegativeIndex([1, -2, 3, -4, 5, -6, 7, 8, 9])).to.equal(3);
  });

  it('2) [-1, -2, -3, 1, 2, 3, 4, 5, 6] -> индекс 1', () => {
    expect(task26SecondNegativeIndex.findSecondNegativeIndex([-1, -2, -3, 1, 2, 3, 4, 5, 6])).to.equal(1);
  });

  it('3) только одно отрицательное значение: ошибка', () => {
    expect(() => task26SecondNegativeIndex.findSecondNegativeIndex([1, -2, 3, 4, 5, 6, 7, 8, 9]))
      .to.throw(ExamUtils.ValidationError, /не менее двух/);
  });

  it('4) массив не из 9 элементов: ошибка', () => {
    expect(() => task26SecondNegativeIndex.findSecondNegativeIndex([1, -2, -3]))
      .to.throw(ExamUtils.ValidationError, /ровно из 9/);
  });

  it('5) нечисловой элемент и alert-предупреждение', () => {
    expect(() => task26SecondNegativeIndex.findSecondNegativeIndex([1, -2, 'x', 4, 5, 6, 7, 8, 9]))
      .to.throw(ExamUtils.ValidationError, /должен быть числом/);
    const { result, calls } = captureAlert(() => task26SecondNegativeIndex.findSecondNegativeIndex([1, 2, 3]));
    expect(result.ok).to.equal(false);
    expect(calls).to.have.length(1);
    expect(calls[0]).to.include('ровно из 9');
  });
});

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
