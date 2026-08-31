@echo off
title Pavan Anangi 3D Portfolio
echo Starting Pavan Anangi Portfolio server...
cd /d "%~dp0"
start http://localhost:5173/
"C:\Program Files\nodejs\node.exe" server.js
pause
