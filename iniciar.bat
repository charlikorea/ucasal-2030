@echo off
title Iniciando ucasal-2030...
echo.
echo  ========================================
echo    Iniciando servidor de desarrollo...
echo  ========================================
echo.

cd /d "%~dp0"

:: Esperar 2 segundos y abrir el navegador
start /min cmd /c "timeout /t 2 >nul && start http://localhost:5173"

:: Iniciar Vite
npm run dev

pause
