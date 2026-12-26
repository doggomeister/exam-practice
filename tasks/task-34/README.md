# Задание 34

## Условие

Дана функция
function mathTest(a) {
let b = 0;
for (let index = 1; index <= 5; index++)
{
b = index * a + b;
}
return b;
}
Разработать программу. Предусмотреть возможность ввода некорректных значений, с последующей их обработкой и демонстрацией пользователю alert-предупреждения. Необходимо написать минимум 5 юнит тестов, с проверкой результатов вычисления.

## Файлы

- `solution.js` — решение задания.
- `solution.test.js` — unit-тесты Mocha + Chai.

## Запуск тестов

```powershell
cd "C:\Users\Administrator\Desktop\exam-practice"
npx mocha "tasks/task-34/solution.test.js" --reporter spec
```
