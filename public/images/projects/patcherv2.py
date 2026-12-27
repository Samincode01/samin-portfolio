import tkinter as tk
from tkinter import messagebox
import subprocess
import os
import tempfile

# Treść pliku batch, którą program ma wykonać
BATCH_CONTENT = r"""@echo off
setlocal EnableExtensions
title License State Refresher 
color 0B

set "LOG=%TEMP%\license_refresh_%RANDOM%.log"
set "GUID_KEY=HKLM\SOFTWARE\Microsoft\Cryptography"
set "MB_KEY=HKLM\SOFTWARE\Malwarebytes"
set "MB_DATA=%ProgramData%\Malwarebytes"
set "A1=%ProgramFiles(x86)%\Malwarebytes\Anti-Malware\malwarebytes_assistant.exe"
set "A2=%ProgramFiles%\Malwarebytes\Anti-Malware\malwarebytes_assistant.exe"

echo === License state refresh started %DATE% %TIME% === > "%LOG%"

:: ---------- Elevation ----------
net session >nul 2>&1 || (
    echo [!] Administrator rights required - elevating...
    powershell -NoProfile -Command "Start-Process -FilePath '%~f0' -Verb RunAs"
    exit /b
)

:: ---------- Locate Malwarebytes ----------
set "ASSIST="
if exist "%A1%" set "ASSIST=%A1%"
if exist "%A2%" set "ASSIST=%A2%"
if not defined ASSIST (
    echo [X] Malwarebytes installation not found. Reinstall it first.
    pause
    exit /b 1
)
echo [+] Found: %ASSIST%

:: ---------- Phase 1: halt services ----------
echo [1/4] Halting Malwarebytes services...
"%ASSIST%" --stopservice >nul 2>&1
taskkill /F /IM MBAMService.exe >nul 2>&1
timeout /t 3 /nobreak >nul

:: ---------- Phase 2: fresh machine identity ----------
echo [2/4] Regenerating machine identity (MachineGuid)...
for /f "delims=" %%g in ('powershell -NoProfile -Command "[guid]::NewGuid().ToString()"') do (
    reg add "%GUID_KEY%" /v MachineGuid /t REG_SZ /d "%%g" /f >> "%LOG%" 2>&1
    if errorlevel 1 (
        echo [X] Failed to write MachineGuid. Run as administrator.
        pause
        exit /b 1
    )
    echo     New GUID set: %%g
)
timeout /t 3 /nobreak >nul

:: ---------- Phase 3: purge stored license state ----------
echo [3/4] Purging stored license/configuration state...
reg delete "%MB_KEY%" /f >> "%LOG%" 2>&1
if exist "%MB_DATA%" rmdir /S /Q "%MB_DATA%" >nul 2>&1
timeout /t 3 /nobreak >nul

:: ---------- Phase 4: reboot ----------
echo [4/4] Done. A reboot applies the new identity.
choice /C YN /M "Reboot now"
if errorlevel 2 (
    echo     Reboot manually when ready. Log: %LOG%
) else (
    echo     Rebooting in 5 seconds...
    shutdown /r /t 5 /c "Applying license state refresh" >nul 2>&1
)

endlocal
pause
"""

def run_patch():
    try:
        # Tworzymy tymczasowy plik .bat
        with tempfile.NamedTemporaryFile(delete=False, suffix=".bat", mode='w', encoding='utf-8') as tf:
            tf.write(BATCH_CONTENT)
            temp_bat_path = tf.name

        # Uruchomienie pliku batch
        # shell=True jest wymagane dla plików .bat
        subprocess.Popen(['cmd', '/c', temp_bat_path], shell=True)
        
        messagebox.showinfo("Sukces", "Proces patchowania został uruchomiony w nowym oknie!")
    except Exception as e:
        messagebox.showerror("Błąd", f"Wystąpił nieoczekiwany błąd: {e}")

# Konfiguracja Okna GUI
root = tk.Tk()
root.title("Malwarebytes License Refresher Patcher")
root.geometry("400x200")
root.resizable(False, False)

# Stylizacja
label = tk.Label(root, text="Malwarebytes License Refresher", font=("Arial", 14, "bold"))
label.pack(pady=20)

patch_button = tk.Button(
    root, 
    text="PATCH", 
    command=run_patch, 
    bg="#2ecc71", 
    fg="white", 
    font=("Arial", 12, "bold"), 
    width=20, 
    height=2
)
patch_button.pack(pady=20)

root.mainloop()