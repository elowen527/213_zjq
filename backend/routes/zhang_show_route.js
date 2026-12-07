// 姓名：张钧乔| 学号：24002100213 | 时间：2026-12-07 | 大模型：DeepSeek-V4.1-Flash

/**
 * 演出路由（挂载于 /api）
 */
const express = require('express');
const zhangShowController = require('../controllers/zhang_show_controller');

const zhangRouter = express.Router();

zhangRouter.get('/show/list', zhangShowController.zhangListShows);
zhangRouter.get('/show/detail', zhangShowController.zhangShowDetail);
zhangRouter.get('/show/search', zhangShowController.zhangSearchShows);
zhangRouter.get('/show/related', zhangShowController.zhangRelatedShows);
zhangRouter.get('/show/categories', zhangShowController.zhangShowCategories);

module.exports = zhangRouter;
