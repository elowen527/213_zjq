// 姓名：张钧乔| 学号：24002100213 | 时间：2026-12-07 | 大模型：DeepSeek-V4.1-Flash

/**
 * 后台演出管理：列表、搜索、分页、删除
 */
(function () {
  'use strict';

  if (!zhangAdminGuard()) {
    return;
  }
  zhangAdminLayout('show');

  var zhangState = { page: 1, size: 10, kw: '', category: '' };
  var zhangTbody = document.getElementById('zhang_show_tbody');
  var zhangPager = document.getElementById('zhang_show_pager');
  var zhangSearchInput = document.getElementById('zhang_show_search');
  var zhangCategorySelect = document.getElementById('zhang_show_category');

  function zhangRenderRows(zhangList) {
    if (!zhangList.length) {
      zhangTbody.innerHTML = '<tr><td colspan="9"><div class="zhang_admin_empty">暂无演出数据</div></td></tr>';
      return;
    }
    zhangTbody.innerHTML = zhangList.map(function (zhangShow) {
      return '<tr>' +
        '<td>' + zhangShow.id + '</td>' +
        '<td><img class="zhang_admin_thumb" src="../' + zhangEscapeHtml(zhangShow.cover) + '" alt="封面"></td>' +
        '<td class="zhang_admin_title_cell"><strong>' + zhangEscapeHtml(zhangShow.title) + '</strong>' +
          '<small>标签：' + zhangEscapeHtml(zhangShow.tags || '-') + '</small></td>' +
        '<td>' + zhangEscapeHtml(zhangShow.category) + '</td>' +
        '<td>' + zhangEscapeHtml(zhangShow.city) + '<br><small>' + zhangEscapeHtml(zhangShow.venue) + '</small></td>' +
        '<td>' + zhangFormatTime(zhangShow.showTime, true) + '</td>' +
        '<td>¥' + zhangFormatPrice(zhangShow.minPrice) + ' - ¥' + zhangFormatPrice(zhangShow.maxPrice) + '</td>' +
        '<td><span class="zhang_admin_status ' + (Number(zhangShow.status) === 1 ? 'zhang_on' : 'zhang_off') + '">' +
          (Number(zhangShow.status) === 1 ? '上架' : '下架') + '</span></td>' +
        '<td><div class="zhang_admin_ops">' +
          '<a class="zhang_admin_btn zhang_admin_btn_ghost zhang_admin_btn_sm" href="show-edit.html?id=' + zhangShow.id + '">编辑</a>' +
          '<button class="zhang_admin_btn zhang_admin_btn_danger zhang_admin_btn_sm" data-delete="' + zhangShow.id + '">删除</button>' +
        '</div></td>' +
      '</tr>';
    }).join('');

    zhangTbody.querySelectorAll('[data-delete]').forEach(function (zhangButton) {
      zhangButton.addEventListener('click', async function () {
        var zhangId = zhangButton.getAttribute('data-delete');
        if (!window.confirm('确定删除该演出吗？相关场次、收藏与评论也会一并删除。')) {
          return;
        }
        var zhangResult = await zhangFetch('/api/admin/show/' + zhangId, { method: 'DELETE' });
        zhangToast(zhangResult.msg, zhangResult.code === 0 ? 'success' : 'error');
        if (zhangResult.code === 0) {
          zhangLoadList();
        }
      });
    });
  }

  async function zhangLoadList() {
    zhangTbody.innerHTML = '<tr><td colspan="9"><div class="zhang_loading"><span class="zhang_spinner"></span>正在加载…</div></td></tr>';
    var zhangParams = new URLSearchParams({
      page: zhangState.page,
      size: zhangState.size
    });
    if (zhangState.kw) {
      zhangParams.set('kw', zhangState.kw);
    }
    if (zhangState.category) {
      zhangParams.set('category', zhangState.category);
    }

    var zhangResult = await zhangFetch('/api/admin/show/list?' + zhangParams.toString());
    if (zhangResult.code !== 0) {
      zhangTbody.innerHTML = '<tr><td colspan="9"><div class="zhang_admin_empty">' +
        zhangEscapeHtml(zhangResult.msg) + '</div></td></tr>';
      return;
    }
    zhangRenderRows(zhangResult.data.list);
    zhangAdminPagination(zhangPager, {
      page: zhangState.page,
      size: zhangState.size,
      total: zhangResult.data.total,
      onChange: function (zhangTarget) {
        zhangState.page = zhangTarget;
        zhangLoadList();
      }
    });
  }

  function zhangSearch() {
    zhangState.kw = zhangSearchInput.value.trim();
    zhangState.category = zhangCategorySelect.value;
    zhangState.page = 1;
    zhangLoadList();
  }

  document.getElementById('zhang_show_search_btn').addEventListener('click', zhangSearch);
  zhangSearchInput.addEventListener('keydown', function (zhangEvent) {
    if (zhangEvent.key === 'Enter') {
      zhangSearch();
    }
  });
  zhangCategorySelect.addEventListener('change', zhangSearch);

  zhangLoadList();
})();
