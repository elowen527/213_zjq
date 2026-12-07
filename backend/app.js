// 姓名：张钧乔| 学号：24002100213 | 时间：2026-12-07 | 大模型：DeepSeek-V4.1-Flash

/**
 * 大麦网模仿项目 —— 后端服务入口
 * 端口固定 9213，接口统一以 /api/ 为前缀，并托管 frontend/ 静态页面
 */
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const express = require('express');
const cors = require('cors');

const zhangApp = express();
const ZHANG_PORT = 9213;

// 允许所有跨域访问
zhangApp.use(cors());
zhangApp.use(express.json({ limit: '1mb' }));
zhangApp.use(express.urlencoded({ extended: true }));

// 托管前端静态页面
zhangApp.use(express.static(path.join(__dirname, '..', 'frontend')));

// 业务接口（统一 /api 前缀）
zhangApp.use('/api', require('./routes/zhang_health_route'));
zhangApp.use('/api', require('./routes/zhang_show_route'));
zhangApp.use('/api', require('./routes/zhang_user_route'));
zhangApp.use('/api', require('./routes/zhang_favorite_route'));
zhangApp.use('/api', require('./routes/zhang_order_route'));
zhangApp.use('/api', require('./routes/zhang_ai_route'));
zhangApp.use('/api', require('./routes/zhang_admin_route'));

// /api 下未匹配的接口
zhangApp.use('/api', function (zhangReq, zhangRes) {
  zhangRes.status(404).json({ code: 404, msg: '接口不存在', data: null });
});

// 统一错误处理
zhangApp.use(function (zhangError, zhangReq, zhangRes, zhangNext) {
  console.error('服务器异常：', zhangError);
  zhangRes.status(500).json({ code: 500, msg: '服务器内部错误', data: null });
});

zhangApp.listen(ZHANG_PORT, function () {
  console.log('服务已启动：http://localhost:' + ZHANG_PORT);
});
