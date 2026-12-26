const { expect } = require('chai');
const { ExamUtils, task13PasswordSpecial } = require('./solution');

function captureAlert(fn) {
  const calls = [];
  const result = ExamUtils.handleWithAlert(fn, (message) => calls.push(message));
  return { result, calls };
}

describe('Задание 8. Пароль: >= 9 символов и минимум 2 спецсимвола (7 тестов)', () => {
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
