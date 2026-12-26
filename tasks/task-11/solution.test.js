const { expect } = require('chai');
const { ExamUtils, task16Phone } = require('./solution');

function captureAlert(fn) {
  const calls = [];
  const result = ExamUtils.handleWithAlert(fn, (message) => calls.push(message));
  return { result, calls };
}

describe('Задание 11. Номер телефона: ровно 10 цифр (7 тестов)', () => {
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
