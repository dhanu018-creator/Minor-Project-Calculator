
// Get calculator display
const display = document.getElementById("display");

// Store calculation values
let currentInput = "0";
let firstNumber = null;
let operator = null;
let waitingForNext = false;

// Update calculator screen
function updateDisplay() {
    display.innerText = currentInput;
    display.value = currentInput;
}

// Clear calculator
function clearCalculator() {
    currentInput = "0";
    firstNumber = null;
    operator = null;
    waitingForNext = false;
    updateDisplay();
}

// Enter number
function enterNumber(number) {

    if (waitingForNext) {
        currentInput = number;
        waitingForNext = false;
    } else {
        currentInput =
            currentInput === "0" ? number : currentInput + number;
    }

    updateDisplay();
}

// Enter decimal
function enterDecimal() {
    if (waitingForNext) {
        currentInput = "0.";
        waitingForNext = false;
    } else if (!currentInput.includes(".")) {
        currentInput += ".";
    }

    updateDisplay();
}

// Select operation
function selectOperator(nextOperator) {

    const inputValue = parseFloat(currentInput);

    if (operator && waitingForNext) {
        operator = nextOperator;
        return;
    }

    if (firstNumber === null) {
        firstNumber = inputValue;
    } else if (operator) {
        const result = calculate(firstNumber, inputValue, operator);

        if (result === null) {
            currentInput = "Error";
            firstNumber = null;
            operator = null;
            waitingForNext = true;
            updateDisplay();
            return;
        }

        currentInput = String(Number(result.toPrecision(12)));
        firstNumber = Number(currentInput);
    }

    waitingForNext = true;
    operator = nextOperator;
    updateDisplay();
}

// Perform calculation
function calculate(a, b, op) {

    if (op === "+") return a + b;
    if (op === "-") return a - b;
    if (op === "*") return a * b;
    if (op === "/") return b === 0 ? null : a / b;
    if (op === "%") return b === 0 ? null : a % b;

    return null;
}

// Equal button
function showResult() {

    if (operator === null || firstNumber === null) return;

    const secondNumber = parseFloat(currentInput);
    const result = calculate(firstNumber, secondNumber, operator);

    if (result === null) {
        currentInput = "Error";
    } else {
        currentInput = String(Number(result.toPrecision(12)));
    }

    firstNumber = null;
    operator = null;
    waitingForNext = true;

    updateDisplay();
}

// Square number
function calculateSquare() {

    const number = parseFloat(currentInput);
    const result = number * number;

    currentInput = String(Number(result.toPrecision(12)));
    firstNumber = null;
    operator = null;
    waitingForNext = true;

    updateDisplay();
}

// Button event listeners
document.querySelectorAll(".buttons button").forEach(button => {

    button.addEventListener("click", function() {

        const action = this.dataset.action;
        const value = this.dataset.value;

        if (action === "number") enterNumber(value);
        else if (action === "decimal") enterDecimal();
        else if (action === "operator") selectOperator(value);
        else if (action === "calculate") showResult();
        else if (action === "square") calculateSquare();
        else if (action === "clear") clearCalculator();

    });

});

// Initial display
updateDisplay();

// Keyboard support
document.addEventListener("keydown", function(event) {
    const key = event.key;

    if (key >= "0" && key <= "9") {
        enterNumber(key);
    } 
    else if (key === ".") {
        enterDecimal();
    } 
    else if (["+", "-", "*", "/", "%"].includes(key)) {
        selectOperator(key);
    } 
    else if (key === "Enter" || key === "=") {
        showResult();
    } 
    else if (key === "Escape") {
        clearCalculator();
    } 
    else if (key === "Backspace") {
        currentInput = currentInput.length > 1
            ? currentInput.slice(0, -1)
            : "0";
        updateDisplay();
    }
});