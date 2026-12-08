// 姓名：张钧乔| 学号：24002100213 | 时间：2026-12-07 | 大模型：DeepSeek-V4.1-Flash

/**
 * 后台公共脚本：登录守卫、侧边栏与顶栏渲染、后台分页
 */
(function (zhangWindow) {
  'use strict';

  function zhangAdminGuard() {
    if (!zhangWindow.zhangGetToken()) {
      zhangWindow.location.href = 'login.html';
      return false;
    }
    var zhangUser = zhangWindow.zhangGetUser();
    if (!zhangUser || zhangUser.role !== 'admin') {
      zhangWindow.zhangToast('当前账号无管理员权限', 'error');
      setTimeout(function () {
        zhangWindow.location.href = '../login.html';
      }, 800);
      return false;
    }
    return true;
  }

  function zhangAdminLayout(zhangActive) {
    var zhangUser = zhangWindow.zhangGetUser() || {};
    var zhangSidebar = document.getElementById('zhang_admin_sidebar');
    var zhangTopbar = document.getElementById('zhang_admin_topbar');
    var zhangTitle = document.body.getAttribute('data-title') || '管理后台';

    var zhangMenu = [
      { key: 'dashboard', href: 'dashboard.html', label: '仪表盘', icon: 'dashboard' },
      { key: 'show', href: 'show-list.html', label: '演出管理', icon: 'show' },
      { key: 'order', href: 'order-list.html', label: '订单管理', icon: 'order' },
      { key: 'user', href: 'user-list.html', label: '用户管理', icon: 'users' }
    ];

    if (zhangSidebar) {
      zhangSidebar.innerHTML =
        '<a class="zhang_admin_logo" href="dashboard.html"><strong>大麦</strong><span>管理后台</span></a>' +
        '<nav class="zhang_admin_menu">' +
          zhangMenu.map(function (zhangItem) {
            return '<a href="' + zhangItem.href + '" class="' + (zhangActive === zhangItem.key ? 'zhang_active' : '') + '">' +
              zhangWindow.zhangIcon(zhangItem.icon) + zhangItem.label + '</a>';
          }).join('') +
          '<a href="../index.html" class="zhang_admin_back">' + zhangWindow.zhangIcon('logout') + '返回前台</a>' +
        '</nav>' +
        '<div class="zhang_admin_side_foot">© 2026 张钧乔 · 24002100213</div>';
    }

    if (zhangTopbar) {
      var zhangChar = (zhangUser.nickname || zhangUser.username || 'A').slice(0, 1).toUpperCase();
      zhangTopbar.innerHTML =
        '<h1>' + zhangTitle + '</h1>' +
        '<div class="zhang_admin_topbar_user">' +
          '<span class="zhang_admin_avatar">' + zhangWindow.zhangEscapeHtml(zhangChar) + '</span>' +
          '<span>' + zhangWindow.zhangEscapeHtml(zhangUser.nickname || zhangUser.username || '管理员') + '</span>' +
          '<button type="button" id="zhang_admin_logout">退出登录</button>' +
        '</div>';
      document.getElementById('zhang_admin_logout').addEventListener('click', function () {
        zhangWindow.zhangClearAuth();
        zhangWindow.location.href = 'login.html';
      });
    }
  }

  /**
   * 后台分页（与前台样式不同）
   */
  function zhangAdminPagination(zhangContainer, zhangOptions) {
    if (!zhangContainer) {
      return;
    }
    var zhangPage = Number(zhangOptions.page) || 1;
    var zhangSize = Number(zhangOptions.size) || 10;
    var zhangTotal = Number(zhangOptions.total) || 0;
    var zhangPages = Math.max(Math.ceil(zhangTotal / zhangSize), 1);

    var zhangHtml = '<button class="zhang_admin_page_btn" data-page="' + (zhangPage - 1) + '" ' +
      (zhangPage <= 1 ? 'disabled' : '') + '>上一页</button>';
    var zhangStart = Math.max(1, zhangPage - 2);
    var zhangEnd = Math.min(zhangPages, zhangPage + 2);
    for (var zhangIndex = zhangStart; zhangIndex <= zhangEnd; zhangIndex++) {
      zhangHtml += '<button class="zhang_admin_page_btn ' + (zhangIndex === zhangPage ? 'zhang_active' : '') +
        '" data-page="' + zhangIndex + '">' + zhangIndex + '</button>';
    }
    zhangHtml += '<button class="zhang_admin_page_btn" data-page="' + (zhangPage + 1) + '" ' +
      (zhangPage >= zhangPages ? 'disabled' : '') + '>下一页</button>';
    zhangHtml += '<span class="zhang_admin_page_total">共 ' + zhangTotal + ' 条 / ' + zhangPages + ' 页</span>';

    zhangContainer.innerHTML = zhangHtml;
    zhangContainer.querySelectorAll('.zhang_admin_page_btn[data-page]').forEach(function (zhangButton) {
      zhangButton.addEventListener('click', function () {
        var zhangTarget = Number(zhangButton.getAttribute('data-page'));
        if (zhangTarget >= 1 && zhangTarget <= zhangPages && zhangTarget !== zhangPage) {
          zhangOptions.onChange && zhangOptions.onChange(zhangTarget);
        }
      });
    });
  }

  function zhangAdminOpenModal(zhangTarget) {
    var zhangEl = typeof zhangTarget === 'string' ? document.getElementById(zhangTarget) : zhangTarget;
    if (zhangEl) {
      zhangEl.classList.add('zhang_show');
    }
  }

  function zhangAdminCloseModal(zhangTarget) {
    var zhangEl = typeof zhangTarget === 'string' ? document.getElementById(zhangTarget) : zhangTarget;
    if (zhangEl) {
      zhangEl.classList.remove('zhang_show');
    }
  }

  zhangWindow.zhangAdminGuard = zhangAdminGuard;
  zhangWindow.zhangAdminLayout = zhangAdminLayout;
  zhangWindow.zhangAdminPagination = zhangAdminPagination;
  zhangWindow.zhangAdminOpenModal = zhangAdminOpenModal;
  zhangWindow.zhangAdminCloseModal = zhangAdminCloseModal;
})(window);
