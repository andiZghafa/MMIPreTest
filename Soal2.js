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

const numbers = [1, 12, 8, 9, 4, 2, 3, 5, 7, 6, 10, 11];
const sorted = sortNumbers(numbers);

console.log("Nilai yang akan diurutkan : " + numbers.join(", "));
console.log("Hasil pengurutan          : " + sorted.join(", "));
