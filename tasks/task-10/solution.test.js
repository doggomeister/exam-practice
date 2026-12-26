const { expect } = require('chai');
const { ExamUtils, task15Email } = require('./solution');

function captureAlert(fn) {
  const calls = [];
  const result = ExamUtils.handleWithAlert(fn, (message) => calls.push(message));
  return { result, calls };
}

describe('Задание 10. E-mail: символ @ и английская раскладка (7 тестов)', () => {
  it('1) корректный "user@mail.ru": успех', () => {
    expect(task15Email.validateEmail('user@mail.ru')).to.equal(true);
  });

  it('2) корректный с цифрами и доменом "admin123@example.com": успех', () => {
    expect(task15Email.validateEmail('admin123@example.com')).to.equal(true);
  });

  it('3) без символа @ "usermail.ru": ошибка', () => {
    expect(() => task15Email.validateEmail('usermail.ru'))
      .to.throw(ExamUtils.ValidationError, /содержать символ/);
  });

  it('4) кириллица "пользователь@mail.ru": ошибка', () => {
    expect(() => task15Email.validateEmail('пользователь@mail.ru'))
      .to.throw(ExamUtils.ValidationError, /английской раскладки/);
  });

  it('5) два символа @ "a@@b.ru": ошибка', () => {
    expect(() => task15Email.validateEmail('a@@b.ru'))
      .to.throw(ExamUtils.ValidationError, /английской раскладки/);
  });

  it('6) пустая часть адреса "user@": ошибка', () => {
    expect(() => task15Email.validateEmail('user@'))
      .to.throw(ExamUtils.ValidationError, /английской раскладки/);
  });

  it('7) alert-предупреждение при некорректном e-mail', () => {
    const { result, calls } = captureAlert(() => task15Email.validateEmail('user@'));
    expect(result.ok).to.equal(false);
    expect(calls).to.have.length(1);
    expect(calls[0]).to.include('английской раскладки');
  });
});
