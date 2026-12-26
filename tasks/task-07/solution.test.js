const { expect } = require('chai');
const { ExamUtils, task12PasswordCase } = require('./solution');

function captureAlert(fn) {
  const calls = [];
  const result = ExamUtils.handleWithAlert(fn, (message) => calls.push(message));
  return { result, calls };
}

describe('Задание 7. Пароль: >= 8 символов, заглавная и строчная латиница (7 тестов)', () => {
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
