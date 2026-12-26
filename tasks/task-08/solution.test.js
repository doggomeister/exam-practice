const { expect } = require('chai');
const { check, run, ValidationError } = require('./solution');
const alert = (fn) => { const calls = []; return { calls, r: run(fn, (m) => calls.push(m)) }; };

describe('Задание 8. Пароль: >= 9 символов и минимум 2 спецсимвола (7 тестов)', () => {

  it('1) "Abcdef1!?" - успех', () => expect(check('Abcdef1!?')).to.equal(true));
  it('2) 8 символов - ошибка длины', () => expect(() => check('Abcde!?1')).to.throw(ValidationError, /не менее 9/));
  it('3) один спецсимвол - ошибка', () => expect(() => check('Abcdefgh!')).to.throw(ValidationError, /2 спецсимвола/));
  it('4) "A!?$&@%12" - успех', () => expect(check('A!?$&@%12')).to.equal(true));
  it('5) без спецсимволов - ошибка', () => expect(() => check('Abcdefgh1')).to.throw(ValidationError, /2 спецсимвола/));
  it('6) null - ошибка', () => expect(() => check(null)).to.throw(ValidationError, /строкой/));
  it('7) alert при нехватке спецсимволов', () => {
    const { r, calls } = alert(() => check('Abcdefgh1!'));
    expect(r.ok).to.equal(false);
    expect(calls[0]).to.include('2 спецсимвола');
  });
});
