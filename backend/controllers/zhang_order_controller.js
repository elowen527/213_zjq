// 姓名：张钧乔| 学号：24002100213 | 时间：2026-12-07 | 大模型：DeepSeek-V4.1-Flash

/**
 * 订单控制器（Controller 层）
 */
const zhangOrderModel = require('../models/zhang_order_model');

/**
 * POST /api/order/create  创建订单
 * body: { showId, sessionId, quantity, seats: ["A区2排6座"] }
 */
async function zhangCreateOrder(zhangReq, zhangRes) {
  const zhangBody = zhangReq.body || {};
  const zhangShowId = Number(zhangBody.showId);
  const zhangSessionId = Number(zhangBody.sessionId);
  const zhangQuantity = Number(zhangBody.quantity);
  let zhangSeats = zhangBody.seats;

  if (!zhangShowId || !zhangSessionId) {
    return zhangRes.json({ code: 1, msg: '缺少演出或场次信息', data: null });
  }
  if (!zhangQuantity || zhangQuantity < 1 || zhangQuantity > 6) {
    return zhangRes.json({ code: 1, msg: '购票数量需在 1-6 张之间', data: null });
  }
  if (Array.isArray(zhangBody.seats)) {
    if (zhangBody.seats.length !== zhangQuantity) {
      return zhangRes.json({ code: 1, msg: '座位数量与购票数量不一致', data: null });
    }
    zhangSeats = zhangBody.seats.join(',');
  }
  zhangSeats = String(zhangSeats || '').trim();
  if (!zhangSeats) {
    zhangSeats = '随机座位 ×' + zhangQuantity;
  }
  if (zhangSeats.length > 255) {
    return zhangRes.json({ code: 1, msg: '座位信息过长', data: null });
  }

  try {
    const zhangData = await zhangOrderModel.zhangCreateOrder({
      userId: zhangReq.zhangUser.id,
      showId: zhangShowId,
      sessionId: zhangSessionId,
      quantity: zhangQuantity,
      seats: zhangSeats
    });
    zhangRes.json({ code: 0, msg: '下单成功，请及时支付', data: zhangData });
  } catch (zhangError) {
    console.error('创建订单失败：', zhangError.message);
    zhangRes.json({ code: zhangError.zhangCode || 500, msg: '下单失败：' + zhangError.message, data: null });
  }
}

/**
 * GET /api/order/my  我的订单
 */
async function zhangMyOrders(zhangReq, zhangRes) {
  try {
    const zhangList = await zhangOrderModel.zhangGetUserOrders(zhangReq.zhangUser.id);
    zhangRes.json({ code: 0, msg: '获取订单列表成功', data: { total: zhangList.length, list: zhangList } });
  } catch (zhangError) {
    console.error('获取订单列表失败：', zhangError.message);
    zhangRes.json({ code: 500, msg: '获取订单列表失败：' + zhangError.message, data: null });
  }
}

/**
 * PUT /api/order/:id/cancel  取消订单
 */
async function zhangCancelOrder(zhangReq, zhangRes) {
  const zhangOrderId = Number(zhangReq.params.id);
  if (!zhangOrderId) {
    return zhangRes.json({ code: 1, msg: '缺少订单 id', data: null });
  }
  try {
    await zhangOrderModel.zhangCancelOrder(zhangOrderId, zhangReq.zhangUser.id);
    zhangRes.json({ code: 0, msg: '订单已取消', data: null });
  } catch (zhangError) {
    console.error('取消订单失败：', zhangError.message);
    zhangRes.json({ code: zhangError.zhangCode || 500, msg: '取消订单失败：' + zhangError.message, data: null });
  }
}

module.exports = { zhangCreateOrder, zhangMyOrders, zhangCancelOrder };
