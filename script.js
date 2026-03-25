const balance = document.getElementById('balance');
const money_plus = document.getElementById('money-plus');
const money_minus = document.getElementById('money-minus');
const list = document.getElementById('list');
const form = document.getElementById('form');
const text = document.getElementById('text');
const amount = document.getElementById('amount');

// Income form variables
const incomeForm = document.getElementById('income-form');
const incomeText = document.getElementById('incomeText');
const incomeAmount = document.getElementById('incomeAmount');
const addIncomeBtn = document.getElementById('add-income-btn');

let transactions = [];

// Add Expense Transaction
function addTransaction(e) {
    e.preventDefault();

    if (text.value.trim() === '' || amount.value.trim() === '') {
        alert('Please enter valid expense details');
        return;
    }

    const transaction = {
        id: generateID(),
        text: text.value,
        amount: -Math.abs(amount.value) // Always negative for expenses
    };

    transactions.push(transaction);
    addTransactionDOM(transaction);
    updateValues();
    text.value = '';
    amount.value = '';
}

// Add Income Transaction
function addIncome() {
    if (incomeText.value.trim() === '' || incomeAmount.value.trim() === '') {
        alert('Please enter valid income details');
        return;
    }

    const incomeTransaction = {
        id: generateID(),
        text: incomeText.value,
        amount: +incomeAmount.value // Always positive for income
    };

    transactions.push(incomeTransaction);
    addTransactionDOM(incomeTransaction);
    updateValues();
    incomeText.value = '';
    incomeAmount.value = '';
}

// Generate random ID
function generateID() {
    return Math.floor(Math.random() * 1000000);
}

// Add transaction to DOM
function addTransactionDOM(transaction) {
    const sign = transaction.amount < 0 ? '-' : '+';
    const item = document.createElement('li');

    item.classList.add(transaction.amount < 0 ? 'minus' : 'plus');
    item.innerHTML = `
        ${transaction.text} 
        <span>${sign}RS${Math.abs(transaction.amount)}</span>
        <button class="delete-btn" onclick="removeTransaction(${transaction.id})">x</button>
    `;

    list.appendChild(item);
}

// Update balance, income, and expense
function updateValues() {
    const amounts = transactions.map(transaction => transaction.amount);

    const total = amounts.reduce((acc, item) => acc + item, 0);
    const incomeTotal = amounts
        .filter(item => item > 0)
        .reduce((acc, item) => acc + item, 0)
        .toFixed(2);
    const expenseTotal = (
        amounts
            .filter(item => item < 0)
            .reduce((acc, item) => acc + item, 0) * -1
    ).toFixed(2);

    balance.innerText = `RS${total.toFixed(2)}`;
    money_plus.innerText = `+RS${incomeTotal}`;
    money_minus.innerText = `-RS${expenseTotal}`;
}

// Remove transaction by ID
function removeTransaction(id) {
    transactions = transactions.filter(transaction => transaction.id !== id);
    init();
}

// Init app
function init() {
    list.innerHTML = '';
    transactions.forEach(addTransactionDOM);
    updateValues();
}

init();

// Event Listeners
form.addEventListener('submit', addTransaction);
addIncomeBtn.addEventListener('click', addIncome);
