// 姓名：张钧乔| 学号：24002100213 | 时间：2026-12-07 | 大模型：DeepSeek-V4.1-Flash

/**
 * 后台用户管理：列表、搜索、启用/禁用、删除
 */
(function () {
  'use strict';

  if (!zhangAdminGuard()) {
    return;
  }
  zhangAdminLayout('user');

  var zhangState = { page: 1, size: 10, kw: '' };
  var zhangTbody = document.getElementById('zhang_user_tbody');
  var zhangPager = document.getElementById('zhang_user_pager');
  var zhangSearchInput = document.getElementById('zhang_user_search');
  var zhangCurrentUser = zhangGetUser() || {};

  function zhangRenderRows(zhangList) {
    if (!zhangList.length) {
      zhangTbody.innerHTML = '<tr><td colspan="9"><div class="zhang_admin_empty">暂无用户数据</div></td></tr>';
      return;
    }
    zhangTbody.innerHTML = zhangList.map(function (zhangUser) {
      var zhangIsAdmin = zhangUser.role === 'admin';
      var zhangIsSelf = Number(zhangUser.id) === Number(zhangCurrentUser.id);
      return '<tr>' +
        '<td>' + zhangUser.id + '</td>' +
        '<td>' + zhangEscapeHtml(zhangUser.username) + '</td>' +
        '<td>' + zhangEscapeHtml(zhangUser.nickname) + '</td>' +
        '<td><span class="zhang_admin_status ' + (zhangIsAdmin ? 'zhang_admin' : 'zhang_off') + '">' +
          (zhangIsAdmin ? '管理员' : '普通用户') + '</span></td>' +
        '<td>' + zhangEscapeHtml(zhangUser.email || '-') + '</td>' +
        '<td>' + zhangEscapeHtml(zhangUser.phone || '-') + '</td>' +
        '<td><span class="zhang_admin_status ' + (Number(zhangUser.status) === 1 ? 'zhang_on' : 'zhang_off') + '">' +
          (Number(zhangUser.status) === 1 ? '正常' : '禁用') + '</span></td>' +
        '<td>' + zhangEscapeHtml(zhangUser.lastLogin || '从未登录') + '</td>' +
        '<td><div class="zhang_admin_ops">' +
          (zhangIsSelf
            ? '<span class="zhang_admin_status zhang_off">当前账号</span>'
            : '<button class="zhang_admin_btn zhang_admin_btn_ghost zhang_admin_btn_sm" data-toggle="' + zhangUser.id +
              '" data-status="' + (Number(zhangUser.status) === 1 ? 0 : 1) + '">' +
              (Number(zhangUser.status) === 1 ? '禁用' : '启用') + '</button>' +
              (zhangIsAdmin ? '' :
                '<button class="zhang_admin_btn zhang_admin_btn_danger zhang_admin_btn_sm" data-delete="' +
                zhangUser.id + '">删除</button>')) +
        '</div></td>' +
      '</tr>';
    }).join('');

    zhangTbody.querySelectorAll('[data-toggle]').forEach(function (zhangButton) {
      zhangButton.addEventListener('click', async function () {
        var zhangId = zhangButton.getAttribute('data-toggle');
        var zhangStatus = Number(zhangButton.getAttribute('data-status'));
        var zhangResult = await zhangFetch('/api/admin/user/' + zhangId + '/status', {
          method: 'PUT',
          body: { status: zhangStatus }
        });
        zhangToast(zhangResult.msg, zhangResult.code === 0 ? 'success' : 'error');
        if (zhangResult.code === 0) {
          zhangLoadList();
        }
      });
    });

    zhangTbody.querySelectorAll('[data-delete]').forEach(function (zhangButton) {
      zhangButton.addEventListener('click', async function () {
        if (!window.confirm('确定删除该用户吗？其收藏与评论会一并删除。')) {
          return;
        }
        var zhangId = zhangButton.getAttribute('data-delete');
        var zhangResult = await zhangFetch('/api/admin/user/' + zhangId, { method: 'DELETE' });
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

    var zhangResult = await zhangFetch('/api/admin/user/list?' + zhangParams.toString());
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
    zhangState.page = 1;
    zhangLoadList();
  }

  document.getElementById('zhang_user_search_btn').addEventListener('click', zhangSearch);
  zhangSearchInput.addEventListener('keydown', function (zhangEvent) {
    if (zhangEvent.key === 'Enter') {
      zhangSearch();
    }
  });

  zhangLoadList();
})();
