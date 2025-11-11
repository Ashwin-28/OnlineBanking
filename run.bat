@echo off
REM Online Banking Application Launcher
REM This script helps you run the application easily

echo ========================================
echo    Online Banking Application
echo ========================================
echo.

REM Check if Java is installed
java -version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Java is not installed or not in PATH
    echo.
    echo Please install Java 17 or higher from:
    echo https://adoptium.net/
    echo.
    pause
    exit /b 1
)

echo [INFO] Java found!
echo.

REM Check if Maven is installed
mvn -version >nul 2>&1
if %errorlevel% neq 0 (
    echo [WARNING] Maven not found in PATH
    echo.
    echo Please use one of these methods to run:
    echo 1. Open in IntelliJ IDEA and run OnlineBankingApplication.java
    echo 2. Open in VS Code with Java extensions and run
    echo 3. Install Maven from https://maven.apache.org/
    echo.
    pause
    exit /b 1
)

echo [INFO] Maven found!
echo.
echo [INFO] Building and starting the application...
echo This may take a minute on first run...
echo.

REM Build and run
call mvn spring-boot:run

if %errorlevel% neq 0 (
    echo.
    echo [ERROR] Failed to start the application
    echo.
    echo Try these solutions:
    echo 1. Check if port 8080 is already in use
    echo 2. Open the project in your IDE instead
    echo 3. Check the error messages above
    echo.
    pause
    exit /b 1
)

pause
