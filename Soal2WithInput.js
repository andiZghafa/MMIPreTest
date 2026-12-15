const readline = require("readline");

function sortNumbers(numbers) {
  const result = [];
  for (let i = 0; i < numbers.length; i++) {
    result.push(numbers[i]);
  }

  for (let i = 0; i < result.length - 1; i++) {
    for (let j = 0; j < result.length - 1 - i; j++) {
      if (result[j] > result[j + 1]) {
        const temp = result[j];
        result[j] = result[j + 1];
        result[j + 1] = temp;
      }
    }
  }

  return result;
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Masukkan bilangan (pisahkan dengan koma): ", function (input) {
  const parts = input.split(",");
  const numbers = [];
  let valid = true;

  for (let i = 0; i < parts.length; i++) {
    const trimmed = parts[i].trim();
    const num = Number(trimmed);
    if (trimmed === "" || isNaN(num)) {
      valid = false;
      break;
    }
    numbers.push(num);
  }

  if (!valid || numbers.length === 0) {
    console.log("Input harus berupa daftar angka yang dipisahkan koma.");
  } else {
    const sorted = sortNumbers(numbers);
    console.log("Nilai yang akan diurutkan : " + numbers.join(", "));
    console.log("Hasil pengurutan          : " + sorted.join(", "));
  }
  rl.close();
});
