// 姓名：张钧乔| 学号：24002100213 | 时间：2026-12-07 | 大模型：DeepSeek-V4.1-Flash

/**
 * 订单模型（Model 层）：创建（事务扣库存）、我的订单、取消、后台管理
 */
const zhangPool = require('../config/zhang_db');

function zhangMakeOrderNo() {
  const zhangNow = new Date();
  const zhangPad = function (zhangValue) {
    return String(zhangValue).padStart(2, '0');
  };
  const zhangStamp = zhangNow.getFullYear() + zhangPad(zhangNow.getMonth() + 1) + zhangPad(zhangNow.getDate()) +
    zhangPad(zhangNow.getHours()) + zhangPad(zhangNow.getMinutes()) + zhangPad(zhangNow.getSeconds());
  return 'DM' + zhangStamp + String(Math.floor(Math.random() * 900) + 100);
}

/**
 * 创建订单（事务：校验场次 → 扣减库存 → 写订单）
 */
async function zhangCreateOrder(zhangData) {
  const zhangConn = await zhangPool.getConnection();
  try {
    await zhangConn.beginTransaction();

    const [zhangSessionRows] = await zhangConn.query(
      'SELECT zhang_id AS id, zhang_show_id AS showId, zhang_price AS price, zhang_stock AS stock, ' +
      'zhang_status AS status FROM zhang_session WHERE zhang_id = ? FOR UPDATE',
      [zhangData.sessionId]
    );
    const zhangSession = zhangSessionRows[0];
    if (!zhangSession) {
      const zhangError = new Error('场次不存在');
      zhangError.zhangCode = 1;
      throw zhangError;
    }
    if (Number(zhangSession.showId) !== Number(zhangData.showId)) {
      const zhangError = new Error('场次与演出不匹配');
      zhangError.zhangCode = 1;
      throw zhangError;
    }
    if (Number(zhangSession.status) !== 1) {
      const zhangError = new Error('该场次已停售');
      zhangError.zhangCode = 1;
      throw zhangError;
    }
    if (Number(zhangSession.stock) < Number(zhangData.quantity)) {
      const zhangError = new Error('余票不足，当前仅剩 ' + zhangSession.stock + ' 张');
      zhangError.zhangCode = 1;
      throw zhangError;
    }

    await zhangConn.query(
      'UPDATE zhang_session SET zhang_stock = zhang_stock - ? WHERE zhang_id = ?',
      [zhangData.quantity, zhangData.sessionId]
    );

    const zhangOrderNo = zhangMakeOrderNo();
    const zhangTotalAmount = Number(zhangSession.price) * Number(zhangData.quantity);

    await zhangConn.query(
      'INSERT INTO zhang_order (zhang_order_no, zhang_user_id, zhang_show_id, zhang_session_id, ' +
      'zhang_seats, zhang_quantity, zhang_total_amount, zhang_status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [
        zhangOrderNo, zhangData.userId, zhangData.showId, zhangData.sessionId,
        zhangData.seats, zhangData.quantity, zhangTotalAmount, '待支付'
      ]
    );
    await zhangConn.query(
      'UPDATE zhang_show SET zhang_order_count = zhang_order_count + 1 WHERE zhang_id = ?',
      [zhangData.showId]
    );

    await zhangConn.commit();
    return {
      orderNo: zhangOrderNo,
      showId: zhangData.showId,
      sessionId: zhangData.sessionId,
      seats: zhangData.seats,
      quantity: zhangData.quantity,
      totalAmount: zhangTotalAmount,
      status: '待支付'
    };
  } catch (zhangError) {
    await zhangConn.rollback();
    throw zhangError;
  } finally {
    zhangConn.release();
  }
}

/**
 * 我的订单（含演出与场次信息）
 */
async function zhangGetUserOrders(zhangUserId) {
  const [zhangRows] = await zhangPool.query(
    "SELECT o.zhang_id AS id, o.zhang_order_no AS orderNo, o.zhang_seats AS seats, o.zhang_quantity AS quantity, " +
    "o.zhang_total_amount AS totalAmount, o.zhang_status AS status, " +
    "DATE_FORMAT(o.zhang_created_at, '%Y-%m-%d %H:%i') AS createdAt, " +
    "s.zhang_id AS showId, s.zhang_title AS title, s.zhang_cover AS cover, s.zhang_city AS city, s.zhang_venue AS venue, " +
    "DATE_FORMAT(ss.zhang_session_time, '%Y-%m-%d %H:%i') AS sessionTime " +
    'FROM zhang_order o ' +
    'LEFT JOIN zhang_show s ON s.zhang_id = o.zhang_show_id ' +
    'LEFT JOIN zhang_session ss ON ss.zhang_id = o.zhang_session_id ' +
    'WHERE o.zhang_user_id = ? ORDER BY o.zhang_created_at DESC',
    [zhangUserId]
  );
  return zhangRows;
}

/**
 * 取消订单（仅本人、仅待支付）
 */
