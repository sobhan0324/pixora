@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo === PIXORA: نصب و ساخت مدیر اصلی ===
node --version >nul 2>&1 || (echo ابتدا Node.js نسخه 20 يا جديدتر را نصب کنيد. & pause & exit /b 1)
npm install || (echo نصب وابستگي ها ناموفق بود. & pause & exit /b 1)
if not exist "data\db.json" (
  echo حالا رمز مدير اصلي را در پنجره وارد کنيد.
  npm run create-admin || (pause & exit /b 1)
) else (
  echo فايل داده از قبل وجود دارد؛ حساب جديد ساخته نشد.
)
echo سرور PIXORA در حال اجراست. پنل: http://localhost:3000/admin
node server.js
pause
