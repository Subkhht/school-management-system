@echo off
echo.
echo ================================
echo   DESPLEGANDO A GITHUB PAGES
echo ================================
echo.

cd /d "%~dp0frontend"

echo [1/3] Verificando dependencias...
call npm install
if errorlevel 1 (
    echo ERROR: Falló la instalación de dependencias
    pause
    exit /b 1
)

echo.
echo [2/3] Construyendo el proyecto...
call npm run build
if errorlevel 1 (
    echo ERROR: Falló el build
    pause
    exit /b 1
)

echo.
echo [3/3] Desplegando a GitHub Pages...
call npm run deploy
if errorlevel 1 (
    echo ERROR: Falló el despliegue
    pause
    exit /b 1
)

echo.
echo ================================
echo   DESPLIEGUE COMPLETADO
echo ================================
echo.
echo Tu sitio estará disponible en:
echo https://subkhht.github.io/school-management-system/
echo.
echo (Puede tardar 2-3 minutos en actualizarse)
echo.
pause
