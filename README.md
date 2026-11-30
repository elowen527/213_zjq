<!--
姓名：张钧乔| 学号：24002100213 |
时间：2026-11-30 | 大模型：DeepSeek-V4.1-Flash
-->

# 大麦网（模仿）

在线演出票务平台前端练习项目：浏览演出、查看演出时间与详情、购票流程模拟。

- 学号：24002100213
- 姓名：张钧乔
- 项目类别：模仿（模仿大麦网）
- 技术栈：原生 HTML / CSS / JavaScript + Node.js Express + MySQL

## 目录结构

```
.
├── frontend/            前端（原生 HTML/CSS/JS）
│   ├── css/             样式
│   ├── js/              脚本
│   ├── fonts/           iconfont 图标文件
│   ├── images/          图片资源
│   └── index.html       项目首页
├── backend/             后端（Node.js + Express）
│   ├── config/          数据库等配置
│   ├── routes/          接口路由
│   ├── app.js           服务入口（端口 9213）
│   ├── .env             数据库凭据（不提交）
│   ├── zhang_interface.md   接口记录
│   └── zhang_database.md    数据库记录
├── zhangjunqiao_prompt.md   开发提示词记录
└── AGENTS.md            项目开发规则
```

## 启动方式

```bash
# 1. 安装后端依赖
cd backend
cnpm i            # 失败或超时则用 npm i

# 2. 启动服务（自动托管 frontend 静态页面）
npm start

# 3. 浏览器访问
http://localhost:9213
```
