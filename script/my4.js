if (confirm("Почати тестування?")) {
  const minNum = parseInt(prompt("число від", ""));
  const maxNum = parseInt(prompt("число до", ""));

  const startNum = minNum % 2 !== 0 ? minNum : minNum + 1;

  let sum = 0,
    oddCount = 0;
  for (let num = startNum; num <= maxNum; num += 2) {
    sum += num;
    oddCount++;
  }
  document.write(`Сума непарних чисел з проміжку = ${sum} <br>`);
}
