if (confirm("Почати тестування?")) {
  let totalSum = 0;
  let N = parseInt(prompt("кількість тижнів", ""));

  for (let weekNum = 1; weekNum <= N; weekNum++) {
    let weekSum = 0;
    for (let dayIndex = 1; dayIndex <= 7; dayIndex++) {
      const dayIncome = parseInt(
        prompt(`Тиждень ${weekNum}, День ${dayIndex}`, "")
      );
      weekSum += dayIncome;
    }
    totalSum += weekSum;
    document.write(`Тиждень ${weekNum} , прибуток :${weekSum}грн. <br>`);
  }
  document.write(`Загальна сума = ${totalSum}грн.<br>`);
}
