const { expect } = require('chai');
const { check, run, ValidationError } = require('./solution');
const alert = (fn) => { const calls = []; return { calls, r: run(fn, (m) => calls.push(m)) }; };

describe('Задание 11. Номер телефона: ровно 10 цифр (7 тестов)', () => {

  it('1) "1234567890" - успех', () => expect(check('1234567890')).to.equal(true));
  it('2) "9990001112" - успех', () => expect(check('9990001112')).to.equal(true));
  it('3) 9 цифр - ошибка', () => expect(() => check('123456789')).to.throw(ValidationError, /ровно 10/));
  it('4) 11 цифр - ошибка', () => expect(() => check('12345678901')).to.throw(ValidationError, /ровно 10/));
  it('5) буквы - ошибка', () => expect(() => check('12345abcde')).to.throw(ValidationError, /только цифры/));
  it('6) код страны - ошибка', () => expect(() => check('+71234567890')).to.throw(ValidationError, /только цифры/));
  it('7) alert при ошибке', () => {
    const { r, calls } = alert(() => check('123456789'));
    expect(r.ok).to.equal(false);
    expect(calls[0]).to.include('ровно 10');
  });
});
