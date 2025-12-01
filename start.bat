@echo off
echo ========================================
echo PantryChef - Quick Start Script
echo ========================================
echo.

REM Check if virtual environment exists
if not exist "venv\" (
    echo Creating virtual environment...
    python -m venv venv
    echo.
)

REM Activate virtual environment
echo Activating virtual environment...
call venv\Scripts\activate.bat
echo.

REM Install dependencies
echo Installing dependencies...
pip install -r requirements.txt
echo.

REM Check for API key
if not defined GEMINI_API_KEY (
    echo ========================================
    echo WARNING: GEMINI_API_KEY not set!
    echo ========================================
    echo.
    echo Please set your API key first:
    echo   1. Get free key: https://makersuite.google.com/app/apikey
    echo   2. Run: set GEMINI_API_KEY=your-key-here
    echo   3. Or edit app.py directly
    echo.
    echo Then run this script again.
    echo ========================================
    pause
    exit /b
)

REM Start the application
echo Starting PantryChef...
echo.
echo Open your browser at: http://localhost:5000
echo Press Ctrl+C to stop the server
echo.
python app.py

pause
