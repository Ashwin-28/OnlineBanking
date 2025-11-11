# Online Banking Application 🏦

A modern, fullstack online banking application built with Spring Boot (Java) backend and responsive HTML/CSS/JavaScript frontend featuring a sleek, professional UI design.

## ✨ Features

### 🔐 User Management
- User registration with comprehensive validation
- Secure login with JWT authentication
- Password encryption using BCrypt
- Persistent session management

### 💳 Account Management
- Create multiple accounts (Savings, Checking, Fixed Deposit)
- Beautiful gradient account cards with masked numbers
- View real-time account balances
- Automatic account number generation
- Multi-currency support

### 💸 Transaction Features
- **Deposit**: Add money to your accounts with instant balance updates
- **Withdrawal**: Withdraw money with balance validation
- **Transfer**: Transfer money between accounts securely
- Real-time balance updates
- Comprehensive transaction history with filters
- Visual transaction indicators (icons and color coding)

### 🎨 Modern UI Design
- Clean, professional interface inspired by modern fintech apps
- Gradient color schemes and smooth animations
- Responsive design for all devices
- Card-based layout with depth and shadows
- Interactive elements with hover effects
- Tab-based navigation for easy access

### 🔒 Security
- JWT-based authentication with 24-hour token expiration
- Password encryption using BCrypt
- Secure REST API endpoints
- CORS configuration for frontend-backend communication
- Protected routes requiring authentication

## 🛠 Technologies Used

