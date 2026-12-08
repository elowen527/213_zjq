// 姓名：张钧乔| 学号：24002100213 | 时间：2026-12-07 | 大模型：DeepSeek-V4.1-Flash

/**
 * 后台订单管理：列表、搜索、新增、状态修改、删除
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

  var zhangModal = document.getElementById('zhang_order_modal');
  var zhangForm = document.getElementById('zhang_order_form');
  var zhangUserSelect = document.getElementById('zhang_order_form_user');
  var zhangShowSelect = document.getElementById('zhang_order_form_show');
  var zhangSessionSelect = document.getElementById('zhang_order_form_session');
  var zhangQuantityInput = document.getElementById('zhang_order_form_quantity');
  var zhangSeatsInput = document.getElementById('zhang_order_form_seats');
  var zhangFormError = document.getElementById('zhang_order_form_error');
  var zhangSubmitBtn = document.getElementById('zhang_order_form_submit');
  var zhangOptionsLoaded = false;
  var zhangSubmitting = false;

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

  function zhangSetFormError(zhangMessage) {
    zhangFormError.textContent = zhangMessage || '';
  }

  async function zhangLoadOrderOptions() {
    var zhangResults = await Promise.all([
      zhangFetch('/api/admin/user/list?page=1&size=50'),
      zhangFetch('/api/admin/show/list?page=1&size=50')
    ]);
    if (zhangResults[0].code !== 0) {
      throw new Error(zhangResults[0].msg || '加载用户失败');
    }
    if (zhangResults[1].code !== 0) {
      throw new Error(zhangResults[1].msg || '加载演出失败');
    }
    zhangUserSelect.innerHTML = zhangResults[0].data.list.map(function (zhangUser) {
      return '<option value="' + zhangUser.id + '">' +
        zhangEscapeHtml(zhangUser.nickname || zhangUser.username) + '（' + zhangEscapeHtml(zhangUser.username) + '）</option>';
    }).join('');
    zhangShowSelect.innerHTML = zhangResults[1].data.list.map(function (zhangShow) {
      return '<option value="' + zhangShow.id + '">' +
        zhangEscapeHtml(zhangShow.title) + ' · ' + zhangEscapeHtml(zhangShow.city || '') + '</option>';
    }).join('');
    zhangOptionsLoaded = true;
  }

  async function zhangLoadSessions(zhangShowId) {
    if (!zhangShowId) {
      zhangSessionSelect.innerHTML = '<option value="">请选择演出</option>';
      return;
    }
    zhangSessionSelect.innerHTML = '<option value="">加载中…</option>';
    var zhangResult = await zhangFetch('/api/show/detail?id=' + encodeURIComponent(zhangShowId));
    if (zhangResult.code !== 0) {
      zhangSessionSelect.innerHTML = '<option value="">场次加载失败</option>';
      zhangSubmitBtn.disabled = true;
      zhangSetFormError(zhangResult.msg);
      return;
    }
    var zhangSessions = (zhangResult.data.sessions || []).filter(function (zhangSession) {
      return Number(zhangSession.status) === 1 && Number(zhangSession.stock) > 0;
    });
    if (!zhangSessions.length) {
      zhangSessionSelect.innerHTML = '<option value="">暂无可售场次</option>';
      zhangSubmitBtn.disabled = true;
      zhangSetFormError('该演出暂无可售场次');
      return;
    }
    zhangSubmitBtn.disabled = false;
    zhangSessionSelect.innerHTML = zhangSessions.map(function (zhangSession) {
      return '<option value="' + zhangSession.id + '">' + zhangEscapeHtml(zhangSession.sessionTime) +
        ' · ¥' + zhangFormatPrice(zhangSession.price) + ' · 余票 ' + zhangSession.stock + '</option>';
    }).join('');
  }

  async function zhangOpenOrderModal() {
    zhangForm.reset();
    zhangQuantityInput.value = 1;
    zhangSetFormError('');
    zhangSubmitBtn.disabled = false;
    zhangAdminOpenModal(zhangModal);
    try {
      if (!zhangOptionsLoaded) {
        await zhangLoadOrderOptions();
      }
      if (zhangShowSelect.value) {
        await zhangLoadSessions(zhangShowSelect.value);
      }
    } catch (zhangError) {
      zhangSetFormError(zhangError.message || '加载下拉数据失败');
    }
  }

  zhangForm.addEventListener('submit', async function (zhangEvent) {
    zhangEvent.preventDefault();
    if (zhangSubmitting) {
      return;
    }
    var zhangQuantity = Number(zhangQuantityInput.value);
    if (!zhangUserSelect.value || !zhangShowSelect.value || !zhangSessionSelect.value) {
      zhangSetFormError('请选择用户、演出与场次');
      return;
    }
    if (!Number.isInteger(zhangQuantity) || zhangQuantity < 1 || zhangQuantity > 6) {
      zhangSetFormError('购票数量需为 1-6 的整数');
      return;
    }
    zhangSubmitting = true;
    zhangSubmitBtn.disabled = true;
    zhangSetFormError('');
    var zhangResult = await zhangFetch('/api/admin/order', {
      method: 'POST',
      body: {
        userId: Number(zhangUserSelect.value),
        showId: Number(zhangShowSelect.value),
        sessionId: Number(zhangSessionSelect.value),
        quantity: zhangQuantity,
        seats: zhangSeatsInput.value.trim()
      }
    });
    zhangSubmitting = false;
    if (zhangResult.code === 0) {
      zhangToast(zhangResult.msg, 'success');
      zhangAdminCloseModal(zhangModal);
      zhangState.kw = '';
      zhangState.status = '';
      zhangState.page = 1;
      zhangSearchInput.value = '';
      zhangStatusSelect.value = '';
      zhangLoadList();
      return;
    }
    zhangSubmitBtn.disabled = false;
    zhangSetFormError(zhangResult.msg);
    zhangToast(zhangResult.msg, 'error');
  });

  zhangShowSelect.addEventListener('change', function () {
    zhangLoadSessions(zhangShowSelect.value);
  });

  document.getElementById('zhang_order_search_btn').addEventListener('click', zhangSearch);
  zhangSearchInput.addEventListener('keydown', function (zhangEvent) {
    if (zhangEvent.key === 'Enter') {
      zhangSearch();
    }
  });
  zhangStatusSelect.addEventListener('change', zhangSearch);
  document.getElementById('zhang_order_create_btn').addEventListener('click', zhangOpenOrderModal);

  zhangModal.querySelectorAll('[data-modal-close]').forEach(function (zhangButton) {
    zhangButton.addEventListener('click', function () {
      zhangAdminCloseModal(zhangModal);
    });
  });
  zhangModal.addEventListener('click', function (zhangEvent) {
    if (zhangEvent.target === zhangModal) {
      zhangAdminCloseModal(zhangModal);
    }
  });
  document.addEventListener('keydown', function (zhangEvent) {
    if (zhangEvent.key === 'Escape' && zhangModal.classList.contains('zhang_show')) {
      zhangAdminCloseModal(zhangModal);
    }
  });

  zhangLoadList();
})();
