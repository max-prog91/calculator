const display = document.querySelector(".calc-display");
const numbers = document.querySelectorAll(".calc-number");
const operators = document.querySelectorAll(".calc-operator");
const ac = document.querySelector(".calc-ac");
const del = document.querySelector(".calc-del");
const equals = document.querySelector(".calc-equals");


let current = '';
numbers.forEach(btn => btn.addEventListener("click", () => {
	current += btn.dataset.value;
	display.textContent = current;
}));

operators.forEach(opertor => opertor.addEventListener("click", () => {
	let lastSym = current.at(-1);
	let currentSym = opertor.dataset.value;

	if(current === "" && currentSym !== "-") return;
	if(isOperator(lastSym) && currentSym !== "-") {
		current = current.slice(0, -1);
	}

	current += opertor.dataset.value;
	display.textContent = current;
}));

ac.addEventListener("click", () => {
	current = "";
	display.textContent = current;
});

del.addEventListener("click", () => {
	current = current.slice(0, -1);
	display.textContent = current;
})

equals.addEventListener("click", () => {
	let lastSym = current.at(-1);

	if(isOperator(lastSym)) {
		current = current.slice(0, -1);
	}
	
	let tokens = getTokens();
	console.log(tokens);
});

let mathOperations = (firsArg, secondArg, operator) => {
	let firstNum = parseFloat(firsArg);
	let secondNum = parseFloat(secondArg);
	let result = 0;

	if(secondNum === 0 && operator === "/") {
		return "error, divided by 0!";
	} 

	switch(operator) {
		case "+":
		result = firstNum + secondNum;
		break;
		case "-":
		result = firstNum - secondNum;
		break;
		case "*":
		result = firstNum * secondNum;
		break;
		case "/":
		result = firstNum / secondNum;
		break;
	}

	return result;
}

let getTokens = () => {
	let num = "";
	let tokens = [];

	for(const token of current) {

		if(!"-+/*".includes(token) || token === "-" && num === "" )	{
			num += token;
		} else {
			if (num !== "") tokens.push(num);
			num = "";
			tokens.push(token);
		}

	}

	if (num !== "")	tokens.push(num);

	return tokens;
}

let isOperator = (char) => {
	return "/*-+".includes(char);
}

//console.log(mathOperations("5", "2", "/"));