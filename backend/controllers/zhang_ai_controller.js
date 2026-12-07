// 姓名：张钧乔| 学号：24002100213 | 时间：2026-12-07 | 大模型：DeepSeek-V4.1-Flash

/**
 * AI 购票助手控制器：解析需求 → 数据库筛选 → 相似度排序 → LLM 生成 → id 校验 → 降级
 */
const zhangShowModel = require('../models/zhang_show_model');
const zhangRecommend = require('../services/zhang_recommend');
const zhangLlm = require('../services/zhang_llm');

const zhangCities = ['北京', '上海', '广州', '深圳', '成都', '杭州', '武汉', '西安', '南京', '重庆'];
const zhangCategories = ['演唱会', '话剧', '音乐剧', '儿童剧', '音乐会', '展览'];
const zhangTagWords = ['摇滚', '流行', '经典', '亲子', '童话', '古典', '艺术', '动漫', '喜剧', '沉浸', '跨年', '巡演', '情歌'];

/**
 * 从自然语言中解析城市、品类、预算、标签
 */
function zhangAnalyzeQuery(zhangMessage) {
  const zhangCity = zhangCities.find(function (zhangItem) {
    return zhangMessage.indexOf(zhangItem) >= 0;
  }) || '';

  let zhangCategory = zhangCategories.find(function (zhangItem) {
    return zhangMessage.indexOf(zhangItem) >= 0;
  }) || '';
  if (!zhangCategory) {
    if (/演唱|歌手|乐队|巡演|live/i.test(zhangMessage)) {
      zhangCategory = '演唱会';
    } else if (/儿童|亲子/.test(zhangMessage)) {
      zhangCategory = '儿童剧';
    } else if (/音乐剧/.test(zhangMessage)) {
      zhangCategory = '音乐剧';
    } else if (/话剧|戏剧|舞台剧/.test(zhangMessage)) {
      zhangCategory = '话剧';
    } else if (/交响|合唱|音乐会|钢琴/.test(zhangMessage)) {
      zhangCategory = '音乐会';
    } else if (/展览|展出|看展|光影/.test(zhangMessage)) {
      zhangCategory = '展览';
    }
  }

  let zhangBudget = 0;
  const zhangBudgetMatch = zhangMessage.match(/(\d{2,5})\s*(元|块|以内|以下|左右|预算)?/);
  if (zhangBudgetMatch) {
    const zhangNum = Number(zhangBudgetMatch[1]);
    if (zhangNum >= 50 && zhangNum <= 5000) {
      zhangBudget = zhangNum;
    }
  }

  const zhangTags = zhangTagWords.filter(function (zhangTag) {
    return zhangMessage.indexOf(zhangTag) >= 0;
  });

  return { city: zhangCity, category: zhangCategory, budget: zhangBudget, tags: zhangTags };
}

/**
 * 将候选演出压缩为 LLM 可读的字段
 */
function zhangCompactShows(zhangList) {
  return zhangList.map(function (zhangItem) {
    return {
      id: zhangItem.id,
      title: zhangItem.title,
      category: zhangItem.category,
      city: zhangItem.city,
      venue: zhangItem.venue,
      showTime: zhangItem.showTime,
      minPrice: Number(zhangItem.minPrice),
      tags: zhangItem.tags
    };
  });
}

/**
 * POST /api/ai/assistant  body: { message }
 */
