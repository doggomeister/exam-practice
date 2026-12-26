const { expect } = require('chai');
const { ExamUtils, task25SimilarRows } = require('./solution');

function captureAlert(fn) {
  const calls = [];
  const result = ExamUtils.handleWithAlert(fn, (message) => calls.push(message));
  return { result, calls };
}

describe('Задание 23. Похожие строки матрицы m x n (6 тестов)', () => {
  it('1) [[1,2,3],[4,5,6],[3,2,1]] -> пара строк [1, 3]', () => {
    expect(task25SimilarRows.findSimilarRowPairs([[1, 2, 3], [4, 5, 6], [3, 2, 1]]))
      .to.deep.equal([[1, 3]]);
  });

  it('2) похожих строк нет -> []', () => {
    expect(task25SimilarRows.findSimilarRowPairs([[1, 2, 3], [4, 5, 6]])).to.deep.equal([]);
  });

  it('3) дубликаты внутри строки не мешают: [[1,1,2],[2,1,1]] -> [[1,2]]', () => {
    expect(task25SimilarRows.findSimilarRowPairs([[1, 1, 2], [2, 1, 1], [3, 4, 5]]))
      .to.deep.equal([[1, 2]]);
  });

  it('4) две пары похожих строк -> [[1,2],[3,4]]', () => {
    expect(task25SimilarRows.findSimilarRowPairs([[1, 2], [2, 1], [3, 4], [4, 3]]))
      .to.deep.equal([[1, 2], [3, 4]]);
  });

  it('5) менее двух строк или некорректная матрица: ошибка', () => {
    expect(() => task25SimilarRows.findSimilarRowPairs([[1, 2]]))
      .to.throw(ExamUtils.ValidationError, /минимум 2 строки/);
    expect(() => task25SimilarRows.findSimilarRowPairs([[1, 2], [3, 4, 5]]))
      .to.throw(ExamUtils.ValidationError, /прямоугольной/);
  });

  it('6) нечисловой элемент и alert-предупреждение', () => {
    expect(() => task25SimilarRows.findSimilarRowPairs([[1, '2'], [2, 1]]))
      .to.throw(ExamUtils.ValidationError, /должен быть числом/);
    const { result, calls } = captureAlert(() => task25SimilarRows.findSimilarRowPairs([]));
    expect(result.ok).to.equal(false);
    expect(calls).to.have.length(1);
    expect(calls[0]).to.include('минимум 2 строки');
  });
});
