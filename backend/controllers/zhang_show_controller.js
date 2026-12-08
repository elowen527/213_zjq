// 姓名：张钧乔| 学号：24002100213 | 时间：2026-12-07 | 大模型：DeepSeek-V4.1-Flash

/**
 * 演出控制器（Controller 层）：列表、详情、搜索、相关推荐、分类
 */
const zhangShowModel = require('../models/zhang_show_model');
const zhangRecommend = require('../services/zhang_recommend');

function zhangFail(zhangRes, zhangMsg, zhangCode) {
  return zhangRes.json({ code: zhangCode || 1, msg: zhangMsg, data: null });
}

/**
 * GET /api/show/list  分页演出列表
 */
async function zhangListShows(zhangReq, zhangRes) {
  try {
    const zhangData = await zhangShowModel.zhangGetShowList({
      page: zhangReq.query.page,
      size: zhangReq.query.size,
      city: (zhangReq.query.city || '').trim(),
      category: (zhangReq.query.category || '').trim(),
      venue: (zhangReq.query.venue || '').trim(),
      sort: (zhangReq.query.sort || '').trim(),
      kw: (zhangReq.query.kw || '').trim()
    });
    zhangRes.json({ code: 0, msg: '获取演出列表成功', data: zhangData });
  } catch (zhangError) {
    console.error('获取演出列表失败：', zhangError.message);
    zhangFail(zhangRes, '获取演出列表失败：' + zhangError.message, 500);
  }
}

/**
 * GET /api/show/detail?id=1  演出详情（含场次与评论）
 */
async function zhangShowDetail(zhangReq, zhangRes) {
  const zhangId = Number(zhangReq.query.id);
  if (!zhangId) {
    return zhangFail(zhangRes, '缺少演出 id');
  }
  try {
    const zhangShow = await zhangShowModel.zhangGetShowDetail(zhangId);
    if (!zhangShow) {
      return zhangFail(zhangRes, '演出不存在或已下架');
    }
    const [zhangSessions, zhangComments, zhangStills] = await Promise.all([
      zhangShowModel.zhangGetSessions(zhangId),
      zhangShowModel.zhangGetComments(zhangId),
      zhangShowModel.zhangGetStills(zhangId)
    ]);
    zhangShowModel.zhangIncrementView(zhangId).catch(function () {
      /* 浏览量统计失败不影响详情返回 */
    });
    zhangRes.json({
      code: 0,
      msg: '获取演出详情成功',
      data: { show: zhangShow, sessions: zhangSessions, comments: zhangComments, stills: zhangStills }
    });
  } catch (zhangError) {
    console.error('获取演出详情失败：', zhangError.message);
    zhangFail(zhangRes, '获取演出详情失败：' + zhangError.message, 500);
  }
}

/**
 * GET /api/show/search?kw=话剧&page=1&size=8  关键词搜索
 */
async function zhangSearchShows(zhangReq, zhangRes) {
  const zhangKw = (zhangReq.query.kw || '').trim();
  if (!zhangKw) {
    return zhangRes.json({ code: 0, msg: '请输入关键词', data: { total: 0, page: 1, size: 8, list: [] } });
  }
  try {
    const zhangData = await zhangShowModel.zhangGetShowList({
      page: zhangReq.query.page,
      size: zhangReq.query.size || 12,
      kw: zhangKw,
      sort: 'hot'
    });
    zhangRes.json({ code: 0, msg: '搜索成功', data: zhangData });
  } catch (zhangError) {
    console.error('搜索失败：', zhangError.message);
    zhangFail(zhangRes, '搜索失败：' + zhangError.message, 500);
  }
}

/**
 * GET /api/show/related?id=1&limit=6  相关推荐（相似度算法）
 */
async function zhangRelatedShows(zhangReq, zhangRes) {
  const zhangId = Number(zhangReq.query.id);
  const zhangLimit = Math.min(Math.max(Number(zhangReq.query.limit) || 6, 1), 12);
  if (!zhangId) {
    return zhangFail(zhangRes, '缺少演出 id');
  }
  try {
    const zhangShow = await zhangShowModel.zhangGetShowDetail(zhangId);
    if (!zhangShow) {
      return zhangFail(zhangRes, '演出不存在');
    }
    const zhangCandidates = await zhangShowModel.zhangGetAllActiveShows();
    const zhangList = zhangRecommend.zhangRecommendShows(zhangShow, zhangCandidates, zhangLimit);
    zhangRes.json({ code: 0, msg: '获取相关推荐成功', data: { list: zhangList } });
  } catch (zhangError) {
    console.error('获取相关推荐失败：', zhangError.message);
    zhangFail(zhangRes, '获取相关推荐失败：' + zhangError.message, 500);
  }
}

/**
 * GET /api/show/categories  品类与城市筛选项
 */
async function zhangShowCategories(zhangReq, zhangRes) {
  try {
    const [zhangCategories, zhangCities, zhangVenues] = await Promise.all([
      zhangShowModel.zhangGetCategories(),
      zhangShowModel.zhangGetCities(),
      zhangShowModel.zhangGetVenues()
    ]);
    zhangRes.json({
      code: 0,
      msg: '获取筛选项成功',
      data: { categories: zhangCategories, cities: zhangCities, venues: zhangVenues }
    });
  } catch (zhangError) {
    console.error('获取筛选项失败：', zhangError.message);
    zhangFail(zhangRes, '获取筛选项失败：' + zhangError.message, 500);
  }
}

module.exports = {
  zhangListShows,
  zhangShowDetail,
  zhangSearchShows,
  zhangRelatedShows,
  zhangShowCategories
};
