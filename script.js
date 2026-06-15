const historyDisplay = document.querySelector("#history-display");
const mainDisplay = document.querySelector("#main-display");

let previousInput = "";
let nextInput = "";
let currentOperator = "";
let isNegative = false;
let isFloat = false;
let isCalculated = false;

document.addEventListener("keypress", (e) => {
	const number = /^[0-9]$/;
	const operator = /^[-+*/]$/;

	switch (true) {
		case number.test(e.key):
			appendNumber(e.key);
			break;
		case operator.test(e.key):
			appendOperator(e.key);
			break;
		case e.key === ".":
			appendPeriod(e.key);
			break;
		case e.key === "n":
			negateNumber();
			break;
		case e.key === "Enter":
			getResult();
			break;
		case e.key === "c":
			e.preventDefault();
			clearAll();
			break;
	}
});

function getResult() {
	if (previousInput === "" || nextInput === "") return;

	calculate();

	isCalculated = true;
}

function calculate() {
	const firstValue = parseFloat(previousInput);
	const secondValue = parseFloat(nextInput);

	let result;

	switch (currentOperator) {
		case "*":
			result = firstValue * secondValue;
			break;
		case "/":
			if (firstValue === 0) {
				mainDisplay.value = "ERROR";
			}
			result = firstValue / secondValue;
			break;
		case "+":
			result = firstValue + secondValue;
			break;
		case "-":
			result = firstValue - secondValue;
			break;
		default:
			return;
	}

	showResult(
		typeof result === "string" ? result : parseFloat(result.toFixed(10)),
	);
}

function showResult(result) {
	previousInput = nextInput;
	nextInput = result;
	currentOperator = "";
	isFloat = false;

	if (result >= 0) {
		isNegative = false;
	} else {
		isNegative = true;
	}

	historyDisplay.value += `${previousInput} =`;
	mainDisplay.value = result;
}

function appendNumber(num) {
	clearOnCalculation();

	nextInput += num;

	mainDisplay.value = parseFloat(nextInput);
}

function appendPeriod() {
	if (isFloat) return;

	clearOnCalculation();

	if (nextInput === "") {
		nextInput = 0;
	}

	isFloat = true;
	nextInput += ".";

	mainDisplay.value = nextInput;
}

function appendOperator(operator) {
	if (nextInput === "") {
		if (currentOperator !== "" && currentOperator !== operator) {
			currentOperator = operator;

			historyDisplay.value = previousInput + operator;
		}

		return;
	}

	calculate();

	previousInput = nextInput;
	currentOperator = operator;
	nextInput = "";
	isFloat = false;
	isCalculated = false;

	historyDisplay.value = parseFloat(previousInput);
	historyDisplay.value += " " + operator + " ";
}

function negateNumber() {
	if (nextInput === "") return;

	if (isNegative) {
		isNegative = false;
		nextInput = Math.abs(nextInput);

		mainDisplay.value = nextInput;

		return;
	}

	isNegative = true;
	nextInput = "-" + nextInput;

	mainDisplay.value = parseFloat(nextInput);
}

function clearAll() {
	previousInput = "";
	nextInput = "";
	currentOperator = "";
	isNegative = false;
	isFloat = false;
	isCalculated = false;

	historyDisplay.value = "";
	mainDisplay.value = "0";
}

function clearOnCalculation() {
	if (isCalculated) {
		clearAll();
	}
}
