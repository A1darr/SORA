@echo off
cd /d "%~dp0"
if not exist node_modules\vite (
  call npm ci
  if errorlevel 1 (
    pause
    exit /b 1
  )
)
call npm run dev -- --open --port 5178
pause
