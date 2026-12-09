@echo off
chcp 936 >nul
REM �������ž���| ѧ�ţ�24002100213 | ʱ�䣺2026-12-08 | ��ģ�ͣ�DeepSeek-V4.1-Flash
title ������ģ����Ŀ - �ž��� 24002100213

cd /d "%~dp0backend"

echo ============================================
echo   �������ݳ�Ʊ��ƽ̨��PC �ˣ�- һ������
echo ============================================
echo.

REM [1/4] ��� Node.js
where node >nul 2>nul
if errorlevel 1 (
  echo [����] δ��⵽ Node.js�����Ȱ�װ Node.js ������ϵͳ PATH��
  pause
  exit /b 1
)
echo [1/4] Node.js ���ͨ����

REM [2/4] ��� .env
if not exist ".env" (
  echo [����] δ�ҵ� backend\.env�����ݿ���ؽӿڽ������á�
  echo        �밴 README ���� .env����д DB_USER��DB_PASSWORD��DB_HOST��DB_NAME��
  echo.
)
echo [2/4] �������ü����ɡ�

REM [3/4] ���˿� 9213
netstat -ano | findstr ":9213" | findstr "LISTENING" >nul
if not errorlevel 1 (
  echo [����] �˿� 9213 �ѱ�ռ�ã����ȹر�ռ�ó�������ԡ�
  echo        ��ִ�У�netstat -ano ^| findstr :9213
  pause
  exit /b 1
)
echo [3/4] �˿� 9213 ���á�

REM [4/4] ��װ����������
if not exist "node_modules" (
  echo [4/4] δ��⵽���������ڰ�װ...
  where cnpm >nul 2>nul
  if errorlevel 1 (
    call npm i
  ) else (
    call cnpm i
    if errorlevel 1 (
      echo cnpm ��װʧ�ܣ����� npm ��װ...
      call npm i
    )
  )
  if errorlevel 1 (
    echo [����] ������װʧ�ܣ�������������ԡ�
    pause
    exit /b 1
  )
) else (
  echo [4/4] �����Ѱ�װ��������װ���衣
)

echo.
echo ��������������������ʣ�http://localhost:9213
echo �� Ctrl+C ��ֹͣ����
echo.

REM ����������Զ���Ĭ�����������ǰ����ҳ�����ȴ�Լ 10 �룩
start "" powershell -NoProfile -WindowStyle Hidden -Command "$i=0; while($i -lt 20){ try { $r=Invoke-WebRequest 'http://localhost:9213/' -UseBasicParsing -TimeoutSec 1; if($r.StatusCode -eq 200){ Start-Process 'http://localhost:9213/'; break } } catch { Start-Sleep -Milliseconds 500 }; $i++ }"

chcp 65001 >nul
node app.js
chcp 936 >nul

echo.
echo �������˳���
pause
