@echo off
echo ==========================================
echo   Resume Parser - Setup Script
echo ==========================================
echo.

echo Step 1: Installing dependencies...
call npm install
if %errorlevel% neq 0 (
    echo Error: Failed to install dependencies
    exit /b %errorlevel%
)
echo.

echo Step 2: Installing Playwright browsers...
call npx playwright install
if %errorlevel% neq 0 (
    echo Error: Failed to install Playwright browsers
    exit /b %errorlevel%
)
echo.

echo Step 3: Building the project...
call npm run build
if %errorlevel% neq 0 (
    echo Error: Failed to build project
    exit /b %errorlevel%
)
echo.

echo ==========================================
echo   Setup Complete!
echo ==========================================
echo.
echo You can now run:
echo   - npm start       (to run the parser)
echo   - npm test        (to run tests)
echo   - npm run dev     (to run in dev mode)
echo.
pause
