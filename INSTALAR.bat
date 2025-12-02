@echo off
REM ============================================================
REM MusicaApp - Script de Instalación Automática para Windows
REM ============================================================

echo.
echo ╔════════════════════════════════════════════════════════╗
echo ║                                                        ║
echo ║          MusicaApp - Instalación Automática           ║
echo ║                                                        ║
echo ╚════════════════════════════════════════════════════════╝
echo.

REM Verificar si Node.js está instalado
echo [1/5] Verificando Node.js...
node --version >nul 2>&1
if errorlevel 1 (
    echo ✗ Node.js no está instalado
    echo.
    echo Por favor, descargar e instalar desde: https://nodejs.org/
    echo.
    pause
    exit /b 1
)
echo ✓ Node.js detectado

REM Verificar si MongoDB está instalado
echo.
echo [2/5] Verificando MongoDB...
mongod --version >nul 2>&1
if errorlevel 1 (
    echo ⚠ MongoDB no está instalado
    echo.
    echo Por favor, descargar e instalar desde: https://www.mongodb.com/try/download/community
    echo.
    echo Continuar de todas formas? (S/N)
    set /p install_choice=
    if /i not "%install_choice%"=="S" (
        exit /b 1
    )
) else (
    echo ✓ MongoDB detectado
)

REM Instalar dependencias del backend
echo.
echo [3/5] Instalando dependencias del backend...
cd backend
if not exist node_modules (
    call npm install
    if errorlevel 1 (
        echo ✗ Error al instalar dependencias
        pause
        exit /b 1
    )
    echo ✓ Dependencias instaladas
) else (
    echo ✓ Dependencias ya instaladas
)

REM Crear carpeta de uploads si no existe
if not exist uploads (
    mkdir uploads
    echo ✓ Carpeta de uploads creada
)

REM Mostrar resumen
echo.
echo ╔════════════════════════════════════════════════════════╗
echo ║              Instalación Completada ✓                 ║
echo ╚════════════════════════════════════════════════════════╝
echo.
echo Siguientes pasos:
echo.
echo 1. Asegúrate de que MongoDB está corriendo:
echo    - En Windows: Services (busca "MongoDB")
echo    - O ejecuta: mongod
echo.
echo 2. Inicia el servidor backend:
echo    - Abre una terminal en la carpeta 'backend'
echo    - Ejecuta: npm start
echo.
echo 3. Abre la app en el navegador:
echo    - Opción A: Abre index.html directamente
echo    - Opción B: python -m http.server 8000
echo            http://localhost:8000
echo.
echo 4. Registrate y comienza a subir canciones MP3!
echo.
echo ¿Deseas iniciar el servidor ahora? (S/N)
set /p start_choice=
if /i "%start_choice%"=="S" (
    echo.
    echo Iniciando servidor backend...
    echo.
    call npm start
) else (
    echo.
    echo ¡Haz clic en cualquier tecla para terminar!
    pause
)

cd ..
