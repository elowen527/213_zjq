// 姓名：张钧乔| 学号：24002100213 | 时间：2026-12-07 | 大模型：DeepSeek-V4.1-Flash

/**
 * 大模型服务：后端代理 SiliconFlow Chat Completions
 * 密钥只从 backend/.env 读取，前端不可见；超时 30 秒，失败抛错由上层降级
 */
const zhangDefaultLlmUrl = 'https://api.siliconflow.cn/v1/chat/completions';
const zhangDefaultLlmModel = 'deepseek-ai/DeepSeek-V4-Flash';

/**
 * 调用大模型
 * @param {Array<{role:string, content:string}>} zhangMessages 消息列表
 * @returns {Promise<string>} 模型回复文本
 */
async function zhangAskLLM(zhangMessages) {
  const zhangLlmUrl = process.env.LLM_BASE_URL || zhangDefaultLlmUrl;
  const zhangLlmModel = process.env.LLM_MODEL || zhangDefaultLlmModel;
  const zhangApiKey = process.env.LLM_API_KEY;
  if (!zhangApiKey) {
    throw new Error('未配置 LLM_API_KEY');
  }

  const zhangController = new AbortController();
  const zhangTimer = setTimeout(function () {
    zhangController.abort();
  }, 30000);

  try {
    const zhangResponse = await fetch(zhangLlmUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + zhangApiKey
      },
      body: JSON.stringify({
        model: zhangLlmModel,
        messages: zhangMessages,
        temperature: 0.6,
        max_tokens: 500
      }),
      signal: zhangController.signal
    });

    if (!zhangResponse.ok) {
      const zhangText = await zhangResponse.text();
      throw new Error('大模型接口返回 ' + zhangResponse.status + '：' + zhangText.slice(0, 120));
    }

    const zhangResult = await zhangResponse.json();
    const zhangContent = zhangResult && zhangResult.choices && zhangResult.choices[0] &&
      zhangResult.choices[0].message && zhangResult.choices[0].message.content;

    if (!zhangContent) {
      throw new Error('大模型返回内容为空');
    }
    return zhangContent;
  } finally {
    clearTimeout(zhangTimer);
  }
}

module.exports = { zhangAskLLM };
