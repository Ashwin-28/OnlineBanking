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

// Tab switching
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const tabName = btn.getAttribute('data-tab');
        
        tabBtns.forEach(b => b.classList.remove('active'));
        tabContents.forEach(c => c.classList.remove('active'));
        
        btn.classList.add('active');
        document.getElementById(tabName).classList.add('active');
    });
});

// Load accounts into dropdowns
async function loadAccounts() {
    try {
        const response = await fetch(`${API_URL}/accounts`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        if (response.ok) {
            const accounts = await response.json();
            populateAccountDropdowns(accounts);
        }
    } catch (error) {
        console.error('Error loading accounts:', error);
    }
}

function populateAccountDropdowns(accounts) {
    const selects = ['depositAccount', 'withdrawAccount', 'transferFromAccount'];
    
    selects.forEach(selectId => {
        const select = document.getElementById(selectId);
        select.innerHTML = accounts.map(account => 
            `<option value="${account.accountNumber}">
                ${account.accountType} - ****${account.accountNumber.slice(-4)} (₹${account.balance.toFixed(2)})
            </option>`
        ).join('');
    });
}

// Handle deposit
document.getElementById('depositForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    await processTransaction('DEPOSIT', 'depositForm', 'depositMessage');
});

// Handle withdrawal
document.getElementById('withdrawForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    await processTransaction('WITHDRAWAL', 'withdrawForm', 'withdrawMessage');
});

// Handle transfer
document.getElementById('transferForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    await processTransaction('TRANSFER', 'transferForm', 'transferMessage');
});

async function processTransaction(type, formId, messageDivId) {
    const form = document.getElementById(formId);
    const messageDiv = document.getElementById(messageDivId);
    
    const formData = new FormData(form);
    const data = {
        transactionType: type,
        accountNumber: formData.get('accountNumber'),
        amount: parseFloat(formData.get('amount')),
        description: formData.get('description') || `${type} transaction`
    };
    
    if (type === 'TRANSFER') {
        data.toAccountNumber = formData.get('toAccountNumber');
    }
    
    try {
        const response = await fetch(`${API_URL}/transactions/process`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });
        
        if (response.ok) {
            messageDiv.className = 'message success';
            messageDiv.textContent = `${type} successful!`;
            form.reset();
            loadAccounts(); // Refresh account balances
            setTimeout(() => {
                messageDiv.textContent = '';
                messageDiv.className = 'message';
            }, 3000);
        } else {
            const error = await response.text();
            messageDiv.className = 'message error';
            messageDiv.textContent = error || `${type} failed`;
        }
    } catch (error) {
        messageDiv.className = 'message error';
        messageDiv.textContent = 'An error occurred';
        console.error('Transaction error:', error);
    }
}

// Load accounts on page load
loadAccounts();
