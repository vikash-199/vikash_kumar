function generateSeries(a) {
  let result = [];
  let limit = a % 2 === 0 ? a - 1 : a;

  for (let i = 1; i <= limit; i += 2) {
    result.push(i);
  }

  return result.join(", ");
}

// Example usage:
console.log(generateSeries(1));
console.log(generateSeries(2));
console.log(generateSeries(3));
console.log(generateSeries(4));
console.log(generateSeries(5));
console.log(generateSeries(6));
console.log(generateSeries(9));
