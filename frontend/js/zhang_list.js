// 姓名：张钧乔| 学号：24002100213 | 时间：2026-12-07 | 大模型：DeepSeek-V4.1-Flash

/**
 * 列表页脚本：城市/品类筛选、排序、分页、URL 同步
 */
(function () {
  'use strict';

  var zhangState = {
    page: 1,
    size: 5,
    city: zhangGetQuery('city'),
    category: zhangGetQuery('category'),
    venue: zhangGetQuery('venue'),
    sort: zhangGetQuery('sort') || 'hot',
    kw: zhangGetQuery('kw')
  };

  var zhangCityBox = document.getElementById('zhang_city_options');
  var zhangCategoryBox = document.getElementById('zhang_category_options');
  var zhangVenueBox = document.getElementById('zhang_venue_options');
  var zhangGrid = document.getElementById('zhang_list_grid');
  var zhangPager = document.getElementById('zhang_list_pagination');
  var zhangResultText = document.getElementById('zhang_list_result');
  var zhangSortTabs = document.getElementById('zhang_sort_tabs');

  function zhangRenderOptions(zhangBox, zhangLabel, zhangItems, zhangActive, zhangOnPick) {
    var zhangHtml = '<button class="zhang_filter_opt ' + (zhangActive === '' ? 'zhang_active' : '') +
      '" data-value="">全部</button>';
    zhangItems.forEach(function (zhangItem) {
      zhangHtml += '<button class="zhang_filter_opt ' + (zhangActive === zhangItem.name ? 'zhang_active' : '') +
        '" data-value="' + zhangEscapeHtml(zhangItem.name) + '">' +
        zhangEscapeHtml(zhangItem.name) + ' <small>' + zhangItem.count + '</small></button>';
    });
    zhangBox.innerHTML = zhangHtml;
    zhangBox.querySelectorAll('.zhang_filter_opt').forEach(function (zhangButton) {
      zhangButton.addEventListener('click', function () {
        zhangOnPick(zhangButton.getAttribute('data-value'));
      });
    });
  }

  function zhangRenderVenues(zhangItems) {
    var zhangHtml = '<option value="">全部场馆</option>';
    zhangItems.forEach(function (zhangItem) {
      zhangHtml += '<option value="' + zhangEscapeHtml(zhangItem.name) + '">' +
        zhangEscapeHtml(zhangItem.name) + '（' + zhangItem.count + '）</option>';
    });
    zhangVenueBox.innerHTML = zhangHtml;
    zhangVenueBox.value = zhangState.venue || '';
    zhangVenueBox.addEventListener('change', function () {
      zhangState.venue = zhangVenueBox.value;
      zhangState.page = 1;
      zhangSyncUrl();
      zhangLoadList();
    });
  }

  async function zhangLoadFilters() {
    var zhangResult = await zhangFetch('/api/show/categories');
    if (zhangResult.code !== 0) {
      zhangToast(zhangResult.msg, 'error');
      return;
    }
    zhangRenderOptions(zhangCityBox, '城市', zhangResult.data.cities, zhangState.city, function (zhangValue) {
      zhangState.city = zhangValue;
      zhangState.page = 1;
      zhangSyncUrl();
      zhangLoadFiltersActive();
      zhangLoadList();
    });
    zhangRenderOptions(zhangCategoryBox, '品类', zhangResult.data.categories, zhangState.category, function (zhangValue) {
      zhangState.category = zhangValue;
      zhangState.page = 1;
      zhangSyncUrl();
      zhangLoadFiltersActive();
      zhangLoadList();
    });
    zhangRenderVenues(zhangResult.data.venues || []);
  }

  function zhangLoadFiltersActive() {
    zhangCityBox.querySelectorAll('.zhang_filter_opt').forEach(function (zhangButton) {
      zhangButton.classList.toggle('zhang_active', zhangButton.getAttribute('data-value') === zhangState.city);
    });
    zhangCategoryBox.querySelectorAll('.zhang_filter_opt').forEach(function (zhangButton) {
      zhangButton.classList.toggle('zhang_active', zhangButton.getAttribute('data-value') === zhangState.category);
    });
  }

  function zhangSyncUrl() {
    var zhangParams = new URLSearchParams();
    if (zhangState.city) {
      zhangParams.set('city', zhangState.city);
    }
    if (zhangState.category) {
      zhangParams.set('category', zhangState.category);
    }
    if (zhangState.venue) {
      zhangParams.set('venue', zhangState.venue);
    }
    if (zhangState.sort && zhangState.sort !== 'hot') {
      zhangParams.set('sort', zhangState.sort);
    }
    if (zhangState.kw) {
      zhangParams.set('kw', zhangState.kw);
    }
    var zhangQuery = zhangParams.toString();
    history.replaceState(null, '', 'list.html' + (zhangQuery ? '?' + zhangQuery : ''));
  }

  async function zhangLoadList() {
    zhangGrid.innerHTML = new Array(5).fill('<div class="zhang_skeleton zhang_skeleton_card"></div>').join('');
    zhangResultText.textContent = '正在加载演出…';

    var zhangParams = new URLSearchParams({
      page: zhangState.page,
      size: zhangState.size,
      sort: zhangState.sort
    });
    if (zhangState.city) {
      zhangParams.set('city', zhangState.city);
    }
    if (zhangState.category) {
      zhangParams.set('category', zhangState.category);
    }
    if (zhangState.venue) {
      zhangParams.set('venue', zhangState.venue);
    }
    if (zhangState.kw) {
      zhangParams.set('kw', zhangState.kw);
    }

    var zhangResult = await zhangFetch('/api/show/list?' + zhangParams.toString());
    if (zhangResult.code !== 0) {
      zhangGrid.innerHTML = '';
      zhangResultText.textContent = zhangResult.msg;
      zhangToast(zhangResult.msg, 'error');
      return;
    }

    zhangRenderShowGrid(zhangGrid, zhangResult.data.list);
    zhangResultText.innerHTML = '共找到 <strong>' + zhangResult.data.total + '</strong> 场演出' +
      (zhangState.city ? ' · ' + zhangEscapeHtml(zhangState.city) : '') +
      (zhangState.category ? ' · ' + zhangEscapeHtml(zhangState.category) : '');

    zhangRenderPagination(zhangPager, {
      page: zhangState.page,
      size: zhangState.size,
      total: zhangResult.data.total,
      onChange: function (zhangTarget) {
        zhangState.page = zhangTarget;
        zhangLoadList();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }

  zhangSortTabs.addEventListener('click', function (zhangEvent) {
    var zhangButton = zhangEvent.target.closest('.zhang_sort_tab');
    if (!zhangButton) {
      return;
    }
    zhangSortTabs.querySelectorAll('.zhang_sort_tab').forEach(function (zhangTab) {
      zhangTab.classList.toggle('zhang_active', zhangTab === zhangButton);
    });
    zhangState.sort = zhangButton.getAttribute('data-sort');
    zhangState.page = 1;
    zhangSyncUrl();
    zhangLoadList();
  });

  // 初始化排序按钮的激活状态
  zhangSortTabs.querySelectorAll('.zhang_sort_tab').forEach(function (zhangTab) {
    zhangTab.classList.toggle('zhang_active', zhangTab.getAttribute('data-sort') === zhangState.sort);
  });

  zhangLoadFilters();
  zhangLoadList();
})();
