const { expect } = require('chai');
const { ExamUtils, task14Login } = require('./solution');

function captureAlert(fn) {
  const calls = [];
  const result = ExamUtils.handleWithAlert(fn, (message) => calls.push(message));
  return { result, calls };
}

describe('Задание 9. Логин: <= 15 символов, латиница, цифры в конце (7 тестов)', () => {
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
