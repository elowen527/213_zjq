// 姓名：张钧乔| 学号：24002100213 | 时间：2026-12-07 | 大模型：DeepSeek-V4.1-Flash

/**
 * 后台管理控制器：统计、演出 CRUD、订单管理、用户管理
 */
const zhangShowModel = require('../models/zhang_show_model');
const zhangOrderModel = require('../models/zhang_order_model');
const zhangUserModel = require('../models/zhang_user_model');
const zhangStatModel = require('../models/zhang_stat_model');
const bcrypt = require('bcryptjs');

const zhangOrderStatusList = ['待支付', '已支付', '已取消'];

/**
 * GET /api/admin/stat/overview  仪表盘统计
 */
async function zhangStatOverview(zhangReq, zhangRes) {
  try {
    const zhangData = await zhangStatModel.zhangGetOverview();
    const zhangTrendMap = {};
    zhangData.orderTrend.forEach(function (zhangItem) {
      zhangTrendMap[zhangItem.date] = zhangItem;
    });

    const zhangTrend = [];
    for (let zhangOffset = 6; zhangOffset >= 0; zhangOffset--) {
      const zhangDate = new Date();
      zhangDate.setDate(zhangDate.getDate() - zhangOffset);
      const zhangKey = zhangDate.getFullYear() + '-' +
        String(zhangDate.getMonth() + 1).padStart(2, '0') + '-' +
        String(zhangDate.getDate()).padStart(2, '0');
      const zhangItem = zhangTrendMap[zhangKey];
      zhangTrend.push({
        date: zhangKey.slice(5),
        count: zhangItem ? Number(zhangItem.count) : 0,
        amount: zhangItem ? Number(zhangItem.amount) : 0
      });
    }

    zhangRes.json({
      code: 0,
      msg: '获取统计成功',
      data: {
        showCount: zhangData.showCount,
        userCount: zhangData.userCount,
        orderCount: zhangData.orderCount,
        todayOrderCount: zhangData.todayOrderCount,
        totalAmount: zhangData.totalAmount,
        categoryStat: zhangData.categoryStat,
        orderTrend: zhangTrend
      }
    });
  } catch (zhangError) {
    console.error('获取统计失败：', zhangError.message);
    zhangRes.json({ code: 500, msg: '获取统计失败：' + zhangError.message, data: null });
  }
}

/**
 * 读取并校验演出表单
 */
function zhangReadShowBody(zhangBody, zhangIsCreate) {
  return {
    title: String(zhangBody.title || '').trim(),
    category: String(zhangBody.category || '').trim(),
    city: String(zhangBody.city || '').trim(),
    venue: String(zhangBody.venue || '').trim(),
    showTime: String(zhangBody.showTime || '').replace('T', ' ').slice(0, 19),
    minPrice: Number(zhangBody.minPrice),
    maxPrice: Number(zhangBody.maxPrice),
    tags: String(zhangBody.tags || '').trim(),
    cover: String(zhangBody.cover || '').trim() || 'images/zhang_poster_1.jpg',
    description: String(zhangBody.description || '').trim(),
    artist: String(zhangBody.artist || '').trim(),
    notice: String(zhangBody.notice || '').trim(),
    status: zhangIsCreate ? (Number(zhangBody.status) === 0 ? 0 : 1) : (Number(zhangBody.status) === 0 ? 0 : 1)
  };
}

function zhangValidateShow(zhangData) {
  if (!zhangData.title || !zhangData.category || !zhangData.city || !zhangData.venue) {
    return '标题、品类、城市、场馆不能为空';
  }
  if (!zhangData.showTime || zhangData.showTime.length < 10) {
    return '请填写演出时间';
  }
  if (isNaN(zhangData.minPrice) || isNaN(zhangData.maxPrice) || zhangData.minPrice < 0 || zhangData.maxPrice < zhangData.minPrice) {
    return '票价需为数字，且最高价不小于最低价';
  }
  return '';
}

/**
 * GET /api/admin/show/list?page&size&kw&category
 */
async function zhangAdminShowList(zhangReq, zhangRes) {
  try {
    const zhangData = await zhangShowModel.zhangGetShowList({
      page: zhangReq.query.page,
      size: zhangReq.query.size || 10,
      kw: (zhangReq.query.kw || '').trim(),
      category: (zhangReq.query.category || '').trim(),
      includeOffline: true,
      sort: 'new'
    });
    zhangRes.json({ code: 0, msg: '获取演出列表成功', data: zhangData });
  } catch (zhangError) {
    console.error('后台获取演出列表失败：', zhangError.message);
    zhangRes.json({ code: 500, msg: '获取演出列表失败：' + zhangError.message, data: null });
  }
}

/**
 * POST /api/admin/show  新增演出
 */
