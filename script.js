
const currentDisplay = document.getElementById("current");
const previousDisplay = document.getElementById("previous");

let currentValue = "0";
let previousValue = "";
let operator = null;
let shouldReset = false;

function updateDisplay() {
    currentDisplay.textContent = currentValue;
}

function addNumber(number) {
    if (currentValue === "Error") {
        currentValue = "0";
    }

    if (shouldReset) {
        currentValue = number;
        shouldReset = false;
    } else {
        currentValue = currentValue === "0"
            ? number
            : currentValue + number;
    }

    updateDisplay();
}

function addDecimal() {
    if (shouldReset || currentValue === "Error") {
        currentValue = "0";
        shouldReset = false;
    }

    if (!currentValue.includes(".")) {
        currentValue += ".";
    }

    updateDisplay();
}

function chooseOperator(selectedOperator) {
    if (currentValue === "Error") return;

    if (operator !== null && !shouldReset) {
        calculate();
    }

    previousValue = currentValue;
    operator = selectedOperator;
    previousDisplay.textContent =
        previousValue + " " + operator;
    shouldReset = true;
}

function calculate() {
    if (operator === null || shouldReset) return;

    const first = parseFloat(previousValue);
    const second = parseFloat(currentValue);
    let result;

    switch (operator) {
        case "+":
            result = first + second;
            break;
        case "-":
            result = first - second;
            break;
        case "*":
            result = first * second;
            break;
        case "/":
            result = second === 0 ? "Error" : first / second;
            break;
    }

    currentValue = result === "Error"
        ? "Error"
        : String(Number(result.toPrecision(10)));

    previousDisplay.textContent = "";
    operator = null;
    previousValue = "";
    shouldReset = true;

    updateDisplay();
}

function clearCalculator() {
    currentValue = "0";
    previousValue = "";
    operator = null;
    shouldReset = false;
    previousDisplay.textContent = "";
    updateDisplay();
}

function deleteNumber() {
    if (currentValue === "Error" || shouldReset) {
        currentValue = "0";
        shouldReset = false;
    } else {
        currentValue = currentValue.length > 1
            ? currentValue.slice(0, -1)
            : "0";
    }

    updateDisplay();
}

function percentage() {
    if (currentValue !== "Error") {
        currentValue = String(parseFloat(currentValue) / 100);
        updateDisplay();
    }
}

function changeSign() {
    if (currentValue !== "Error" && currentValue !== "0") {
        currentValue = String(parseFloat(currentValue) * -1);
        updateDisplay();
    }
}

document.querySelectorAll("[data-number]").forEach(button => {
    button.addEventListener("click", () => {
        addNumber(button.dataset.number);
    });
});

document.querySelectorAll("[data-operator]").forEach(button => {
    button.addEventListener("click", () => {
        chooseOperator(button.dataset.operator);
    });
});

document.querySelector('[data-action="decimal"]')
    .addEventListener("click", addDecimal);

document.querySelector('[data-action="equals"]')
    .addEventListener("click", calculate);

document.querySelector('[data-action="clear"]')
    .addEventListener("click", clearCalculator);

document.querySelector('[data-action="delete"]')
    .addEventListener("click", deleteNumber);

document.querySelector('[data-action="percent"]')
    .addEventListener("click", percentage);

document.querySelector('[data-action="sign"]')
    .addEventListener("click", changeSign);
