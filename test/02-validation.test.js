const { expect } = require('chai');
const {
  ExamUtils,
  task11PasswordLength,
  task12PasswordCase,
  task13PasswordSpecial,
  task14Login,
  task15Email,
  task16Phone
} = require('../src/solutions');

function captureAlert(fn) {
  const calls = [];
  const result = ExamUtils.handleWithAlert(fn, (message) => calls.push(message));
  return { result, calls };
}

describe('Задание 11. Пароль: длина не менее 8 символов (7 тестов)', () => {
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

describe('Задание 12. Пароль: >= 8 символов, заглавная и строчная латиница (7 тестов)', () => {
  it('1) корректный пароль "Password" (8 символов, оба регистра): успех', () => {
    expect(task12PasswordCase.validatePasswordCase('Password')).to.equal(true);
  });

  it('2) ровно 8 символов с обоими регистрами "Aa123456": успех', () => {
    expect(task12PasswordCase.validatePasswordCase('Aa123456')).to.equal(true);
  });

  it('3) слишком короткий "Passwor" (7 символов): ошибка', () => {
    expect(() => task12PasswordCase.validatePasswordCase('Passwor'))
      .to.throw(ExamUtils.ValidationError, /не менее 8/);
  });

  it('4) нет заглавной латинской буквы "password": ошибка', () => {
    expect(() => task12PasswordCase.validatePasswordCase('password'))
      .to.throw(ExamUtils.ValidationError, /заглавную/);
  });

  it('5) нет строчной латинской буквы "PASSWORD": ошибка', () => {
    expect(() => task12PasswordCase.validatePasswordCase('PASSWORD'))
      .to.throw(ExamUtils.ValidationError, /строчную/);
  });

  it('6) кириллица без латинских букв "Пароль12": ошибка', () => {
    expect(() => task12PasswordCase.validatePasswordCase('Пароль12'))
      .to.throw(ExamUtils.ValidationError, /заглавную/);
  });

  it('7) alert-предупреждение при пароле без строчной буквы', () => {
    const { result, calls } = captureAlert(() => task12PasswordCase.validatePasswordCase('ABCDEFGH'));
    expect(result.ok).to.equal(false);
    expect(calls).to.have.length(1);
    expect(calls[0]).to.include('строчную');
  });
});

describe('Задание 13. Пароль: >= 9 символов и минимум 2 спецсимвола (7 тестов)', () => {
  it('1) корректный пароль "Abcdef1!?" (9 символов, 2 спецсимвола): успех', () => {
    expect(task13PasswordSpecial.validatePasswordSpecial('Abcdef1!?')).to.equal(true);
  });

  it('2) 8 символов (меньше 9): ошибка длины', () => {
    expect(() => task13PasswordSpecial.validatePasswordSpecial('Abcde!?1'))
      .to.throw(ExamUtils.ValidationError, /не менее 9/);
  });

  it('3) 9 символов, но только 1 спецсимвол "Abcdefgh!": ошибка', () => {
    expect(() => task13PasswordSpecial.validatePasswordSpecial('Abcdefgh!'))
      .to.throw(ExamUtils.ValidationError, /2 спецсимвола/);
  });

  it('4) более 2 спецсимволов "A!?$&@%12": успех', () => {
    expect(task13PasswordSpecial.validatePasswordSpecial('A!?$&@%12')).to.equal(true);
  });

  it('5) без спецсимволов "Abcdefgh1": ошибка', () => {
    expect(() => task13PasswordSpecial.validatePasswordSpecial('Abcdefgh1'))
      .to.throw(ExamUtils.ValidationError, /2 спецсимвола/);
  });

  it('6) не строка (null): ошибка', () => {
    expect(() => task13PasswordSpecial.validatePasswordSpecial(null))
      .to.throw(ExamUtils.ValidationError, /должен быть строкой/);
  });

  it('7) alert-предупреждение при недостатке спецсимволов', () => {
    const { result, calls } = captureAlert(() => task13PasswordSpecial.validatePasswordSpecial('Abcdefgh1!'));
    expect(result.ok).to.equal(false);
    expect(calls).to.have.length(1);
    expect(calls[0]).to.include('2 спецсимвола');
  });
});

describe('Задание 14. Логин: <= 15 символов, латиница, цифры в конце (7 тестов)', () => {
  it('1) только латинские буквы "Admin": успех', () => {
    expect(task14Login.validateLogin('Admin')).to.equal(true);
  });

  it('2) пример из задания "Admin123": успех', () => {
    expect(task14Login.validateLogin('Admin123')).to.equal(true);
  });

  it('3) граница - 15 символов "Abcdefghij12345": успех', () => {
    expect(task14Login.validateLogin('Abcdefghij12345')).to.equal(true);
  });

  it('4) граница - 16 символов "Abcdefghij123456": ошибка', () => {
    expect(() => task14Login.validateLogin('Abcdefghij123456'))
      .to.throw(ExamUtils.ValidationError, /не более 15/);
  });

  it('5) цифра в середине "Adm1n": ошибка', () => {
    expect(() => task14Login.validateLogin('Adm1n'))
      .to.throw(ExamUtils.ValidationError, /цифры допускаются только в конце/);
  });

  it('6) цифры в начале "123Admin" и кириллица "Админ": ошибка', () => {
    expect(() => task14Login.validateLogin('123Admin')).to.throw(ExamUtils.ValidationError);
    expect(() => task14Login.validateLogin('Админ')).to.throw(ExamUtils.ValidationError);
  });

  it('7) alert-предупреждение при некорректном логине', () => {
    const { result, calls } = captureAlert(() => task14Login.validateLogin('Adm1n'));
    expect(result.ok).to.equal(false);
    expect(calls).to.have.length(1);
    expect(calls[0]).to.include('цифры допускаются только в конце');
  });
});

describe('Задание 15. E-mail: символ @ и английская раскладка (7 тестов)', () => {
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

describe('Задание 16. Номер телефона: ровно 10 цифр (7 тестов)', () => {
  it('1) корректный "1234567890" (10 цифр): успех', () => {
    expect(task16Phone.validatePhone('1234567890')).to.equal(true);
  });

  it('2) корректный "9990001112": успех', () => {
    expect(task16Phone.validatePhone('9990001112')).to.equal(true);
  });

  it('3) 9 цифр (меньше 10): ошибка', () => {
    expect(() => task16Phone.validatePhone('123456789'))
      .to.throw(ExamUtils.ValidationError, /ровно 10/);
  });

  it('4) 11 цифр (больше 10): ошибка', () => {
    expect(() => task16Phone.validatePhone('12345678901'))
      .to.throw(ExamUtils.ValidationError, /ровно 10/);
  });

  it('5) содержит буквы "12345abcde": ошибка', () => {
    expect(() => task16Phone.validatePhone('12345abcde'))
      .to.throw(ExamUtils.ValidationError, /только цифры/);
  });

  it('6) содержит код страны "+71234567890": ошибка', () => {
    expect(() => task16Phone.validatePhone('+71234567890'))
      .to.throw(ExamUtils.ValidationError, /только цифры/);
  });

  it('7) alert-предупреждение при номере из 9 цифр', () => {
    const { result, calls } = captureAlert(() => task16Phone.validatePhone('123456789'));
    expect(result.ok).to.equal(false);
    expect(calls).to.have.length(1);
    expect(calls[0]).to.include('ровно 10');
  });
});
