// 姓名：张钧乔| 学号：24002100213 | 时间：2026-12-07 | 大模型：DeepSeek-V4.1-Flash

/**
 * 内容相似度推荐算法（扩展技术）
 * score(A,B) = 0.35×同品类 + 0.25×同城市 + 0.25×标签 Jaccard + 0.10×价格接近度 + 0.05×时间接近度
 */

function zhangParseTags(zhangTags) {
  return String(zhangTags || '')
    .split(',')
    .map(function (zhangTag) {
      return zhangTag.trim();
    })
    .filter(Boolean);
}

function zhangJaccard(zhangTagsA, zhangTagsB) {
  const zhangSetA = new Set(zhangTagsA);
  const zhangSetB = new Set(zhangTagsB);
  if (!zhangSetA.size && !zhangSetB.size) {
    return 0;
  }
  let zhangIntersection = 0;
  zhangSetA.forEach(function (zhangTag) {
    if (zhangSetB.has(zhangTag)) {
      zhangIntersection++;
    }
  });
  return zhangIntersection / (zhangSetA.size + zhangSetB.size - zhangIntersection);
}

function zhangTimeClose(zhangTimeA, zhangTimeB) {
  const zhangA = new Date(String(zhangTimeA).replace(/-/g, '/')).getTime();
  const zhangB = new Date(String(zhangTimeB).replace(/-/g, '/')).getTime();
  if (isNaN(zhangA) || isNaN(zhangB)) {
    return 0;
  }
  const zhangDays = Math.abs(zhangA - zhangB) / 86400000;
  return Math.max(0, 1 - zhangDays / 30);
}

/**
 * 计算两条演出的相似度
 * @param {object} zhangTarget 目标演出（category/city/minPrice/tags/showTime）
 * @param {object} zhangCandidate 候选演出
 * @param {number} zhangGlobalMaxPrice 全站最高价，用于价格归一化
 * @returns {{score:number, reasons:string[]}}
 */
function zhangScoreShow(zhangTarget, zhangCandidate, zhangGlobalMaxPrice) {
  const zhangCategorySame = zhangTarget.category && zhangCandidate.category === zhangTarget.category ? 1 : 0;
  const zhangCitySame = zhangTarget.city && zhangCandidate.city === zhangTarget.city ? 1 : 0;
  const zhangTagScore = zhangJaccard(zhangParseTags(zhangTarget.tags), zhangParseTags(zhangCandidate.tags));

  const zhangMaxPrice = Number(zhangGlobalMaxPrice) || 1;
  const zhangPriceDiff = Math.abs(
    Number(zhangTarget.minPrice || 0) - Number(zhangCandidate.minPrice || 0)
  );
  const zhangPriceClose = Math.max(0, Math.min(1, 1 - zhangPriceDiff / zhangMaxPrice));

  const zhangTimeScore = zhangTimeClose(zhangTarget.showTime, zhangCandidate.showTime);

  const zhangScore =
    0.35 * zhangCategorySame +
    0.25 * zhangCitySame +
    0.25 * zhangTagScore +
    0.10 * zhangPriceClose +
    0.05 * zhangTimeScore;

  const zhangReasons = [];
  if (zhangCategorySame) {
    zhangReasons.push('同品类');
  }
  if (zhangCitySame) {
    zhangReasons.push('同城市');
  }
  if (zhangTagScore >= 0.3) {
    zhangReasons.push('标签相似');
  }
  if (zhangPriceClose >= 0.85) {
    zhangReasons.push('价格接近');
  }
  if (zhangTimeScore >= 0.7) {
    zhangReasons.push('时间接近');
  }

  return { score: zhangScore, reasons: zhangReasons };
}

/**
 * 对候选集排序并返回 TopN（附带相似度与理由）
 */
function zhangRecommendShows(zhangTarget, zhangCandidates, zhangLimit) {
  const zhangMaxPrice = zhangCandidates.reduce(function (zhangMax, zhangItem) {
    return Math.max(zhangMax, Number(zhangItem.maxPrice) || 0);
  }, Number(zhangTarget.maxPrice) || 0);

  return zhangCandidates
    .filter(function (zhangItem) {
      return Number(zhangItem.id) !== Number(zhangTarget.id);
    })
    .map(function (zhangItem) {
      const zhangResult = zhangScoreShow(zhangTarget, zhangItem, zhangMaxPrice);
      return Object.assign({}, zhangItem, {
        score: Number((zhangResult.score * 100).toFixed(1)),
        reasons: zhangResult.reasons.length ? zhangResult.reasons : ['热门推荐']
      });
    })
    .sort(function (zhangA, zhangB) {
      return zhangB.score - zhangA.score;
    })
    .slice(0, zhangLimit || 6);
}

module.exports = { zhangScoreShow, zhangRecommendShows, zhangParseTags };
