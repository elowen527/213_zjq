// 姓名：张钧乔| 学号：24002100213 | 时间：2026-12-07 | 大模型：DeepSeek-V4.1-Flash

/**
 * 收藏控制器（Controller 层）
 */
const zhangFavoriteModel = require('../models/zhang_favorite_model');

/**
 * POST /api/favorite  添加收藏（body: { showId }）
 */
async function zhangAddFavorite(zhangReq, zhangRes) {
  const zhangShowId = Number((zhangReq.body || {}).showId);
  if (!zhangShowId) {
    return zhangRes.json({ code: 1, msg: '缺少演出 id', data: null });
  }
  try {
    const zhangAdded = await zhangFavoriteModel.zhangAddFavorite(zhangReq.zhangUser.id, zhangShowId);
    zhangRes.json({ code: 0, msg: zhangAdded ? '收藏成功' : '已收藏该演出', data: { favorited: true } });
  } catch (zhangError) {
    console.error('收藏失败：', zhangError.message);
    zhangRes.json({ code: 500, msg: '收藏失败：' + zhangError.message, data: null });
  }
}

/**
 * DELETE /api/favorite  取消收藏（body: { showId }）
 */
async function zhangRemoveFavorite(zhangReq, zhangRes) {
  const zhangShowId = Number((zhangReq.body || {}).showId || zhangReq.query.showId);
  if (!zhangShowId) {
    return zhangRes.json({ code: 1, msg: '缺少演出 id', data: null });
  }
  try {
    await zhangFavoriteModel.zhangRemoveFavorite(zhangReq.zhangUser.id, zhangShowId);
    zhangRes.json({ code: 0, msg: '已取消收藏', data: { favorited: false } });
  } catch (zhangError) {
    console.error('取消收藏失败：', zhangError.message);
    zhangRes.json({ code: 500, msg: '取消收藏失败：' + zhangError.message, data: null });
  }
}

/**
 * GET /api/favorite/my  我的收藏
 */
async function zhangMyFavorites(zhangReq, zhangRes) {
  try {
    const zhangList = await zhangFavoriteModel.zhangGetUserFavorites(zhangReq.zhangUser.id);
    zhangRes.json({ code: 0, msg: '获取收藏列表成功', data: { total: zhangList.length, list: zhangList } });
  } catch (zhangError) {
    console.error('获取收藏列表失败：', zhangError.message);
    zhangRes.json({ code: 500, msg: '获取收藏列表失败：' + zhangError.message, data: null });
  }
}

/**
 * GET /api/favorite/check?showId=1  是否已收藏
 */
async function zhangCheckFavorite(zhangReq, zhangRes) {
  const zhangShowId = Number(zhangReq.query.showId);
  if (!zhangShowId) {
    return zhangRes.json({ code: 1, msg: '缺少演出 id', data: null });
  }
  try {
    const zhangFavorited = await zhangFavoriteModel.zhangIsFavorite(zhangReq.zhangUser.id, zhangShowId);
    zhangRes.json({ code: 0, msg: '查询成功', data: { favorited: zhangFavorited } });
  } catch (zhangError) {
    console.error('查询收藏状态失败：', zhangError.message);
    zhangRes.json({ code: 500, msg: '查询收藏状态失败：' + zhangError.message, data: null });
  }
}

module.exports = { zhangAddFavorite, zhangRemoveFavorite, zhangMyFavorites, zhangCheckFavorite };
