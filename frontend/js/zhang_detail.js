// 姓名：张钧乔| 学号：24002100213 | 时间：2026-12-07 | 大模型：DeepSeek-V4.1-Flash

/**
 * 详情页脚本：URL 传参、场次选择、收藏、评论、相关推荐、Canvas 选座下单
 */
(function () {
  'use strict';

  var zhangShowId = Number(zhangGetQuery('id'));
  var zhangShow = null;
  var zhangSessions = [];
  var zhangStills = [];
  var zhangActiveSession = null;
  var zhangFavorited = false;
  var zhangSeatSelected = {};
  var zhangSeatGeometry = [];
  var zhangSeatCanvas = document.getElementById('zhang_seat_canvas');
  var zhangSeatCtx = zhangSeatCanvas.getContext('2d');

  var zhangRows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  var zhangCols = 12;

  function zhangStars(zhangRating) {
    var zhangFull = Math.max(0, Math.min(5, Number(zhangRating) || 0));
    return '<span class="zhang_stars">' + '★'.repeat(zhangFull) + '☆'.repeat(5 - zhangFull) + '</span>';
  }

  /* ================= 加载详情 ================= */
  async function zhangLoadDetail() {
    if (!zhangShowId) {
      document.getElementById('zhang_detail_title').textContent = '缺少演出 id，请从列表页进入';
      return;
    }
    var zhangResult = await zhangFetch('/api/show/detail?id=' + zhangShowId);
    if (zhangResult.code !== 0) {
      document.getElementById('zhang_detail_title').textContent = zhangResult.msg;
      zhangToast(zhangResult.msg, 'error');
      return;
    }

    zhangShow = zhangResult.data.show;
    zhangStills = zhangResult.data.stills || [];
    zhangSessions = zhangResult.data.sessions.filter(function (zhangItem) {
      return Number(zhangItem.stock) > 0 && Number(zhangItem.status) === 1;
    });
    zhangActiveSession = zhangSessions[0] || null;
    document.title = zhangShow.title + ' - 大麦网';
    zhangRenderDetail(zhangResult.data.comments);
    zhangLoadRelated();
    zhangLoadFavoriteState();
  }

  function zhangRenderDetail(zhangComments) {
    document.getElementById('zhang_crumb_title').textContent = zhangShow.title;
    document.getElementById('zhang_detail_cover').src = zhangShow.cover;
    document.getElementById('zhang_detail_cover').alt = zhangShow.title;
    document.getElementById('zhang_detail_title').textContent = zhangShow.title;

    var zhangTags = String(zhangShow.tags || '').split(',').filter(Boolean);
    document.getElementById('zhang_detail_tags').innerHTML =
      '<span class="zhang_tag">' + zhangEscapeHtml(zhangShow.category) + '</span>' +
      zhangTags.map(function (zhangTag) {
        return '<span class="zhang_tag zhang_gray">' + zhangEscapeHtml(zhangTag) + '</span>';
      }).join('');

    document.getElementById('zhang_detail_sub').innerHTML =
      '<span>' + zhangIcon('clock') + zhangFormatTime(zhangShow.showTime, true) + '</span>' +
      '<span>' + zhangIcon('location') + zhangEscapeHtml(zhangShow.city) + ' · ' + zhangEscapeHtml(zhangShow.venue) + '</span>' +
      '<span>' + zhangIcon('user') + '艺人/团体：' + zhangEscapeHtml(zhangShow.artist || '待定') + '</span>';

    document.getElementById('zhang_detail_stats').innerHTML =
      '<span>' + zhangFormatCount(zhangShow.viewCount) + ' 人浏览</span>' +
      '<span>' + zhangFormatCount(zhangShow.favCount) + ' 人收藏</span>' +
      '<span>' + zhangFormatCount(zhangShow.orderCount) + ' 人下单</span>';

    zhangUpdatePrice();
    document.getElementById('zhang_detail_desc').textContent = zhangShow.description || '暂无演出介绍。';
    zhangRenderStills();

    var zhangNoticeList = String(zhangShow.notice || '').split('；').filter(Boolean);
    document.getElementById('zhang_detail_notice').innerHTML = zhangNoticeList.map(function (zhangText) {
      return '<li>' + zhangEscapeHtml(zhangText) + '</li>';
    }).join('') || '<li>请以现场工作人员指引为准。</li>';

    var zhangSessionBox = document.getElementById('zhang_session_list');
    if (!zhangSessions.length) {
      zhangSessionBox.innerHTML = '<div class="zhang_empty"><p>该演出暂无可售场次</p></div>';
      document.getElementById('zhang_buy_btn').disabled = true;
    } else {
      zhangSessionBox.innerHTML = zhangSessions.map(function (zhangSession) {
        return '<div class="zhang_session ' + (zhangSession === zhangActiveSession ? 'zhang_active' : '') +
          '" data-id="' + zhangSession.id + '">' +
          '<strong>' + zhangFormatTime(zhangSession.sessionTime, true) + '</strong>' +
          '<small>¥' + zhangFormatPrice(zhangSession.price) + ' 起 · 余票 ' + zhangSession.stock + ' 张</small>' +
          '</div>';
      }).join('');
      zhangSessionBox.querySelectorAll('.zhang_session').forEach(function (zhangItem) {
        zhangItem.addEventListener('click', function () {
          var zhangId = Number(zhangItem.getAttribute('data-id'));
          zhangActiveSession = zhangSessions.find(function (zhangSession) {
            return Number(zhangSession.id) === zhangId;
          }) || zhangActiveSession;
          zhangSessionBox.querySelectorAll('.zhang_session').forEach(function (zhangEach) {
            zhangEach.classList.toggle('zhang_active', zhangEach === zhangItem);
          });
          zhangUpdatePrice();
        });
      });
    }

    var zhangCommentBox = document.getElementById('zhang_comment_list');
    if (!zhangComments.length) {
      zhangCommentBox.innerHTML = '<div class="zhang_empty"><p>还没有评论，期待你的观演感受</p></div>';
    } else {
      zhangCommentBox.innerHTML = zhangComments.map(function (zhangComment) {
        return '<div class="zhang_comment">' +
          '<span class="zhang_avatar">' + zhangEscapeHtml((zhangComment.nickname || '匿').slice(0, 1)) + '</span>' +
          '<div class="zhang_comment_body">' +
            '<div class="zhang_comment_head">' +
              '<span class="zhang_comment_name">' + zhangEscapeHtml(zhangComment.nickname) + '</span>' +
              zhangStars(zhangComment.rating) +
              '<span class="zhang_comment_time">' + zhangEscapeHtml(zhangComment.createdAt) + '</span>' +
            '</div>' +
            '<p class="zhang_comment_text">' + zhangEscapeHtml(zhangComment.content) + '</p>' +
          '</div>' +
        '</div>';
      }).join('');
    }
  }

  function zhangRenderStills() {
    var zhangBox = document.getElementById('zhang_still_grid');
    if (!zhangStills.length) {
      zhangBox.innerHTML = '<div class="zhang_empty"><p>暂无剧照</p></div>';
      return;
    }
    zhangBox.innerHTML = zhangStills.map(function (zhangStill, zhangIndex) {
      return '<figure class="zhang_still">' +
        '<img src="' + zhangEscapeHtml(zhangStill.image) + '" alt="' +
          zhangEscapeHtml(zhangShow.title) + ' 剧照 ' + (zhangIndex + 1) + '" loading="lazy">' +
        '<figcaption>' + zhangEscapeHtml(zhangStill.caption || '演出剧照') + '</figcaption>' +
      '</figure>';
    }).join('');
  }

  function zhangUpdatePrice() {
    var zhangPrice = zhangActiveSession ? Number(zhangActiveSession.price) : Number(zhangShow.minPrice);
    document.getElementById('zhang_detail_price').innerHTML =
      '<em>¥</em>' + zhangFormatPrice(zhangPrice) + '<small>' +
      (zhangActiveSession ? ' 当前场次' : ' 起') + '</small>';
  }

  /* ================= 相关推荐 ================= */
  async function zhangLoadRelated() {
    var zhangGrid = document.getElementById('zhang_related_grid');
    zhangGrid.innerHTML = new Array(4).fill('<div class="zhang_skeleton zhang_skeleton_card"></div>').join('');
    var zhangResult = await zhangFetch('/api/show/related?id=' + zhangShowId + '&limit=4');
    if (zhangResult.code === 0) {
      zhangRenderShowGrid(zhangGrid, zhangResult.data.list);
    } else {
      zhangGrid.innerHTML = '<div class="zhang_empty zhang_empty_grid"><p>' + zhangEscapeHtml(zhangResult.msg) + '</p></div>';
    }
  }

  /* ================= 收藏 ================= */
  function zhangRenderFavButton() {
    var zhangButton = document.getElementById('zhang_fav_btn');
    zhangButton.textContent = zhangFavorited ? '已收藏' : '收藏演出';
    zhangButton.classList.toggle('zhang_btn_primary', zhangFavorited);
    zhangButton.classList.toggle('zhang_btn_outline', !zhangFavorited);
  }

  async function zhangLoadFavoriteState() {
    if (!zhangGetToken()) {
      return;
    }
    var zhangResult = await zhangFetch('/api/favorite/check?showId=' + zhangShowId);
    if (zhangResult.code === 0) {
      zhangFavorited = zhangResult.data.favorited;
      zhangRenderFavButton();
    }
  }

  document.getElementById('zhang_fav_btn').addEventListener('click', async function () {
    if (!zhangRequireLogin()) {
      return;
    }
    var zhangResult = await zhangFetch('/api/favorite', {
      method: zhangFavorited ? 'DELETE' : 'POST',
      body: { showId: zhangShowId }
    });
    if (zhangResult.code === 0) {
      zhangFavorited = !zhangFavorited;
      zhangRenderFavButton();
      zhangToast(zhangResult.msg, 'success');
    } else {
      zhangToast(zhangResult.msg, 'error');
    }
  });

  /* ================= 选座 Canvas ================= */
  function zhangLayoutSeats() {
    var zhangCellW = 26;
    var zhangCellH = 20;
    var zhangGapX = 16;
    var zhangGapY = 22;
    var zhangStartX = 62;
    var zhangStartY = 34;
    zhangSeatGeometry = [];
    for (var zhangRow = 0; zhangRow < zhangRows.length; zhangRow++) {
      for (var zhangCol = 0; zhangCol < zhangCols; zhangCol++) {
        zhangSeatGeometry.push({
          row: zhangRow,
          col: zhangCol,
          x: zhangStartX + zhangCol * (zhangCellW + zhangGapX),
          y: zhangStartY + zhangRow * (zhangCellH + zhangGapY),
          w: zhangCellW,
          h: zhangCellH
        });
      }
    }
  }

  function zhangSeatKey(zhangRow, zhangCol) {
    return zhangRow + '-' + zhangCol;
  }

  function zhangIsSeatSold(zhangRow, zhangCol) {
    return (zhangRow * 13 + zhangCol * 7 + zhangShowId * 3) % 10 < 2;
  }

  function zhangDrawSeats() {
    var zhangDpr = Math.min(window.devicePixelRatio || 1, 2);
    var zhangWidth = 640;
    var zhangHeight = 340;
    zhangSeatCanvas.width = zhangWidth * zhangDpr;
    zhangSeatCanvas.height = zhangHeight * zhangDpr;
    zhangSeatCtx.setTransform(zhangDpr, 0, 0, zhangDpr, 0, 0);
    zhangSeatCtx.clearRect(0, 0, zhangWidth, zhangHeight);

    zhangSeatGeometry.forEach(function (zhangSeat) {
      var zhangKey = zhangSeatKey(zhangSeat.row, zhangSeat.col);
      var zhangSold = zhangIsSeatSold(zhangSeat.row, zhangSeat.col);
      zhangSeatCtx.beginPath();
      zhangSeatCtx.roundRect(zhangSeat.x, zhangSeat.y, zhangSeat.w, zhangSeat.h, 5);
      if (zhangSeatSelected[zhangKey]) {
        zhangSeatCtx.fillStyle = '#ff2d51';
        zhangSeatCtx.strokeStyle = '#e01f43';
      } else if (zhangSold) {
        zhangSeatCtx.fillStyle = '#c9ccd6';
        zhangSeatCtx.strokeStyle = '#c9ccd6';
      } else {
        zhangSeatCtx.fillStyle = '#e7e9ef';
        zhangSeatCtx.strokeStyle = '#d5d8e2';
      }
      zhangSeatCtx.fill();
      zhangSeatCtx.stroke();
    });

    zhangSeatCtx.fillStyle = '#9a9aa5';
    zhangSeatCtx.font = '12px Arial';
    zhangSeatGeometry.forEach(function (zhangSeat) {
      if (zhangSeat.col === 0) {
        zhangSeatCtx.fillText(zhangRows[zhangSeat.row], 34, zhangSeat.y + 14);
      }
    });
  }

  function zhangUpdateSeatSummary() {
    var zhangKeys = Object.keys(zhangSeatSelected);
    var zhangPrice = zhangActiveSession ? Number(zhangActiveSession.price) : 0;
    document.getElementById('zhang_seat_text').textContent = zhangKeys.length
      ? zhangKeys.map(function (zhangKey) {
        var zhangParts = zhangKey.split('-');
        return zhangRows[Number(zhangParts[0])] + '区' + (Number(zhangParts[1]) + 1) + '座';
      }).join('、')
      : '暂未选择';
    document.getElementById('zhang_seat_amount').textContent = '¥' + zhangFormatPrice(zhangKeys.length * zhangPrice);
  }

  zhangSeatCanvas.addEventListener('click', function (zhangEvent) {
    var zhangRect = zhangSeatCanvas.getBoundingClientRect();
    var zhangScaleX = 640 / zhangRect.width;
    var zhangScaleY = 340 / zhangRect.height;
    var zhangX = (zhangEvent.clientX - zhangRect.left) * zhangScaleX;
    var zhangY = (zhangEvent.clientY - zhangRect.top) * zhangScaleY;

    var zhangHit = zhangSeatGeometry.find(function (zhangSeat) {
      return zhangX >= zhangSeat.x && zhangX <= zhangSeat.x + zhangSeat.w &&
        zhangY >= zhangSeat.y && zhangY <= zhangSeat.y + zhangSeat.h;
    });
    if (!zhangHit) {
      return;
    }
    if (zhangIsSeatSold(zhangHit.row, zhangHit.col)) {
      zhangToast('该座位已售出，请选择其他座位', 'error');
      return;
    }
    var zhangKey = zhangSeatKey(zhangHit.row, zhangHit.col);
    if (zhangSeatSelected[zhangKey]) {
      delete zhangSeatSelected[zhangKey];
    } else {
      if (Object.keys(zhangSeatSelected).length >= 6) {
        zhangToast('单次最多选择 6 个座位', 'error');
        return;
      }
      zhangSeatSelected[zhangKey] = true;
    }
    zhangDrawSeats();
    zhangUpdateSeatSummary();
  });

  function zhangOpenSeatModal() {
    if (!zhangActiveSession) {
      zhangToast('暂无可售场次', 'error');
      return;
    }
    zhangSeatSelected = {};
    zhangLayoutSeats();
    zhangDrawSeats();
    zhangUpdateSeatSummary();
    document.getElementById('zhang_seat_tip').textContent = '当前场次：' +
      zhangFormatTime(zhangActiveSession.sessionTime, true) + '，票价 ¥' +
      zhangFormatPrice(zhangActiveSession.price) + ' / 张。';
    document.getElementById('zhang_seat_modal').classList.add('zhang_show');
  }

  function zhangCloseSeatModal() {
    document.getElementById('zhang_seat_modal').classList.remove('zhang_show');
  }

  document.getElementById('zhang_buy_btn').addEventListener('click', function () {
    if (!zhangRequireLogin()) {
      return;
    }
    zhangOpenSeatModal();
  });
  document.getElementById('zhang_seat_close').addEventListener('click', zhangCloseSeatModal);
  document.getElementById('zhang_seat_modal').addEventListener('click', function (zhangEvent) {
    if (zhangEvent.target === this) {
      zhangCloseSeatModal();
    }
  });

  document.getElementById('zhang_seat_confirm').addEventListener('click', async function () {
    var zhangKeys = Object.keys(zhangSeatSelected);
    if (!zhangKeys.length) {
      zhangToast('请先选择座位', 'error');
      return;
    }
    var zhangSeats = zhangKeys.map(function (zhangKey) {
      var zhangParts = zhangKey.split('-');
      return zhangRows[Number(zhangParts[0])] + '区' + (Number(zhangParts[1]) + 1) + '座';
    });

    var zhangButton = this;
    zhangButton.disabled = true;
    zhangButton.textContent = '正在下单…';
    var zhangResult = await zhangFetch('/api/order/create', {
      method: 'POST',
      body: {
        showId: zhangShowId,
        sessionId: zhangActiveSession.id,
        quantity: zhangSeats.length,
        seats: zhangSeats
      }
    });
    zhangButton.disabled = false;
    zhangButton.textContent = '确认下单';

    if (zhangResult.code === 0) {
      zhangToast('下单成功，订单号 ' + zhangResult.data.orderNo, 'success');
      zhangCloseSeatModal();
      setTimeout(function () {
        window.location.href = 'profile.html?tab=orders';
      }, 1200);
    } else {
      zhangToast(zhangResult.msg, 'error');
    }
  });

  zhangLoadDetail();
})();
