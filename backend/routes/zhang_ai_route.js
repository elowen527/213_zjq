// 姓名：张钧乔| 学号：24002100213 | 时间：2026-12-07 | 大模型：DeepSeek-V4.1-Flash

/**
 * AI 购票助手路由（需登录）
 */
const express = require('express');
const zhangAiController = require('../controllers/zhang_ai_controller');
const { zhangAuth } = require('../middleware/zhang_auth');

const zhangRouter = express.Router();

zhangRouter.post('/ai/assistant', zhangAuth, zhangAiController.zhangAssistant);

module.exports = zhangRouter;
