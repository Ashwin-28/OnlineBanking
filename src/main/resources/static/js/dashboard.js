const API_URL = 'http://localhost:8080/api';

// Check authentication
const token = localStorage.getItem('token');
const username = localStorage.getItem('username');

if (!token || !username) {
    window.location.href = 'login.html';
}

// Set username
document.getElementById('userName').textContent = username;
document.getElementById('userAvatar').textContent = username.charAt(0).toUpperCase();

// Logout functionality
document.getElementById('logoutBtn').addEventListener('click', (e) => {
    e.preventDefault();
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    window.location.href = 'login.html';
});

// Load accounts
async function loadAccounts() {
    try {
        const response = await fetch(`${API_URL}/accounts`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        if (response.ok) {
            const accounts = await response.json();
            displayAccounts(accounts);
        } else if (response.status === 401) {
            localStorage.removeItem('token');
            window.location.href = 'login.html';
        }
    } catch (error) {
        console.error('Error loading accounts:', error);
    }
}

function displayAccounts(accounts) {
    const accountsList = document.getElementById('accountsList');
    
    if (accounts.length === 0) {
        accountsList.innerHTML = '<p class="no-data">No accounts found. Create your first account!</p>';
        return;
    }
    
    accountsList.innerHTML = accounts.map(account => `
        <div class="account-card">
            <h3>${account.accountType} Account</h3>
            <div class="account-number">****  ****  ${account.accountNumber.slice(-4)}</div>
            <div class="balance">₹${account.balance.toFixed(2)}</div>
            <div class="account-type">${account.currency} • ${account.isActive ? 'Active' : 'Inactive'}</div>
        </div>
    `).join('');
}

// Modal functionality
const modal = document.getElementById('createAccountModal');
const btn = document.getElementById('createAccountBtn');
const span = document.getElementsByClassName('close')[0];

btn.onclick = () => {
    modal.style.display = 'block';
};

span.onclick = () => {
    modal.style.display = 'none';
};

window.onclick = (event) => {
    if (event.target == modal) {
        modal.style.display = 'none';
    }
};

// Create account
document.getElementById('createAccountForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const accountType = document.getElementById('accountType').value;
    const messageDiv = document.getElementById('modalMessage');
    
    try {
        const response = await fetch(`${API_URL}/accounts/create?accountType=${accountType}`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        if (response.ok) {
            messageDiv.className = 'message success';
            messageDiv.textContent = 'Account created successfully!';
            setTimeout(() => {
                modal.style.display = 'none';
                messageDiv.textContent = '';
                loadAccounts();
            }, 1500);
        } else {
            const error = await response.text();
            messageDiv.className = 'message error';
            messageDiv.textContent = error || 'Failed to create account';
        }
    } catch (error) {
        messageDiv.className = 'message error';
        messageDiv.textContent = 'An error occurred';
        console.error('Error creating account:', error);
    }
});

// Load accounts on page load
loadAccounts();
