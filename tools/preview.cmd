@echo off
setlocal
cd /d "%~dp0.."
if not exist "_site\index.html" (
  echo Built preview missing. Build the Jekyll site before starting this preview.
  exit /b 1
)
rem Refresh the prebuilt viewer package without rebuilding Jekyll or installing npm.
python -c "from pathlib import Path; import shutil; root=Path.cwd(); shutil.copytree(root/'assets/robot-viewer', root/'_site/assets/robot-viewer', dirs_exist_ok=True)"
if errorlevel 1 exit /b 1
python -m http.server 4000 --bind 127.0.0.1 --directory "_site"
exit /b %errorlevel%
