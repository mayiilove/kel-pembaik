class Calculator {
    constructor(previousOperandTextElement, currentOperandTextElement) {
        this.previousOperandTextElement = previousOperandTextElement;
        this.currentOperandTextElement = currentOperandTextElement;
        this.clear();
    }
    clear() {
        this.currentOperand = '0';
        this.fullOperationString = ''; 
        this.isResultShown = false; 
        this.updateDisplay();
    }
    delete() {
        if (this.isResultShown) return; 
        if (this.currentOperand.length === 1) {
            this.currentOperand = '0';
        } else {
            this.currentOperand = this.currentOperand.toString().slice(0, -1);
        }
        this.updateDisplay();
    }
    appendNumber(number) {
        if (this.isResultShown) {
            this.clear(); 
        }
        this.isResultShown = false;
        if (number === '.' && this.currentOperand.includes('.')) return;
        if (this.currentOperand === '0' && number !== '.') {
            this.currentOperand = number.toString();
        } else {
            this.currentOperand = this.currentOperand.toString() + number.toString();
        }
        this.updateDisplay();
    }
    chooseOperation(operation) {
        if (this.currentOperand === '' || (this.currentOperand === '0' && this.fullOperationString === '')) return;
        if (this.isResultShown) {
            this.fullOperationString = this.currentOperand;
            this.isResultShown = false;
        } else {
            this.fullOperationString += this.currentOperand;
        }
        this.fullOperationString += ` ${operation} `;
        this.currentOperand = ''; 
        this.updateDisplay();
    }
    compute() {
        if (this.isResultShown || this.fullOperationString === '' || this.currentOperand === '' || this.currentOperand === '0') return;
        this.fullOperationString += this.currentOperand;
        const expression = this.fullOperationString
            .replace(/×/g, '*')
            .replace(/÷/g, '/')
            .replace(/−/g, '-');
        try {
            const result = new Function('return ' + expression)();
            if (!isFinite(result)) {
                throw new Error("Hasil tidak valid");
            }
            const fullHistory = `${this.fullOperationString} =`;
            this.currentOperand = result.toString();
            this.fullOperationString = ''; 
            this.isResultShown = true; 
            this.updateDisplay(fullHistory); 
        } catch (error) {
            this.currentOperandTextElement.innerText = "Error";
            this.previousOperandTextElement.innerText = '';
            this.fullOperationString = '';
            this.currentOperand = '0';
            this.isResultShown = true;
        }
    }
    getDisplayNumber(number) {
        const stringNumber = number.toString();
        if (stringNumber === '') return '';
        const parts = stringNumber.split('.');
        const integerDigits = parseFloat(parts[0]);
        const decimalDigits = parts[1];
        let integerDisplay;
        if (isNaN(integerDigits)) {
            integerDisplay = '';
        } else {
            integerDisplay = integerDigits.toLocaleString('id-ID', { maximumFractionDigits: 0 });
        }
        if (decimalDigits != null) {
            return `${integerDisplay},${decimalDigits}`;
        } else {
            return integerDisplay;
        }
    }
    updateDisplay(fullHistory = null) {
        this.currentOperandTextElement.innerText = this.getDisplayNumber(this.currentOperand) || '0';
        if (fullHistory) {
            this.previousOperandTextElement.innerText = fullHistory;
        } else {
            this.previousOperandTextElement.innerText = this.fullOperationString;
        }
    }
}

const numberButtons = document.querySelectorAll('[data-number]');
const operatorButtons = document.querySelectorAll('[data-operator]');
const equalsButton = document.querySelector('[data-equals]');
const deleteButton = document.querySelector('[data-delete]');
const allClearButton = document.querySelector('[data-all-clear]');
const previousOperandTextElement = document.querySelector('[data-previous-operand]');
const currentOperandTextElement = document.querySelector('[data-current-operand]');
const calculator = new Calculator(previousOperandTextElement, currentOperandTextElement);

numberButtons.forEach(button => { button.addEventListener('click', () => { calculator.appendNumber(button.innerText); }); });
operatorButtons.forEach(button => { button.addEventListener('click', () => { calculator.chooseOperation(button.innerText); }); });
equalsButton.addEventListener('click', () => { calculator.compute(); });
allClearButton.addEventListener('click', () => { calculator.clear(); });
deleteButton.addEventListener('click', () => { calculator.delete(); });

window.addEventListener('keydown', (e) => {
    e.preventDefault(); 
    if (e.key >= 0 && e.key <= 9 || e.key === '.') { calculator.appendNumber(e.key); } 
    else if (e.key === '=' || e.key === 'Enter') { calculator.compute(); } 
    else if (e.key === 'Backspace') { calculator.delete(); } 
    else if (e.key === 'Escape') { calculator.clear(); } 
    else if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') {
        let op = e.key;
        if (op === '*') op = '×';
        if (op === '/') op = '÷';
        if (op === '-') op = '−';
        calculator.chooseOperation(op);
    }
});