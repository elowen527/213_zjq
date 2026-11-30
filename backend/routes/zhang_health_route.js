// 姓名：张钧乔| 学号：24002100213 | 时间：2026-11-30 | 大模型：DeepSeek-V4.1-Flash

/**
 * 健康检查路由
 * 挂载在 /api 前缀下，对外提供 GET /api/health
 */
const express = require('express');
const zhangPool = require('../config/zhang_db');

const zhangRouter = express.Router();

zhangRouter.get('/health', async function (zhangReq, zhangRes) {
  let zhangDbStatus = 'disconnected';

  try {
    await zhangPool.query('SELECT 1');
    zhangDbStatus = 'connected';
  } catch (zhangError) {
    console.error('数据库连接检查失败：', zhangError.message);
  }

  zhangRes.json({
    code: 0,
    msg: '服务运行正常',
    data: {
      service: 'zhang-damai-backend',
      port: 9213,
      db: zhangDbStatus,
      time: new Date().toLocaleString('zh-CN', { hour12: false })
    }
  });
});

module.exports = zhangRouter;
