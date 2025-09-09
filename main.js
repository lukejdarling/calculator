let previousNumber = "";
let currentNumber = "";
let operand = "";

const currentDisplayNumber = document.querySelector(".currentNumber");
const previousDisplayNumber = document.querySelector(".previousNumber");

window.addEventListener('keydown', handleKeypress)

const equal = document.querySelector(".equal");
equal.addEventListener("click", () => {
    if(currentNumber != "" && previousNumber != ""){
        calculate();
    }
});
const decimal = document.querySelector(".decimal");
decimal.addEventListener("click", decimalPoint)
const clear = document.querySelector(".clear");
clear.addEventListener("click", clearNumber);
const numberButtons = document.querySelectorAll(".number");
const operands = document.querySelectorAll(".operand");

numberButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
        handleNumber(e.target.textContent);
    });
});

function handleNumber(number){
    if(currentNumber.length < 11){
        currentNumber += number;
        currentDisplayNumber.textContent = currentNumber;
    }
}

operands.forEach(btn => {
    btn.addEventListener("click", (e) => {
        handleOperator(e.target.textContent);
    });
});

function handleOperator(operand){
    if(previousNumber === ""){
        previousNumber = currentNumber;
        operandCheck(operand);
    } else if (currentNumber === ""){
        operandCheck(operand);
    } else {
        calculate();
        operator = operand;
        currentDisplayNumber.textContent = "0";
        previousDisplayNumber.textContent = previousNumber + " " + operator;
    };
}

function operandCheck(text){
    operand = text;
    previousDisplayNumber.textContent = previousNumber + " " + operand;
    currentDisplayNumber.textContent = "0";
    currentNumber = "";
}

function calculate(){
    previousNumber = Number(previousNumber);
    currentNumber = Number(currentNumber);

    switch(operand){
        case "+":
            previousNumber = previousNumber + currentNumber;
            break;

        case "-":
            previousNumber = previousNumber - currentNumber;
            break;

        case "x":
            previousNumber = previousNumber * currentNumber;
            break;

        case "/":
            if(currentNumber <= 0){
                previousNumber = "Error"
            } else {
                previousNumber = previousNumber / currentNumber;
            }
            break;

        default:
            break;
    }
    previousNumber = previousNumber.toString();
    displayResult();

}

function clearNumber(){
    previousNumber = "";
    currentNumber = "";
    operand = "";
    previousDisplayNumber.textContent = "";
    currentDisplayNumber.textContent = "0";
}

function displayResult(){
    if(previousNumber.length < 11){
        currentDisplayNumber.textContent = previousNumber;
    } else {
        currentDisplayNumber.textContent = previousNumber.slice(0, 10) + "...";
    };
    previousDisplayNumber.textContent = "";
    operator = "";
    currentNumber = "";
}

function decimalPoint(){
    if(!currentNumber.includes('.')){
        currentNumber += ".";
        currentDisplayNumber.textContent = currentNumber;
    }
}

function handleKeypress(e){
    e.preventDefault();
    if(e.key >= 0 && e.key <= 9){
        handleNumber(e.key);
    }
    if(e.key === "Enter" || e.key === "=" && currentNumber != "" && previousNumber != ""){
        calculate();
    }
    if(e.key === "+" || e.key === "-" || e.key === "/"){
        handleOperator(e.key);
    }
    if (e.key === "*"){
        handleOperator("x");
    }
    if(e.key === "."){
        decimalPoint();
    }
    if(e.key === "Backspace"){
        deleteNumber();
    }
}

function deleteNumber(){
    if(currentNumber !== ""){
        currentNumber = currentNumber.slice(0, -1);
        currentDisplayNumber.textContent = currentNumber;
        if(currentNumber === ""){
            currentDisplayNumber.textContent = "0";
        }
    }
    if(currentNumber === "" && previousNumber !== "" && operator === ""){
        previousNumber = previousNumber.slice(0, -1);
        currentDisplayNumber.textContent = previousNumber;
    } 
}