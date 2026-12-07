// 姓名：张钧乔| 学号：24002100213 | 时间：2026-12-07 | 大模型：DeepSeek-V4.1-Flash

/**
 * 鉴权中间件：JWT 校验与管理员校验
 */
const jwt = require('jsonwebtoken');

/**
 * 校验 Authorization: Bearer <token>
 * 通过后把用户信息挂到 req.zhangUser
 */
function zhangAuth(zhangReq, zhangRes, zhangNext) {
  const zhangHeader = zhangReq.headers.authorization || '';
  const zhangToken = zhangHeader.indexOf('Bearer ') === 0 ? zhangHeader.slice(7).trim() : '';

  if (!zhangToken) {
    return zhangRes.status(401).json({ code: 401, msg: '请先登录', data: null });
  }

  try {
    zhangReq.zhangUser = jwt.verify(zhangToken, process.env.JWT_SECRET);
    zhangNext();
  } catch (zhangError) {
    return zhangRes.status(401).json({ code: 401, msg: '登录状态已失效，请重新登录', data: null });
  }
}

/**
 * 管理员权限校验（需在 zhangAuth 之后使用）
 */
function zhangAdminOnly(zhangReq, zhangRes, zhangNext) {
  if (!zhangReq.zhangUser || zhangReq.zhangUser.role !== 'admin') {
    return zhangRes.status(403).json({ code: 403, msg: '无管理员权限', data: null });
  }
  zhangNext();
}

module.exports = { zhangAuth, zhangAdminOnly };
