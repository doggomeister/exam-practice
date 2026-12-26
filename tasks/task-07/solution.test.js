const { expect } = require('chai');
const { check, run, ValidationError } = require('./solution');
const alert = (fn) => { const calls = []; return { calls, r: run(fn, (m) => calls.push(m)) }; };

describe('Задание 7. Пароль: >= 8 символов, заглавная и строчная латиница (7 тестов)', () => {

  it('1) "Password" - успех', () => expect(check('Password')).to.equal(true));
  it('2) "Aa123456" - успех', () => expect(check('Aa123456')).to.equal(true));
  it('3) "Passwor" (7) - ошибка', () => expect(() => check('Passwor')).to.throw(ValidationError, /не менее 8/));
  it('4) "password" без заглавной - ошибка', () => expect(() => check('password')).to.throw(ValidationError, /заглавн/));
  it('5) "PASSWORD" без строчной - ошибка', () => expect(() => check('PASSWORD')).to.throw(ValidationError, /строчн/));
  it('6) "Пароль12" без латиницы - ошибка', () => expect(() => check('Пароль12')).to.throw(ValidationError, /заглавн/));
  it('7) alert без строчной буквы', () => {
    const { r, calls } = alert(() => check('ABCDEFGH'));
    expect(r.ok).to.equal(false);
    expect(calls[0]).to.include('строчн');
  });
});
