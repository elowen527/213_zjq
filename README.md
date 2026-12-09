<!--
姓名：张钧乔| 学号：24002100213 |
时间：2026-12-09 | 大模型：DeepSeek-V4.1-Flash
-->

# 大麦网演出票务平台（PC 端）的模仿与制作

带 **AI 购票助手** 与 **内容相似度推荐算法** 的演出票务平台，模仿大麦网 PC 端的信息架构与视觉风格。

- 学号：24002100213
- 姓名：张钧乔
- 选题来源：给定题目（模仿大麦网 PC 端）
- 技术栈：原生 HTML5 / CSS3 / ES6+ + Node.js Express + MySQL
- GitHub 仓库：https://github.com/elowen527/213_zjq（远程已配置，尚未推送）
- 本地地址：http://localhost:9213

## 功能概览

### 前台（9 页）

| 页面 | 文件 | 说明 |
| --- | --- | --- |
| 首页 | `index.html` | 顶部导航、轮播、品类入口、热门演出、AI 助手入口 |
| 演出列表 | `list.html` | 城市 / 品类 / 排序筛选、卡片列表、分页 |
| 演出详情 | `detail.html` | URL 传参取详情、场次票档、Canvas 选座、相关推荐、评论 |
| 搜索结果 | `search.html` | 关键词搜索、搜索联想、localStorage 搜索历史 |
| 登录 | `login.html` | 表单校验、SVG 图形验证码（点击刷新）、记住密码、token 保存 |
| 注册 | `register.html` | 用户名唯一校验、密码强度与确认密码、图形验证码 |
| 个人中心 | `profile.html` | 用户信息、我的收藏、我的订单、取消订单 |
| AI 购票助手 | `ai.html` | 聊天式交互、推荐理由、演出卡片 |
| 关于 | `about.html` | 项目介绍、购票流程、技术架构 |

### 后台（6 页）

`admin/login.html`（图形验证码 + 记住密码）、`admin/dashboard.html`（ECharts 品类饼图 + 近 7 天订单趋势图）、`admin/show-list.html`、`admin/show-edit.html`、`admin/order-list.html`、`admin/user-list.html`。演出、订单、用户三类实体均支持列表、搜索、分页、新增、编辑、删除；订单可改状态（取消时归还库存），用户可启用 / 禁用。

### 扩展技术

1. **内容相似度推荐算法**：`0.35×同品类 + 0.25×同城市 + 0.25×标签 Jaccard + 0.10×价格接近度 + 0.05×时间接近度`，返回可解释理由。
2. **Canvas 选座**：座位图绘制、选中高亮、总价实时计算。
3. **搜索联想 + localStorage 缓存**：输入即时联想，保留本地搜索历史。
4. **图形验证码 + 记住密码**：`GET /api/user/captcha` 由服务端生成 SVG 验证码，前台登录 / 注册与后台登录共用；勾选记住密码后仅在本机 `localStorage` 保存账号信息，不保存明文密码。
5. **响应式布局**：`zhang_main.css` 6 组、`zhang_admin.css` 2 组 `@media` 断点，窄屏下卡片与表格自动降列。
6. **统一鉴权**：`bcrypt` 密码哈希 + `JWT` 令牌 + 角色中间件（`zhangAuth` / `zhangAdminOnly`）。

### AI 购票助手

流程：解析城市 / 品类 / 预算 → 数据库筛选候选演出 → 推荐算法排序 Top5 → 调用 SiliconFlow 大模型生成推荐理由 → 校验演出 id 均来自候选 → 返回结果。大模型不可用时自动降级为算法推荐。密钥仅保存在 `backend/.env`，前端不可见。

## 项目规模

| 项目 | 数量 |
| --- | --- |
| 前台页面 | 9 个 |
| 后台页面 | 6 个 |
| RESTful 接口 | 32 个（前台 18 + 后台 14） |
| MySQL 数据表 | 7 张 |
| 前端页面脚本 | 17 个（`frontend/js/zhang_*.js`） |

## 目录结构

```text
24002100213-张钧乔/
├─ frontend/                  # 由 express.static 托管
│  ├─ index.html list.html detail.html search.html
│  ├─ login.html register.html profile.html ai.html about.html
│  ├─ admin/                  # 6 个后台页面 + zhang_admin_*.js 脚本
│  ├─ css/zhang_main.css zhang_admin.css
│  ├─ js/zhang_common.js zhang_index.js ...（17 个页面脚本）
│  ├─ images/                 # 本地海报与 SVG 图标
│  └─ lib/echarts.min.js      # 本地 ECharts
├─ backend/
│  ├─ app.js                  # 入口，端口 9213
│  ├─ config/zhang_db.js      # mysql2 连接池
│  ├─ routes/ controllers/ models/ services/ middleware/
│  ├─ data/zhang_init.sql     # 一键重建数据库
│  ├─ zhang_interface.md      # 接口记录（只追加）
│  ├─ zhang_database.md       # 数据库记录（只追加）
│  └─ .env                    # 凭据与密钥（不提交）
├─ docs/
│  ├─ archive/                # 早期演示页归档（不参与运行）
│  ├─ reference/              # 参考原图等资料
│  └─ zhang_project_score.xlsx  # 评分表
├─ zhangjunqiao_prompt.md     # 开发提示词记录
├─ start.bat                  # 一键启动
├─ AGENTS.md                  # 项目开发规则
└─ README.md
```

## 本地运行

```bash
# 1. 安装后端依赖
cd backend
cnpm i            # 失败或超时则使用 npm i

# 2. 配置数据库连接（backend/.env）
#    DB_USER=...  DB_PASSWORD=...  DB_HOST=...  DB_NAME=zhang_damai
#    JWT_SECRET=...  LLM_API_KEY=...  LLM_MODEL=...  LLM_BASE_URL=...

# 3. 初始化数据库（仅 MySQL）
mysql -u root -p < data/zhang_init.sql

# 4. 启动服务
npm start

# 5. 浏览器访问
http://localhost:9213
```

Windows 也可直接双击根目录 `start.bat`，脚本会安装依赖、启动服务并自动打开首页。

## 测试账号

| 角色 | 用户名 | 密码 |
| --- | --- | --- |
| 管理员 | `admin` | `admin123` |
| 普通用户 | `user1` | `123456` |

## 接口约定

- 全部接口以 `/api/` 为前缀，统一响应 `{ "code": 0, "msg": "提示信息", "data": {} }`，`code = 0` 表示成功。
- 当前共 32 个接口（前台 18 个、后台 14 个），均以 `/api/` 开头。
- 需登录接口使用请求头 `Authorization: Bearer <token>`；未登录返回 `code: 401`，无权限返回 `code: 403`。
- 完整接口清单见 `backend/zhang_interface.md`，数据库建表与测试数据见 `backend/zhang_database.md`。

## 开发记录

- 提示词记录：`zhangjunqiao_prompt.md`（只追加）
- 接口记录：`backend/zhang_interface.md`（只追加）
- 数据库记录：`backend/zhang_database.md`（只追加，可仅凭该文件重建数据库）
