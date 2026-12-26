@echo off
cd /d "%~dp0"
set "HOST=127.0.0.1"
set "PORT=8080"
echo http://127.0.0.1:8080
node server.cjs
pause
