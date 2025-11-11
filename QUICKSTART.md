# Quick Start Guide 🚀

## Prerequisites Check

Before running the application, make sure you have:

1. ✅ **Java 17 or higher installed**
   - Check: `java -version`
   - Download: https://adoptium.net/

2. ✅ **Maven installed** (or use your IDE)
   - Check: `mvn -version`
   - Download: https://maven.apache.org/download.cgi

## Running the Application

### Method 1: Using IntelliJ IDEA (Recommended)

1. **Open IntelliJ IDEA**
2. **Import Project**: File → Open → Select `OnlineBanking` folder
3. **Wait for Maven to sync** (bottom right corner)
4. **Find** `OnlineBankingApplication.java` in the project explorer
5. **Right-click** on it → **Run 'OnlineBankingApplication'**
6. **Wait** for "Started OnlineBankingApplication" message
7. **Open browser**: http://localhost:8080

### Method 2: Using VS Code

1. **Open folder** in VS Code
2. **Install Extension Pack for Java** (if not installed)
3. **Open** `OnlineBankingApplication.java`
4. **Click** the "Run" button above the main method
5. **Open browser**: http://localhost:8080

### Method 3: Using Eclipse

1. **Import Project**: File → Import → Existing Maven Projects
2. **Select** the OnlineBanking folder
3. **Right-click** project → Run As → Spring Boot App
4. **Open browser**: http://localhost:8080

### Method 4: Using Command Line

```powershell
# Navigate to project directory
cd OnlineBanking

# Build and run
mvn spring-boot:run
```

Wait until you see: `Started OnlineBankingApplication in X.XXX seconds`

Then open: http://localhost:8080

## First Time Setup

1. **Application starts** → Redirects to login page
2. **Click** "Register here"
3. **Fill in the form**:
   ```
   Username: john_doe
   Password: password123
   First Name: John
   Last Name: Doe
   Email: john@example.com
   Phone: +1234567890
   Address: 123 Main St, City
   ```
4. **Click** "Register" → Auto-login → Dashboard

## Creating Your First Account

1. On **Dashboard**, click **"Create New Account"**
2. Select **"Savings"** account type
3. Click **"Create Account"**
4. Your new account appears with $0.00 balance

## Making Your First Transaction

### Deposit Money
1. Go to **"Transfer"** page (top navigation)
2. Stay on **"Deposit"** tab
3. Select your account
4. Enter amount: `1000`
5. Click **"Complete Deposit"**
6. ✅ Success! Balance updated to $1,000.00

### Withdraw Money
1. Click **"Withdraw"** tab
2. Select your account
3. Enter amount: `100`
4. Click **"Complete Withdrawal"**
5. ✅ Balance now: $900.00

### Transfer to Another Account
1. Create a **second account** on dashboard
2. Go to **Transfer → Transfer** tab
3. Select source account
4. Enter destination account number
5. Enter amount: `200`
6. Click **"Complete Transfer"**
7. ✅ Money transferred!

## View Transaction History

1. Go to **"Transactions"** page
2. See all your transactions
3. Filter by account using dropdown
4. Transactions show:
   - Date & Time
   - Type (color-coded)
   - Amount (+ green, - red)
   - Balance after transaction
   - Status badge

## Troubleshooting

### "Port 8080 already in use"
**Solution**: Change port in `application.properties`:
```properties
server.port=8081
```
Then access: http://localhost:8081

### "Maven command not found"
**Solution**: Use your IDE (Method 1, 2, or 3 above)

### "Java version error"
**Solution**: Install Java 17 from https://adoptium.net/

### Application won't start
1. Check Java version: `java -version` (should be 17+)
2. Check if port 8080 is free
3. Look at console for error messages
4. Try clean build: `mvn clean install`

## Test Accounts

After registering, you can create multiple accounts:
- **Savings** - For long-term savings
- **Checking** - For daily transactions
- **Fixed Deposit** - For fixed-term deposits

Each account gets a unique 10-digit account number.

## Database Access

View database at: http://localhost:8080/h2-console

Connection:
- **URL**: `jdbc:h2:mem:bankingdb`
- **User**: `sa`
- **Password**: (empty)

## Features to Try

✅ Create multiple accounts  
✅ Deposit money  
✅ Withdraw money  
✅ Transfer between accounts  
✅ View transaction history  
✅ Filter transactions  
✅ Check real-time balances  
✅ Logout and login again  

## Getting Help

- Check **README.md** for detailed documentation
- Review console logs for errors
- Ensure all prerequisites are installed
- Verify Java and Maven versions

## Success! 🎉

You should now see a beautiful, modern banking interface with:
- Purple/blue gradient design
- Card-based account display
- Smooth animations
- Interactive transaction tabs
- Professional transaction history table

Enjoy your online banking application!
