// 姓名：张钧乔| 学号：24002100213 | 时间：2026-12-07 | 大模型：DeepSeek-V4.1-Flash

/**
 * 后台演出编辑：新增 / 编辑演出
 */
(function () {
  'use strict';

  if (!zhangAdminGuard()) {
    return;
  }
  zhangAdminLayout('show');

  var zhangShowId = Number(zhangGetQuery('id'));
  var zhangForm = document.getElementById('zhang_show_form');
  var zhangSaveBtn = document.getElementById('zhang_show_save');

  function zhangValue(zhangId) {
    return document.getElementById(zhangId).value.trim();
  }

  async function zhangLoadShow() {
    if (!zhangShowId) {
      return;
    }
    document.getElementById('zhang_form_title').textContent = '编辑演出 #' + zhangShowId;
    var zhangResult = await zhangFetch('/api/show/detail?id=' + zhangShowId);
    if (zhangResult.code !== 0) {
      zhangToast(zhangResult.msg, 'error');
      return;
    }
    var zhangShow = zhangResult.data.show;
    document.getElementById('zhang_form_show_title').value = zhangShow.title;
    document.getElementById('zhang_form_category').value = zhangShow.category;
    document.getElementById('zhang_form_city').value = zhangShow.city;
    document.getElementById('zhang_form_venue').value = zhangShow.venue;
    document.getElementById('zhang_form_time').value = String(zhangShow.showTime).replace(' ', 'T').slice(0, 16);
    document.getElementById('zhang_form_min_price').value = Number(zhangShow.minPrice);
    document.getElementById('zhang_form_max_price').value = Number(zhangShow.maxPrice);
    document.getElementById('zhang_form_artist').value = zhangShow.artist || '';
    document.getElementById('zhang_form_tags').value = zhangShow.tags || '';
    document.getElementById('zhang_form_cover').value = zhangShow.cover;
    document.getElementById('zhang_form_status').value = String(zhangShow.status);
    document.getElementById('zhang_form_desc').value = zhangShow.description || '';
    document.getElementById('zhang_form_notice').value = zhangShow.notice || '';
  }

  zhangForm.addEventListener('submit', async function (zhangEvent) {
    zhangEvent.preventDefault();

    var zhangPayload = {
      title: zhangValue('zhang_form_show_title'),
      category: zhangValue('zhang_form_category'),
      city: zhangValue('zhang_form_city'),
      venue: zhangValue('zhang_form_venue'),
      showTime: zhangValue('zhang_form_time'),
      minPrice: zhangValue('zhang_form_min_price'),
      maxPrice: zhangValue('zhang_form_max_price'),
      artist: zhangValue('zhang_form_artist'),
      tags: zhangValue('zhang_form_tags'),
      cover: zhangValue('zhang_form_cover'),
      status: zhangValue('zhang_form_status'),
      description: zhangValue('zhang_form_desc'),
      notice: zhangValue('zhang_form_notice')
    };

    if (!zhangPayload.title || !zhangPayload.category || !zhangPayload.city || !zhangPayload.venue || !zhangPayload.showTime) {
      zhangToast('请完整填写标题、品类、城市、场馆与演出时间', 'error');
      return;
    }
    if (Number(zhangPayload.minPrice) < 0 || Number(zhangPayload.maxPrice) < Number(zhangPayload.minPrice)) {
      zhangToast('票价需合法，且最高价不小于最低价', 'error');
      return;
    }

    zhangSaveBtn.disabled = true;
    zhangSaveBtn.textContent = '保存中…';
    var zhangResult = await zhangFetch(
      zhangShowId ? '/api/admin/show/' + zhangShowId : '/api/admin/show',
      {
        method: zhangShowId ? 'PUT' : 'POST',
        body: zhangPayload
      }
    );
    zhangSaveBtn.disabled = false;
    zhangSaveBtn.textContent = '保存演出';

    if (zhangResult.code === 0) {
      zhangToast(zhangResult.msg, 'success');
      setTimeout(function () {
        window.location.href = 'show-list.html';
      }, 700);
    } else {
      zhangToast(zhangResult.msg, 'error');
    }
  });

  zhangLoadShow();
})();
