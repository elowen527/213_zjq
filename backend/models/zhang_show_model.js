// 姓名：张钧乔| 学号：24002100213 | 时间：2026-12-07 | 大模型：DeepSeek-V4.1-Flash

/**
 * 演出模型（Model 层）：列表、详情、场次、评论、分类、后台 CRUD
 */
const zhangPool = require('../config/zhang_db');

const zhangShowBaseSelect =
  "SELECT zhang_id AS id, zhang_title AS title, zhang_category AS category, zhang_city AS city, " +
  "zhang_venue AS venue, DATE_FORMAT(zhang_show_time, '%Y-%m-%d %H:%i:%s') AS showTime, " +
  'zhang_min_price AS minPrice, zhang_max_price AS maxPrice, zhang_tags AS tags, zhang_cover AS cover, ' +
  'zhang_view_count AS viewCount, zhang_fav_count AS favCount, zhang_order_count AS orderCount, ' +
  'zhang_status AS status ' +
  'FROM zhang_show ';

const zhangSortMap = {
  hot: 'zhang_view_count DESC, zhang_id DESC',
  new: 'zhang_created_at DESC, zhang_id DESC',
  time: 'zhang_show_time ASC, zhang_id ASC',
  priceAsc: 'zhang_min_price ASC, zhang_id ASC',
  priceDesc: 'zhang_min_price DESC, zhang_id DESC'
};

/**
 * 分页查询演出
 */
async function zhangGetShowList(zhangParams) {
  const zhangPage = Math.max(Number(zhangParams.page) || 1, 1);
  const zhangSize = Math.min(Math.max(Number(zhangParams.size) || 8, 1), 50);
  const zhangWhere = [];
  const zhangValues = [];

  if (!zhangParams.includeOffline) {
    zhangWhere.push('zhang_status = 1');
  }
  if (zhangParams.city) {
    zhangWhere.push('zhang_city = ?');
    zhangValues.push(zhangParams.city);
  }
  if (zhangParams.category) {
    zhangWhere.push('zhang_category = ?');
    zhangValues.push(zhangParams.category);
  }
  if (zhangParams.venue) {
    zhangWhere.push('zhang_venue LIKE ?');
    zhangValues.push('%' + zhangParams.venue + '%');
  }
  if (zhangParams.kw) {
    zhangWhere.push('(zhang_title LIKE ? OR zhang_artist LIKE ? OR zhang_venue LIKE ? OR zhang_tags LIKE ?)');
    const zhangLike = '%' + zhangParams.kw + '%';
    zhangValues.push(zhangLike, zhangLike, zhangLike, zhangLike);
  }

  const zhangWhereSql = zhangWhere.length ? 'WHERE ' + zhangWhere.join(' AND ') + ' ' : '';
  const zhangOrderSql = zhangSortMap[zhangParams.sort] || zhangSortMap.hot;

  const [zhangCountRows] = await zhangPool.query(
    'SELECT COUNT(*) AS total FROM zhang_show ' + zhangWhereSql,
    zhangValues
  );
  const [zhangRows] = await zhangPool.query(
    zhangShowBaseSelect + zhangWhereSql + 'ORDER BY ' + zhangOrderSql + ' LIMIT ? OFFSET ?',
    zhangValues.concat([zhangSize, (zhangPage - 1) * zhangSize])
  );

  return {
    total: zhangCountRows[0].total,
    page: zhangPage,
    size: zhangSize,
    list: zhangRows
  };
}

/**
 * 演出详情
 */
async function zhangGetShowDetail(zhangId) {
  const [zhangRows] = await zhangPool.query(
    "SELECT zhang_id AS id, zhang_title AS title, zhang_category AS category, zhang_city AS city, " +
    "zhang_venue AS venue, DATE_FORMAT(zhang_show_time, '%Y-%m-%d %H:%i:%s') AS showTime, " +
    'zhang_min_price AS minPrice, zhang_max_price AS maxPrice, zhang_tags AS tags, zhang_cover AS cover, ' +
    'zhang_description AS description, zhang_artist AS artist, zhang_notice AS notice, ' +
    'zhang_view_count AS viewCount, zhang_fav_count AS favCount, zhang_order_count AS orderCount, ' +
    "zhang_status AS status, DATE_FORMAT(zhang_created_at, '%Y-%m-%d %H:%i:%s') AS createdAt " +
    'FROM zhang_show WHERE zhang_id = ?',
    [zhangId]
  );
  return zhangRows[0] || null;
}

/**
 * 某演出的可售场次
 */
async function zhangGetSessions(zhangShowId) {
  const [zhangRows] = await zhangPool.query(
    "SELECT zhang_id AS id, zhang_show_id AS showId, DATE_FORMAT(zhang_session_time, '%Y-%m-%d %H:%i:%s') AS sessionTime, " +
    'zhang_price AS price, zhang_stock AS stock, zhang_status AS status ' +
    'FROM zhang_session WHERE zhang_show_id = ? ORDER BY zhang_session_time ASC',
    [zhangShowId]
  );
  return zhangRows;
}

/**
 * 某演出的评论（含用户昵称）
 */
