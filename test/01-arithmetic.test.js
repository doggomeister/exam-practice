const { expect } = require('chai');
const {
  ExamUtils,
  task01Addition,
  task02Subtraction,
  task03Multiplication,
  task04Division,
  task05Power,
  task06Calculator,
  task07AbsMultiplication,
  task08MathTest1,
  task09MathTest2,
  task10EvenIncrement
} = require('../src/solutions');

function captureAlert(fn) {
  const calls = [];
  const result = ExamUtils.handleWithAlert(fn, (message) => calls.push(message));
  return { result, calls };
}

describe('Задание 1. Сложение A + B (7 тестов)', () => {
  it('1) положительные целые: 2 + 3 = 5', () => {
    expect(task01Addition.add(2, 3)).to.equal(5);
  });

  it('2) отрицательное и положительное: -5 + 8 = 3', () => {
    expect(task01Addition.add(-5, 8)).to.equal(3);
  });

  it('3) дробные числа: 0.1 + 0.2 = 0.3', () => {
    expect(task01Addition.add(0.1, 0.2)).to.be.closeTo(0.3, 1e-10);
  });

  it('4) сложение с нулём: 0 + 0 = 0', () => {
    expect(task01Addition.add(0, 0)).to.equal(0);
  });

  it('5) некорректное A: строка "abc" вызывает ошибку', () => {
    expect(() => task01Addition.add('abc', 1)).to.throw(ExamUtils.ValidationError, /корректным числом/);
  });

  it('6) некорректное B: null вызывает ошибку', () => {
    expect(() => task01Addition.add(1, null)).to.throw(ExamUtils.ValidationError, /корректным числом/);
  });

  it('7) alert-предупреждение при некорректном вводе', () => {
    const { result, calls } = captureAlert(() => task01Addition.add('', 5));
    expect(result.ok).to.equal(false);
    expect(calls).to.have.length(1);
    expect(calls[0]).to.include('корректным числом');
  });
});

describe('Задание 2. Вычитание A - B (7 тестов)', () => {
  it('1) положительные целые: 10 - 4 = 6', () => {
    expect(task02Subtraction.subtract(10, 4)).to.equal(6);
  });

  it('2) результат отрицательный: 3 - 7 = -4', () => {
    expect(task02Subtraction.subtract(3, 7)).to.equal(-4);
  });

  it('3) дробные числа: 5.5 - 2.2 = 3.3', () => {
    expect(task02Subtraction.subtract(5.5, 2.2)).to.be.closeTo(3.3, 1e-10);
  });

  it('4) вычитание нуля: 7 - 0 = 7', () => {
    expect(task02Subtraction.subtract(7, 0)).to.equal(7);
  });

  it('5) некорректное A: строка "abc" вызывает ошибку', () => {
    expect(() => task02Subtraction.subtract('abc', 2)).to.throw(ExamUtils.ValidationError, /корректным числом/);
  });

  it('6) некорректное B: undefined вызывает ошибку', () => {
    expect(() => task02Subtraction.subtract(2, undefined)).to.throw(ExamUtils.ValidationError, /корректным числом/);
  });

  it('7) alert-предупреждение при некорректном вводе', () => {
    const { result, calls } = captureAlert(() => task02Subtraction.subtract(10, 'xyz'));
    expect(result.ok).to.equal(false);
    expect(calls).to.have.length(1);
    expect(calls[0]).to.include('корректным числом');
  });
});

describe('Задание 3. Умножение A * B (7 тестов)', () => {
  it('1) положительные целые: 6 * 7 = 42', () => {
    expect(task03Multiplication.multiply(6, 7)).to.equal(42);
  });

  it('2) отрицательное на положительное: -4 * 5 = -20', () => {
    expect(task03Multiplication.multiply(-4, 5)).to.equal(-20);
  });

  it('3) два отрицательных: -3 * -6 = 18', () => {
    expect(task03Multiplication.multiply(-3, -6)).to.equal(18);
  });

  it('4) дробное число: 1.5 * 2 = 3', () => {
    expect(task03Multiplication.multiply(1.5, 2)).to.equal(3);
  });

  it('5) умножение на ноль: 0 * 100 = 0', () => {
    expect(task03Multiplication.multiply(0, 100)).to.equal(0);
  });

  it('6) некорректное A: строка "x" вызывает ошибку', () => {
    expect(() => task03Multiplication.multiply('x', 5)).to.throw(ExamUtils.ValidationError, /корректным числом/);
  });

  it('7) alert-предупреждение при некорректном вводе', () => {
    const { result, calls } = captureAlert(() => task03Multiplication.multiply(5, NaN));
    expect(result.ok).to.equal(false);
    expect(calls).to.have.length(1);
    expect(calls[0]).to.include('корректным числом');
  });
});

