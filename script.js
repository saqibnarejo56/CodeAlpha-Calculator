const display = document.getElementById('display');
const expression = document.getElementById('expression');
const buttons = document.querySelectorAll('.btn');

let currentValue = '0';
let previousValue = '';
let operator = '';
let shouldResetDisplay = false;

function updateDisplay() {
  display.textContent = currentValue;
}

function inputNumber(number) {
  if (currentValue === 'Error' || shouldResetDisplay) {
    currentValue = number;
    shouldResetDisplay = false;
  } else if (currentValue === '0') {
    currentValue = number;
  } else if (currentValue.replace('-', '').replace('.', '').length < 14) {
    currentValue += number;
  }

  updateDisplay();
}

function inputDecimal() {
  if (currentValue === 'Error' || shouldResetDisplay) {
    currentValue = '0';
    shouldResetDisplay = false;
  }

  if (!currentValue.includes('.')) {
    currentValue += '.';
    updateDisplay();
  }
}

function chooseOperator(nextOperator) {
  if (currentValue === 'Error') return;

  if (operator && previousValue && !shouldResetDisplay) {
    calculate();

    if (currentValue === 'Error') return;
  }

  previousValue = currentValue;
  operator = nextOperator;
  shouldResetDisplay = true;

  expression.textContent = `${previousValue} ${getOperatorSymbol(operator)}`;
}

function calculate() {
  if (!operator || previousValue === '' || currentValue === 'Error') {
    return;
  }

  const firstNumber = Number(previousValue);
  const secondNumber = Number(currentValue);

  let result;

  switch (operator) {
    case '+':
      result = firstNumber + secondNumber;
      break;

    case '-':
      result = firstNumber - secondNumber;
      break;

    case '*':
      result = firstNumber * secondNumber;
      break;

    case '/':
      if (secondNumber === 0) {
        showError('Cannot divide by zero');
        return;
      }

      result = firstNumber / secondNumber;
      break;

    default:
      return;
  }

  expression.textContent = `${previousValue} ${getOperatorSymbol(operator)} ${currentValue} =`;

  currentValue = formatResult(result);
  previousValue = '';
  operator = '';
  shouldResetDisplay = true;

  updateDisplay();
}

function percentage() {
  if (currentValue === 'Error') return;

  expression.textContent = `${currentValue}% =`;
  currentValue = formatResult(Number(currentValue) / 100);

  previousValue = '';
  operator = '';
  shouldResetDisplay = true;

  updateDisplay();
}

function squareRoot() {
  if (currentValue === 'Error') return;

  const number = Number(currentValue);

  if (number < 0) {
    showError('Invalid square root');
    return;
  }

  expression.textContent = `√${currentValue} =`;
  currentValue = formatResult(Math.sqrt(number));

  previousValue = '';
  operator = '';
  shouldResetDisplay = true;

  updateDisplay();
}

function backspace() {
  if (currentValue === 'Error') {
    clearCalculator();
    return;
  }

  if (shouldResetDisplay) {
    shouldResetDisplay = false;
    previousValue = '';
    operator = '';
    expression.textContent = '';
  }

  if (currentValue.length === 1 || (currentValue.startsWith('-') && currentValue.length === 2)) {
    currentValue = '0';
  } else {
    currentValue = currentValue.slice(0, -1);
  }

  updateDisplay();
}

function clearCalculator() {
  currentValue = '0';
  previousValue = '';
  operator = '';
  shouldResetDisplay = false;

  expression.textContent = '';
  updateDisplay();
}

function formatResult(number) {
  if (!Number.isFinite(number)) {
    return 'Error';
  }

  return String(Number(number.toFixed(10)));
}

function showError(message) {
  currentValue = 'Error';
  previousValue = '';
  operator = '';
  shouldResetDisplay = true;

  expression.textContent = message;
  updateDisplay();
}

function getOperatorSymbol(value) {
  const symbols = {
    '+': '+',
    '-': '−',
    '*': '×',
    '/': '÷',
  };

  return symbols[value];
}

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    const number = button.dataset.number;
    const selectedOperator = button.dataset.operator;
    const action = button.dataset.action;

    if (number !== undefined) {
      inputNumber(number);
      return;
    }

    if (selectedOperator) {
      chooseOperator(selectedOperator);
      return;
    }

    if (action === 'decimal') inputDecimal();
    if (action === 'calculate') calculate();
    if (action === 'clear') clearCalculator();
    if (action === 'backspace') backspace();
    if (action === 'percentage') percentage();
    if (action === 'square-root') squareRoot();
  });
});

document.addEventListener('keydown', (event) => {
  const key = event.key;

  if (/^[0-9]$/.test(key)) {
    inputNumber(key);
    return;
  }

  if (key === '.') {
    inputDecimal();
    return;
  }

  if (['+', '-', '*', '/'].includes(key)) {
    chooseOperator(key);
    return;
  }

  if (key === 'Enter' || key === '=') {
    event.preventDefault();
    calculate();
    return;
  }

  if (key === 'Backspace') {
    backspace();
    return;
  }

  if (key === 'Escape') {
    clearCalculator();
    return;
  }

  if (key === '%') {
    percentage();
  }
});
