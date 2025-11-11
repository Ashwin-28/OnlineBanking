const API_URL = 'http://localhost:8080/api';

// Check authentication
const token = localStorage.getItem('token');
if (!token) {
    window.location.href = 'login.html';
}

// Logout functionality
document.getElementById('logoutBtn').addEventListener('click', (e) => {
    e.preventDefault();
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    window.location.href = 'login.html';
});

let allTransactions = [];

// Load accounts for filter
async function loadAccounts() {
    try {
        const response = await fetch(`${API_URL}/accounts`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        if (response.ok) {
            const accounts = await response.json();
            populateAccountFilter(accounts);
        }
    } catch (error) {
        console.error('Error loading accounts:', error);
    }
}

function populateAccountFilter(accounts) {
    const select = document.getElementById('accountFilter');
    select.innerHTML = '<option value="">All Accounts</option>' +
        accounts.map(account => 
            `<option value="${account.accountNumber}">
                ${account.accountType} - ****${account.accountNumber.slice(-4)}
            </option>`
        ).join('');
}

// Load all transactions
async function loadTransactions() {
    try {
        const response = await fetch(`${API_URL}/transactions/all`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        if (response.ok) {
            allTransactions = await response.json();
            displayTransactions(allTransactions);
        }
    } catch (error) {
        console.error('Error loading transactions:', error);
    }
}

function displayTransactions(transactions) {
    const tbody = document.getElementById('transactionsBody');
    const noTransactions = document.getElementById('noTransactions');
    
    if (transactions.length === 0) {
        tbody.innerHTML = '';
        noTransactions.classList.remove('hidden');
        return;
    }
    
    noTransactions.classList.add('hidden');
    tbody.innerHTML = transactions.map(tx => {
        const isNegative = tx.transactionType === 'WITHDRAWAL' || tx.transactionType === 'TRANSFER';
        const amountClass = isNegative ? 'amount-negative' : 'amount-positive';
        const amountPrefix = isNegative ? '-' : '+';
        
        let statusClass = 'status-pending';
        if (tx.status === 'SUCCESS') statusClass = 'status-success';
        if (tx.status === 'FAILED') statusClass = 'status-failed';
        
        let iconClass = 'icon-deposit';
        let icon = '↓';
        if (tx.transactionType === 'WITHDRAWAL') {
            iconClass = 'icon-withdrawal';
            icon = '↑';
        } else if (tx.transactionType === 'TRANSFER') {
            iconClass = 'icon-transfer';
            icon = '→';
        }
        
        return `
            <tr>
                <td style="font-weight: 500;">${new Date(tx.transactionDate).toLocaleDateString()}<br>
                    <span style="font-size: 12px; color: #94a3b8;">${new Date(tx.transactionDate).toLocaleTimeString()}</span>
                </td>
                <td>
                    <span class="transaction-icon ${iconClass}">${icon}</span>
                    ${tx.transactionType}
                </td>
                <td style="font-family: monospace;">****${tx.accountNumber.slice(-4)}</td>
                <td>${tx.description || '-'}</td>
                <td class="${amountClass}">${amountPrefix}₹${tx.amount.toFixed(2)}</td>
                <td style="font-weight: 600;">₹${tx.balanceAfter.toFixed(2)}</td>
                <td><span class="status-badge ${statusClass}">${tx.status}</span></td>
            </tr>
        `;
    }).join('');
}

// Filter transactions
document.getElementById('accountFilter').addEventListener('change', (e) => {
    const accountNumber = e.target.value;
    
    if (accountNumber) {
        const filtered = allTransactions.filter(tx => tx.accountNumber === accountNumber);
        displayTransactions(filtered);
    } else {
        displayTransactions(allTransactions);
    }
});

// Load data on page load
loadAccounts();
loadTransactions();
