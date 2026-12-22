const firstNumber = document.querySelector("#first-number");
const secondNumber = document.querySelector("#second-number");
const result = document.querySelector("#result");
const statusMessage = document.querySelector("#calculator-status");

function readNumbers() {
  if (firstNumber.value.trim() === "" || secondNumber.value.trim() === "") {
    statusMessage.textContent = "Enter both numbers to calculate.";
    return null;
  }

  const first = Number(firstNumber.value);
  const second = Number(secondNumber.value);
  if (!Number.isFinite(first) || !Number.isFinite(second)) {
    statusMessage.textContent = "Please enter valid finite numbers.";
    return null;
  }

  return [first, second];
}

function add(first, second) {
  return first + second;
}

function subtract(first, second) {
  return first - second;
}

function multiply(first, second) {
  return first * second;
}

function divide(first, second) {
  if (second === 0) {
    statusMessage.textContent = "Division by zero is not allowed.";
    return null;
  }
  return first / second;
}

const operations = { add, subtract, multiply, divide };

document.querySelectorAll("[data-operation]").forEach((button) => {
  button.addEventListener("click", () => {
    const numbers = readNumbers();
    if (!numbers) return;

    statusMessage.textContent = "";
    const calculation = operations[button.dataset.operation](...numbers);
    if (calculation === null) {
      result.textContent = "—";
      return;
    }

    result.textContent = String(calculation);
  });
});
