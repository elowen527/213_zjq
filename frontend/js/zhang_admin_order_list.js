// 姓名：张钧乔| 学号：24002100213 | 时间：2026-12-07 | 大模型：DeepSeek-V4.1-Flash

/**
 * 后台订单管理：列表、搜索、状态修改、删除
 */
(function () {
  'use strict';

  if (!zhangAdminGuard()) {
    return;
  }
  zhangAdminLayout('order');

  var zhangState = { page: 1, size: 10, kw: '', status: '' };
  var zhangTbody = document.getElementById('zhang_order_tbody');
  var zhangPager = document.getElementById('zhang_order_pager');
  var zhangSearchInput = document.getElementById('zhang_order_search');
  var zhangStatusSelect = document.getElementById('zhang_order_status');

  function zhangStatusOptions(zhangCurrent) {
    return ['待支付', '已支付', '已取消'].map(function (zhangStatus) {
      return '<option value="' + zhangStatus + '" ' + (zhangStatus === zhangCurrent ? 'selected' : '') + '>' +
        zhangStatus + '</option>';
    }).join('');
  }

  function zhangRenderRows(zhangList) {
    if (!zhangList.length) {
      zhangTbody.innerHTML = '<tr><td colspan="10"><div class="zhang_admin_empty">暂无订单数据</div></td></tr>';
      return;
    }
    zhangTbody.innerHTML = zhangList.map(function (zhangOrder) {
      return '<tr>' +
        '<td>' + zhangEscapeHtml(zhangOrder.orderNo) + '</td>' +
        '<td class="zhang_admin_title_cell"><strong>' + zhangEscapeHtml(zhangOrder.title || '演出已删除') + '</strong>' +
          '<small>' + zhangEscapeHtml(zhangOrder.city || '') + '</small></td>' +
        '<td>' + zhangEscapeHtml(zhangOrder.username) + '</td>' +
        '<td>' + zhangEscapeHtml(zhangOrder.sessionTime || '-') + '</td>' +
        '<td>' + zhangEscapeHtml(zhangOrder.seats) + '</td>' +
        '<td>' + zhangOrder.quantity + '</td>' +
        '<td>¥' + zhangFormatPrice(zhangOrder.totalAmount) + '</td>' +
        '<td><select class="zhang_admin_select zhang_admin_status_select" data-status-id="' + zhangOrder.id + '">' +
          zhangStatusOptions(zhangOrder.status) + '</select></td>' +
        '<td>' + zhangEscapeHtml(zhangOrder.createdAt) + '</td>' +
        '<td><button class="zhang_admin_btn zhang_admin_btn_danger zhang_admin_btn_sm" data-delete="' +
          zhangOrder.id + '">删除</button></td>' +
      '</tr>';
    }).join('');

    zhangTbody.querySelectorAll('[data-status-id]').forEach(function (zhangSelect) {
      zhangSelect.addEventListener('change', async function () {
        var zhangId = zhangSelect.getAttribute('data-status-id');
        var zhangResult = await zhangFetch('/api/admin/order/' + zhangId + '/status', {
          method: 'PUT',
          body: { status: zhangSelect.value }
        });
        zhangToast(zhangResult.msg, zhangResult.code === 0 ? 'success' : 'error');
        if (zhangResult.code !== 0) {
          zhangLoadList();
        }
      });
    });

    zhangTbody.querySelectorAll('[data-delete]').forEach(function (zhangButton) {
      zhangButton.addEventListener('click', async function () {
        if (!window.confirm('确定删除该订单吗？')) {
          return;
        }
        var zhangId = zhangButton.getAttribute('data-delete');
        var zhangResult = await zhangFetch('/api/admin/order/' + zhangId, { method: 'DELETE' });
        zhangToast(zhangResult.msg, zhangResult.code === 0 ? 'success' : 'error');
        if (zhangResult.code === 0) {
          zhangLoadList();
        }
      });
    });
  }

  async function zhangLoadList() {
    zhangTbody.innerHTML = '<tr><td colspan="10"><div class="zhang_loading"><span class="zhang_spinner"></span>正在加载…</div></td></tr>';
    var zhangParams = new URLSearchParams({
      page: zhangState.page,
      size: zhangState.size
    });
    if (zhangState.kw) {
      zhangParams.set('kw', zhangState.kw);
    }
    if (zhangState.status) {
      zhangParams.set('status', zhangState.status);
    }

    var zhangResult = await zhangFetch('/api/admin/order/list?' + zhangParams.toString());
    if (zhangResult.code !== 0) {
      zhangTbody.innerHTML = '<tr><td colspan="10"><div class="zhang_admin_empty">' +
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
    zhangState.status = zhangStatusSelect.value;
    zhangState.page = 1;
    zhangLoadList();
  }

  document.getElementById('zhang_order_search_btn').addEventListener('click', zhangSearch);
  zhangSearchInput.addEventListener('keydown', function (zhangEvent) {
    if (zhangEvent.key === 'Enter') {
      zhangSearch();
    }
  });
  zhangStatusSelect.addEventListener('change', zhangSearch);

  zhangLoadList();
})();