async function zhangCancelOrder(zhangOrderId, zhangUserId) {
  const zhangConn = await zhangPool.getConnection();
  try {
    await zhangConn.beginTransaction();
    const [zhangRows] = await zhangConn.query(
      'SELECT zhang_id AS id, zhang_session_id AS sessionId, zhang_quantity AS quantity, zhang_status AS status ' +
      'FROM zhang_order WHERE zhang_id = ? AND zhang_user_id = ? FOR UPDATE',
      [zhangOrderId, zhangUserId]
    );
    const zhangOrder = zhangRows[0];
    if (!zhangOrder) {
      const zhangError = new Error('订单不存在');
      zhangError.zhangCode = 1;
      throw zhangError;
    }
    if (zhangOrder.status !== '待支付') {
      const zhangError = new Error('仅待支付订单可以取消');
      zhangError.zhangCode = 1;
      throw zhangError;
    }
    await zhangConn.query("UPDATE zhang_order SET zhang_status = '已取消' WHERE zhang_id = ?", [zhangOrderId]);
    await zhangConn.query(
      'UPDATE zhang_session SET zhang_stock = zhang_stock + ? WHERE zhang_id = ?',
      [zhangOrder.quantity, zhangOrder.sessionId]
    );
    await zhangConn.commit();
  } catch (zhangError) {
    await zhangConn.rollback();
    throw zhangError;
  } finally {
    zhangConn.release();
  }
}

/**
 * 后台订单分页
 */
async function zhangGetOrderList(zhangParams) {
  const zhangPage = Math.max(Number(zhangParams.page) || 1, 1);
  const zhangSize = Math.min(Math.max(Number(zhangParams.size) || 10, 1), 50);
  const zhangWhere = [];
  const zhangValues = [];

  if (zhangParams.status) {
    zhangWhere.push('o.zhang_status = ?');
    zhangValues.push(zhangParams.status);
  }
  if (zhangParams.kw) {
    zhangWhere.push('(o.zhang_order_no LIKE ? OR s.zhang_title LIKE ? OR u.zhang_username LIKE ?)');
    const zhangLike = '%' + zhangParams.kw + '%';
    zhangValues.push(zhangLike, zhangLike, zhangLike);
  }

  const zhangWhereSql = zhangWhere.length ? 'WHERE ' + zhangWhere.join(' AND ') + ' ' : '';
  const zhangBaseFrom =
    'FROM zhang_order o ' +
    'LEFT JOIN zhang_show s ON s.zhang_id = o.zhang_show_id ' +
    'LEFT JOIN zhang_user u ON u.zhang_id = o.zhang_user_id ' +
    'LEFT JOIN zhang_session ss ON ss.zhang_id = o.zhang_session_id ';

  const [zhangCountRows] = await zhangPool.query('SELECT COUNT(*) AS total ' + zhangBaseFrom + zhangWhereSql, zhangValues);
  const [zhangRows] = await zhangPool.query(
    "SELECT o.zhang_id AS id, o.zhang_order_no AS orderNo, o.zhang_seats AS seats, o.zhang_quantity AS quantity, " +
    "o.zhang_total_amount AS totalAmount, o.zhang_status AS status, " +
    "DATE_FORMAT(o.zhang_created_at, '%Y-%m-%d %H:%i') AS createdAt, " +
    "s.zhang_title AS title, s.zhang_cover AS cover, s.zhang_city AS city, " +
    "COALESCE(u.zhang_username, '-') AS username, " +
    "DATE_FORMAT(ss.zhang_session_time, '%Y-%m-%d %H:%i') AS sessionTime " +
    zhangBaseFrom + zhangWhereSql + 'ORDER BY o.zhang_created_at DESC LIMIT ? OFFSET ?',
    zhangValues.concat([zhangSize, (zhangPage - 1) * zhangSize])
  );

  return { total: zhangCountRows[0].total, page: zhangPage, size: zhangSize, list: zhangRows };
}

/**
 * 后台修改订单状态（取消时归还库存）
 */
async function zhangUpdateOrderStatus(zhangOrderId, zhangStatus) {
  const zhangConn = await zhangPool.getConnection();
  try {
    await zhangConn.beginTransaction();
    const [zhangRows] = await zhangConn.query(
      'SELECT zhang_id AS id, zhang_session_id AS sessionId, zhang_quantity AS quantity, zhang_status AS status ' +
      'FROM zhang_order WHERE zhang_id = ? FOR UPDATE',
      [zhangOrderId]
    );
    const zhangOrder = zhangRows[0];
    if (!zhangOrder) {
      const zhangError = new Error('订单不存在');
      zhangError.zhangCode = 1;
      throw zhangError;
    }
    if (zhangOrder.status !== '已取消' && zhangStatus === '已取消') {
      await zhangConn.query(
        'UPDATE zhang_session SET zhang_stock = zhang_stock + ? WHERE zhang_id = ?',
        [zhangOrder.quantity, zhangOrder.sessionId]
      );
    }
    await zhangConn.query('UPDATE zhang_order SET zhang_status = ? WHERE zhang_id = ?', [zhangStatus, zhangOrderId]);
    await zhangConn.commit();
  } catch (zhangError) {
    await zhangConn.rollback();
    throw zhangError;
  } finally {
    zhangConn.release();
  }
}

/**
 * 后台删除订单
 */
async function zhangDeleteOrder(zhangOrderId) {
  await zhangPool.query('DELETE FROM zhang_order WHERE zhang_id = ?', [zhangOrderId]);
}

module.exports = {
  zhangCreateOrder,
  zhangGetUserOrders,
  zhangCancelOrder,
  zhangGetOrderList,
  zhangUpdateOrderStatus,
  zhangDeleteOrder
};
