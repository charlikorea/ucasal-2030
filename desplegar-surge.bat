@echo off
title Desplegar UCASAL 2030 en Surge.sh
echo ============================================================
echo   UCASAL 2030 - Desplegar en la Nube Gratuita con Surge.sh
echo ============================================================
echo.
echo Este asistente configurara temporalmente Node.js y subira la
echo carpeta de produccion compilada (dist/) al servicio de Surge.
echo.
echo INSTRUCCIONES:
echo 1. Si es tu primera vez, el sistema te pedira un correo (email)
echo    y una contrasena (password) inventada para crear tu cuenta
echo    gratuita al instante desde el terminal.
echo 2. Despues confirmara la carpeta: presiona ENTER (por defecto: dist/).
echo 3. Te sugerira un dominio publico (ej: ucasal-2030.surge.sh).
echo    Puedes presionar ENTER o escribir tu propio subdominio acabado
echo    en ".surge.sh" y pulsar ENTER.
echo.
echo Iniciando despliegue de carpeta compilada...
echo.
set PATH=C:\Users\carlo\.gemini\antigravity\scratch\node-env;%PATH%
cd C:\Users\carlo\.gemini\antigravity\scratch\ucasal-2030
npx surge dist/
echo.
echo ============================================================
echo   Proceso finalizado. Abre la URL en cualquier dispositivo.
echo ============================================================
echo.
pause
