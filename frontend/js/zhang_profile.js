// 姓名：张钧乔| 学号：24002100213 | 时间：2026-12-07 | 大模型：DeepSeek-V4.1-Flash

/**
 * 个人中心脚本：账户信息、我的收藏、我的订单、取消订单
 */
(function () {
  'use strict';

  if (!zhangGetToken()) {
    zhangToast('请先登录后查看个人中心', 'error');
    setTimeout(function () {
      window.location.href = 'login.html?redirect=' + encodeURIComponent('profile.html');
    }, 500);
    return;
  }

  var zhangMenu = document.getElementById('zhang_profile_menu');
  var zhangFavoriteList = document.getElementById('zhang_favorite_list');
  var zhangOrderList = document.getElementById('zhang_order_list');

  function zhangSwitchTab(zhangTab) {
    zhangMenu.querySelectorAll('button[data-tab]').forEach(function (zhangButton) {
      zhangButton.classList.toggle('zhang_active', zhangButton.getAttribute('data-tab') === zhangTab);
    });
    document.querySelectorAll('.zhang_profile_panel').forEach(function (zhangPanel) {
      zhangPanel.classList.toggle('zhang_active', zhangPanel.getAttribute('data-panel') === zhangTab);
    });
    history.replaceState(null, '', 'profile.html?tab=' + zhangTab);
  }

  zhangMenu.addEventListener('click', function (zhangEvent) {
    var zhangButton = zhangEvent.target.closest('button[data-tab]');
    if (zhangButton) {
      zhangSwitchTab(zhangButton.getAttribute('data-tab'));
    }
  });

  document.getElementById('zhang_profile_logout').addEventListener('click', function () {
    zhangClearAuth();
    zhangToast('已退出登录', 'success');
    setTimeout(function () {
      window.location.href = 'index.html';
    }, 500);
  });

  function zhangStatusBadge(zhangStatus) {
    var zhangClass = zhangStatus === '已支付' ? 'zhang_paid' : (zhangStatus === '已取消' ? 'zhang_cancel' : 'zhang_wait');
    return '<span class="zhang_status_badge ' + zhangClass + '">' + zhangEscapeHtml(zhangStatus) + '</span>';
  }

  async function zhangLoadMe() {
    var zhangResult = await zhangFetch('/api/user/me');
    if (zhangResult.code !== 0) {
      return;
    }
    var zhangUser = zhangResult.data.user;
    zhangSetUser(zhangUser);
    document.getElementById('zhang_profile_avatar').textContent =
      (zhangUser.nickname || zhangUser.username || 'U').slice(0, 1).toUpperCase();
    document.getElementById('zhang_profile_name').textContent = zhangUser.nickname || zhangUser.username;
    document.getElementById('zhang_profile_username').textContent = '@' + zhangUser.username;

    var zhangRoleText = zhangUser.role === 'admin' ? '管理员' : '普通用户';
    document.getElementById('zhang_profile_info').innerHTML =
      '<div class="zhang_info_row"><span>用户名</span><span>' + zhangEscapeHtml(zhangUser.username) + '</span></div>' +
      '<div class="zhang_info_row"><span>昵称</span><span>' + zhangEscapeHtml(zhangUser.nickname) + '</span></div>' +
      '<div class="zhang_info_row"><span>账号角色</span><span>' + zhangRoleText + '</span></div>' +
      '<div class="zhang_info_row"><span>邮箱</span><span>' + zhangEscapeHtml(zhangUser.email || '未填写') + '</span></div>' +
      '<div class="zhang_info_row"><span>手机号</span><span>' + zhangEscapeHtml(zhangUser.phone || '未填写') + '</span></div>' +
      '<div class="zhang_info_row"><span>注册时间</span><span>' + zhangEscapeHtml(zhangUser.createdAt || '-') + '</span></div>' +
      '<div class="zhang_info_row"><span>最近登录</span><span>' + zhangEscapeHtml(zhangUser.lastLogin || '-') + '</span></div>' +
      (zhangUser.role === 'admin'
        ? '<div class="zhang_info_row"><span>后台入口</span><span><a class="zhang_text_btn" href="admin/dashboard.html">进入后台管理</a></span></div>'
        : '');
  }

  async function zhangLoadFavorites() {
    zhangFavoriteList.innerHTML = '<div class="zhang_loading"><span class="zhang_spinner"></span>正在加载…</div>';
    var zhangResult = await zhangFetch('/api/favorite/my');
    if (zhangResult.code !== 0) {
      zhangFavoriteList.innerHTML = '<div class="zhang_empty"><p>' + zhangEscapeHtml(zhangResult.msg) + '</p></div>';
      return;
    }
    var zhangList = zhangResult.data.list;
    if (!zhangList.length) {
      zhangFavoriteList.innerHTML = '<div class="zhang_empty">' +
        '<img class="zhang_empty_img" src="/images/zhang_empty.jpeg" alt="暂无收藏">' +
        '<p>还没有收藏演出，去<a class="zhang_text_btn" href="list.html">逛逛演出</a>吧</p></div>';
      return;
    }
    zhangFavoriteList.innerHTML = zhangList.map(function (zhangShow) {
      return '<div class="zhang_mini_item">' +
        '<a class="zhang_mini_cover" href="detail.html?id=' + zhangShow.id + '">' +
          '<img src="' + zhangEscapeHtml(zhangShow.cover) + '" alt="' + zhangEscapeHtml(zhangShow.title) + '">' +
        '</a>' +
        '<div class="zhang_mini_body">' +
          '<h4><a href="detail.html?id=' + zhangShow.id + '">' + zhangEscapeHtml(zhangShow.title) + '</a></h4>' +
          '<p>' + zhangEscapeHtml(zhangShow.city) + ' · ' + zhangEscapeHtml(zhangShow.venue) + '</p>' +
          '<p>' + zhangFormatTime(zhangShow.showTime, true) + ' · 收藏于 ' + zhangEscapeHtml(zhangShow.favoriteAt) + '</p>' +
          '<div class="zhang_mini_actions">' +
            '<span class="zhang_price"><em>¥</em>' + zhangFormatPrice(zhangShow.minPrice) + '<small>起</small></span>' +
            '<button type="button" class="zhang_text_btn zhang_muted" data-remove-fav="' + zhangShow.id + '">取消收藏</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    }).join('');

    zhangFavoriteList.querySelectorAll('[data-remove-fav]').forEach(function (zhangButton) {
      zhangButton.addEventListener('click', async function () {
        var zhangShowId = Number(zhangButton.getAttribute('data-remove-fav'));
        var zhangResponse = await zhangFetch('/api/favorite', {
          method: 'DELETE',
          body: { showId: zhangShowId }
        });
        zhangToast(zhangResponse.msg, zhangResponse.code === 0 ? 'success' : 'error');
        if (zhangResponse.code === 0) {
          zhangLoadFavorites();
        }
      });
    });
  }

  async function zhangLoadOrders() {
    zhangOrderList.innerHTML = '<div class="zhang_loading"><span class="zhang_spinner"></span>正在加载…</div>';
    var zhangResult = await zhangFetch('/api/order/my');
    if (zhangResult.code !== 0) {
      zhangOrderList.innerHTML = '<div class="zhang_empty"><p>' + zhangEscapeHtml(zhangResult.msg) + '</p></div>';
      return;
    }
    var zhangList = zhangResult.data.list;
    if (!zhangList.length) {
      zhangOrderList.innerHTML = '<div class="zhang_empty">' +
        '<img class="zhang_empty_img" src="/images/zhang_empty.jpeg" alt="暂无订单">' +
        '<p>还没有订单，去<a class="zhang_text_btn" href="list.html">选一场演出</a>吧</p></div>';
      return;
    }
    zhangOrderList.innerHTML = zhangList.map(function (zhangOrder) {
      return '<div class="zhang_mini_item">' +
        '<a class="zhang_mini_cover" href="detail.html?id=' + zhangOrder.showId + '">' +
          '<img src="' + zhangEscapeHtml(zhangOrder.cover || 'images/zhang_cover_music_1.jpeg') + '" alt="演出封面">' +
        '</a>' +
        '<div class="zhang_mini_body">' +
          '<h4><a href="detail.html?id=' + zhangOrder.showId + '">' + zhangEscapeHtml(zhangOrder.title || '演出已下架') + '</a></h4>' +
          '<p>订单号：' + zhangEscapeHtml(zhangOrder.orderNo) + ' · ' + zhangStatusBadge(zhangOrder.status) + '</p>' +
          '<p>场次：' + zhangEscapeHtml(zhangOrder.sessionTime || '-') + ' · 座位：' + zhangEscapeHtml(zhangOrder.seats) + '</p>' +
          '<p>' + zhangEscapeHtml(zhangOrder.city || '') + ' · ' + zhangEscapeHtml(zhangOrder.venue || '') +
            ' · 下单于 ' + zhangEscapeHtml(zhangOrder.createdAt) + '</p>' +
          '<div class="zhang_mini_actions">' +
            '<span class="zhang_price"><em>¥</em>' + zhangFormatPrice(zhangOrder.totalAmount) + '</span>' +
            '<span class="zhang_card_meta">共 ' + zhangOrder.quantity + ' 张</span>' +
            (zhangOrder.status === '待支付'
              ? '<button type="button" class="zhang_text_btn zhang_muted" data-cancel-order="' + zhangOrder.id + '">取消订单</button>'
              : '') +
          '</div>' +
        '</div>' +
      '</div>';
    }).join('');

    zhangOrderList.querySelectorAll('[data-cancel-order]').forEach(function (zhangButton) {
      zhangButton.addEventListener('click', async function () {
        var zhangOrderId = Number(zhangButton.getAttribute('data-cancel-order'));
        var zhangResponse = await zhangFetch('/api/order/' + zhangOrderId + '/cancel', { method: 'PUT' });
        zhangToast(zhangResponse.msg, zhangResponse.code === 0 ? 'success' : 'error');
        if (zhangResponse.code === 0) {
          zhangLoadOrders();
        }
      });
    });
  }

  var zhangInitialTab = zhangGetQuery('tab');
  if (['info', 'favorites', 'orders'].indexOf(zhangInitialTab) >= 0) {
    zhangSwitchTab(zhangInitialTab);
  }

  zhangLoadMe();
  zhangLoadFavorites();
  zhangLoadOrders();
})();
