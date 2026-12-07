// 姓名：张钧乔| 学号：24002100213 | 时间：2026-12-07 | 大模型：DeepSeek-V4.1-Flash

/**
 * 用户控制器（Controller 层）：图形验证码、注册、登录、当前用户
 */
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const zhangUserModel = require('../models/zhang_user_model');

const zhangCaptchaStore = new Map();
const zhangCaptchaChars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const zhangCaptchaTtl = 5 * 60 * 1000;

function zhangRandomCode() {
  let zhangCode = '';
  for (let zhangIndex = 0; zhangIndex < 4; zhangIndex++) {
    zhangCode += zhangCaptchaChars.charAt(Math.floor(Math.random() * zhangCaptchaChars.length));
  }
  return zhangCode;
}

/**
 * 生成 SVG 图形验证码（含干扰线与噪点）
 */
function zhangBuildCaptchaSvg(zhangCode) {
  const zhangColors = ['#ff2d51', '#7a52e0', '#1faf7c', '#f5a623', '#2196f3'];
  let zhangTexts = '';
  for (let zhangIndex = 0; zhangIndex < zhangCode.length; zhangIndex++) {
    const zhangX = 18 + zhangIndex * 24;
    const zhangRotate = Math.floor(Math.random() * 30) - 15;
    zhangTexts += '<text x="' + zhangX + '" y="31" font-size="25" font-family="Arial" font-weight="bold" ' +
      'fill="' + zhangColors[zhangIndex % zhangColors.length] + '" ' +
      'transform="rotate(' + zhangRotate + ' ' + zhangX + ' 24)">' + zhangCode.charAt(zhangIndex) + '</text>';
  }
  let zhangLines = '';
  for (let zhangIndex = 0; zhangIndex < 4; zhangIndex++) {
    zhangLines += '<line x1="' + Math.random() * 120 + '" y1="' + Math.random() * 46 +
      '" x2="' + Math.random() * 120 + '" y2="' + Math.random() * 46 +
      '" stroke="' + zhangColors[zhangIndex % zhangColors.length] + '" stroke-width="1" opacity="0.35"/>';
  }
  let zhangDots = '';
  for (let zhangIndex = 0; zhangIndex < 24; zhangIndex++) {
    zhangDots += '<circle cx="' + Math.random() * 120 + '" cy="' + Math.random() * 46 +
      '" r="1" fill="#c9ccd6" opacity="0.7"/>';
  }
  return '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="46" viewBox="0 0 120 46">' +
    '<rect width="120" height="46" rx="8" fill="#f7f8fa"/>' + zhangLines + zhangDots + zhangTexts + '</svg>';
}

function zhangCleanExpiredCaptcha() {
  const zhangNow = Date.now();
  zhangCaptchaStore.forEach(function (zhangItem, zhangKey) {
    if (zhangItem.expire < zhangNow) {
      zhangCaptchaStore.delete(zhangKey);
    }
  });
}

/**
 * 校验验证码（校验后立即失效，防止重放）
 */
function zhangVerifyCaptcha(zhangId, zhangCode) {
  if (!zhangId || !zhangCode) {
    return false;
  }
  const zhangItem = zhangCaptchaStore.get(String(zhangId));
  if (!zhangItem) {
    return false;
  }
  zhangCaptchaStore.delete(String(zhangId));
  if (zhangItem.expire < Date.now()) {
    return false;
  }
  return zhangItem.code.toUpperCase() === String(zhangCode).trim().toUpperCase();
}

