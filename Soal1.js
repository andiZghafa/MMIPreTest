const readline = require("readline");

function printTriangle(n) {
  for (let i = 1; i <= n; i++) {
    let row = "";
    for (let j = 1; j <= n; j++) {
      if (j <= n - i) {
        row += "  ";
      } else if (j < n) {
        row += "* ";
      } else {
        row += "*";
      }
    }
    console.log(row);
  }
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Masukkan nilai sisi: ", function (input) {
  const n = Number(input);
  if (!Number.isInteger(n) || n <= 0) {
    console.log("Input harus berupa angka bulat positif.");
  } else {
    printTriangle(n);
  }
  rl.close();
});
