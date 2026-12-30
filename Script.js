// GET THE DISPLAY

const display = document.getElementById("display");

// CALCULATOR VARIABLES

let currentInput = "0";
let previousInput = "";
let operator = null;
let shouldReset = false;

const historyList = document.getElementById("historyList");

// UPDATE DISPLAY

function updateDisplay() {
    display.value = currentInput;
}


// HANDLE NUMBER BUTTONS

function enterNumber(number) {

    if (shouldReset) {
        currentInput = number;
        shouldReset = false;    }

    else if (currentInput === "0") {
        currentInput = number;
    }

    else {
        currentInput += number;
    }

    updateDisplay();
}


// HANDLE DECIMAL BUTTON

function enterDecimal() {

    if (shouldReset) {
        currentInput = "0";
        shouldReset = false;
    }

    if (!currentInput.includes(".")) {
        currentInput += ".";
    }

    updateDisplay();
}


// HANDLE OPERATORS

function chooseOperator(selectedOperator) {

    if (operator !== null && !shouldReset) {
        calculate();
    }

    previousInput = currentInput;
    operator = selectedOperator;
    shouldReset = true;
}


// PERFORM CALCULATION

function calculate() {

    if (operator === null) return;
const calculation = `${previousInput} ${operator} ${currentInput}`;
  
    const first = Number(previousInput);
    const second = Number(currentInput);

    let result;

    switch (operator) {

        case "+":
            result = first + second;
            break;

        case "−":
            result = first - second;
            break;

        case "×":            result = first * second;
            break;

        case "÷":
            if (second === 0) {
                currentInput = "Cannot divide by zero";
                operator = null;
                previousInput = "";
                shouldReset = true;
                updateDisplay();
                return;
            }
            result = first / second;
            break;
        case "^":
    result = first ** second;
    break;
    }

    currentInput = String(        Number(result.toPrecision(12))
    );
addToHistory(`${calculation} = ${currentInput}`);
  
    operator = null;
    previousInput = "";
    shouldReset = true;

    updateDisplay();
}

// HANDLE BUTTON CLICKS - INSTANT RESPONSE

const buttonsContainer = document.querySelector(".buttons");

buttonsContainer.addEventListener("click", function(event) {

    const button = event.target.closest("button");

    if (!button || !buttonsContainer.contains(button)) return;

    const value = button.textContent.trim();

    if (/^\d$/.test(value)) {
        enterNumber(value);
    }

    else if (value === ".") {
        enterDecimal();
    }

    else if (["+", "−", "×", "÷", "^"].includes(value)) {
        chooseOperator(value);
    }

    else if (value === "=") {
        calculate();
    }
      else if (value === "%") {
    currentInput = String(Number(currentInput) / 100);
    shouldReset = true;
    updateDisplay();
}
else if (value === "√") {
    const number = Number(currentInput);

    if (number < 0) {
        currentInput = "Invalid input";
    } else {
        currentInput = String(Math.sqrt(number));
    }

    shouldReset = true;
    updateDisplay();
}

else if (value === "x²") {
    currentInput = String(Number(currentInput) ** 2);
    shouldReset = true;
    updateDisplay();
}

else if (value === "+/−") {
    if (currentInput !== "0") {
        currentInput = String(-Number(currentInput));
    }

    updateDisplay();
}
// RECIPROCAL FUNCTION

else if (value === "1/x") {

    const number = Number(currentInput);

    if (number === 0) {
        currentInput = "Cannot divide by zero";
    } else {
        currentInput = String(1 / number);
    }

    shouldReset = true;
    updateDisplay();
}

// FACTORIAL FUNCTION

else if (value === "n!") {

    const number = Number(currentInput);

    if (
        !Number.isInteger(number) ||
        number < 0 ||
        number > 170
    ) {
        currentInput = "Invalid input";
    }

    else {
        let result = 1;

        for (let i = 1; i <= number; i++) {
            result *= i;
        }

        currentInput = String(result);
    }

    shouldReset = true;
    updateDisplay();
}

// EULER'S NUMBER

else if (value === "e") {

    currentInput = String(Math.E);

    shouldReset = true;
    updateDisplay();
}
    else if (value === "C") {
        currentInput = "0";
        previousInput = "";
        operator = null;
        shouldReset = false;
        updateDisplay();
    }

    else if (value === "⌫") {
        if (shouldReset) return;

        currentInput = currentInput.length > 1
            ? currentInput.slice(0, -1)
            : "0";

        updateDisplay();
    }
else if (value === "sin") {
    currentInput = String(Math.sin(Number(currentInput) * Math.PI / 180));
    shouldReset = true;
    updateDisplay();
}

else if (value === "cos") {
    currentInput = String(Math.cos(Number(currentInput) * Math.PI / 180));
    shouldReset = true;
    updateDisplay();
}

else if (value === "tan") {
    currentInput = String(Math.tan(Number(currentInput) * Math.PI / 180));
    shouldReset = true;
    updateDisplay();
}

else if (value === "log") {
    currentInput = String(Math.log10(Number(currentInput)));
    shouldReset = true;
    updateDisplay();
}

else if (value === "ln") {
    currentInput = String(Math.log(Number(currentInput)));
    shouldReset = true;
    updateDisplay();
}

else if (value === "π") {
    currentInput = String(Math.PI);
    shouldReset = true;
    updateDisplay();
}
});

// KEYBOARD SUPPORT

document.addEventListener("keydown", function(event) {

    const key = event.key;

    // Number keys

    if (key >= "0" && key <= "9") {
        enterNumber(key);
    }

    // Decimal
    else if (key === ".") {
        enterDecimal();
    }

    // Operators

    else if (key === "+") {
        chooseOperator("+");
    }

    else if (key === "-") {
        chooseOperator("−");    }
    else if (key === "*") {
        chooseOperator("×");
    }

    else if (key === "/") {
        event.preventDefault();
        chooseOperator("÷");
    }

    // Calculate
    else if (key === "Enter" || key === "=") {
        calculate();
    }

    // Clear

    else if (key === "Escape") {
        currentInput = "0";
        previousInput = "";
        operator = null;
        shouldReset = false;
        updateDisplay();
    }

    // Delete last digit

    else if (key === "Backspace") {

        if (!shouldReset) {
            currentInput = currentInput.length > 1
                ? currentInput.slice(0, -1)
                : "0";

            updateDisplay();
        }

    }

});
// ADD CALCULATION TO HISTORY

function addToHistory(calculation) {

    const item = document.createElement("li");

    const result = calculation.split(" = ").pop();

    // CALCULATION TEXT
    const calculationText = document.createElement("span");

    calculationText.textContent = calculation;
    calculationText.style.cursor = "pointer";

    // CLICK TO REUSE RESULT
    calculationText.addEventListener("click", function() {

        currentInput = result;
        shouldReset = true;
        updateDisplay();

    });

    // DELETE BUTTON
    const deleteButton = document.createElement("button");

    deleteButton.textContent = "×";
    deleteButton.type = "button";

    deleteButton.addEventListener("click", function(event) {

        event.stopPropagation();
        item.remove();

    });

    item.appendChild(calculationText);
    item.appendChild(deleteButton);

    historyList.prepend(item);
}
// CLEAR CALCULATION HISTORY

const clearHistoryButton =
    document.getElementById("clearHistory");

clearHistoryButton.addEventListener("click", function() {

    historyList.innerHTML = "";

});
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function() {
    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeToggle.textContent = "Switch to Dark Mode";
    } else {
        themeToggle.textContent = "Switch to Light Mode";
    }
});
