// 姓名：张钧乔| 学号：24002100213 | 时间：2026-12-07 | 大模型：DeepSeek-V4.1-Flash

/**
 * 全站公共脚本：请求封装、登录态、页头页脚、Toast、分页、格式化、演出卡片
 * 所有页面（含后台）均引入本文件
 */
(function (zhangWindow) {
  'use strict';

  var zhangTokenKey = 'zhang_token';
  var zhangUserKey = 'zhang_user';

  /* ================= 基础工具 ================= */

  function zhangGetToken() {
    return zhangWindow.localStorage.getItem(zhangTokenKey) || '';
  }

  function zhangSetToken(zhangToken) {
    zhangWindow.localStorage.setItem(zhangTokenKey, zhangToken);
  }

  function zhangGetUser() {
    try {
      return JSON.parse(zhangWindow.localStorage.getItem(zhangUserKey) || 'null');
    } catch (zhangError) {
      return null;
    }
  }

  function zhangSetUser(zhangUser) {
    zhangWindow.localStorage.setItem(zhangUserKey, JSON.stringify(zhangUser || null));
  }

  function zhangClearAuth() {
    zhangWindow.localStorage.removeItem(zhangTokenKey);
    zhangWindow.localStorage.removeItem(zhangUserKey);
  }

  /* 记住密码：仅用于课程演示，密码经 Base64 混淆后存 localStorage，并非安全加密 */
  function zhangSaveRemember(zhangKey, zhangUsername, zhangPassword) {
    var zhangData = {
      u: String(zhangUsername || ''),
      p: zhangWindow.btoa(encodeURIComponent(String(zhangPassword || '')))
    };
    zhangWindow.localStorage.setItem(zhangKey, JSON.stringify(zhangData));
  }

  function zhangGetRemember(zhangKey) {
    try {
      var zhangData = JSON.parse(zhangWindow.localStorage.getItem(zhangKey) || 'null');
      if (!zhangData || !zhangData.u) return null;
      return {
        username: zhangData.u,
        password: decodeURIComponent(zhangWindow.atob(zhangData.p || ''))
      };
    } catch (zhangError) {
      return null;
    }
  }

  function zhangClearRemember(zhangKey) {
    zhangWindow.localStorage.removeItem(zhangKey);
  }

  function zhangIsAdminPage() {
    return zhangWindow.location.pathname.indexOf('/admin/') >= 0;
  }

  function zhangRedirectLogin() {
    var zhangCurrent = zhangWindow.location.pathname.split('/').pop() + zhangWindow.location.search;
    if (zhangIsAdminPage()) {
      zhangWindow.location.href = 'login.html?redirect=' + encodeURIComponent(zhangCurrent);
    } else {
      zhangWindow.location.href = 'login.html?redirect=' + encodeURIComponent(zhangCurrent);
    }
  }

  /**
   * 统一请求封装：自动携带 token；code=401 时清除登录态并跳转登录页
   * @param {string} zhangUrl 接口地址（以 /api 开头）
   * @param {object} [zhangOptions] fetch 配置
   * @returns {Promise<object>} 后端统一响应 { code, msg, data }
   */
  async function zhangFetch(zhangUrl, zhangOptions) {
    var zhangOpts = zhangOptions || {};
    zhangOpts.headers = zhangOpts.headers || {};
    var zhangToken = zhangGetToken();
    if (zhangToken) {
      zhangOpts.headers['Authorization'] = 'Bearer ' + zhangToken;
    }
    if (zhangOpts.body && typeof zhangOpts.body !== 'string') {
      zhangOpts.headers['Content-Type'] = 'application/json';
      zhangOpts.body = JSON.stringify(zhangOpts.body);
    }

    var zhangResponse;
    try {
      zhangResponse = await fetch(zhangUrl, zhangOpts);
    } catch (zhangError) {
      console.error('网络请求失败：', zhangUrl, zhangError);
      return { code: -1, msg: '网络异常，请检查后端服务是否启动', data: null };
    }

    var zhangResult;
    try {
      zhangResult = await zhangResponse.json();
    } catch (zhangError) {
      console.error('响应解析失败：', zhangUrl, zhangError);
      return { code: -1, msg: '响应格式异常', data: null };
    }

    console.log('[接口]', zhangOpts.method || 'GET', zhangUrl, zhangResult);

    if (zhangResult.code === 401) {
      zhangClearAuth();
      zhangToast('登录已过期，请重新登录', 'error');
      setTimeout(zhangRedirectLogin, 600);
    }
    return zhangResult;
  }

  /* ================= 格式化 ================= */

  function zhangEscapeHtml(zhangText) {
    return String(zhangText == null ? '' : zhangText)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function zhangFormatPrice(zhangPrice) {
    var zhangNum = Number(zhangPrice || 0);
    return zhangNum % 1 === 0 ? String(zhangNum) : zhangNum.toFixed(2);
  }

  var zhangWeekMap = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];

  function zhangFormatTime(zhangTime, zhangWithWeek) {
    if (!zhangTime) {
      return '待定';
    }
    var zhangStr = String(zhangTime).replace('T', ' ').replace(/-/g, '/');
    var zhangDate = new Date(zhangStr);
    if (isNaN(zhangDate.getTime())) {
      return String(zhangTime);
    }
    var zhangMonth = String(zhangDate.getMonth() + 1).padStart(2, '0');
    var zhangDay = String(zhangDate.getDate()).padStart(2, '0');
    var zhangHour = String(zhangDate.getHours()).padStart(2, '0');
    var zhangMinute = String(zhangDate.getMinutes()).padStart(2, '0');
    var zhangText = zhangMonth + '-' + zhangDay;
    if (zhangWithWeek) {
      zhangText += ' ' + zhangWeekMap[zhangDate.getDay()];
    }
    return zhangText + ' ' + zhangHour + ':' + zhangMinute;
  }

  function zhangFormatDate(zhangTime) {
    var zhangDate = new Date(String(zhangTime).replace(/-/g, '/'));
    if (isNaN(zhangDate.getTime())) {
      return String(zhangTime || '');
    }
    return zhangDate.getFullYear() + '-' +
      String(zhangDate.getMonth() + 1).padStart(2, '0') + '-' +
      String(zhangDate.getDate()).padStart(2, '0');
  }

  function zhangFormatCount(zhangCount) {
    var zhangNum = Number(zhangCount || 0);
    if (zhangNum >= 10000) {
      return (zhangNum / 10000).toFixed(1).replace('.0', '') + '万';
    }
    return String(zhangNum);
  }

  var zhangIconMap = {
    search: 'sousuo',
    user: 'touxiang',
    users: 'touxiang',
    heart: 'yidongduan_yishoucang',
    ticket: 'dianzipiao',
    location: 'dingwei',
    arrow: 'fanhuidingbu',
    left: 'fanhuidingbu',
    right: 'fanhuidingbu',
    close: 'guanbi',
    seat: 'xuanzuo1',
    clock: 'shijian',
    calendar: 'shijian',
    music: 'yanchanghui',
    piano: 'yanchanghui',
    show: 'yanchanghui',
    theater: 'tubiao-',
    star: 'shoucang',
    child: 'touxiang',
    art: 'zhanpin111',
    order: 'dingdan',
    dashboard: 'shezhi',
    edit: 'shezhi',
    trash: 'shanchu',
    chart: 'icon_203_line',
    plus: 'guanbi',
    logout: 'fanhuidingbu'
  };

  var zhangIconModifier = {
    arrow: 'zhang_icon_rot90',
    left: 'zhang_icon_rot270',
    right: 'zhang_icon_rot90',
    plus: 'zhang_icon_rot45',
    logout: 'zhang_icon_rot270'
  };

  function zhangIcon(zhangName, zhangClass) {
    if (zhangName === 'ai') {
      return '<span class="zhang_ai_badge ' + (zhangClass || '') +
        '" aria-label="AI 助手"><i class="zhang_ai_robot" aria-hidden="true"></i></span>';
    }
    var zhangGlyph = zhangIconMap[zhangName] || 'sousuo';
    var zhangModifier = zhangIconModifier[zhangName] || '';
    return '<i class="zhang_icon zhang_iconfont zhang_zi_' + zhangGlyph + ' ' +
      zhangModifier + ' ' + (zhangClass || '') + '"></i>';
  }

  function zhangDebounce(zhangFn, zhangDelay) {
    var zhangTimer = null;
    return function () {
      var zhangArgs = arguments;
      var zhangContext = this;
      clearTimeout(zhangTimer);
      zhangTimer = setTimeout(function () {
        zhangFn.apply(zhangContext, zhangArgs);
      }, zhangDelay || 300);
    };
  }

  function zhangGetQuery(zhangName) {
    return new URLSearchParams(zhangWindow.location.search).get(zhangName) || '';
  }

  /* ================= Toast ================= */

  function zhangToast(zhangMessage, zhangType) {
    var zhangToastEl = document.getElementById('zhang_toast');
    if (!zhangToastEl) {
      zhangToastEl = document.createElement('div');
      zhangToastEl.id = 'zhang_toast';
      zhangToastEl.className = 'zhang_toast';
      document.body.appendChild(zhangToastEl);
    }
    zhangToastEl.textContent = zhangMessage;
    zhangToastEl.className = 'zhang_toast zhang_show' + (zhangType ? ' zhang_' + zhangType : '');
    clearTimeout(zhangToastEl._zhangTimer);
    zhangToastEl._zhangTimer = setTimeout(function () {
      zhangToastEl.className = 'zhang_toast';
    }, 2400);
  }

  /* ================= 页头 / 页脚 ================= */

  function zhangRenderHeader() {
    var zhangHolder = document.getElementById('zhang_header');
    if (!zhangHolder) {
      return;
    }
    var zhangUser = zhangGetUser();
    var zhangPage = document.body.getAttribute('data-page') || '';
    var zhangStoredCity = zhangWindow.localStorage.getItem('zhang_city') || '';
    var zhangCity = zhangGetQuery('city') || (zhangPage === 'list' ? '' : zhangStoredCity) || '上海';

    var zhangUserHtml = '';
    if (zhangUser) {
      var zhangChar = (zhangUser.nickname || zhangUser.username || 'U').slice(0, 1).toUpperCase();
      zhangUserHtml =
        '<a class="zhang_user_pill" href="profile.html" title="个人中心">' +
          '<span class="zhang_avatar">' + zhangEscapeHtml(zhangChar) + '</span>' +
          '<span class="zhang_user_name">' + zhangEscapeHtml(zhangUser.nickname || zhangUser.username) + '</span>' +
        '</a>' +
        '<button type="button" class="zhang_user_link" id="zhang_logout_btn">退出</button>';
    } else {
      zhangUserHtml =
        '<a class="zhang_user_link" href="login.html">登录</a>' +
        '<a class="zhang_btn zhang_btn_primary zhang_btn_sm" href="register.html">注册</a>';
    }

    zhangHolder.className = 'zhang_topbar';
    zhangHolder.innerHTML =
      '<div class="zhang_container zhang_topbar_inner">' +
        '<a class="zhang_logo" href="index.html">' +
          '<span class="zhang_logo_mark">大麦</span><span class="zhang_logo_sub">演出票务</span>' +
        '</a>' +
        '<div class="zhang_city" id="zhang_city_picker" role="button" tabindex="0" aria-haspopup="true" aria-expanded="false">' +
          zhangIcon('location') +
          '<span id="zhang_city_name">' + zhangEscapeHtml(zhangCity) + '</span>' +
          '<span class="zhang_city_caret" aria-hidden="true"></span>' +
          '<div class="zhang_city_drop" id="zhang_city_drop"></div>' +
        '</div>' +
        '<nav class="zhang_nav_links">' +
          '<a href="index.html" class="' + (zhangPage === 'index' ? 'zhang_active' : '') + '">首页</a>' +
          '<a href="list.html" class="' + (zhangPage === 'list' ? 'zhang_active' : '') + '">全部演出</a>' +
          '<a href="ai.html" class="' + (zhangPage === 'ai' ? 'zhang_active' : '') + '">AI 购票助手</a>' +
          '<a href="about.html" class="' + (zhangPage === 'about' ? 'zhang_active' : '') + '">关于我们</a>' +
        '</nav>' +
        '<form class="zhang_top_search" id="zhang_header_search">' +
          zhangIcon('search') +
          '<input type="text" name="kw" placeholder="搜索演出、艺人" autocomplete="off">' +
          '<button type="submit">搜索</button>' +
        '</form>' +
        '<div class="zhang_user_area">' + zhangUserHtml + '</div>' +
      '</div>';

    var zhangSearchForm = document.getElementById('zhang_header_search');
    zhangSearchForm.addEventListener('submit', function (zhangEvent) {
      zhangEvent.preventDefault();
      var zhangKw = zhangSearchForm.querySelector('input').value.trim();
      zhangWindow.location.href = 'search.html' + (zhangKw ? '?kw=' + encodeURIComponent(zhangKw) : '');
    });

    var zhangLogoutBtn = document.getElementById('zhang_logout_btn');
    if (zhangLogoutBtn) {
      zhangLogoutBtn.addEventListener('click', function () {
        zhangClearAuth();
        zhangToast('已退出登录', 'success');
        setTimeout(function () {
          zhangWindow.location.href = 'index.html';
        }, 500);
      });
    }

    /* ---- 城市筛选 ---- */
    var zhangCityPicker = document.getElementById('zhang_city_picker');
    var zhangCityDrop = document.getElementById('zhang_city_drop');
    var zhangCityLoaded = false;

    function zhangCloseCityDrop() {
      zhangCityDrop.classList.remove('zhang_show');
      zhangCityPicker.setAttribute('aria-expanded', 'false');
    }

    function zhangPickCity(zhangValue) {
      if (zhangValue) {
        zhangWindow.localStorage.setItem('zhang_city', zhangValue);
        zhangWindow.location.href = 'list.html?city=' + encodeURIComponent(zhangValue);
      } else {
        zhangWindow.localStorage.removeItem('zhang_city');
        zhangWindow.location.href = 'list.html';
      }
    }

    function zhangRenderCityDrop(zhangCities) {
      var zhangActive = zhangGetQuery('city') || (zhangPage === 'list' ? '' : zhangStoredCity);
      var zhangHtml = '<button type="button" class="zhang_city_drop_item' +
        (zhangActive ? '' : ' zhang_active') + '" data-city="">全部城市</button>';
      zhangCities.forEach(function (zhangItem) {
        zhangHtml += '<button type="button" class="zhang_city_drop_item' +
          (zhangActive === zhangItem.name ? ' zhang_active' : '') +
          '" data-city="' + zhangEscapeHtml(zhangItem.name) + '">' +
          zhangEscapeHtml(zhangItem.name) + '<small>' + zhangItem.count + '</small></button>';
      });
      zhangCityDrop.innerHTML = zhangHtml;
      zhangCityDrop.querySelectorAll('.zhang_city_drop_item').forEach(function (zhangButton) {
        zhangButton.addEventListener('click', function () {
          zhangPickCity(zhangButton.getAttribute('data-city'));
        });
      });
    }

    async function zhangToggleCityDrop() {
      if (zhangCityDrop.classList.contains('zhang_show')) {
        zhangCloseCityDrop();
        return;
      }
      if (!zhangCityLoaded) {
        var zhangRes = await zhangFetch('/api/show/categories');
        if (zhangRes.code !== 0) {
          zhangToast(zhangRes.msg, 'error');
          return;
        }
        zhangRenderCityDrop(zhangRes.data.cities || []);
        zhangCityLoaded = true;
      }
      zhangCityDrop.classList.add('zhang_show');
      zhangCityPicker.setAttribute('aria-expanded', 'true');
    }

    zhangCityPicker.addEventListener('click', function (zhangEvent) {
      if (zhangEvent.target.closest('.zhang_city_drop')) {
        return;
      }
      zhangToggleCityDrop();
    });
    zhangCityPicker.addEventListener('keydown', function (zhangEvent) {
      if (zhangEvent.key === 'Enter' || zhangEvent.key === ' ') {
        zhangEvent.preventDefault();
        zhangToggleCityDrop();
      }
    });
    document.addEventListener('click', function (zhangEvent) {
      if (!zhangCityPicker.contains(zhangEvent.target)) {
        zhangCloseCityDrop();
      }
    });
    document.addEventListener('keydown', function (zhangEvent) {
      if (zhangEvent.key === 'Escape') {
        zhangCloseCityDrop();
      }
    });
  }

  function zhangRenderFooter() {
    var zhangHolder = document.getElementById('zhang_footer');
    if (!zhangHolder) {
      return;
    }
    zhangHolder.className = 'zhang_footer';
    zhangHolder.innerHTML =
      '<div class="zhang_container">' +
        '<div class="zhang_footer_top">' +
          '<div class="zhang_footer_brand">' +
            '<span class="zhang_logo_mark">大麦</span>' +
            '<p>大麦网演出票务平台（课程模仿项目）。浏览演唱会、话剧、音乐剧、儿童剧、音乐会与展览，在线选座购票，并体验 AI 购票助手与相似度推荐。</p>' +
          '</div>' +
          '<div class="zhang_footer_cols">' +
            '<div class="zhang_footer_col">' +
              '<h4>探索演出</h4>' +
              '<a href="list.html?category=演唱会">演唱会</a>' +
              '<a href="list.html?category=话剧">话剧</a>' +
              '<a href="list.html?category=音乐剧">音乐剧</a>' +
              '<a href="list.html?category=展览">展览</a>' +
            '</div>' +
            '<div class="zhang_footer_col">' +
              '<h4>快捷入口</h4>' +
              '<a href="ai.html">AI 购票助手</a>' +
              '<a href="profile.html">个人中心</a>' +
              '<a href="search.html">搜索演出</a>' +
              '<a href="about.html">关于我们</a>' +
            '</div>' +
            '<div class="zhang_footer_col">' +
              '<h4>课程信息</h4>' +
              '<a href="about.html">高级网页设计 I</a>' +
              '<a href="about.html#tech">技术架构</a>' +
              '<a href="https://github.com/elowen527/213_zjq" target="_blank" rel="noopener">GitHub 仓库</a>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="zhang_footer_bottom">' +
          '<span>© 2026 大麦网模仿练习 · 张钧乔 · 24002100213</span>' +
          '<span>仅供课程学习使用 · 前端原生 HTML/CSS/JS · 本地 ECharts</span>' +
        '</div>' +
      '</div>';
  }

  /* ================= 演出卡片 ================= */

  function zhangShowCardHtml(zhangShow) {
    var zhangTime = zhangFormatTime(zhangShow.showTime || zhangShow.zhang_show_time, true);
    var zhangTags = String(zhangShow.tags || zhangShow.zhang_tags || '').split(',').filter(Boolean);
    var zhangBadge = zhangShow.category || zhangShow.zhang_category || '演出';
    return '' +
      '<a class="zhang_show_card" href="detail.html?id=' + encodeURIComponent(zhangShow.id || zhangShow.zhang_id) + '">' +
        '<div class="zhang_card_cover">' +
          '<img src="' + zhangEscapeHtml(zhangShow.cover || zhangShow.zhang_cover || '') + '" alt="' + zhangEscapeHtml(zhangShow.title || zhangShow.zhang_title) + '" loading="lazy">' +
          '<span class="zhang_card_badge">' + zhangEscapeHtml(zhangBadge) + '</span>' +
          (zhangTags.length ? '<span class="zhang_card_hot">' + zhangEscapeHtml(zhangTags[0]) + '</span>' : '') +
        '</div>' +
        '<div class="zhang_card_body">' +
          '<h3 class="zhang_card_title">' + zhangEscapeHtml(zhangShow.title || zhangShow.zhang_title) + '</h3>' +
          (zhangShow.reasons && zhangShow.reasons.length
            ? '<p class="zhang_card_reason">' + zhangEscapeHtml(zhangShow.reasons.join(' · ')) + '</p>'
            : '') +
          '<p class="zhang_card_meta">' + zhangIcon('clock') + '<span>' + zhangTime + '</span></p>' +
          '<p class="zhang_card_meta">' + zhangIcon('location') + '<span>' +
            zhangEscapeHtml(zhangShow.city || zhangShow.zhang_city) + ' · ' +
            zhangEscapeHtml(zhangShow.venue || zhangShow.zhang_venue) +
          '</span></p>' +
          '<div class="zhang_card_foot">' +
            '<span class="zhang_price"><em>¥</em>' + zhangFormatPrice(zhangShow.minPrice || zhangShow.zhang_min_price) + '<small>起</small></span>' +
            '<span class="zhang_card_sales">' + zhangFormatCount(zhangShow.viewCount || zhangShow.zhang_view_count) + '人想看</span>' +
          '</div>' +
        '</div>' +
      '</a>';
  }

  function zhangRenderShowGrid(zhangContainer, zhangList) {
    if (!zhangContainer) {
      return;
    }
    if (!zhangList || !zhangList.length) {
      zhangContainer.innerHTML =
        '<div class="zhang_empty zhang_empty_grid">' +
          '<img class="zhang_empty_img" src="/images/zhang_empty.jpeg" alt="暂无数据"><p>暂时没有符合条件的演出</p></div>';
      return;
    }
    zhangContainer.innerHTML = zhangList.map(zhangShowCardHtml).join('');
  }

  /* ================= 分页 ================= */

  function zhangRenderPagination(zhangContainer, zhangOptions) {
    if (!zhangContainer) {
      return;
    }
    var zhangPage = Number(zhangOptions.page) || 1;
    var zhangSize = Number(zhangOptions.size) || 8;
    var zhangTotal = Number(zhangOptions.total) || 0;
    var zhangPages = Math.max(Math.ceil(zhangTotal / zhangSize), 1);

    if (zhangTotal === 0) {
      zhangContainer.innerHTML = '';
      return;
    }

    var zhangHtml = '<button class="zhang_page_btn" data-page="' + (zhangPage - 1) + '" ' + (zhangPage <= 1 ? 'disabled' : '') + '>上一页</button>';
    var zhangStart = Math.max(1, zhangPage - 2);
    var zhangEnd = Math.min(zhangPages, zhangPage + 2);
    if (zhangStart > 1) {
      zhangHtml += '<button class="zhang_page_btn" data-page="1">1</button>';
      if (zhangStart > 2) {
        zhangHtml += '<span class="zhang_page_total">…</span>';
      }
    }
    for (var zhangIndex = zhangStart; zhangIndex <= zhangEnd; zhangIndex++) {
      zhangHtml += '<button class="zhang_page_btn ' + (zhangIndex === zhangPage ? 'zhang_active' : '') +
        '" data-page="' + zhangIndex + '">' + zhangIndex + '</button>';
    }
    if (zhangEnd < zhangPages) {
      if (zhangEnd < zhangPages - 1) {
        zhangHtml += '<span class="zhang_page_total">…</span>';
      }
      zhangHtml += '<button class="zhang_page_btn" data-page="' + zhangPages + '">' + zhangPages + '</button>';
    }
    zhangHtml += '<button class="zhang_page_btn" data-page="' + (zhangPage + 1) + '" ' + (zhangPage >= zhangPages ? 'disabled' : '') + '>下一页</button>';
    zhangHtml += '<span class="zhang_page_total">共 ' + zhangTotal + ' 条</span>';

    zhangContainer.innerHTML = zhangHtml;
    zhangContainer.querySelectorAll('.zhang_page_btn[data-page]').forEach(function (zhangBtn) {
      zhangBtn.addEventListener('click', function () {
        var zhangTarget = Number(zhangBtn.getAttribute('data-page'));
        if (zhangTarget >= 1 && zhangTarget <= zhangPages && zhangTarget !== zhangPage) {
          zhangOptions.onChange && zhangOptions.onChange(zhangTarget);
        }
      });
    });
  }

  /* ================= 滚动效果 ================= */

  function zhangInitScroll() {
    var zhangTopbar = document.querySelector('.zhang_topbar');
    var zhangBackTop = document.createElement('button');
    zhangBackTop.className = 'zhang_back_top';
    zhangBackTop.setAttribute('aria-label', '返回顶部');
    zhangBackTop.innerHTML = '<i class="zhang_icon zhang_iconfont zhang_zi_fanhuidingbu"></i>';
    zhangBackTop.addEventListener('click', function () {
      zhangWindow.scrollTo({ top: 0, behavior: 'smooth' });
    });
    document.body.appendChild(zhangBackTop);

    zhangWindow.addEventListener('scroll', function () {
      var zhangScrollTop = zhangWindow.scrollY || document.documentElement.scrollTop;
      if (zhangTopbar) {
        zhangTopbar.classList.toggle('zhang_scrolled', zhangScrollTop > 10);
      }
      zhangBackTop.classList.toggle('zhang_show', zhangScrollTop > 200);
    });
  }

  /* ================= 登录校验 ================= */

  function zhangRequireLogin() {
    if (!zhangGetToken()) {
      zhangToast('请先登录后再操作', 'error');
      setTimeout(zhangRedirectLogin, 500);
      return false;
    }
    return true;
  }

  /* ================= 初始化 ================= */

  function zhangInitLayout() {
    zhangRenderHeader();
    zhangRenderFooter();
    zhangInitScroll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', zhangInitLayout);
  } else {
    zhangInitLayout();
  }

  zhangWindow.zhangFetch = zhangFetch;
  zhangWindow.zhangGetToken = zhangGetToken;
  zhangWindow.zhangSetToken = zhangSetToken;
  zhangWindow.zhangGetUser = zhangGetUser;
  zhangWindow.zhangSetUser = zhangSetUser;
  zhangWindow.zhangClearAuth = zhangClearAuth;
  zhangWindow.zhangSaveRemember = zhangSaveRemember;
  zhangWindow.zhangGetRemember = zhangGetRemember;
  zhangWindow.zhangClearRemember = zhangClearRemember;
  zhangWindow.zhangRequireLogin = zhangRequireLogin;
  zhangWindow.zhangToast = zhangToast;
  zhangWindow.zhangEscapeHtml = zhangEscapeHtml;
  zhangWindow.zhangFormatPrice = zhangFormatPrice;
  zhangWindow.zhangFormatTime = zhangFormatTime;
  zhangWindow.zhangFormatDate = zhangFormatDate;
  zhangWindow.zhangFormatCount = zhangFormatCount;
  zhangWindow.zhangIcon = zhangIcon;
  zhangWindow.zhangDebounce = zhangDebounce;
  zhangWindow.zhangGetQuery = zhangGetQuery;
  zhangWindow.zhangShowCardHtml = zhangShowCardHtml;
  zhangWindow.zhangRenderShowGrid = zhangRenderShowGrid;
  zhangWindow.zhangRenderPagination = zhangRenderPagination;
})(window);