async function zhangAdminCreateShow(zhangReq, zhangRes) {
  const zhangData = zhangReadShowBody(zhangReq.body || {}, true);
  const zhangMsg = zhangValidateShow(zhangData);
  if (zhangMsg) {
    return zhangRes.json({ code: 1, msg: zhangMsg, data: null });
  }
  try {
    const zhangId = await zhangShowModel.zhangCreateShow(zhangData);
    zhangRes.json({ code: 0, msg: '新增演出成功', data: { id: zhangId } });
  } catch (zhangError) {
    console.error('新增演出失败：', zhangError.message);
    zhangRes.json({ code: 500, msg: '新增演出失败：' + zhangError.message, data: null });
  }
}

/**
 * PUT /api/admin/show/:id  更新演出
 */
async function zhangAdminUpdateShow(zhangReq, zhangRes) {
  const zhangId = Number(zhangReq.params.id);
  if (!zhangId) {
    return zhangRes.json({ code: 1, msg: '缺少演出 id', data: null });
  }
  const zhangData = zhangReadShowBody(zhangReq.body || {}, false);
  const zhangMsg = zhangValidateShow(zhangData);
  if (zhangMsg) {
    return zhangRes.json({ code: 1, msg: zhangMsg, data: null });
  }
  try {
    const zhangExist = await zhangShowModel.zhangGetShowDetail(zhangId);
    if (!zhangExist) {
      return zhangRes.json({ code: 1, msg: '演出不存在', data: null });
    }
    await zhangShowModel.zhangUpdateShow(zhangId, zhangData);
    zhangRes.json({ code: 0, msg: '更新演出成功', data: { id: zhangId } });
  } catch (zhangError) {
    console.error('更新演出失败：', zhangError.message);
    zhangRes.json({ code: 500, msg: '更新演出失败：' + zhangError.message, data: null });
  }
}

/**
 * DELETE /api/admin/show/:id  删除演出
 */
async function zhangAdminDeleteShow(zhangReq, zhangRes) {
  const zhangId = Number(zhangReq.params.id);
  if (!zhangId) {
    return zhangRes.json({ code: 1, msg: '缺少演出 id', data: null });
  }
  try {
    await zhangShowModel.zhangDeleteShow(zhangId);
    zhangRes.json({ code: 0, msg: '删除演出成功', data: null });
  } catch (zhangError) {
    console.error('删除演出失败：', zhangError.message);
    zhangRes.json({ code: 500, msg: '删除演出失败：' + zhangError.message, data: null });
  }
}

/**
 * GET /api/admin/order/list?page&size&kw&status
 */
async function zhangAdminOrderList(zhangReq, zhangRes) {
  try {
    const zhangData = await zhangOrderModel.zhangGetOrderList({
      page: zhangReq.query.page,
      size: zhangReq.query.size || 10,
      kw: (zhangReq.query.kw || '').trim(),
      status: (zhangReq.query.status || '').trim()
    });
    zhangRes.json({ code: 0, msg: '获取订单列表成功', data: zhangData });
  } catch (zhangError) {
    console.error('后台获取订单列表失败：', zhangError.message);
    zhangRes.json({ code: 500, msg: '获取订单列表失败：' + zhangError.message, data: null });
  }
}

/**
 * POST /api/admin/order  后台新增订单
 */
async function zhangAdminCreateOrder(zhangReq, zhangRes) {
  const zhangBody = zhangReq.body || {};
  const zhangUserId = Number(zhangBody.userId);
  const zhangShowId = Number(zhangBody.showId);
  const zhangSessionId = Number(zhangBody.sessionId);
  const zhangQuantity = Number(zhangBody.quantity);
  if (!zhangUserId || !zhangShowId || !zhangSessionId) {
    return zhangRes.json({ code: 1, msg: '请选择用户、演出与场次', data: null });
  }
  if (!Number.isInteger(zhangQuantity) || zhangQuantity < 1 || zhangQuantity > 6) {
    return zhangRes.json({ code: 1, msg: '购票数量需为 1-6 的整数', data: null });
  }
  const zhangSeats = Array.isArray(zhangBody.seats)
    ? zhangBody.seats.map(function (zhangSeat) { return String(zhangSeat || '').trim(); }).filter(Boolean).join(',')
    : String(zhangBody.seats || '').trim();

  try {
    const zhangUser = await zhangUserModel.zhangFindUserById(zhangUserId);
    if (!zhangUser) {
      return zhangRes.json({ code: 1, msg: '用户不存在', data: null });
    }
    if (Number(zhangUser.status) !== 1) {
      return zhangRes.json({ code: 1, msg: '该用户已被禁用，无法下单', data: null });
    }
    const zhangData = await zhangOrderModel.zhangCreateOrder({
      userId: zhangUserId,
      showId: zhangShowId,
      sessionId: zhangSessionId,
      quantity: zhangQuantity,
      seats: zhangSeats || '待分配'
    });
    zhangRes.json({ code: 0, msg: '新增订单成功', data: zhangData });
  } catch (zhangError) {
    console.error('后台新增订单失败：', zhangError.message);
    if (zhangError.zhangCode === 1) {
      return zhangRes.json({ code: 1, msg: zhangError.message, data: null });
    }
    zhangRes.json({ code: 500, msg: '新增订单失败：' + zhangError.message, data: null });
  }
}