function zhangSignToken(zhangUser) {
  return jwt.sign(
    {
      id: zhangUser.id,
      username: zhangUser.username,
      nickname: zhangUser.nickname,
      role: zhangUser.role
    },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
}

function zhangPublicUser(zhangUser) {
  return {
    id: zhangUser.id,
    username: zhangUser.username,
    nickname: zhangUser.nickname,
    role: zhangUser.role,
    email: zhangUser.email,
    phone: zhangUser.phone,
    status: zhangUser.status,
    lastLogin: zhangUser.lastLogin,
    createdAt: zhangUser.createdAt
  };
}

/**
 * GET /api/user/captcha?id=xxx  返回 SVG 图片
 */
function zhangGetCaptcha(zhangReq, zhangRes) {
  const zhangId = String(zhangReq.query.id || '').trim() || 'zhang_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
  zhangCleanExpiredCaptcha();
  const zhangCode = zhangRandomCode();
  zhangCaptchaStore.set(zhangId, { code: zhangCode, expire: Date.now() + zhangCaptchaTtl });
  if (process.env.NODE_ENV !== 'production') {
    console.log('[图形验证码]', zhangId, zhangCode);
  }
  zhangRes.set('Content-Type', 'image/svg+xml; charset=utf-8');
  zhangRes.set('Cache-Control', 'no-store, no-cache, must-revalidate');
  zhangRes.send(zhangBuildCaptchaSvg(zhangCode));
}

/**
 * POST /api/user/register  注册
 */
async function zhangRegister(zhangReq, zhangRes) {
  const zhangBody = zhangReq.body || {};
  const zhangUsername = String(zhangBody.username || '').trim();
  const zhangPassword = String(zhangBody.password || '');
  const zhangNickname = String(zhangBody.nickname || '').trim() || zhangUsername;

  if (!/^[a-zA-Z0-9_]{3,20}$/.test(zhangUsername)) {
    return zhangRes.json({ code: 1, msg: '用户名需为 3-20 位字母、数字或下划线', data: null });
  }
  if (zhangPassword.length < 6 || zhangPassword.length > 30) {
    return zhangRes.json({ code: 1, msg: '密码长度需为 6-30 位', data: null });
  }
  if (!zhangVerifyCaptcha(zhangBody.captchaId, zhangBody.captchaCode)) {
    return zhangRes.json({ code: 1, msg: '图形验证码错误或已过期', data: null });
  }

  try {
    const zhangExist = await zhangUserModel.zhangFindUserByUsername(zhangUsername);
    if (zhangExist) {
      return zhangRes.json({ code: 1, msg: '用户名已被注册', data: null });
    }
    const zhangHash = bcrypt.hashSync(zhangPassword, 10);
    const zhangNewId = await zhangUserModel.zhangCreateUser({
      username: zhangUsername,
      nickname: zhangNickname,
      password: zhangHash,
      email: String(zhangBody.email || '').trim(),
      phone: String(zhangBody.phone || '').trim(),
      role: 'user'
    });
    const zhangUser = await zhangUserModel.zhangFindUserById(zhangNewId);
    const zhangToken = zhangSignToken(zhangUser);
    zhangRes.json({
      code: 0,
      msg: '注册成功',
      data: { token: zhangToken, user: zhangPublicUser(zhangUser) }
    });
  } catch (zhangError) {
    console.error('注册失败：', zhangError.message);
    zhangRes.json({ code: 500, msg: '注册失败：' + zhangError.message, data: null });
  }
}

/**
 * POST /api/user/login  登录
 */
async function zhangLogin(zhangReq, zhangRes) {
  const zhangBody = zhangReq.body || {};
  const zhangUsername = String(zhangBody.username || '').trim();
  const zhangPassword = String(zhangBody.password || '');

  if (!zhangUsername || !zhangPassword) {
    return zhangRes.json({ code: 1, msg: '请输入用户名和密码', data: null });
  }
  if (!zhangVerifyCaptcha(zhangBody.captchaId, zhangBody.captchaCode)) {
    return zhangRes.json({ code: 1, msg: '图形验证码错误或已过期', data: null });
  }

  try {
    const zhangUser = await zhangUserModel.zhangFindUserByUsername(zhangUsername);
    if (!zhangUser || !bcrypt.compareSync(zhangPassword, zhangUser.password)) {
      return zhangRes.json({ code: 1, msg: '用户名或密码错误', data: null });
    }
    if (Number(zhangUser.status) !== 1) {
      return zhangRes.json({ code: 1, msg: '账号已被禁用，请联系管理员', data: null });
    }
    await zhangUserModel.zhangTouchLogin(zhangUser.id);
    zhangUser.lastLogin = '刚刚';
    const zhangToken = zhangSignToken(zhangUser);
    zhangRes.json({
      code: 0,
      msg: '登录成功',
      data: { token: zhangToken, user: zhangPublicUser(zhangUser) }
    });
  } catch (zhangError) {
    console.error('登录失败：', zhangError.message);
    zhangRes.json({ code: 500, msg: '登录失败：' + zhangError.message, data: null });
  }
}

/**
 * GET /api/user/me  当前登录用户
 */
async function zhangMe(zhangReq, zhangRes) {
  try {
    const zhangUser = await zhangUserModel.zhangFindUserById(zhangReq.zhangUser.id);
    if (!zhangUser) {
      return zhangRes.status(401).json({ code: 401, msg: '用户不存在，请重新登录', data: null });
    }
    zhangRes.json({ code: 0, msg: '获取当前用户成功', data: { user: zhangUser } });
  } catch (zhangError) {
    console.error('获取当前用户失败：', zhangError.message);
    zhangRes.json({ code: 500, msg: '获取当前用户失败：' + zhangError.message, data: null });
  }
}

module.exports = { zhangGetCaptcha, zhangRegister, zhangLogin, zhangMe };
