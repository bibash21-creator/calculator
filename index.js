const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let currentInput = "";      // String shown on display
let firstNumber = null;     // Stores first number for calculation
let operator = "";          // Stores actual operator (* / + -)
let lastOperatorSymbol = ""; // Stores the display symbol (× ÷ + -)

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (button.classList.contains("number")) {
      if (value === "." && currentInput.slice(-1) === ".") return;
      currentInput += value;
      display.textContent = currentInput;
    }

    if (button.classList.contains("operator")) {
      if (currentInput === "") return;

      const symbolMap = { "×": "*", "÷": "/", "+": "+", "-": "-" };
      operator = symbolMap[value];
      lastOperatorSymbol = value;

      // If firstNumber already exists, calculate previous operation
      if (firstNumber !== null && operator) {
        const lastNumber = parseFloat(currentInput.split(/[\+\-×÷]/).pop());
        firstNumber = operate(firstNumber, lastNumber, operator);
      } else {
        firstNumber = parseFloat(currentInput);
      }

      currentInput += value;  // Show operator symbol in display
      display.textContent = currentInput;
    }

    if (button.id === "equals") {
      if (!operator) return;

      const numbers = currentInput.split(/[\+\-×÷]/); // Split by displayed symbol
      const a = parseFloat(numbers[0]);
      const b = parseFloat(numbers[1]);
      const result = operate(a, b, operator);

      display.textContent = result;
      currentInput = result.toString();
      firstNumber = null;
      operator = "";
    }

    if (button.id === "clear") {
      currentInput = "";
      firstNumber = null;
      operator = "";
      lastOperatorSymbol = "";
      display.textContent = "0";
    }
  });
});

function operate(a, b, op) {
  switch (op) {
    case "+": return a + b;
    case "-": return a - b;
    case "*": return a * b;
    case "/": return b !== 0 ? a / b : "Error";
    default: return b;
  }
}