async function zhangGetComments(zhangShowId) {
  const [zhangRows] = await zhangPool.query(
    "SELECT c.zhang_id AS id, c.zhang_content AS content, c.zhang_rating AS rating, " +
    "DATE_FORMAT(c.zhang_created_at, '%Y-%m-%d %H:%i') AS createdAt, " +
    "COALESCE(u.zhang_nickname, '匿名用户') AS nickname " +
    'FROM zhang_comment c LEFT JOIN zhang_user u ON u.zhang_id = c.zhang_user_id ' +
    'WHERE c.zhang_show_id = ? ORDER BY c.zhang_created_at DESC LIMIT 30',
    [zhangShowId]
  );
  return zhangRows;
}

/**
 * 某演出的剧照
 */
async function zhangGetStills(zhangShowId) {
  const [zhangRows] = await zhangPool.query(
    'SELECT zhang_image AS image, zhang_caption AS caption, zhang_sort AS sort ' +
    'FROM zhang_show_still WHERE zhang_show_id = ? ORDER BY zhang_sort ASC, zhang_id ASC',
    [zhangShowId]
  );
  return zhangRows;
}

/**
 * 品类及数量
 */
async function zhangGetCategories() {
  const [zhangRows] = await zhangPool.query(
    'SELECT zhang_category AS name, COUNT(*) AS count FROM zhang_show WHERE zhang_status = 1 ' +
    'GROUP BY zhang_category ORDER BY count DESC'
  );
  return zhangRows;
}

/**
 * 城市及数量
 */
async function zhangGetCities() {
  const [zhangRows] = await zhangPool.query(
    'SELECT zhang_city AS name, COUNT(*) AS count FROM zhang_show WHERE zhang_status = 1 ' +
    'GROUP BY zhang_city ORDER BY count DESC'
  );
  return zhangRows;
}

/**
 * 场馆及数量
 */
async function zhangGetVenues() {
  const [zhangRows] = await zhangPool.query(
    'SELECT zhang_venue AS name, COUNT(*) AS count FROM zhang_show WHERE zhang_status = 1 ' +
    'GROUP BY zhang_venue ORDER BY count DESC, name ASC'
  );
  return zhangRows;
}

/**
 * 全部上架演出（推荐算法候选集）
 */
async function zhangGetAllActiveShows() {
  const [zhangRows] = await zhangPool.query(
    zhangShowBaseSelect + 'WHERE zhang_status = 1 ORDER BY zhang_view_count DESC LIMIT 200'
  );
  return zhangRows;
}

/**
 * 浏览量 +1
 */
async function zhangIncrementView(zhangId) {
  await zhangPool.query('UPDATE zhang_show SET zhang_view_count = zhang_view_count + 1 WHERE zhang_id = ?', [zhangId]);
}

/**
 * 后台新增演出
 */
async function zhangCreateShow(zhangData) {
  const [zhangResult] = await zhangPool.query(
    'INSERT INTO zhang_show (zhang_title, zhang_category, zhang_city, zhang_venue, zhang_show_time, ' +
    'zhang_min_price, zhang_max_price, zhang_tags, zhang_cover, zhang_description, zhang_artist, zhang_notice, zhang_status) ' +
    'VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
    [
      zhangData.title, zhangData.category, zhangData.city, zhangData.venue, zhangData.showTime,
      zhangData.minPrice, zhangData.maxPrice, zhangData.tags || '', zhangData.cover || '',
      zhangData.description || '', zhangData.artist || '', zhangData.notice || '', zhangData.status
    ]
  );
  return zhangResult.insertId;
}

/**
 * 后台更新演出
 */
async function zhangUpdateShow(zhangId, zhangData) {
  await zhangPool.query(
    'UPDATE zhang_show SET zhang_title = ?, zhang_category = ?, zhang_city = ?, zhang_venue = ?, ' +
    'zhang_show_time = ?, zhang_min_price = ?, zhang_max_price = ?, zhang_tags = ?, zhang_cover = ?, ' +
    'zhang_description = ?, zhang_artist = ?, zhang_notice = ?, zhang_status = ? WHERE zhang_id = ?',
    [
      zhangData.title, zhangData.category, zhangData.city, zhangData.venue, zhangData.showTime,
      zhangData.minPrice, zhangData.maxPrice, zhangData.tags || '', zhangData.cover || '',
      zhangData.description || '', zhangData.artist || '', zhangData.notice || '', zhangData.status, zhangId
    ]
  );
}

/**
 * 后台删除演出（同时清理场次、收藏、评论）
 */
async function zhangDeleteShow(zhangId) {
  await zhangPool.query('DELETE FROM zhang_session WHERE zhang_show_id = ?', [zhangId]);
  await zhangPool.query('DELETE FROM zhang_favorite WHERE zhang_show_id = ?', [zhangId]);
  await zhangPool.query('DELETE FROM zhang_comment WHERE zhang_show_id = ?', [zhangId]);
  await zhangPool.query('DELETE FROM zhang_show WHERE zhang_id = ?', [zhangId]);
}

module.exports = {
  zhangGetShowList,
  zhangGetShowDetail,
  zhangGetSessions,
  zhangGetStills,
  zhangGetComments,
  zhangGetCategories,
  zhangGetCities,
  zhangGetVenues,
  zhangGetAllActiveShows,
  zhangIncrementView,
  zhangCreateShow,
  zhangUpdateShow,
  zhangDeleteShow
};
