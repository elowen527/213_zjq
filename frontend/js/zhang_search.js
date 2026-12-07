// 姓名：张钧乔| 学号：24002100213 | 时间：2026-12-07 | 大模型：DeepSeek-V4.1-Flash

/**
 * 搜索页脚本：搜索联想、localStorage 历史记录、结果分页
 */
(function () {
  'use strict';

  var zhangHistoryKey = 'zhang_search_history';
  var zhangInput = document.getElementById('zhang_search_input');
  var zhangSuggestBox = document.getElementById('zhang_suggest');
  var zhangGrid = document.getElementById('zhang_search_grid');
  var zhangPager = document.getElementById('zhang_search_pager');
  var zhangResultText = document.getElementById('zhang_search_result');
  var zhangHistoryBox = document.getElementById('zhang_history');
  var zhangHistoryHead = document.getElementById('zhang_history_head');

  var zhangState = { kw: zhangGetQuery('kw'), page: 1, size: 8 };

  function zhangGetHistory() {
    try {
      return JSON.parse(localStorage.getItem(zhangHistoryKey) || '[]');
    } catch (zhangError) {
      return [];
    }
  }

  function zhangSaveHistory(zhangKeyword) {
    if (!zhangKeyword) {
      return;
    }
    var zhangList = zhangGetHistory().filter(function (zhangItem) {
      return zhangItem !== zhangKeyword;
    });
    zhangList.unshift(zhangKeyword);
    localStorage.setItem(zhangHistoryKey, JSON.stringify(zhangList.slice(0, 8)));
    zhangRenderHistory();
  }

  function zhangRenderHistory() {
    var zhangList = zhangGetHistory();
    zhangHistoryHead.classList.toggle('zhang_hidden', !zhangList.length);
    zhangHistoryBox.innerHTML = zhangList.map(function (zhangItem) {
      return '<button type="button" data-kw="' + zhangEscapeHtml(zhangItem) + '">' + zhangEscapeHtml(zhangItem) + '</button>';
    }).join('');
    zhangHistoryBox.querySelectorAll('button').forEach(function (zhangButton) {
      zhangButton.addEventListener('click', function () {
        zhangDoSearch(zhangButton.getAttribute('data-kw'));
      });
    });
  }

  document.getElementById('zhang_history_clear').addEventListener('click', function () {
    localStorage.removeItem(zhangHistoryKey);
    zhangRenderHistory();
  });

  function zhangHideSuggest() {
    zhangSuggestBox.classList.remove('zhang_show');
  }

  async function zhangLoadSuggest(zhangKeyword) {
    if (!zhangKeyword) {
      zhangHideSuggest();
      return;
    }
    var zhangResponse = await zhangFetch('/api/show/search?kw=' + encodeURIComponent(zhangKeyword) + '&page=1&size=6');
    if (zhangResponse.code !== 0 || !zhangResponse.data.list.length) {
      zhangHideSuggest();
      return;
    }
    zhangSuggestBox.innerHTML = zhangResponse.data.list.map(function (zhangShow) {
      return '<div class="zhang_suggest_item" data-kw="' + zhangEscapeHtml(zhangShow.title) + '">' +
        zhangIcon('search') +
        '<span>' + zhangEscapeHtml(zhangShow.title) + '</span>' +
        '<small>' + zhangEscapeHtml(zhangShow.category) + ' · ' + zhangEscapeHtml(zhangShow.city) + '</small>' +
      '</div>';
    }).join('');
    zhangSuggestBox.classList.add('zhang_show');
    zhangSuggestBox.querySelectorAll('.zhang_suggest_item').forEach(function (zhangItem) {
      zhangItem.addEventListener('click', function () {
        zhangDoSearch(zhangItem.getAttribute('data-kw'));
      });
    });
  }

  var zhangSuggestDebounce = zhangDebounce(function () {
    zhangLoadSuggest(zhangInput.value.trim());
  }, 280);

  zhangInput.addEventListener('input', zhangSuggestDebounce);
  zhangInput.addEventListener('focus', function () {
    if (zhangInput.value.trim()) {
      zhangLoadSuggest(zhangInput.value.trim());
    }
  });
  document.addEventListener('click', function (zhangEvent) {
    if (!zhangEvent.target.closest('.zhang_search_wrap')) {
      zhangHideSuggest();
    }
  });

  document.getElementById('zhang_search_form').addEventListener('submit', function (zhangEvent) {
    zhangEvent.preventDefault();
    zhangDoSearch(zhangInput.value.trim());
  });

  function zhangDoSearch(zhangKeyword) {
    zhangState.kw = String(zhangKeyword || '').trim();
    zhangState.page = 1;
    zhangInput.value = zhangState.kw;
    zhangHideSuggest();
    history.replaceState(null, '', 'search.html' + (zhangState.kw ? '?kw=' + encodeURIComponent(zhangState.kw) : ''));
    if (zhangState.kw) {
      zhangSaveHistory(zhangState.kw);
    }
    zhangLoadResults();
  }

  async function zhangLoadResults() {
    zhangGrid.innerHTML = new Array(4).fill('<div class="zhang_skeleton zhang_skeleton_card"></div>').join('');
    zhangResultText.textContent = '正在搜索…';

    var zhangUrl;
    if (zhangState.kw) {
      zhangUrl = '/api/show/search?kw=' + encodeURIComponent(zhangState.kw) +
        '&page=' + zhangState.page + '&size=' + zhangState.size;
    } else {
      zhangUrl = '/api/show/list?page=' + zhangState.page + '&size=' + zhangState.size + '&sort=hot';
    }

    var zhangResponse = await zhangFetch(zhangUrl);
    if (zhangResponse.code !== 0) {
      zhangGrid.innerHTML = '';
      zhangResultText.textContent = zhangResponse.msg;
      zhangToast(zhangResponse.msg, 'error');
      return;
    }

    zhangRenderShowGrid(zhangGrid, zhangResponse.data.list);
    zhangResultText.innerHTML = zhangState.kw
      ? '关键词「<strong>' + zhangEscapeHtml(zhangState.kw) + '</strong>」共找到 <strong>' + zhangResponse.data.total + '</strong> 场演出'
      : '热门推荐 · 共 <strong>' + zhangResponse.data.total + '</strong> 场演出';

    zhangRenderPagination(zhangPager, {
      page: zhangState.page,
      size: zhangState.size,
      total: zhangResponse.data.total,
      onChange: function (zhangTarget) {
        zhangState.page = zhangTarget;
        zhangLoadResults();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }

  zhangInput.value = zhangState.kw;
  zhangRenderHistory();
  zhangLoadResults();
})();
