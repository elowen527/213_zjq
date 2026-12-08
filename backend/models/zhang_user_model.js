// 姓名：张钧乔| 学号：24002100213 | 时间：2026-12-07 | 大模型：DeepSeek-V4.1-Flash

/**
 * 用户模型（Model 层）
 */
const zhangPool = require('../config/zhang_db');

function zhangMapUser(zhangRow) {
  if (!zhangRow) {
    return null;
  }
  return {
    id: zhangRow.id,
    username: zhangRow.username,
    nickname: zhangRow.nickname,
    role: zhangRow.role,
    email: zhangRow.email,
    phone: zhangRow.phone,
    status: zhangRow.status,
    lastLogin: zhangRow.lastLogin,
    createdAt: zhangRow.createdAt
  };
}

/**
 * 按用户名查询（含密码，仅用于登录校验）
 */
async function zhangFindUserByUsername(zhangUsername) {
  const [zhangRows] = await zhangPool.query(
    "SELECT zhang_id AS id, zhang_username AS username, zhang_nickname AS nickname, zhang_password AS password, " +
    "zhang_role AS role, zhang_email AS email, zhang_phone AS phone, zhang_status AS status, " +
    "DATE_FORMAT(zhang_last_login, '%Y-%m-%d %H:%i:%s') AS lastLogin, " +
    "DATE_FORMAT(zhang_created_at, '%Y-%m-%d %H:%i:%s') AS createdAt " +
    'FROM zhang_user WHERE zhang_username = ?',
    [zhangUsername]
  );
  return zhangRows[0] || null;
}

/**
 * 按 id 查询（不含密码）
 */
async function zhangFindUserById(zhangId) {
  const [zhangRows] = await zhangPool.query(
    "SELECT zhang_id AS id, zhang_username AS username, zhang_nickname AS nickname, zhang_role AS role, " +
    "zhang_email AS email, zhang_phone AS phone, zhang_status AS status, " +
    "DATE_FORMAT(zhang_last_login, '%Y-%m-%d %H:%i:%s') AS lastLogin, " +
    "DATE_FORMAT(zhang_created_at, '%Y-%m-%d %H:%i:%s') AS createdAt " +
    'FROM zhang_user WHERE zhang_id = ?',
    [zhangId]
  );
  return zhangMapUser(zhangRows[0]);
}

/**
 * 新增用户
 */
async function zhangCreateUser(zhangData) {
  const [zhangResult] = await zhangPool.query(
    'INSERT INTO zhang_user (zhang_username, zhang_nickname, zhang_password, zhang_salt, zhang_role, ' +
    'zhang_email, zhang_phone, zhang_status, zhang_created_at) VALUES (?, ?, ?, ?, ?, ?, ?, 1, NOW())',
    [
      zhangData.username, zhangData.nickname, zhangData.password, '',
      zhangData.role || 'user', zhangData.email || '', zhangData.phone || ''
    ]
  );
  return zhangResult.insertId;
}

/**
 * 更新最近登录时间
 */
async function zhangTouchLogin(zhangId) {
  await zhangPool.query('UPDATE zhang_user SET zhang_last_login = NOW() WHERE zhang_id = ?', [zhangId]);
}

/**
 * 后台分页查询用户
 */
async function zhangGetUserList(zhangParams) {
  const zhangPage = Math.max(Number(zhangParams.page) || 1, 1);
  const zhangSize = Math.min(Math.max(Number(zhangParams.size) || 10, 1), 50);
  const zhangWhere = [];
  const zhangValues = [];

  if (zhangParams.kw) {
    zhangWhere.push('(zhang_username LIKE ? OR zhang_nickname LIKE ? OR zhang_email LIKE ?)');
    const zhangLike = '%' + zhangParams.kw + '%';
    zhangValues.push(zhangLike, zhangLike, zhangLike);
  }

  const zhangWhereSql = zhangWhere.length ? 'WHERE ' + zhangWhere.join(' AND ') + ' ' : '';
  const [zhangCountRows] = await zhangPool.query(
    'SELECT COUNT(*) AS total FROM zhang_user ' + zhangWhereSql,
    zhangValues
  );
  const [zhangRows] = await zhangPool.query(
    "SELECT zhang_id AS id, zhang_username AS username, zhang_nickname AS nickname, zhang_role AS role, " +
    "zhang_email AS email, zhang_phone AS phone, zhang_status AS status, " +
    "DATE_FORMAT(zhang_last_login, '%Y-%m-%d %H:%i') AS lastLogin, " +
    "DATE_FORMAT(zhang_created_at, '%Y-%m-%d %H:%i') AS createdAt " +
    'FROM zhang_user ' + zhangWhereSql + 'ORDER BY zhang_id ASC LIMIT ? OFFSET ?',
    zhangValues.concat([zhangSize, (zhangPage - 1) * zhangSize])
  );

  return { total: zhangCountRows[0].total, page: zhangPage, size: zhangSize, list: zhangRows };
}

/**
 * 启用/禁用用户
 */
async function zhangUpdateUserStatus(zhangId, zhangStatus) {
  await zhangPool.query('UPDATE zhang_user SET zhang_status = ? WHERE zhang_id = ?', [zhangStatus, zhangId]);
}

/**
 * 更新用户资料（用户名不可修改，密码可选）
 */
async function zhangUpdateUser(zhangId, zhangData) {
  const zhangFields = ['zhang_nickname = ?', 'zhang_email = ?', 'zhang_phone = ?', 'zhang_role = ?', 'zhang_status = ?'];
  const zhangValues = [zhangData.nickname, zhangData.email, zhangData.phone, zhangData.role, zhangData.status];
  if (zhangData.password) {
    zhangFields.push('zhang_password = ?');
    zhangValues.push(zhangData.password);
  }
  zhangValues.push(zhangId);
  await zhangPool.query('UPDATE zhang_user SET ' + zhangFields.join(', ') + ' WHERE zhang_id = ?', zhangValues);
}

/**
 * 删除用户
 */
async function zhangDeleteUser(zhangId) {
  await zhangPool.query('DELETE FROM zhang_favorite WHERE zhang_user_id = ?', [zhangId]);
  await zhangPool.query('DELETE FROM zhang_comment WHERE zhang_user_id = ?', [zhangId]);
  await zhangPool.query('DELETE FROM zhang_user WHERE zhang_id = ?', [zhangId]);
}

module.exports = {
  zhangFindUserByUsername,
  zhangFindUserById,
  zhangCreateUser,
  zhangTouchLogin,
  zhangGetUserList,
  zhangUpdateUserStatus,
  zhangUpdateUser,
  zhangDeleteUser
};
