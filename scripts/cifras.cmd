@echo off
rem Lo ejecuta la tarea de Windows "Perfil GitHub - cifras". Registro: .preview\cifras.log
cd /d "%~dp0.."
if not exist .preview mkdir .preview
echo %date% %time%> .preview\cifras.log
node scripts\cifras.mjs >> .preview\cifras.log 2>&1
set RC=%errorlevel%
>> .preview\cifras.log echo salida %RC%
exit /b %RC%
