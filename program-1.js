class Calculator {
  constructor(a, b, operation) {
    this.a = a;
    this.b = b;
    this.operation = operation;
  }

  calculate() {
    switch (this.operation.toLowerCase()) {
      case "add":
      case "addition":
        return this.a + this.b;

      case "sub":
      case "subtract":
      case "subtraction":
        return this.a - this.b;

      case "mul":
      case "multiply":
      case "multiplication":
        return this.a * this.b;

      case "div":
      case "divide":
      case "division":
        if (this.b === 0) {
          return "Error: Division by zero!";
        }
        return this.a / this.b;

      default:
        return "Invalid operation!";
    }
  }
}

// Example usage
let calc1 = new Calculator(10, 5, "add");
console.log(calc1.calculate()); // 15

let calc2 = new Calculator(20, 4, "division");
console.log(calc2.calculate()); // 5

let calc3 = new Calculator(12, 0, "div");
console.log(calc3.calculate()); // Error: Division by zero!
