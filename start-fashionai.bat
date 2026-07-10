@echo off
cd /d "%~dp0"
echo Building FashionAI frontend...
npm.cmd run build
echo Starting FashionAI full-stack server on http://127.0.0.1:5000
npm.cmd run start --prefix backend
