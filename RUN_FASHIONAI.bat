@echo off
setlocal
cd /d "%~dp0"
title FashionAI Full Stack Server

echo.
echo ========================================
echo        FashionAI Full Stack Runner
echo ========================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo ERROR: Node.js is not installed or not in PATH.
  pause
  exit /b 1
)

where npm.cmd >nul 2>nul
if errorlevel 1 (
  echo ERROR: npm.cmd was not found. Reinstall Node.js.
  pause
  exit /b 1
)

echo Using SQLite database. No MongoDB server is needed.

echo.
echo Seeding SQL database...
call python backend\seed_sql.py
if errorlevel 1 (
  echo.
  echo ERROR: SQLite seed failed. Install Flask requirements using:
  echo python -m pip install -r backend\requirements.txt
  pause
  exit /b 1
)

echo.
echo Building frontend...
call npm.cmd run build
if errorlevel 1 (
  echo.
  echo ERROR: Frontend build failed.
  pause
  exit /b 1
)

echo.
echo Starting FashionAI on http://127.0.0.1:5000
echo Keep this window open while using the website.
echo Press Ctrl+C here to stop the app.
echo.

call python backend\app.py

echo.
echo FashionAI stopped.
pause
