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

  /* ================= 分类演出区块（每个品类：大卡 + 小卡） ================= */
  var zhangCategorySections = document.getElementById('zhang_category_sections');
  var zhangFallbackCategories = ['演唱会', '话剧', '音乐剧', '儿童剧', '音乐会', '展览'];

  function zhangFeatureCardHtml(zhangShow) {
    return '<a class="zhang_feature_card" href="detail.html?id=' + encodeURIComponent(zhangShow.id) + '">' +
      '<img src="' + zhangEscapeHtml(zhangShow.cover) + '" alt="' + zhangEscapeHtml(zhangShow.title) + '" loading="lazy">' +
      '<div class="zhang_feature_mask"></div>' +
      '<div class="zhang_feature_info">' +
        '<h3 class="zhang_feature_title">' + zhangEscapeHtml(zhangShow.title) + '</h3>' +
        '<div class="zhang_feature_meta">' +
          '<span>' + zhangEscapeHtml(zhangFormatTime(zhangShow.showTime, true)) + '</span>' +
          '<span>' + zhangEscapeHtml(zhangShow.city) + ' · ' + zhangEscapeHtml(zhangShow.venue) + '</span>' +
        '</div>' +
        '<span class="zhang_feature_price">¥' + zhangEscapeHtml(zhangFormatPrice(zhangShow.minPrice)) + ' 起</span>' +
      '</div>' +
    '</a>';
  }

  function zhangMiniCardHtml(zhangShow) {
    return '<a class="zhang_mini_card" href="detail.html?id=' + encodeURIComponent(zhangShow.id) + '">' +
      '<img class="zhang_home_mini_cover" src="' + zhangEscapeHtml(zhangShow.cover) + '" alt="' +
        zhangEscapeHtml(zhangShow.title) + '" loading="lazy">' +
      '<div class="zhang_mini_info">' +
        '<h4 class="zhang_mini_title">' + zhangEscapeHtml(zhangShow.title) + '</h4>' +
        '<p class="zhang_mini_meta">' + zhangEscapeHtml(zhangShow.city) + ' · ' + zhangEscapeHtml(zhangShow.venue) + '</p>' +
        '<p class="zhang_mini_meta">' + zhangEscapeHtml(zhangFormatTime(zhangShow.showTime, true)) + '</p>' +
        '<span class="zhang_mini_price">¥' + zhangEscapeHtml(zhangFormatPrice(zhangShow.minPrice)) + ' 起</span>' +
      '</div>' +
    '</a>';
  }

  function zhangHomeCatHtml(zhangName, zhangList) {
    if (!zhangList.length) {
      return '';
    }
    return '<section class="zhang_home_cat">' +
      '<div class="zhang_home_cat_head">' +
        '<h2 class="zhang_home_cat_title">' + zhangEscapeHtml(zhangName) + '</h2>' +
        '<a class="zhang_section_more" href="list.html?category=' + encodeURIComponent(zhangName) + '">查看全部' +
          '<i class="zhang_icon zhang_iconfont zhang_zi_fanhuidingbu zhang_icon_rot90"></i></a>' +
      '</div>' +
      '<div class="zhang_home_cat_body">' +
        zhangFeatureCardHtml(zhangList[0]) +
        '<div class="zhang_mini_grid">' + zhangList.slice(1, 9).map(zhangMiniCardHtml).join('') + '</div>' +
      '</div>' +
    '</section>';
  }

  async function zhangLoadCategorySections() {
    var zhangResult = await zhangFetch('/api/show/categories');
    var zhangNames = zhangFallbackCategories;
    if (zhangResult.code === 0 && zhangResult.data && zhangResult.data.categories &&
        zhangResult.data.categories.length) {
      zhangNames = zhangResult.data.categories.map(function (zhangItem) {
        return zhangItem.name;
      });
    }
    try {
      var zhangGroups = await Promise.all(zhangNames.map(async function (zhangName) {
        var zhangRes = await zhangFetch('/api/show/list?page=1&size=9&sort=hot&category=' +
          encodeURIComponent(zhangName));
        return {
          name: zhangName,
          list: zhangRes.code === 0 ? zhangRes.data.list : []
        };
      }));
      var zhangHtml = zhangGroups.map(function (zhangGroup) {
        return zhangHomeCatHtml(zhangGroup.name, zhangGroup.list);
      }).join('');
      zhangCategorySections.innerHTML = zhangHtml ||
        '<div class="zhang_empty"><p>暂无分类演出</p></div>';
    } catch (zhangError) {
      console.error('加载分类演出失败：', zhangError);
      zhangCategorySections.innerHTML = '<div class="zhang_empty"><p>分类演出加载失败，请稍后重试</p></div>';
    }
  }

  zhangLoadHot();
  zhangLoadCategorySections();
})();
