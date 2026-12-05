@echo off
setlocal
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  for /d %%D in ("%LOCALAPPDATA%\nvm\v*") do (
    if exist "%%~fD\node.exe" set "NODE_DIR=%%~fD"
  )
  if not defined NODE_DIR (
    echo Node.js was not found. Install it or add it to PATH.
    exit /b 1
  )
)
if defined NODE_DIR set "PATH=%NODE_DIR%;%PATH%"

node scripts\dev.mjs
exit /b %ERRORLEVEL%
