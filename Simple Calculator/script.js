//Required elements 
const displayValue = document.querySelector("#display-value");

const clearBtn = document.querySelector(".key-clear");
const backSpaceBtn = document.querySelector(".backspace-btn");
const percentageBtn = document.querySelector(".percent-btn");
const equalBtn = document.querySelector(".key-equals");

const numbersBtn = document.querySelectorAll(".key-number");
const operatorsBtn = document.querySelectorAll(".key-operator");

const darkModeBtn = document.querySelector(".dark-mode-toggle");
const modeText = document.querySelector(".mode-text");

//Independant elements 
let currentNumber = "";
let previousNumber = "";
let operator = "";

// Number buttons
numbersBtn.forEach(button => {
    button.addEventListener("click", handleNumber);
});

// Operator buttons
operatorsBtn.forEach(button => {
    button.addEventListener("click", handleOperator);
});

// Equals button
equalBtn.addEventListener("click", calculateResult);

// Clear button
clearBtn.addEventListener("click", clearCalculator);


//Number handler
function handleNumber(event) {
    const value = event.target.textContent;

    currentNumber += value;

    if(operator === ""){
        displayValue.textContent = currentNumber;
    } else{
        displayValue.textContent = `${previousNumber}${operator}${currentNumber}`;
    }

}

//Operator handler
function handleOperator(event) {

    if(currentNumber === "" && previousNumber !== ""){
        operator = event.target.textContent;
        displayValue.textContent = `${previousNumber}${operator}`;
        return;
    }

    if(currentNumber === "") return;

    operator = event.target.textContent;
    previousNumber = currentNumber;
    currentNumber = "";

    displayValue.textContent = `${previousNumber}${operator}`;
}

//Calculation
function calculateResult() {
    // console.log(previousNumber);
    // console.log(operator);
    // console.log(currentNumber);

    // Your calculation logic goes here
    let result;

    const first = Number(previousNumber);
    const second = Number(currentNumber);

    if (operator === "+") {
        result = first + second;
    }
    else if (operator === "−") {
        result = first - second;
    }
    else if (operator === "×") {
        result = first * second;
    }
    else if (operator === "÷") {
        result = first / second;
    }

    if (!Number.isInteger(result)) {
    result = Number(result.toFixed(4));
}

    displayValue.textContent = result;

    currentNumber = result.toString();
    previousNumber = "";
    operator = "";

}

//Reset calculator 
function clearCalculator() {
    currentNumber = "";
    previousNumber = "";
    operator = "";

    displayValue.textContent = "0";
}

backSpaceBtn.addEventListener("click", backspace);

//Backspace function 
function backspace() {

    if(currentNumber !== ""){
        currentNumber = currentNumber.slice(0, -1);
    }

    if(operator === ""){
        displayValue.textContent = currentNumber || "0";
    } else {
        displayValue.textContent =
        `${previousNumber}${operator}${currentNumber}`;
    }
}


percentageBtn.addEventListener("click", percentage);

//For percentage
function percentage() {

    if(currentNumber === "") return;

    currentNumber = (Number(currentNumber) / 100).toString();

    if(operator === ""){
        displayValue.textContent = currentNumber;
    } else {
        displayValue.textContent =
        `${previousNumber}${operator}${currentNumber}`;
    }
}


darkModeBtn.addEventListener("click", toggleTheme);

//Switching mode
function toggleTheme() {

    document.body.classList.toggle("light-mode");

    if(document.body.classList.contains("light-mode")){
        modeText.textContent = "Light Mode";
    } else {
        modeText.textContent = "Dark Mode";
    }

}