### Backend
- **Java 17** - Modern Java version
- **Spring Boot 3.3.5** - Latest stable release
- **Spring Security** - Authentication & Authorization
- **Spring Data JPA** - Data persistence
- **H2 Database** - In-memory database for development
- **JWT (JSON Web Tokens)** - Secure authentication
- **Maven** - Dependency management

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with gradients, animations
- **JavaScript (ES6+)** - Interactive functionality
- **Fetch API** - RESTful API communication

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Java 17 or higher** - [Download JDK](https://adoptium.net/)
- **Maven 3.6+** - [Download Maven](https://maven.apache.org/download.cgi)
- **IDE (Optional)** - IntelliJ IDEA, Eclipse, or VS Code

## 🚀 Installation & Running

### Option 1: Using Maven Command Line

1. **Navigate to the project directory:**
```bash
cd OnlineBanking
```

2. **Build the project:**
```bash
mvn clean install
```

3. **Run the application:**
```bash
mvn spring-boot:run
```

### Option 2: Using IDE (IntelliJ IDEA / Eclipse)

1. **Import the project as a Maven project**
2. **Wait for dependencies to download**
3. **Right-click on `OnlineBankingApplication.java`**
4. **Select "Run"**

### Option 3: Using JAR file

1. **Build the JAR:**
```bash
mvn clean package
```

2. **Run the JAR:**
```bash
java -jar target/online-banking-1.0.0.jar
```

## 🌐 Accessing the Application

Once the application is running:

1. **Open your browser** and navigate to:
   ```
   http://localhost:8080
   ```

2. **You'll be redirected to the login page**

3. **Register a new account** or use test credentials (if any)

## 📊 Database Console

Access the H2 database console at:
```
http://localhost:8080/h2-console
```

**Connection details:**
- **JDBC URL:** `jdbc:h2:mem:bankingdb`
- **Username:** `sa`
- **Password:** (leave empty)

## 🎯 How to Use

### Step 1: Register
1. Click "Register here" on the login page
2. Fill in all required information:
   - Username (min 3 characters)
   - Password (min 6 characters)
   - First & Last Name
   - Email
   - Phone Number
   - Address
3. Click "Register"

### Step 2: Login
1. Enter your username and password
2. Click "Login"
3. You'll be redirected to the dashboard

### Step 3: Create a Bank Account
1. On the dashboard, click "Create New Account"
2. Select account type:
   - **Savings** - Standard savings account
   - **Checking** - Everyday transactions account
   - **Fixed Deposit** - Long-term savings account
3. Click "Create Account"

### Step 4: Perform Transactions

#### Deposit Money
1. Go to "Transfer" page
2. Select "Deposit" tab
3. Choose the account
4. Enter amount
5. Add description (optional)
6. Click "Complete Deposit"

#### Withdraw Money
1. Go to "Transfer" page
2. Select "Withdraw" tab
3. Choose the account
4. Enter amount (must not exceed balance)
5. Add description (optional)
6. Click "Complete Withdrawal"

#### Transfer Money
1. Go to "Transfer" page
2. Select "Transfer" tab
3. Choose source account
4. Enter destination account number
5. Enter amount
6. Add description (optional)
7. Click "Complete Transfer"

### Step 5: View Transactions
1. Go to "Transactions" page
2. View all your transactions in a table
3. Filter by specific account using dropdown
4. See transaction details:
   - Date & Time
   - Type (Deposit/Withdrawal/Transfer)
   - Amount (color-coded)
   - Balance after transaction
   - Status

## 📡 API Endpoints

### Authentication
```
POST /api/auth/register  - Register a new user
POST /api/auth/login     - Login user
```

### Accounts
```
GET  /api/accounts                    - Get all user accounts
GET  /api/accounts/{accountNumber}    - Get specific account
POST /api/accounts/create?accountType={type} - Create new account
```

### Transactions
```
POST /api/transactions/process                - Process transaction
GET  /api/transactions/account/{accountNumber} - Get account transactions
GET  /api/transactions/all                     - Get all user transactions
```

## 📁 Project Structure

```
OnlineBanking/
├── src/
│   ├── main/
│   │   ├── java/com/banking/
│   │   │   ├── controller/          # REST API Controllers
│   │   │   │   ├── AuthController.java
│   │   │   │   ├── AccountController.java
│   │   │   │   └── TransactionController.java
│   │   │   ├── dto/                 # Data Transfer Objects
│   │   │   │   ├── AuthRequest.java
│   │   │   │   ├── AuthResponse.java
│   │   │   │   ├── RegisterRequest.java
│   │   │   │   ├── TransactionRequest.java
│   │   │   │   ├── AccountResponse.java
│   │   │   │   └── TransactionResponse.java
│   │   │   ├── model/               # Entity Classes
│   │   │   │   ├── User.java
│   │   │   │   ├── Account.java
│   │   │   │   └── Transaction.java
│   │   │   ├── repository/          # JPA Repositories
│   │   │   │   ├── UserRepository.java
│   │   │   │   ├── AccountRepository.java
│   │   │   │   └── TransactionRepository.java
│   │   │   ├── security/            # Security Configuration
│   │   │   │   ├── SecurityConfig.java
│   │   │   │   ├── JwtUtil.java
│   │   │   │   ├── JwtAuthenticationFilter.java
│   │   │   │   └── CustomUserDetailsService.java
│   │   │   ├── service/             # Business Logic
│   │   │   │   ├── AuthService.java
│   │   │   │   ├── AccountService.java
│   │   │   │   └── TransactionService.java
│   │   │   └── OnlineBankingApplication.java
│   │   └── resources/
│   │       ├── static/              # Frontend Files
│   │       │   ├── css/
│   │       │   │   └── style.css    # Modern UI Styles
│   │       │   ├── js/
│   │       │   │   ├── login.js
│   │       │   │   ├── register.js
│   │       │   │   ├── dashboard.js
│   │       │   │   ├── transfer.js
│   │       │   │   └── transactions.js
│   │       │   ├── index.html
│   │       │   ├── login.html
│   │       │   ├── register.html
│   │       │   ├── dashboard.html
│   │       │   ├── transfer.html
│   │       │   └── transactions.html
│   │       └── application.properties
│   └── test/
├── pom.xml
├── .gitignore
└── README.md
```

## 🎨 UI Features

- **Gradient Backgrounds** - Modern purple/blue gradients
- **Card-based Layout** - Clean, organized information display
- **Smooth Animations** - Fade-ins, slide-ups, hover effects
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Color-coded Transactions** - Green for deposits, red for withdrawals
- **Status Badges** - Visual indicators for transaction status
- **Masked Account Numbers** - Security-focused display (****1234)
- **Interactive Elements** - Buttons, tabs, modals with smooth transitions

## 🔐 Security Notes

- All passwords are encrypted using BCrypt with salt
- JWT tokens are signed and validated on each request
- Tokens expire after 24 hours for security
- All API endpoints (except login/register) require authentication
- Input validation on both frontend and backend
- CORS is configured for security

## 🐛 Troubleshooting

### Port Already in Use
If port 8080 is already in use, change it in `application.properties`:
```properties
server.port=8081
```

### Database Issues
The application uses H2 in-memory database. Data is lost on restart. To persist data, configure a file-based H2 database:
```properties
spring.datasource.url=jdbc:h2:file:./data/bankingdb
```

### CORS Issues
If you're running the frontend on a different port, update the CORS configuration in `SecurityConfig.java`.

## 🚧 Future Enhancements

- [ ] Email verification for registration
- [ ] Password reset functionality
- [ ] Transaction receipts (PDF download)
- [ ] Multi-factor authentication (MFA)
- [ ] Account statements
- [ ] Bill payment functionality
- [ ] Savings goals and analytics
- [ ] Dark mode toggle
- [ ] Mobile app version
- [ ] Real-time notifications

## 📝 License

This project is open source and available for educational purposes.

## 👨‍💻 Development

To contribute or modify:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📧 Support

For issues, questions, or suggestions:
- Open an issue in the repository
- Check existing documentation
- Review the code comments

## 🙏 Acknowledgments

- Spring Boot team for the excellent framework
- Modern UI design inspiration from contemporary fintech applications
- JWT library for secure authentication

---

**Built with ❤️ using Spring Boot and Modern Web Technologies**
