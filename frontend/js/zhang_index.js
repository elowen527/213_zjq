// 姓名：张钧乔| 学号：24002100213 | 时间：2026-11-30 | 大模型：DeepSeek-V4.1-Flash

/**
 * 首页逻辑：请求后端健康检查接口，并把结果输出到控制台
 */
(function () {
  'use strict';

  var zhangStatusBox = document.getElementById('zhang_status');
  var zhangStatusText = document.getElementById('zhang_status_text');

  /**
   * 更新页面上的服务状态展示
   * @param {boolean} zhangOk 是否连接成功
   * @param {string} zhangText 状态文字
   */
  function zhangSetStatus(zhangOk, zhangText) {
    if (!zhangStatusBox || !zhangStatusText) {
      return;
    }
    zhangStatusBox.classList.remove('zhang_status_ok', 'zhang_status_fail');
    zhangStatusBox.classList.add(zhangOk ? 'zhang_status_ok' : 'zhang_status_fail');
    zhangStatusText.textContent = zhangText;
  }

  /**
   * 请求后端接口并输出到控制台
   */
  function zhangCheckServer() {
    fetch('/api/health')
      .then(function (zhangResponse) {
        return zhangResponse.json();
      })
      .then(function (zhangResult) {
        console.log('后端健康检查返回：', zhangResult);
        if (zhangResult.code === 0) {
          zhangSetStatus(true, '服务正常 · 端口 9213');
        } else {
          zhangSetStatus(false, '服务异常：' + zhangResult.msg);
        }
      })
      .catch(function (zhangError) {
        console.error('后端健康检查失败：', zhangError);
        zhangSetStatus(false, '未连接后端服务');
      });
  }

  zhangCheckServer();
})();