async function zhangAssistant(zhangReq, zhangRes) {
  const zhangMessage = String((zhangReq.body || {}).message || '').trim();
  if (!zhangMessage) {
    return zhangRes.json({ code: 1, msg: '请输入你的购票需求', data: null });
  }

  try {
    const zhangParsed = zhangAnalyzeQuery(zhangMessage);
    const zhangAllShows = await zhangShowModel.zhangGetAllActiveShows();

    let zhangFiltered = zhangAllShows.slice();
    if (zhangParsed.city) {
      zhangFiltered = zhangFiltered.filter(function (zhangItem) {
        return zhangItem.city === zhangParsed.city;
      });
    }
    if (zhangParsed.category) {
      const zhangByCategory = zhangFiltered.filter(function (zhangItem) {
        return zhangItem.category === zhangParsed.category;
      });
      if (zhangByCategory.length) {
        zhangFiltered = zhangByCategory;
      }
    }
    if (zhangParsed.budget) {
      const zhangByBudget = zhangFiltered.filter(function (zhangItem) {
        return Number(zhangItem.minPrice) <= zhangParsed.budget;
      });
      if (zhangByBudget.length) {
        zhangFiltered = zhangByBudget;
      }
    }
    if (!zhangFiltered.length) {
      zhangFiltered = zhangAllShows.slice();
    }

    const zhangAvgPrice = zhangFiltered.reduce(function (zhangSum, zhangItem) {
      return zhangSum + Number(zhangItem.minPrice || 0);
    }, 0) / (zhangFiltered.length || 1);

    const zhangTarget = {
      id: 0,
      category: zhangParsed.category,
      city: zhangParsed.city,
      minPrice: zhangParsed.budget || zhangAvgPrice,
      tags: zhangParsed.tags.join(','),
      showTime: new Date(Date.now() + 3 * 86400000).toISOString().slice(0, 19)
    };

    const zhangTop = zhangRecommend.zhangRecommendShows(zhangTarget, zhangFiltered, 5);

    if (!zhangTop.length) {
      return zhangRes.json({
        code: 0,
        msg: '暂无符合条件的演出',
        data: {
          answer: '抱歉，暂时没有找到符合条件的演出。你可以换个品类或城市再试试，例如「上海 300 元以内的演唱会」。',
          shows: [],
          source: 'fallback'
        }
      });
    }

    const zhangSystemPrompt =
      '你是大麦网演出票务平台的 AI 购票助手。请根据用户需求和候选演出，用中文给出热情、简洁、可解释的推荐。' +
      '只能推荐候选列表中的演出，禁止编造不存在的演出或信息。' +
      '必须只输出合法 JSON，不要 Markdown 代码块，格式为：{"answer":"推荐理由（80-150字）","ids":[演出id, ...]}。' +
      'ids 按推荐优先级排序，最多 5 个，且必须来自候选列表。';

    const zhangUserPrompt = '用户需求：' + zhangMessage + '\n候选演出：' +
      JSON.stringify(zhangCompactShows(zhangTop));

    try {
      const zhangContent = await zhangLlm.zhangAskLLM([
        { role: 'system', content: zhangSystemPrompt },
        { role: 'user', content: zhangUserPrompt }
      ]);

      const zhangJsonText = zhangContent
        .replace(/^```json/i, '')
        .replace(/^```/, '')
        .replace(/```$/, '')
        .trim();
      const zhangParsedAnswer = JSON.parse(zhangJsonText);
      const zhangIds = Array.isArray(zhangParsedAnswer.ids) ? zhangParsedAnswer.ids.map(Number) : [];
      const zhangShows = zhangIds
        .map(function (zhangId) {
          return zhangTop.find(function (zhangItem) {
            return Number(zhangItem.id) === zhangId;
          });
        })
        .filter(Boolean);

      if (!zhangParsedAnswer.answer || !zhangShows.length) {
        throw new Error('LLM 返回的演出 id 未通过候选校验');
      }

      return zhangRes.json({
        code: 0,
        msg: 'AI 推荐成功',
        data: {
          answer: String(zhangParsedAnswer.answer),
          shows: zhangShows,
          source: 'llm'
        }
      });
    } catch (zhangLlmError) {
      console.error('大模型调用失败，使用算法降级：', zhangLlmError.message);
      const zhangAnswer = 'AI 服务暂时不可用，已为你切换到智能算法推荐。根据需求「' + zhangMessage + '」，为你找到 ' +
        zhangTop.length + ' 场演出：' +
        zhangTop.map(function (zhangItem, zhangIndex) {
          return (zhangIndex + 1) + '. ' + zhangItem.title + '（' + zhangItem.city + '·' +
            zhangItem.venue + '，¥' + Number(zhangItem.minPrice) + ' 起，推荐理由：' +
            zhangItem.reasons.join('、') + '）';
        }).join('；') + '。点击卡片即可查看详情并选座购票。';

      return zhangRes.json({
        code: 0,
        msg: '已使用算法推荐',
        data: { answer: zhangAnswer, shows: zhangTop, source: 'fallback' }
      });
    }
  } catch (zhangError) {
    console.error('AI 助手处理失败：', zhangError.message);
    zhangRes.json({ code: 500, msg: 'AI 助手处理失败：' + zhangError.message, data: null });
  }
}

module.exports = { zhangAssistant };
