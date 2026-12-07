// 姓名：张钧乔| 学号：24002100213 | 时间：2026-12-07 | 大模型：DeepSeek-V4.1-Flash

/**
 * 收藏路由（挂载于 /api，均需登录）
 */
const express = require('express');
const zhangFavoriteController = require('../controllers/zhang_favorite_controller');
const { zhangAuth } = require('../middleware/zhang_auth');

const zhangRouter = express.Router();

zhangRouter.use('/favorite', zhangAuth);
zhangRouter.post('/favorite', zhangFavoriteController.zhangAddFavorite);
zhangRouter.delete('/favorite', zhangFavoriteController.zhangRemoveFavorite);
zhangRouter.get('/favorite/my', zhangFavoriteController.zhangMyFavorites);
zhangRouter.get('/favorite/check', zhangFavoriteController.zhangCheckFavorite);

module.exports = zhangRouter;
