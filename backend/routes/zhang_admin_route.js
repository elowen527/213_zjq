// 姓名：张钧乔| 学号：24002100213 | 时间：2026-12-07 | 大模型：DeepSeek-V4.1-Flash

/**
 * 后台管理路由（/api/admin/*，需管理员权限）
 */
const express = require('express');
const zhangAdminController = require('../controllers/zhang_admin_controller');
const { zhangAuth, zhangAdminOnly } = require('../middleware/zhang_auth');

const zhangRouter = express.Router();

zhangRouter.use('/admin', zhangAuth, zhangAdminOnly);

zhangRouter.get('/admin/stat/overview', zhangAdminController.zhangStatOverview);

zhangRouter.get('/admin/show/list', zhangAdminController.zhangAdminShowList);
zhangRouter.post('/admin/show', zhangAdminController.zhangAdminCreateShow);
zhangRouter.put('/admin/show/:id', zhangAdminController.zhangAdminUpdateShow);
zhangRouter.delete('/admin/show/:id', zhangAdminController.zhangAdminDeleteShow);

zhangRouter.get('/admin/order/list', zhangAdminController.zhangAdminOrderList);
zhangRouter.post('/admin/order', zhangAdminController.zhangAdminCreateOrder);
zhangRouter.put('/admin/order/:id/status', zhangAdminController.zhangAdminUpdateOrderStatus);
zhangRouter.delete('/admin/order/:id', zhangAdminController.zhangAdminDeleteOrder);

zhangRouter.get('/admin/user/list', zhangAdminController.zhangAdminUserList);
zhangRouter.post('/admin/user', zhangAdminController.zhangAdminCreateUser);
zhangRouter.put('/admin/user/:id', zhangAdminController.zhangAdminUpdateUser);
zhangRouter.put('/admin/user/:id/status', zhangAdminController.zhangAdminUpdateUserStatus);
zhangRouter.delete('/admin/user/:id', zhangAdminController.zhangAdminDeleteUser);

module.exports = zhangRouter;
