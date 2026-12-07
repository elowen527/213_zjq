// 姓名：张钧乔| 学号：24002100213 | 时间：2026-12-07 | 大模型：DeepSeek-V4.1-Flash

/**
 * 首页脚本：轮播（transition + 自动播放）、品类 Tab、热门演出、分类精选
 */
(function () {
  'use strict';

  /* ================= 轮播 ================= */
  var zhangSlides = Array.prototype.slice.call(document.querySelectorAll('.zhang_slide'));
  var zhangDotsBox = document.getElementById('zhang_hero_dots');
  var zhangCurrent = 0;
  var zhangTimer = null;

  function zhangGoSlide(zhangIndex) {
    if (!zhangSlides.length) {
      return;
    }
    zhangCurrent = (zhangIndex + zhangSlides.length) % zhangSlides.length;
    zhangSlides.forEach(function (zhangSlide, zhangI) {
      zhangSlide.classList.toggle('zhang_active', zhangI === zhangCurrent);
    });
    Array.prototype.forEach.call(zhangDotsBox.children, function (zhangDot, zhangI) {
      zhangDot.classList.toggle('zhang_active', zhangI === zhangCurrent);
    });
  }

  function zhangStartAutoPlay() {
    clearInterval(zhangTimer);
    zhangTimer = setInterval(function () {
      zhangGoSlide(zhangCurrent + 1);
    }, 5000);
  }

  if (zhangSlides.length && zhangDotsBox) {
    zhangSlides.forEach(function (zhangSlide, zhangI) {
      var zhangDot = document.createElement('button');
      zhangDot.className = 'zhang_hero_dot' + (zhangI === 0 ? ' zhang_active' : '');
      zhangDot.setAttribute('aria-label', '第 ' + (zhangI + 1) + ' 张');
      zhangDot.addEventListener('click', function () {
        zhangGoSlide(zhangI);
        zhangStartAutoPlay();
      });
      zhangDotsBox.appendChild(zhangDot);
    });

    document.getElementById('zhang_hero_prev').addEventListener('click', function () {
      zhangGoSlide(zhangCurrent - 1);
      zhangStartAutoPlay();
    });
    document.getElementById('zhang_hero_next').addEventListener('click', function () {
      zhangGoSlide(zhangCurrent + 1);
      zhangStartAutoPlay();
    });

    var zhangHero = document.getElementById('zhang_hero');
    zhangHero.addEventListener('mouseenter', function () {
      clearInterval(zhangTimer);
    });
    zhangHero.addEventListener('mouseleave', zhangStartAutoPlay);
    zhangStartAutoPlay();
  }

  /* ================= 热门演出 ================= */
  var zhangHotGrid = document.getElementById('zhang_hot_grid');
  var zhangCategoryGrid = document.getElementById('zhang_category_grid');

  async function zhangLoadHot() {
    zhangHotGrid.innerHTML = new Array(4).fill('<div class="zhang_skeleton zhang_skeleton_card"></div>').join('');
    var zhangResult = await zhangFetch('/api/show/list?page=1&size=8&sort=hot');
    if (zhangResult.code === 0) {
      zhangRenderShowGrid(zhangHotGrid, zhangResult.data.list);
    } else {
      zhangHotGrid.innerHTML = '<div class="zhang_empty zhang_empty_grid"><p>' +
        zhangEscapeHtml(zhangResult.msg) + '</p></div>';
    }
  }

  /* ================= 分类 Tab ================= */
  async function zhangLoadCategory(zhangCategory) {
    zhangCategoryGrid.innerHTML = new Array(4).fill('<div class="zhang_skeleton zhang_skeleton_card"></div>').join('');
    var zhangUrl = '/api/show/list?page=1&size=4&sort=hot' +
      (zhangCategory ? '&category=' + encodeURIComponent(zhangCategory) : '');
    var zhangResult = await zhangFetch(zhangUrl);
    if (zhangResult.code === 0) {
      zhangRenderShowGrid(zhangCategoryGrid, zhangResult.data.list);
    } else {
      zhangCategoryGrid.innerHTML = '<div class="zhang_empty zhang_empty_grid"><p>' +
        zhangEscapeHtml(zhangResult.msg) + '</p></div>';
    }
  }

  document.getElementById('zhang_home_tabs').addEventListener('click', function (zhangEvent) {
    var zhangButton = zhangEvent.target.closest('.zhang_sort_tab');
    if (!zhangButton) {
      return;
    }
    Array.prototype.forEach.call(this.querySelectorAll('.zhang_sort_tab'), function (zhangTab) {
      zhangTab.classList.toggle('zhang_active', zhangTab === zhangButton);
    });
    zhangLoadCategory(zhangButton.getAttribute('data-category') || '');
  });

  zhangLoadHot();
  zhangLoadCategory('');
})();
