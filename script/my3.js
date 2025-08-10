if (confirm("Почати тестування?")) {
let number = 0;
document.write('<table border="2">');
  for (let rowNum = 0; rowNum < 3; rowNum++) {
    document.write("<tr>");
    for (let colNum = 0; colNum < 3; colNum++) {
      if (number < 9) number++;
      document.write(`<td>${number}</td>`);
    }
    document.write("</tr>");
  }
document.write(`</table>`);
}
