// 1. DOM Elements Selection
const balanceDisplay = document.querySelector(".card > h2");
const incomeDisplay = document.querySelector(".box.income h2");
const expenseDisplay = document.querySelector(".box.expense h2");
const historyList = document.querySelector(".history-list");
const textinput = document.querySelector(".value");
const amountinput = document.querySelector(".value-one");
const addbtn = document.querySelector(".btn");

// 2. Global State Variables
let transactions = [];
let idCounter = 0;

// 3. Add Transaction Logic
function addTransaction() {
    const inputvalue = textinput.value.trim();
    const amount = parseFloat(amountinput.value);

    // Validation Check
    if (inputvalue === "" || isNaN(amount)) {
        alert("Please enter both description and amount!");
        return;
    }

    idCounter++;
    const newtransaction = {
        id: idCounter,
        text: inputvalue,
        amount: amount
    };

    // Data array mein push kiya
    transactions.push(newtransaction);

    // CRITICAL FIX: Data push karne ke baad UI ko chalana zaroori hai!
    renderUI();

    // Inputs ko khali karna
    textinput.value = "";
    amountinput.value = "";
}

// 4. UI Rendering Engine
function renderUI() {
    // Purani list saaf karna taaki double items na dikhein
    historyList.innerHTML = "";

    let balance = 0;
    let income = 0;
    let expense = 0;

    // Har loop ke item ko screen par render karna aur calculations karna
    transactions.forEach(function (item) {
        balance += item.amount;
        if (item.amount > 0) {
            income += item.amount;
        } else {
            expense += item.amount;
        }

        // Dynamic HTML elements create karna
        const li = document.createElement("li");
        li.className = "three";

        const sign = item.amount > 0 ? "+" : "";

        li.innerHTML = `
            <span>${item.text}</span>
            <span class="Amount">${sign}$${item.amount}</span>
            <button class="delete" onclick="deleteTransaction(${item.id})">X</button>
        `;

        historyList.appendChild(li);
    });

    // Final calculated numbers ko dashboard par print karna
    balanceDisplay.innerText = `$${balance.toFixed(2)}`;
    incomeDisplay.innerText = `$${income.toFixed(2)}`;
    expenseDisplay.innerText = `$${Math.abs(expense).toFixed(2)}`;
}

// 5. Delete Action Logic
function deleteTransaction(id) {
    transactions = transactions.filter(function (item) {
        return item.id !== id;
    });
    renderUI();
}

// 6. Event Listener Setup
addbtn.addEventListener("click", addTransaction);