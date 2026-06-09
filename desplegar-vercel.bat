@echo off
title Desplegar UCASAL 2030 en Vercel
echo ============================================================
echo   UCASAL 2030 - Desplegar en la Nube Gratuita con Vercel
echo ============================================================
echo.
echo Este asistente configurara temporalmente Node.js y ejecutara
echo el despliegue en Vercel. 
echo.
echo INSTRUCCIONES:
echo 1. Se abrira una ventana en tu navegador web para iniciar sesion
echo    (puedes registrarte con tu correo o cuenta de GitHub gratis).
echo 2. El terminal te hara unas preguntas rapidas:
echo    - "Set up and deploy ...? [Y/n]": Presiona ENTER (Yes)
echo    - "Which scope ...?": Presiona ENTER
echo    - "Link to existing project? [y/N]": Presiona ENTER (No)
echo    - "What's your project's name?": Presiona ENTER (ucasal-2030)
echo    - "In which directory ...?": Presiona ENTER
echo    - "Want to modify these settings? [y/N]": Presiona ENTER (No)
echo.
echo Iniciando despliegue...
echo.
set PATH=C:\Users\carlo\.gemini\antigravity\scratch\node-env;%PATH%
cd C:\Users\carlo\.gemini\antigravity\scratch\ucasal-2030
npx vercel
echo.
echo ============================================================
echo   Proceso finalizado. Copia la URL publica dada por Vercel.
echo ============================================================
echo.
pause