describe('Задание 4. Деление A / B (5 тестов)', () => {
  it('1) целочисленное деление: 10 / 2 = 5', () => {
    expect(task04Division.divide(10, 2)).to.equal(5);
  });

  it('2) вещественный результат: 7 / 2 = 3.5', () => {
    expect(task04Division.divide(7, 2)).to.equal(3.5);
  });

  it('3) отрицательное значение: -9 / 3 = -3', () => {
    expect(task04Division.divide(-9, 3)).to.equal(-3);
  });

  it('4) деление на ноль: ошибка и alert-предупреждение', () => {
    expect(() => task04Division.divide(5, 0)).to.throw(ExamUtils.ValidationError, /Деление на ноль/);
    const { result, calls } = captureAlert(() => task04Division.divide(5, 0));
    expect(result.ok).to.equal(false);
    expect(calls[0]).to.include('Деление на ноль');
  });

  it('5) некорректный ввод: строка "abc" вызывает ошибку', () => {
    expect(() => task04Division.divide('abc', 2)).to.throw(ExamUtils.ValidationError, /корректным числом/);
  });
});

describe('Задание 5. Возведение A в степень N (7 тестов)', () => {
  it('1) 2 ^ 3 = 8', () => {
    expect(task05Power.power(2, 3)).to.equal(8);
  });

  it('2) любое число в степени 0 равно 1: 5 ^ 0 = 1', () => {
    expect(task05Power.power(5, 0)).to.equal(1);
  });

  it('3) единица в большой степени: 1 ^ 100 = 1', () => {
    expect(task05Power.power(1, 100)).to.equal(1);
  });

  it('4) отрицательное основание: (-2) ^ 3 = -8', () => {
    expect(task05Power.power(-2, 3)).to.equal(-8);
  });

  it('5) некорректное основание: "abc" вызывает ошибку', () => {
    expect(() => task05Power.power('abc', 2)).to.throw(ExamUtils.ValidationError, /корректным числом/);
  });

  it('6) некорректная степень: -1 и 1.5 вызывают ошибку', () => {
    expect(() => task05Power.power(2, -1)).to.throw(ExamUtils.ValidationError, /целым неотрицательным/);
    expect(() => task05Power.power(2, 1.5)).to.throw(ExamUtils.ValidationError, /целым неотрицательным/);
  });

  it('7) alert-предупреждение при некорректной степени', () => {
    const { result, calls } = captureAlert(() => task05Power.power(2, 'три'));
    expect(result.ok).to.equal(false);
    expect(calls).to.have.length(1);
    expect(calls[0]).to.include('корректным числом');
  });
});

describe('Задание 6. Элементарные арифметические вычисления (6 тестов)', () => {
  it('1) сложение: 2 + 3 = 5', () => {
    expect(task06Calculator.calculate('+', 2, 3)).to.equal(5);
  });

  it('2) вычитание: 5 - 3 = 2', () => {
    expect(task06Calculator.calculate('-', 5, 3)).to.equal(2);
  });

  it('3) умножение: 4 * 3 = 12', () => {
    expect(task06Calculator.calculate('*', 4, 3)).to.equal(12);
  });

  it('4) деление: 8 / 2 = 4', () => {
    expect(task06Calculator.calculate('/', 8, 2)).to.equal(4);
  });

  it('5) деление на ноль: ошибка', () => {
    expect(() => task06Calculator.calculate('/', 8, 0)).to.throw(ExamUtils.ValidationError, /Деление на ноль/);
  });

  it('6) неизвестная операция и некорректный ввод + alert', () => {
    expect(() => task06Calculator.calculate('%', 8, 2)).to.throw(ExamUtils.ValidationError, /Неизвестная/);
    const { result, calls } = captureAlert(() => task06Calculator.calculate('+', 'abc', 2));
    expect(result.ok).to.equal(false);
    expect(calls[0]).to.include('корректным числом');
  });
});

