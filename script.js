// Basic Calculator Logic

const display = document.getElementById('display');
let currentInput = '';
let lastResult = '';
let resetNext = false;

// Helper function: Update the calculator display
function updateDisplay(value) {
    display.textContent = value;
}

// Helper function: Handle input and calculation logic
function appendInput(value) {
    if (resetNext) {
        currentInput = '';
        resetNext = false;
    }
    // Prevent multiple decimals in a number
    if (value === '.' && currentInput.split(/[\+\-\*\/]/).pop().includes('.')) return;

    currentInput += value;
    updateDisplay(currentInput);
}

function handleOperator(op) {
    if (currentInput === '' && lastResult !== '') {
        currentInput = lastResult;
    }
    // Prevent multiple consecutive operators
    if (/[+\-*/]$/.test(currentInput)) {
        currentInput = currentInput.slice(0, -1);
    }
    currentInput += op;
    updateDisplay(currentInput);
}

function clearInput() {
    currentInput = '';
    lastResult = '';
    updateDisplay('0');
}

function calculate() {
    try {
        // Evaluate the expression safely
        let result = eval(currentInput);
        if (result === Infinity || result === -Infinity) throw new Error("Division by zero");
        result = +result.toFixed(8); // Limit to 8 decimal places
        updateDisplay(result);
        lastResult = result;
        resetNext = true;
    } catch (e) {
        updateDisplay('Error');
        resetNext = true;
    }
}

// Handle button clicks
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const action = btn.getAttribute('data-action');
        const value = btn.getAttribute('data-value');
        switch (action) {
            case 'digit':
                appendInput(value);
                break;
            case 'decimal':
                appendInput(value);
                break;
            case 'operator':
                handleOperator(value);
                break;
            case 'clear':
                clearInput();
                break;
            case 'equals':
                calculate();
                break;
        }
    });
});

// Handle keyboard input
document.addEventListener('keydown', (e) => {
    if (/\d/.test(e.key)) {
        appendInput(e.key);
    } else if (['+', '-', '*', '/'].includes(e.key)) {
        handleOperator(e.key);
    } else if (e.key === '.') {
        appendInput('.');
    } else if (e.key === 'Enter' || e.key === '=') {
        calculate();
    } else if (e.key.toLowerCase() === 'c' || e.key === 'Escape') {
        clearInput();
    }
});