/**
 * PUT /api/admin/order/:id/status  修改订单状态
 */
async function zhangAdminUpdateOrderStatus(zhangReq, zhangRes) {
  const zhangId = Number(zhangReq.params.id);
  const zhangStatus = String((zhangReq.body || {}).status || '').trim();
  if (!zhangId) {
    return zhangRes.json({ code: 1, msg: '缺少订单 id', data: null });
  }
  if (zhangOrderStatusList.indexOf(zhangStatus) < 0) {
    return zhangRes.json({ code: 1, msg: '订单状态不合法', data: null });
  }
  try {
    await zhangOrderModel.zhangUpdateOrderStatus(zhangId, zhangStatus);
    zhangRes.json({ code: 0, msg: '订单状态已更新', data: null });
  } catch (zhangError) {
    console.error('修改订单状态失败：', zhangError.message);
    zhangRes.json({ code: 500, msg: '修改订单状态失败：' + zhangError.message, data: null });
  }
}

/**
 * DELETE /api/admin/order/:id  删除订单
 */
async function zhangAdminDeleteOrder(zhangReq, zhangRes) {
  const zhangId = Number(zhangReq.params.id);
  if (!zhangId) {
    return zhangRes.json({ code: 1, msg: '缺少订单 id', data: null });
  }
  try {
    await zhangOrderModel.zhangDeleteOrder(zhangId);
    zhangRes.json({ code: 0, msg: '删除订单成功', data: null });
  } catch (zhangError) {
    console.error('删除订单失败：', zhangError.message);
    zhangRes.json({ code: 500, msg: '删除订单失败：' + zhangError.message, data: null });
  }
}

/**
 * GET /api/admin/user/list?page&size&kw
 */
async function zhangAdminUserList(zhangReq, zhangRes) {
  try {
    const zhangData = await zhangUserModel.zhangGetUserList({
      page: zhangReq.query.page,
      size: zhangReq.query.size || 10,
      kw: (zhangReq.query.kw || '').trim()
    });
    zhangRes.json({ code: 0, msg: '获取用户列表成功', data: zhangData });
  } catch (zhangError) {
    console.error('后台获取用户列表失败：', zhangError.message);
    zhangRes.json({ code: 500, msg: '获取用户列表失败：' + zhangError.message, data: null });
  }
}

/**
 * POST /api/admin/user  后台新增用户
 */
async function zhangAdminCreateUser(zhangReq, zhangRes) {
  const zhangBody = zhangReq.body || {};
  const zhangUsername = String(zhangBody.username || '').trim();
  const zhangPassword = String(zhangBody.password || '');
  const zhangNickname = String(zhangBody.nickname || '').trim() || zhangUsername;
  const zhangRole = String(zhangBody.role || 'user') === 'admin' ? 'admin' : 'user';
  const zhangStatus = Number(zhangBody.status) === 0 ? 0 : 1;

  if (!/^[a-zA-Z0-9_]{3,20}$/.test(zhangUsername)) {
    return zhangRes.json({ code: 1, msg: '用户名需为 3-20 位字母、数字或下划线', data: null });
  }
  if (zhangPassword.length < 6) {
    return zhangRes.json({ code: 1, msg: '密码长度不能少于 6 位', data: null });
  }

  try {
    const zhangExist = await zhangUserModel.zhangFindUserByUsername(zhangUsername);
    if (zhangExist) {
      return zhangRes.json({ code: 1, msg: '用户名已存在', data: null });
    }
    const zhangNewId = await zhangUserModel.zhangCreateUser({
      username: zhangUsername,
      nickname: zhangNickname,
      password: bcrypt.hashSync(zhangPassword, 10),
      role: zhangRole,
      email: String(zhangBody.email || '').trim(),
      phone: String(zhangBody.phone || '').trim()
    });
    if (zhangStatus === 0) {
      await zhangUserModel.zhangUpdateUserStatus(zhangNewId, 0);
    }
    zhangRes.json({ code: 0, msg: '新增用户成功', data: { id: zhangNewId } });
  } catch (zhangError) {
    console.error('后台新增用户失败：', zhangError.message);
    zhangRes.json({ code: 500, msg: '新增用户失败：' + zhangError.message, data: null });
  }
}

/**
 * PUT /api/admin/user/:id  后台编辑用户
 */
