@echo off
chcp 936 >nul
REM 姓名：张钧乔| 学号：24002100213 | 时间：2026-12-08 | 大模型：DeepSeek-V4.1-Flash
title 大麦网模仿项目 - 张钧乔 24002100213

cd /d "%~dp0backend"

echo ============================================
echo   大麦网演出票务平台（PC 端）- 一键启动
echo ============================================
echo.

REM [1/4] 检查 Node.js
where node >nul 2>nul
if errorlevel 1 (
  echo [错误] 未检测到 Node.js，请先安装 Node.js 并加入系统 PATH。
  pause
  exit /b 1
)
echo [1/4] Node.js 检查通过。

REM [2/4] 检查 .env
if not exist ".env" (
  echo [警告] 未找到 backend\.env，数据库相关接口将不可用。
  echo        请按 README 创建 .env，填写 DB_USER、DB_PASSWORD、DB_HOST、DB_NAME。
  echo.
)
echo [2/4] 环境配置检查完成。

REM [3/4] 检查端口 9213
netstat -ano | findstr ":9213" | findstr "LISTENING" >nul
if not errorlevel 1 (
  echo [错误] 端口 9213 已被占用，请先关闭占用程序后重试。
  echo        可执行：netstat -ano ^| findstr :9213
  pause
  exit /b 1
)
echo [3/4] 端口 9213 可用。

REM [4/4] 安装依赖并启动
if not exist "node_modules" (
  echo [4/4] 未检测到依赖，正在安装...
  where cnpm >nul 2>nul
  if errorlevel 1 (
    call npm i
  ) else (
    call cnpm i
    if errorlevel 1 (
      echo cnpm 安装失败，改用 npm 安装...
      call npm i
    )
  )
  if errorlevel 1 (
    echo [错误] 依赖安装失败，请检查网络后重试。
    pause
    exit /b 1
  )
) else (
  echo [4/4] 依赖已安装，跳过安装步骤。
)

echo.
echo 正在启动服务，浏览器访问：http://localhost:9213
echo 按 Ctrl+C 可停止服务。
echo.

REM 服务就绪后自动打开默认浏览器访问前端首页（最多等待约 10 秒）
start "" powershell -NoProfile -WindowStyle Hidden -Command "$i=0; while($i -lt 20){ try { $r=Invoke-WebRequest 'http://localhost:9213/' -UseBasicParsing -TimeoutSec 1; if($r.StatusCode -eq 200){ Start-Process 'http://localhost:9213/'; break } } catch { Start-Sleep -Milliseconds 500 }; $i++ }"

chcp 65001 >nul
node app.js
chcp 936 >nul

echo.
echo 服务已退出。
pause
