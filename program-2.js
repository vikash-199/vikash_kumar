function generateSeries(a) {
  let result = [];
  for (let i = 1; i <= a; i++) {
    result.push(2 * i - 1);
  }
  return result.join(", ");
}

// Example usage:
console.log(generateSeries(1));
console.log(generateSeries(2));
console.log(generateSeries(3));
console.log(generateSeries(4));
console.log(generateSeries(7));
