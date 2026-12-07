// 姓名：张钧乔| 学号：24002100213 | 时间：2026-12-07 | 大模型：DeepSeek-V4.1-Flash

/**
 * 订单路由（挂载于 /api，均需登录）
 */
const express = require('express');
const zhangOrderController = require('../controllers/zhang_order_controller');
const { zhangAuth } = require('../middleware/zhang_auth');

const zhangRouter = express.Router();

zhangRouter.use('/order', zhangAuth);
zhangRouter.post('/order/create', zhangOrderController.zhangCreateOrder);
zhangRouter.get('/order/my', zhangOrderController.zhangMyOrders);
zhangRouter.put('/order/:id/cancel', zhangOrderController.zhangCancelOrder);

module.exports = zhangRouter;
