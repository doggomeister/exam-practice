const { expect } = require('chai');
const { check, run, ValidationError } = require('./solution');
const alert = (fn) => { const calls = []; return { calls, r: run(fn, (m) => calls.push(m)) }; };

describe('Задание 10. E-mail: символ @ и английская раскладка (7 тестов)', () => {

  it('1) "user@mail.ru" - успех', () => expect(check('user@mail.ru')).to.equal(true));
  it('2) "admin123@example.com" - успех', () => expect(check('admin123@example.com')).to.equal(true));
  it('3) без @ - ошибка', () => expect(() => check('usermail.ru')).to.throw(ValidationError, /содержать символ/));
  it('4) кириллица - ошибка', () => expect(() => check('пользователь@mail.ru')).to.throw(ValidationError, /английской раскладки/));
  it('5) два @ - ошибка', () => expect(() => check('a@@b.ru')).to.throw(ValidationError, /английской раскладки/));
  it('6) "user@" - ошибка', () => expect(() => check('user@')).to.throw(ValidationError, /английской раскладки/));
  it('7) alert при ошибке', () => {
    const { r, calls } = alert(() => check('user@'));
    expect(r.ok).to.equal(false);
    expect(calls[0]).to.include('английской раскладки');
  });
});
