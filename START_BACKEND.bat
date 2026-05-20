@echo off
REM Quick Start Guide for Scooter Fleet Backend (Windows)

echo.
echo 🚀 Scooter Fleet Backend - Setup ^& Run
echo ========================================
echo.

REM Step 1: Navigate to backend
cd backend

REM Step 2: Create directories if they don't exist
echo 📁 Creating directory structure...
if not exist "src\routes" mkdir src\routes
if not exist "src\models" mkdir src\models
if not exist "src\config" mkdir src\config
if not exist "src\middleware" mkdir src\middleware
if not exist "src\services" mkdir src\services
echo ✅ Directory structure ready

REM Step 3: Show configuration
echo.
echo ⚙️  Environment configured in .env file
echo    - DATABASE_URL: postgresql://localhost:5432/scooter_fleet
echo    - PORT: 3001
echo    - FRONTEND_URL: http://localhost:3000
echo.

REM Step 4: Start the server
echo ▶️  Starting backend server...
echo.
npm run dev

REM Backend will now run on http://localhost:3001
REM Test with: curl http://localhost:3001/health
REM Or open in browser: http://localhost:3001/health