async function zhangAdminUpdateUser(zhangReq, zhangRes) {
  const zhangId = Number(zhangReq.params.id);
  const zhangBody = zhangReq.body || {};
  const zhangNickname = String(zhangBody.nickname || '').trim();
  const zhangPassword = String(zhangBody.password || '');
  const zhangRole = String(zhangBody.role || 'user') === 'admin' ? 'admin' : 'user';
  const zhangStatus = Number(zhangBody.status) === 0 ? 0 : 1;

  if (!zhangId) {
    return zhangRes.json({ code: 1, msg: '缺少用户 id', data: null });
  }
  if (!zhangNickname) {
    return zhangRes.json({ code: 1, msg: '昵称不能为空', data: null });
  }
  if (zhangPassword && zhangPassword.length < 6) {
    return zhangRes.json({ code: 1, msg: '密码长度不能少于 6 位', data: null });
  }

  try {
    const zhangExist = await zhangUserModel.zhangFindUserById(zhangId);
    if (!zhangExist) {
      return zhangRes.json({ code: 1, msg: '用户不存在', data: null });
    }
    const zhangIsSelf = zhangId === Number(zhangReq.zhangUser.id);
    await zhangUserModel.zhangUpdateUser(zhangId, {
      nickname: zhangNickname,
      email: String(zhangBody.email || '').trim(),
      phone: String(zhangBody.phone || '').trim(),
      role: zhangIsSelf ? zhangExist.role : zhangRole,
      status: zhangIsSelf ? Number(zhangExist.status) : zhangStatus,
      password: zhangPassword ? bcrypt.hashSync(zhangPassword, 10) : ''
    });
    zhangRes.json({ code: 0, msg: '更新用户成功', data: { id: zhangId } });
  } catch (zhangError) {
    console.error('后台更新用户失败：', zhangError.message);
    zhangRes.json({ code: 500, msg: '更新用户失败：' + zhangError.message, data: null });
  }
}

/**
 * PUT /api/admin/user/:id/status  启用/禁用用户
 */
async function zhangAdminUpdateUserStatus(zhangReq, zhangRes) {
  const zhangId = Number(zhangReq.params.id);
  const zhangStatus = Number((zhangReq.body || {}).status);
  if (!zhangId) {
    return zhangRes.json({ code: 1, msg: '缺少用户 id', data: null });
  }
  if (zhangStatus !== 0 && zhangStatus !== 1) {
    return zhangRes.json({ code: 1, msg: '用户状态不合法', data: null });
  }
  if (zhangId === Number(zhangReq.zhangUser.id)) {
    return zhangRes.json({ code: 1, msg: '不能修改当前登录账号的状态', data: null });
  }
  try {
    await zhangUserModel.zhangUpdateUserStatus(zhangId, zhangStatus);
    zhangRes.json({ code: 0, msg: zhangStatus === 1 ? '用户已启用' : '用户已禁用', data: null });
  } catch (zhangError) {
    console.error('修改用户状态失败：', zhangError.message);
    zhangRes.json({ code: 500, msg: '修改用户状态失败：' + zhangError.message, data: null });
  }
}

/**
 * DELETE /api/admin/user/:id  删除用户
 */
async function zhangAdminDeleteUser(zhangReq, zhangRes) {
  const zhangId = Number(zhangReq.params.id);
  if (!zhangId) {
    return zhangRes.json({ code: 1, msg: '缺少用户 id', data: null });
  }
  if (zhangId === Number(zhangReq.zhangUser.id)) {
    return zhangRes.json({ code: 1, msg: '不能删除当前登录账号', data: null });
  }
  try {
    const zhangUser = await zhangUserModel.zhangFindUserById(zhangId);
    if (!zhangUser) {
      return zhangRes.json({ code: 1, msg: '用户不存在', data: null });
    }
    if (zhangUser.role === 'admin') {
      return zhangRes.json({ code: 1, msg: '不能删除管理员账号', data: null });
    }
    await zhangUserModel.zhangDeleteUser(zhangId);
    zhangRes.json({ code: 0, msg: '删除用户成功', data: null });
  } catch (zhangError) {
    console.error('删除用户失败：', zhangError.message);
    zhangRes.json({ code: 500, msg: '删除用户失败：' + zhangError.message, data: null });
  }
}

module.exports = {
  zhangStatOverview,
  zhangAdminShowList,
  zhangAdminCreateShow,
  zhangAdminUpdateShow,
  zhangAdminDeleteShow,
  zhangAdminOrderList,
  zhangAdminCreateOrder,
  zhangAdminUpdateOrderStatus,
  zhangAdminDeleteOrder,
  zhangAdminUserList,
  zhangAdminCreateUser,
  zhangAdminUpdateUser,
  zhangAdminUpdateUserStatus,
  zhangAdminDeleteUser
};
