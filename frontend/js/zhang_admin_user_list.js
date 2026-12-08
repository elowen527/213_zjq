// 姓名：张钧乔| 学号：24002100213 | 时间：2026-12-07 | 大模型：DeepSeek-V4.1-Flash

/**
 * 后台用户管理：列表、搜索、新增、编辑、启用/禁用、删除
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
  var zhangUserCache = {};

  var zhangModal = document.getElementById('zhang_user_modal');
  var zhangForm = document.getElementById('zhang_user_form');
  var zhangModalTitle = document.getElementById('zhang_user_modal_title');
  var zhangUsernameInput = document.getElementById('zhang_user_form_username');
  var zhangNicknameInput = document.getElementById('zhang_user_form_nickname');
  var zhangPasswordInput = document.getElementById('zhang_user_form_password');
  var zhangRoleSelect = document.getElementById('zhang_user_form_role');
  var zhangEmailInput = document.getElementById('zhang_user_form_email');
  var zhangPhoneInput = document.getElementById('zhang_user_form_phone');
  var zhangStatusSelect = document.getElementById('zhang_user_form_status');
  var zhangFormError = document.getElementById('zhang_user_form_error');
  var zhangSubmitBtn = document.getElementById('zhang_user_form_submit');
  var zhangEditingId = 0;
  var zhangSubmitting = false;

  function zhangRenderRows(zhangList) {
    zhangUserCache = {};
    zhangList.forEach(function (zhangUser) {
      zhangUserCache[zhangUser.id] = zhangUser;
    });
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
          '<button class="zhang_admin_btn zhang_admin_btn_ghost zhang_admin_btn_sm" data-edit="' +
            zhangUser.id + '">编辑</button>' +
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

    zhangTbody.querySelectorAll('[data-edit]').forEach(function (zhangButton) {
      zhangButton.addEventListener('click', function () {
        zhangOpenUserModal(zhangUserCache[zhangButton.getAttribute('data-edit')]);
      });
    });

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

  function zhangSetFormError(zhangMessage) {
    zhangFormError.textContent = zhangMessage || '';
  }

  function zhangOpenUserModal(zhangUser) {
    zhangForm.reset();
    zhangSetFormError('');
    zhangEditingId = zhangUser ? Number(zhangUser.id) : 0;
    zhangModalTitle.textContent = zhangUser ? '编辑用户' : '新增用户';
    zhangUsernameInput.disabled = !!zhangUser;
    zhangPasswordInput.placeholder = zhangUser ? '留空则不修改密码' : '至少 6 位';
    zhangRoleSelect.disabled = false;
    zhangStatusSelect.disabled = false;

    if (zhangUser) {
      zhangUsernameInput.value = zhangUser.username || '';
      zhangNicknameInput.value = zhangUser.nickname || '';
      zhangEmailInput.value = zhangUser.email || '';
      zhangPhoneInput.value = zhangUser.phone || '';
      zhangRoleSelect.value = zhangUser.role === 'admin' ? 'admin' : 'user';
      zhangStatusSelect.value = Number(zhangUser.status) === 1 ? '1' : '0';
      if (Number(zhangUser.id) === Number(zhangCurrentUser.id)) {
        zhangRoleSelect.disabled = true;
        zhangStatusSelect.disabled = true;
      }
    } else {
      zhangRoleSelect.value = 'user';
      zhangStatusSelect.value = '1';
    }

    zhangAdminOpenModal(zhangModal);
    if (zhangUser) {
      zhangNicknameInput.focus();
    } else {
      zhangUsernameInput.focus();
    }
  }

  document.getElementById('zhang_user_search_btn').addEventListener('click', zhangSearch);
  zhangSearchInput.addEventListener('keydown', function (zhangEvent) {
    if (zhangEvent.key === 'Enter') {
      zhangSearch();
    }
  });

  document.getElementById('zhang_user_create_btn').addEventListener('click', function () {
    zhangOpenUserModal(null);
  });

  zhangForm.addEventListener('submit', async function (zhangEvent) {
    zhangEvent.preventDefault();
    if (zhangSubmitting) {
      return;
    }
    var zhangUsername = zhangUsernameInput.value.trim();
    var zhangNickname = zhangNicknameInput.value.trim();
    var zhangPassword = zhangPasswordInput.value;
    if (!zhangEditingId && !/^[a-zA-Z0-9_]{3,20}$/.test(zhangUsername)) {
      zhangSetFormError('用户名需为 3-20 位字母、数字或下划线');
      return;
    }
    if (!zhangNickname) {
      zhangSetFormError('昵称不能为空');
      return;
    }
    if ((!zhangEditingId || zhangPassword) && zhangPassword.length < 6) {
      zhangSetFormError('密码长度不能少于 6 位');
      return;
    }

    var zhangBody = {
      nickname: zhangNickname,
      email: zhangEmailInput.value.trim(),
      phone: zhangPhoneInput.value.trim(),
      role: zhangRoleSelect.value,
      status: Number(zhangStatusSelect.value)
    };
    if (zhangPassword) {
      zhangBody.password = zhangPassword;
    }

    zhangSubmitting = true;
    zhangSubmitBtn.disabled = true;
    zhangSetFormError('');
    var zhangResult;
    if (zhangEditingId) {
      zhangResult = await zhangFetch('/api/admin/user/' + zhangEditingId, {
        method: 'PUT',
        body: zhangBody
      });
    } else {
      zhangBody.username = zhangUsername;
      zhangResult = await zhangFetch('/api/admin/user', {
        method: 'POST',
        body: zhangBody
      });
    }
    zhangSubmitting = false;

    if (zhangResult.code === 0) {
      zhangToast(zhangResult.msg, 'success');
      zhangAdminCloseModal(zhangModal);
      if (zhangEditingId) {
        zhangLoadList();
      } else {
        zhangState.kw = zhangUsername;
        zhangState.page = 1;
        zhangSearchInput.value = zhangUsername;
        zhangLoadList();
      }
      return;
    }
    zhangSubmitBtn.disabled = false;
    zhangSetFormError(zhangResult.msg);
    zhangToast(zhangResult.msg, 'error');
  });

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
