// store calculations
let historyList = [];

// ask for the numbers
function promptForTwoNumbers() {

    let Number1 = prompt("Enter the first number");
    let num1 = Number(Number1);

    if(!num1 && num1 !== 0) {
    alert("Enter a valid number");
    return;
}

    let Number2 = prompt("Enter the second number");
    let num2 = Number(Number2);

    if(!num2 && num2 !== 0) {
    alert("Enter a valid number");
    return;
}


    return {
        num1: num1,
        num2: num2
    };
}

// ADD
function addNumbers() {
    let calculations = promptForTwoNumbers();

    if(!calculations) {
        return;  
    }

    let results = calculations.num1 + calculations.num2;

    alert(`The answer is: ${results}`);

    let historyText = `${calculations.num1} + ${calculations.num2} = ${results}`;
    historyList.push(historyText);
}

// SUBTRACT
function subtractNumbers() {
    let calculations = promptForTwoNumbers();

    if(!calculations) {
        return;
    }

    let results = calculations.num1 - calculations.num2;

    alert(`The answer is: ${results}`);

    let historyText = `${calculations.num1} - ${calculations.num2} = ${results}`;
    historyList.push(historyText);
}

// MULTIPLY
function multiplyNumbers() {
    let calculations = promptForTwoNumbers();

    if(!calculations) {
        return;
    }

    let results = calculations.num1 * calculations.num2;

    alert(`The answer is: ${results}`);

    let historyText = `${calculations.num1} * ${calculations.num2} = ${results}`;
    historyList.push(historyText);
}

// DIVIDE
function divideNumbers() {
    let calculations = promptForTwoNumbers();

    if(!calculations) {
        return;
    }

    if(calculations.num2 === 0) {
        alert("Cannot divide a number by zero.");
        return;
    }

    let results = calculations.num1 / calculations.num2;

    alert(`The answer is: ${results}`);

    let historyText = `${calculations.num1} / ${calculations.num2} = ${results}`;
    historyList.push(historyText);
}

// SHOW HISTORY 
function showHistory() {

    if(historyList.length === 0) {
        alert("No history yet.");
        return;
    }

    let message = `Calculation History ${historyList}`;

    alert(message);
}
