// 姓名：张钧乔| 学号：24002100213 | 时间：2026-12-07 | 大模型：DeepSeek-V4.1-Flash

/**
 * 收藏模型（Model 层）
 */
const zhangPool = require('../config/zhang_db');

/**
 * 添加收藏（重复收藏忽略）
 * @returns {Promise<boolean>} 是否新增成功
 */
async function zhangAddFavorite(zhangUserId, zhangShowId) {
  const [zhangResult] = await zhangPool.query(
    'INSERT IGNORE INTO zhang_favorite (zhang_user_id, zhang_show_id) VALUES (?, ?)',
    [zhangUserId, zhangShowId]
  );
  if (zhangResult.affectedRows > 0) {
    await zhangPool.query('UPDATE zhang_show SET zhang_fav_count = zhang_fav_count + 1 WHERE zhang_id = ?', [zhangShowId]);
    return true;
  }
  return false;
}

/**
 * 取消收藏
 * @returns {Promise<boolean>} 是否删除成功
 */
async function zhangRemoveFavorite(zhangUserId, zhangShowId) {
  const [zhangResult] = await zhangPool.query(
    'DELETE FROM zhang_favorite WHERE zhang_user_id = ? AND zhang_show_id = ?',
    [zhangUserId, zhangShowId]
  );
  if (zhangResult.affectedRows > 0) {
    await zhangPool.query(
      'UPDATE zhang_show SET zhang_fav_count = GREATEST(zhang_fav_count - 1, 0) WHERE zhang_id = ?',
      [zhangShowId]
    );
    return true;
  }
  return false;
}

/**
 * 我的收藏（含演出信息）
 */
async function zhangGetUserFavorites(zhangUserId) {
  const [zhangRows] = await zhangPool.query(
    "SELECT s.zhang_id AS id, s.zhang_title AS title, s.zhang_category AS category, s.zhang_city AS city, " +
    "s.zhang_venue AS venue, DATE_FORMAT(s.zhang_show_time, '%Y-%m-%d %H:%i') AS showTime, " +
    "s.zhang_min_price AS minPrice, s.zhang_max_price AS maxPrice, s.zhang_cover AS cover, s.zhang_tags AS tags, " +
    "s.zhang_view_count AS viewCount, DATE_FORMAT(f.zhang_created_at, '%Y-%m-%d %H:%i') AS favoriteAt " +
    'FROM zhang_favorite f JOIN zhang_show s ON s.zhang_id = f.zhang_show_id ' +
    'WHERE f.zhang_user_id = ? AND s.zhang_status = 1 ORDER BY f.zhang_created_at DESC',
    [zhangUserId]
  );
  return zhangRows;
}

/**
 * 是否已收藏
 */
async function zhangIsFavorite(zhangUserId, zhangShowId) {
  const [zhangRows] = await zhangPool.query(
    'SELECT zhang_id FROM zhang_favorite WHERE zhang_user_id = ? AND zhang_show_id = ?',
    [zhangUserId, zhangShowId]
  );
  return zhangRows.length > 0;
}

module.exports = {
  zhangAddFavorite,
  zhangRemoveFavorite,
  zhangGetUserFavorites,
  zhangIsFavorite
};
