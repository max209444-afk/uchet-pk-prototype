@echo off
cd /d "%~dp0"
where py >nul 2>nul
if errorlevel 1 (set "PYTHON=python") else (set "PYTHON=py -3")
%PYTHON% --version || (pause & exit /b 1)
start "" "http://127.0.0.1:8080/"
%PYTHON% -m http.server 8080 --bind 127.0.0.1
pause
