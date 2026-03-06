/**
 * Budgetly Interactive Logic
 * Fully satisfying Task 01, 02, and 03
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. STATE MANAGEMENT
    let state = {
        initialBudget: 0,
        currentBalance: 0,
        expenses: []
    };

    // 2. DOM SELECTORS
    const setupView = document.getElementById('setup-view');
    const dashboardView = document.getElementById('dashboard-view');
    const summaryView = document.getElementById('summary-view');

    const initialBudgetInput = document.getElementById('initial-budget');
    const startBtn = document.getElementById('start-btn');

    const displayBalance = document.getElementById('display-balance');
    const lowFundBadge = document.getElementById('low-fund-badge');

    const expenseInput = document.getElementById('expense-amount');
    const addExpenseBtn = document.getElementById('add-expense-btn');
    const expenseList = document.getElementById('expense-list');

    const finishBtn = document.getElementById('finish-btn');
    const resetBtn = document.getElementById('reset-btn');
    const backBtn = document.getElementById('back-btn');

    const summaryInitial = document.getElementById('summary-initial');
    const summarySpent = document.getElementById('summary-spent');
    const summaryRemaining = document.getElementById('summary-remaining');

    // 3. UTILITY FUNCTIONS
    const formatLKR = (amount) => {
        return new Intl.NumberFormat('en-LK', {
            style: 'currency',
            currency: 'LKR',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(amount);
    };

    const updateUI = () => {
        // [Task 01] Display remaining balance
        displayBalance.textContent = formatLKR(state.currentBalance);

        // [Task 02] If balance < 500 LKR → Print/Display: “Warning: Low Funds”
        if (state.currentBalance < 500) {
            lowFundBadge.classList.remove('hidden');
            displayBalance.style.color = '#ef4444'; // Alarm red
        } else {
            lowFundBadge.classList.add('hidden');
            displayBalance.style.color = 'var(--text-heading)';
        }

        renderExpenses();
    };

    const renderExpenses = () => {
        // Clear list
        if (state.expenses.length === 0) {
            expenseList.innerHTML = '<li class="empty-state">No transactions yet.</li>';
            return;
        }

        expenseList.innerHTML = '';
        [...state.expenses].reverse().forEach((exp, idx) => {
            const li = document.createElement('li');
            li.className = 'expense-item';

            li.innerHTML = `
                <div class="expense-info">
                   <p class="label">Expense #${state.expenses.length - idx}</p>
                   <p class="tagline">Success</p>
                </div>
                <div class="expense-amount">-${formatLKR(exp)}</div>
            `;
            expenseList.appendChild(li);
        });
    };

    // 4. VIEW CONTROLLERS
    const transitionTo = (from, to) => {
        from.classList.add('hidden');
        to.classList.remove('hidden');
        to.animate([
            { opacity: 0, transform: 'scale(0.98)' },
            { opacity: 1, transform: 'scale(1)' }
        ], { duration: 400, easing: 'ease-out' });
    };

    // 5. EVENT LISTENERS

    // [Task 01] Ask for total monthly budget (Setup)
    startBtn.addEventListener('click', () => {
        const val = parseFloat(initialBudgetInput.value);
        if (isNaN(val) || val <= 0) {
            alert("Please enter a valid monthly budget.");
            return;
        }

        state.initialBudget = val;
        state.currentBalance = val;
        state.expenses = [];

        updateUI();
        transitionTo(setupView, dashboardView);
    });

    // [Task 03] Enter expenses multiple times
    addExpenseBtn.addEventListener('click', () => {
        const val = parseFloat(expenseInput.value);
        if (isNaN(val) || val <= 0) {
            alert("Please enter a valid expense amount.");
            return;
        }

        // [Task 01] Subtract expenses
        state.expenses.push(val);
        state.currentBalance -= val;

        expenseInput.value = '';
        updateUI();

        // Visual feedback
        dashboardView.animate([
            { transform: 'translateX(-2px)' },
            { transform: 'translateX(2px)' },
            { transform: 'translateX(0)' }
        ], { duration: 100 });
    });

    // [Task 03] Stop entering when they type "done" (Simulated via button)
    finishBtn.addEventListener('click', () => {
        summaryInitial.textContent = formatLKR(state.initialBudget);

        const totalSpent = state.expenses.reduce((a, b) => a + b, 0);
        summarySpent.textContent = formatLKR(totalSpent);
        summaryRemaining.textContent = formatLKR(state.currentBalance);

        transitionTo(dashboardView, summaryView);
    });

    backBtn.addEventListener('click', () => {
        transitionTo(summaryView, dashboardView);
    });

    resetBtn.addEventListener('click', () => {
        if (confirm("Reset program and clear all data?")) {
            state.initialBudget = 0;
            state.expenses = [];
            initialBudgetInput.value = '';
            transitionTo(dashboardView, setupView);
        }
    });

    // Key Support
    initialBudgetInput.addEventListener('keydown', (e) => e.key === 'Enter' && startBtn.click());
    expenseInput.addEventListener('keydown', (e) => e.key === 'Enter' && addExpenseBtn.click());
});
