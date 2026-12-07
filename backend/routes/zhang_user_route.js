// 姓名：张钧乔| 学号：24002100213 | 时间：2026-12-07 | 大模型：DeepSeek-V4.1-Flash

/**
 * 用户路由（挂载于 /api）
 */
const express = require('express');
const zhangUserController = require('../controllers/zhang_user_controller');
const { zhangAuth } = require('../middleware/zhang_auth');

const zhangRouter = express.Router();

zhangRouter.get('/user/captcha', zhangUserController.zhangGetCaptcha);
zhangRouter.post('/user/register', zhangUserController.zhangRegister);
zhangRouter.post('/user/login', zhangUserController.zhangLogin);
zhangRouter.get('/user/me', zhangAuth, zhangUserController.zhangMe);

module.exports = zhangRouter;
