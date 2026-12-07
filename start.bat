@echo off
REM 姓名：张钧乔| 学号：24002100213 | 时间：2026-11-30 | 大模型：DeepSeek-V4.1-Flash
chcp 65001 >nul
title 大麦网模仿项目 - 张钧乔 24002100213

cd /d "%~dp0backend"

if not exist "node_modules" (
  echo [1/2] 未检测到依赖，正在安装后端依赖...
  call cnpm i
  if errorlevel 1 (
    echo cnpm 安装失败，改用 npm 安装...
    call npm i
  )
) else (
  echo [1/2] 依赖已安装，跳过安装步骤。
)

echo [2/2] 正在启动服务，浏览器访问：http://localhost:9213
echo        按 Ctrl+C 可停止服务。
echo.

REM 服务就绪后自动打开默认浏览器访问前端首页（最多等待约 10 秒）
start "" powershell -NoProfile -WindowStyle Hidden -Command "$i=0; while($i -lt 20){ try { $r=Invoke-WebRequest 'http://localhost:9213/' -UseBasicParsing -TimeoutSec 1; if($r.StatusCode -eq 200){ Start-Process 'http://localhost:9213/'; break } } catch { Start-Sleep -Milliseconds 500 }; $i++ }"

node app.js

echo.
echo 服务已退出。
pause
