const { expect } = require('chai');
const { check, run, ValidationError } = require('./solution');
const alert = (fn) => { const calls = []; return { calls, r: run(fn, (m) => calls.push(m)) }; };

describe('Задание 9. Логин: <= 15 символов, латиница, цифры в конце (7 тестов)', () => {

  it('1) "Admin" - успех', () => expect(check('Admin')).to.equal(true));
  it('2) "Admin123" - успех', () => expect(check('Admin123')).to.equal(true));
  it('3) 15 символов - успех', () => expect(check('Abcdefghij12345')).to.equal(true));
  it('4) 16 символов - ошибка', () => expect(() => check('Abcdefghij123456')).to.throw(ValidationError, /не более 15/));
  it('5) цифра в середине - ошибка', () => expect(() => check('Adm1n')).to.throw(ValidationError, /цифры только в конце/));
  it('6) цифры в начале и кириллица - ошибка', () => {
    expect(() => check('123Admin')).to.throw(ValidationError);
    expect(() => check('Админ')).to.throw(ValidationError);
  });
  it('7) alert при ошибке', () => {
    const { r, calls } = alert(() => check('Adm1n'));
    expect(r.ok).to.equal(false);
    expect(calls[0]).to.include('цифры только в конце');
  });
});
