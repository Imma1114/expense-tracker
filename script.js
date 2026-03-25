// Get stored transactions or start with empty array
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// Save transactions to localStorage
function saveTransactions() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

// Render transactions and totals
function renderTransactions() {
    const transactionList = document.getElementById("transactionList");
    let totalIncome = 0;
    let totalExpenses = 0;
    transactionList.innerHTML = "";

    transactions.forEach((t, index) => {
        const amt = Number(t.amount);
        if (t.type === "income") totalIncome += amt;
        else totalExpenses += amt;

        const div = document.createElement("div");
        div.classList.add("transaction", t.type);
        div.innerHTML = `
            <div>${t.name} - ${t.category}: R${amt.toFixed(2)}</div>
            <button type="button" onclick="deleteTransaction(${index})">Delete</button>
        `;
        transactionList.appendChild(div);
    });

    document.getElementById("totalIncome").innerText = `R${totalIncome.toFixed(2)}`;
    document.getElementById("totalExpenses").innerText = `R${totalExpenses.toFixed(2)}`;
    document.getElementById("balance").innerText = `R${(totalIncome - totalExpenses).toFixed(2)}`;

    updateChart(); // Update pie chart
}

// Add new transaction
function addTransaction() {
    const name = document.getElementById("name").value.trim();
    const amount = parseFloat(document.getElementById("amount").value);
    const type = document.getElementById("type").value;
    const category = document.getElementById("category").value;

    if (!name || isNaN(amount) || amount <= 0) {
        alert("Please enter a valid name and amount.");
        return;
    }

    transactions.push({ name, amount: Number(amount), type, category });
    saveTransactions();
    renderTransactions();

    // Clear inputs
    document.getElementById("name").value = "";
    document.getElementById("amount").value = "";
}

// Delete transaction
function deleteTransaction(index) {
    transactions.splice(index, 1);
    saveTransactions();
    renderTransactions();
}

// Pie chart for expenses
let expenseChart;
function updateChart() {
    const ctx = document.getElementById('expenseChart').getContext('2d');

    // Total per category
    const categoryTotals = {};
    transactions.forEach(t => {
        if (t.type === 'expense') {
            categoryTotals[t.category] = (categoryTotals[t.category] || 0) + Number(t.amount);
        }
    });

    const categories = Object.keys(categoryTotals);
    const amounts = Object.values(categoryTotals);

    if (expenseChart) expenseChart.destroy();

    expenseChart = new Chart(ctx, {
    type: 'pie',
    data: {
        labels: categories,
        datasets: [{
            data: amounts,
            backgroundColor: [
                '#FF6384',
                '#36A2EB',
                '#FFCE56',
                '#8BC34A'
            ]
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false, // ✅ important
        plugins: {
            legend: {
                position: 'bottom'
            },
            title: {
                display: true,
                text: 'Expenses by Category'
            }
        }
    }
});
}
// Initial render
renderTransactions();