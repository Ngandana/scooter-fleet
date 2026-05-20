@echo off
REM Project Reorganization Script for Windows
REM This script moves all files to their proper locations

echo.
echo ==========================================
echo Scooter Fleet - Project Reorganization
echo ==========================================
echo.

REM Phase 1: Create directories
echo Phase 1: Creating directories...
if not exist "backend\src\models" mkdir backend\src\models
if not exist "backend\src\routes" mkdir backend\src\routes
if not exist "backend\src\config" mkdir backend\src\config
if not exist "backend\src\middleware" mkdir backend\src\middleware
if not exist "backend\src\services" mkdir backend\src\services
if not exist "frontend\components" mkdir frontend\components
if not exist "frontend\lib" mkdir frontend\lib
if not exist "frontend\utils" mkdir frontend\utils
if not exist "mechanic-bot\src" mkdir mechanic-bot\src
if not exist "docs" mkdir docs
echo ✓ Directories created

REM Phase 2: Move backend models
echo.
echo Phase 2: Moving backend models...
if exist "backend\User.model.js" move "backend\User.model.js" "backend\src\models\User.js" >nul && echo ✓ User.js
if exist "backend\Scooter.model.js" move "backend\Scooter.model.js" "backend\src\models\Scooter.js" >nul && echo ✓ Scooter.js
if exist "backend\Payment.model.js" move "backend\Payment.model.js" "backend\src\models\Payment.js" >nul && echo ✓ Payment.js
if exist "backend\Service.model.js" move "backend\Service.model.js" "backend\src\models\Service.js" >nul && echo ✓ Service.js

REM Phase 3: Move backend routes
echo.
echo Phase 3: Moving backend routes...
if exist "backend\auth.routes.js" move "backend\auth.routes.js" "backend\src\routes\auth.js" >nul && echo ✓ auth.js
if exist "backend\scooters.routes.js" move "backend\scooters.routes.js" "backend\src\routes\scooters.js" >nul && echo ✓ scooters.js
if exist "backend\services.routes.js" move "backend\services.routes.js" "backend\src\routes\services.js" >nul && echo ✓ services.js

REM Phase 4: Move backend migrations
echo.
echo Phase 4: Moving backend migrations...
if exist "migrations-001-init.sql" move "migrations-001-init.sql" "backend\migrations-001-init.sql" >nul && echo ✓ migrations-001-init.sql
if exist "migrations-run.js" move "migrations-run.js" "backend\migrations-run.js" >nul && echo ✓ migrations-run.js

REM Phase 5: Move frontend components
echo.
echo Phase 5: Moving frontend components...
if exist "DriverApp.jsx" move "DriverApp.jsx" "frontend\components\DriverApp.jsx" >nul && echo ✓ DriverApp.jsx
if exist "OwnerDashboard.jsx" move "OwnerDashboard.jsx" "frontend\components\OwnerDashboard.jsx" >nul && echo ✓ OwnerDashboard.jsx

REM Phase 6: Move documentation
echo.
echo Phase 6: Organizing documentation...
if exist "ARCHITECTURE.md" move "ARCHITECTURE.md" "docs\ARCHITECTURE.md" >nul && echo ✓ ARCHITECTURE.md
if exist "SECURITY.md" move "SECURITY.md" "docs\SECURITY.md" >nul && echo ✓ SECURITY.md
if exist "BACKEND_SETUP_COMPLETE.md" move "BACKEND_SETUP_COMPLETE.md" "docs\BACKEND_SETUP_COMPLETE.md" >nul && echo ✓ BACKEND_SETUP_COMPLETE.md
if exist "VERIFICATION_CHECKLIST.md" move "VERIFICATION_CHECKLIST.md" "docs\VERIFICATION_CHECKLIST.md" >nul && echo ✓ VERIFICATION_CHECKLIST.md

REM Done
echo.
echo =========================================
echo ✅ Project Reorganization Complete!
echo =========================================
echo.
echo New structure:
echo   ✓ backend/src/models/
echo   ✓ backend/src/routes/
echo   ✓ frontend/components/
echo   ✓ mechanic-bot/src/
echo   ✓ docs/
echo.
echo Next steps:
echo   1. Install Python dependencies:
echo      cd mechanic-bot
echo      pip install -r requirements.txt
echo.
echo   2. Verify backend:
echo      cd backend
echo      npm run dev
echo.
echo   3. Verify frontend:
echo      cd frontend
echo      npm run dev
echo.
echo   4. Verify bot:
echo      cd mechanic-bot
echo      .\venv\Scripts\activate
echo      python mechanic_bot.py
echo.
pause