describe('Задание 7. Умножение модулей |A| * |B| (6 тестов)', () => {
  it('1) оба положительные: |2| * |3| = 6', () => {
    expect(task07AbsMultiplication.multiplyAbs(2, 3)).to.equal(6);
  });

  it('2) оба отрицательные: |-2| * |-3| = 6', () => {
    expect(task07AbsMultiplication.multiplyAbs(-2, -3)).to.equal(6);
  });

  it('3) разные знаки: |-4| * |5| = 20', () => {
    expect(task07AbsMultiplication.multiplyAbs(-4, 5)).to.equal(20);
  });

  it('4) умножение на ноль: |-7| * |0| = 0', () => {
    expect(task07AbsMultiplication.multiplyAbs(-7, 0)).to.equal(0);
  });

  it('5) некорректное значение: "abc" вызывает ошибку', () => {
    expect(() => task07AbsMultiplication.multiplyAbs('abc', 3)).to.throw(ExamUtils.ValidationError, /корректным числом/);
  });

  it('6) alert-предупреждение при некорректном вводе', () => {
    const { result, calls } = captureAlert(() => task07AbsMultiplication.multiplyAbs(-4, null));
    expect(result.ok).to.equal(false);
    expect(calls).to.have.length(1);
    expect(calls[0]).to.include('корректным числом');
  });
});

describe('Задание 8. mathTest(a) = a + 30 (5 тестов)', () => {
  it('1) a = 0: результат 30', () => {
    expect(task08MathTest1.mathTest(0)).to.equal(30);
  });

  it('2) a = 10: результат 40', () => {
    expect(task08MathTest1.mathTest(10)).to.equal(40);
  });

  it('3) дробное отрицательное a = -1.5: результат 28.5', () => {
    expect(task08MathTest1.mathTest(-1.5)).to.equal(28.5);
  });

  it('4) некорректное a: строка "abc" вызывает ошибку', () => {
    expect(() => task08MathTest1.mathTest('abc')).to.throw(ExamUtils.ValidationError, /корректным числом/);
  });

  it('5) alert-предупреждение при некорректном вводе', () => {
    const { result, calls } = captureAlert(() => task08MathTest1.mathTest(''));
    expect(result.ok).to.equal(false);
    expect(calls).to.have.length(1);
    expect(calls[0]).to.include('корректным числом');
  });
});

describe('Задание 9. mathTest(a) = 15 * a (5 тестов)', () => {
  it('1) a = 2: результат 30', () => {
    expect(task09MathTest2.mathTest(2)).to.equal(30);
  });

  it('2) a = 0: результат 0', () => {
    expect(task09MathTest2.mathTest(0)).to.equal(0);
  });

  it('3) a = -3: результат -45', () => {
    expect(task09MathTest2.mathTest(-3)).to.equal(-45);
  });

  it('4) дробное a = 0.5: результат 7.5', () => {
    expect(task09MathTest2.mathTest(0.5)).to.equal(7.5);
  });

  it('5) некорректный ввод и alert-предупреждение', () => {
    expect(() => task09MathTest2.mathTest('abc')).to.throw(ExamUtils.ValidationError, /корректным числом/);
    const { result, calls } = captureAlert(() => task09MathTest2.mathTest(null));
    expect(result.ok).to.equal(false);
    expect(calls).to.have.length(1);
    expect(calls[0]).to.include('корректным числом');
  });
});

describe('Задание 10. Увеличение числа на чётные значения 5 раз (6 тестов)', () => {
  it('1) 0 + 2 + 4 + 6 + 8 + 10 = 30', () => {
    expect(task10EvenIncrement.increaseByEven(0)).to.equal(30);
  });

  it('2) 5 + 30 = 35', () => {
    expect(task10EvenIncrement.increaseByEven(5)).to.equal(35);
  });

  it('3) отрицательное число: -10 + 30 = 20', () => {
    expect(task10EvenIncrement.increaseByEven(-10)).to.equal(20);
  });

  it('4) дробное число: 1.5 + 30 = 31.5', () => {
    expect(task10EvenIncrement.increaseByEven(1.5)).to.equal(31.5);
  });

  it('5) некорректное значение "abc" вызывает ошибку', () => {
    expect(() => task10EvenIncrement.increaseByEven('abc')).to.throw(ExamUtils.ValidationError, /корректным числом/);
  });

  it('6) alert-предупреждение при некорректном вводе', () => {
    const { result, calls } = captureAlert(() => task10EvenIncrement.increaseByEven(undefined));
    expect(result.ok).to.equal(false);
    expect(calls).to.have.length(1);
    expect(calls[0]).to.include('корректным числом');
  });
});
