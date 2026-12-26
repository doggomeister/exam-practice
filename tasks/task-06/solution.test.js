const { expect } = require('chai');
const { check, run, ValidationError } = require('./solution');
const alert = (fn) => { const calls = []; return { calls, r: run(fn, (m) => calls.push(m)) }; };

describe('Задание 6. Пароль: не менее 8 символов (7 тестов)', () => {

  it('1) 7 символов - ошибка', () => expect(() => check('1234567')).to.throw(ValidationError, /не менее 8/));
  it('2) 8 символов - успех', () => expect(check('12345678')).to.equal(true));
  it('3) 9 символов - успех', () => expect(check('123456789')).to.equal(true));
  it('4) 20 символов - успех', () => expect(check('abcdefghijklmnopqrst')).to.equal(true));
  it('5) пустая строка - ошибка', () => expect(() => check('')).to.throw(ValidationError));
  it('6) не строка - ошибка', () => {
    expect(() => check(12345678)).to.throw(ValidationError, /строкой/);
    expect(() => check(null)).to.throw(ValidationError, /строкой/);
  });
  it('7) alert при коротком пароле', () => {
    const { r, calls } = alert(() => check('1234567'));
    expect(r.ok).to.equal(false);
    expect(calls[0]).to.include('не менее 8');
  });
});
