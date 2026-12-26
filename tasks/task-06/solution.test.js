const { expect } = require('chai');
const { ExamUtils, task11PasswordLength } = require('./solution');

function captureAlert(fn) {
  const calls = [];
  const result = ExamUtils.handleWithAlert(fn, (message) => calls.push(message));
  return { result, calls };
}

describe('Задание 6. Пароль: длина не менее 8 символов (7 тестов)', () => {
  it('1) граница снизу - 7 символов: ошибка', () => {
    expect(() => task11PasswordLength.validatePasswordLength('1234567'))
      .to.throw(ExamUtils.ValidationError, /не менее 8/);
  });

  it('2) граница - 8 символов: успех', () => {
    expect(task11PasswordLength.validatePasswordLength('12345678')).to.equal(true);
  });

  it('3) граница сверху - 9 символов: успех', () => {
    expect(task11PasswordLength.validatePasswordLength('123456789')).to.equal(true);
  });

  it('4) типичное допустимое значение (20 символов): успех', () => {
    expect(task11PasswordLength.validatePasswordLength('abcdefghijklmnopqrst')).to.equal(true);
  });

  it('5) пустая строка: ошибка', () => {
    expect(() => task11PasswordLength.validatePasswordLength('')).to.throw(ExamUtils.ValidationError);
  });

  it('6) не строка (число/null): ошибка', () => {
    expect(() => task11PasswordLength.validatePasswordLength(12345678))
      .to.throw(ExamUtils.ValidationError, /должен быть строкой/);
    expect(() => task11PasswordLength.validatePasswordLength(null))
      .to.throw(ExamUtils.ValidationError, /должен быть строкой/);
  });

  it('7) alert-предупреждение при слишком коротком пароле', () => {
    const { result, calls } = captureAlert(() => task11PasswordLength.validatePasswordLength('1234567'));
    expect(result.ok).to.equal(false);
    expect(calls).to.have.length(1);
    expect(calls[0]).to.include('не менее 8');
  });
});
