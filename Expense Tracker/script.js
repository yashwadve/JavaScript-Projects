// DOM ELEMENTS

//form elements 
const expenseForm = document.getElementById("expenseForm");

const categoryInput = document.getElementById("category");
const amountInput = document.getElementById("amount");
const dateInput = document.getElementById("date");

//message elements 
const categoryError = document.getElementById("categoryError");
const amountError = document.getElementById("amountError");
const dateError = document.getElementById("dateError");

//transaction table elements
const transactionsBody = document.getElementById("transactionsBody");

//header elements 
const totalSpent = document.getElementById("totalSpent");
const expenseCount = document.getElementById("expenseCount");

//Search & Filter Elements
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

const today = new Date().toISOString().split("T")[0];

dateInput.max = today;


let expenses = [];

//validate form 
function validateForm() {
    const category = categoryInput.value;
    const amount = amountInput.value;
    const date = dateInput.value;

    let isValid = true;

    // Category validation
    if (!category) {
        categoryError.textContent = "Please select a category";
        isValid = false;
    } else {
        categoryError.textContent = "";
    }

    // Amount validation
    if (!amount) {
        amountError.textContent = "Please enter an amount";
        isValid = false;
    } else if (isNaN(amount) || Number(amount) <= 0) {
        amountError.textContent = "Amount must be greater than 0";
        isValid = false;
    } else {
        amountError.textContent = "";
    }

    // Date validation
    if (!date) {
        dateError.textContent = "Please select a date";
        isValid = false;
    } else {
        dateError.textContent = "";
    }

    return isValid;
}

//add expenses 
function addExpense(newExpense) {
    return [...expenses, newExpense];
}

//delete expenses 
function deleteExpense(id) {
    return expenses.filter(
        (expense) => expense.id !== id
    );
}

//calculate total
function calculateTotal(expenseList) {
    const totalAmount = expenseList.reduce((sum, expense) => {
        return sum + expense.amount;
    }, 0);

    return totalAmount;
}

//calculte total by category 
function calculateByCategory(expenseList) {
    const categoryTotals = expenseList.reduce((totals, expense) => {
        const category = expense.category;

        if (totals[category]) {
            totals[category] += expense.amount;
        } else {
            totals[category] = expense.amount;
        }

        return totals;
    }, {});

    return categoryTotals;
}

//filter expenses
function filterExpenses(expenseList, searchTerm, category) {
    return expenseList.filter((expense) => {

        const matchesSearch =
            expense.category
                .toLowerCase()
                .includes(searchTerm.toLowerCase()) ||

            expense.amount
                .toString()
                .includes(searchTerm);

        const matchesCategory =
            category === "all" ||
            expense.category === category;

        return matchesSearch && matchesCategory;
    });
}


//render transaction 
function renderTransactions(expenseList) {
    transactionsBody.innerHTML = "";

    expenseList.forEach((expense) => {

        const row = document.createElement("tr");

        row.dataset.id = expense.id;

        const categoryClass =
            expense.category.toLowerCase();

        row.innerHTML = `
            <td>
                <span class="category-badge ${categoryClass}">
                    ● ${expense.category}
                </span>
            </td>

            <td class="amount-cell">
                ₹${expense.amount}
            </td>

            <td class="date-cell">
                ${formatDate(expense.date)}
            </td>   

            <td class="action-cell">
                <button class="delete-btn" aria-label="Delete expense">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
            xmlns="http://www.w3.org/2000/svg">
                    <path d="M3 6H21" stroke="currentColor" stroke-width="1.8"
                stroke-linecap="round" />
                    <path d="M8 6V4C8 3.44772 8.44772 3 9 3H15C15.5523 3 16 3.44772 16 4V6"
                stroke="currentColor" stroke-width="1.8" />
                <path
                d="M19 6L18.2 20C18.14 20.88 17.4 21.5 16.52 21.5H7.48C6.6 21.5 5.86 20.88 5.8 20L5 6"
                stroke="currentColor" stroke-width="1.8"
                stroke-linecap="round" />
            </svg>
        </button>
    </td>
        `;

        transactionsBody.appendChild(row);
    });
}

//render total
function renderTotal(expenseList) {
    const total =
        calculateTotal(expenseList);

    totalSpent.textContent = `₹${total}`;
}

//render breakdown 
function renderBreakdown(expenseList) {

    const categoryTotals = calculateByCategory(expenseList);

    const breakdownCards = document.querySelectorAll(".breakdown-card");

    // Find highest category amount
    const maxAmount = Math.max(
        ...Object.values(categoryTotals),
        1
    );

    breakdownCards.forEach((card) => {

        const category = card.dataset.category;

        const amount = categoryTotals[category] || 0;

        const amountElement =
            card.querySelector(".breakdown-amount");

        // Update amount text
        amountElement.textContent = `₹${amount}`;

        const fill =
            card.querySelector(".breakdown-fill");

        // Calculate percentage
        const percentage =
            (amount / maxAmount) * 100;

        // Update bar width
        fill.style.width = `${percentage}%`;
    });
}


//render function
function render(expenseList = expenses) {

    renderTransactions(expenseList);

    renderTotal(expenses);

    renderBreakdown(expenses);

    updateExpenseCount(expenseList);
}


//update count
function updateExpenseCount(expenseList) {

    expenseCount.textContent =
        `${expenseList.length} expenses`;
}

//format date
function formatDate(dateString) {

    return new Date(dateString)
        .toLocaleDateString(
            "en-IN",
            {
                day: "numeric",
                month: "short",
                year: "numeric"
            }
        );
}

//apply filters
function applyFilters() {

    const searchTerm =
        searchInput.value;

    const category =
        categoryFilter.value;

    // console.log(searchTerm);
    // console.log(category);

    const filteredExpenses =
        filterExpenses(
            expenses,
            searchTerm,
            category
        );

    // console.log(filteredExpenses);

    render(filteredExpenses);
}

expenseForm.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!validateForm()) {
        return;
    }

    const newExpense = {
        id: Date.now(),
        category: categoryInput.value,
        amount: Number(amountInput.value),
        date: dateInput.value
    };

    expenses = addExpense(newExpense);

    saveExpenses();

    render();

    expenseForm.reset();
});


transactionsBody.addEventListener("click", (e) => {

    const deleteBtn =
        e.target.closest(".delete-btn");

    if (!deleteBtn) {
        return;
    }

    const row =
        deleteBtn.closest("tr");

    const id =
        Number(row.dataset.id);

    expenses =
        deleteExpense(id);

    saveExpenses();

    render();

});


searchInput.addEventListener(
    "keyup", applyFilters
);

categoryFilter.addEventListener(
    "change", applyFilters
);

function saveExpenses() {
    localStorage.setItem(
        "expenses",
        JSON.stringify(expenses)
    );
}

function loadExpenses() {

    const savedExpenses =
        localStorage.getItem("expenses");

    if (savedExpenses) {
        expenses =
            JSON.parse(savedExpenses);
    }
}

loadExpenses();

render();