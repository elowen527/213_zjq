// 姓名：张钧乔| 学号：24002100213 | 时间：2026-12-07 | 大模型：DeepSeek-V4.1-Flash

/**
 * 统计模型（Model 层）：后台仪表盘数据
 */
const zhangPool = require('../config/zhang_db');

/**
 * 仪表盘总览：总览数字、品类分布、近 7 天订单趋势
 */
async function zhangGetOverview() {
  const [
    [zhangShowRows],
    [zhangUserRows],
    [zhangOrderRows],
    [zhangTodayRows],
    [zhangAmountRows],
    [zhangCategoryRows],
    [zhangTrendRows]
  ] = await Promise.all([
    zhangPool.query('SELECT COUNT(*) AS count FROM zhang_show'),
    zhangPool.query('SELECT COUNT(*) AS count FROM zhang_user'),
    zhangPool.query('SELECT COUNT(*) AS count FROM zhang_order'),
    zhangPool.query("SELECT COUNT(*) AS count FROM zhang_order WHERE DATE(zhang_created_at) = CURDATE()"),
    zhangPool.query("SELECT COALESCE(SUM(zhang_total_amount), 0) AS amount FROM zhang_order WHERE zhang_status = '已支付'"),
    zhangPool.query(
      'SELECT zhang_category AS name, COUNT(*) AS value FROM zhang_show WHERE zhang_status = 1 ' +
      'GROUP BY zhang_category ORDER BY value DESC'
    ),
    zhangPool.query(
      "SELECT DATE_FORMAT(zhang_created_at, '%Y-%m-%d') AS date, COUNT(*) AS count, " +
      'COALESCE(SUM(zhang_total_amount), 0) AS amount FROM zhang_order ' +
      'WHERE zhang_created_at >= DATE_SUB(CURDATE(), INTERVAL 6 DAY) ' +
      "GROUP BY DATE_FORMAT(zhang_created_at, '%Y-%m-%d') ORDER BY date ASC"
    )
  ]);

  return {
    showCount: zhangShowRows[0].count,
    userCount: zhangUserRows[0].count,
    orderCount: zhangOrderRows[0].count,
    todayOrderCount: zhangTodayRows[0].count,
    totalAmount: Number(zhangAmountRows[0].amount),
    categoryStat: zhangCategoryRows,
    orderTrend: zhangTrendRows
  };
}

module.exports = { zhangGetOverview };
