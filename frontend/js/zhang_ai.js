// 姓名：张钧乔| 学号：24002100213 | 时间：2026-12-07 | 大模型：DeepSeek-V4.1-Flash

/**
 * AI 助手页脚本：聊天渲染、快捷提问、调用 /api/ai/assistant
 */
(function () {
  'use strict';

  var zhangBody = document.getElementById('zhang_chat_body');
  var zhangForm = document.getElementById('zhang_chat_form');
  var zhangInput = document.getElementById('zhang_chat_input');
  var zhangSubmit = document.getElementById('zhang_chat_submit');
  var zhangBusy = false;

  function zhangScrollBottom() {
    zhangBody.scrollTop = zhangBody.scrollHeight;
  }

  function zhangUserAvatarText() {
    var zhangUser = zhangGetUser();
    return ((zhangUser && (zhangUser.nickname || zhangUser.username)) || '我').slice(0, 1).toUpperCase();
  }

  function zhangAppendMessage(zhangRole, zhangText, zhangShows, zhangSource) {
    var zhangWrap = document.createElement('div');
    zhangWrap.className = 'zhang_msg zhang_' + zhangRole;

    var zhangAvatar = document.createElement('span');
    zhangAvatar.className = 'zhang_msg_avatar';
    zhangAvatar.textContent = zhangRole === 'bot' ? 'AI' : zhangUserAvatarText();

    var zhangBubble = document.createElement('div');
    zhangBubble.className = 'zhang_msg_bubble';
    zhangBubble.innerHTML = zhangEscapeHtml(zhangText).replace(/\n/g, '<br>');

    if (zhangSource === 'fallback') {
      var zhangNote = document.createElement('p');
      zhangNote.className = 'zhang_ai_source';
      zhangNote.textContent = '（AI 服务不可用，当前为算法降级推荐）';
      zhangBubble.appendChild(zhangNote);
    }

    if (zhangShows && zhangShows.length) {
      var zhangShowBox = document.createElement('div');
      zhangShowBox.className = 'zhang_msg_shows';
      zhangShowBox.innerHTML = zhangShows.map(function (zhangShow) {
        return '<a class="zhang_ai_show" href="detail.html?id=' + encodeURIComponent(zhangShow.id) + '">' +
          '<span class="zhang_ai_show_cover"><img src="' + zhangEscapeHtml(zhangShow.cover) + '" alt="演出封面"></span>' +
          '<span class="zhang_ai_show_body">' +
            '<h5>' + zhangEscapeHtml(zhangShow.title) + '</h5>' +
            '<p>' + zhangEscapeHtml(zhangShow.city) + ' · ' + zhangEscapeHtml(zhangShow.venue) + ' · ¥' +
              zhangFormatPrice(zhangShow.minPrice) + ' 起</p>' +
            '<span class="zhang_ai_reason">' + zhangEscapeHtml((zhangShow.reasons || ['相似推荐']).join(' · ')) + '</span>' +
          '</span>' +
        '</a>';
      }).join('');
      zhangBubble.appendChild(zhangShowBox);
    }

    zhangWrap.appendChild(zhangAvatar);
    zhangWrap.appendChild(zhangBubble);
    zhangBody.appendChild(zhangWrap);
    zhangScrollBottom();
  }

  function zhangAppendTyping() {
    var zhangWrap = document.createElement('div');
    zhangWrap.className = 'zhang_msg zhang_bot';
    zhangWrap.id = 'zhang_typing';
    zhangWrap.innerHTML = '<span class="zhang_msg_avatar">AI</span>' +
      '<div class="zhang_msg_bubble"><span class="zhang_loading"><span class="zhang_spinner"></span>正在检索演出并生成推荐…</span></div>';
    zhangBody.appendChild(zhangWrap);
    zhangScrollBottom();
  }

  function zhangRemoveTyping() {
    var zhangTyping = document.getElementById('zhang_typing');
    if (zhangTyping) {
      zhangTyping.remove();
    }
  }

  async function zhangSendMessage(zhangText) {
    var zhangMessage = String(zhangText || '').trim();
    if (!zhangMessage || zhangBusy) {
      return;
    }
    if (!zhangRequireLogin()) {
      return;
    }

    zhangBusy = true;
    zhangSubmit.disabled = true;
    zhangInput.value = '';
    zhangAppendMessage('user', zhangMessage);
    zhangAppendTyping();

    var zhangResult = await zhangFetch('/api/ai/assistant', {
      method: 'POST',
      body: { message: zhangMessage }
    });

    zhangRemoveTyping();
    if (zhangResult.code === 0) {
      zhangAppendMessage('bot', zhangResult.data.answer, zhangResult.data.shows, zhangResult.data.source);
    } else {
      zhangAppendMessage('bot', '抱歉，暂时无法完成推荐：' + zhangResult.msg);
    }

    zhangBusy = false;
    zhangSubmit.disabled = false;
    zhangInput.focus();
  }

  zhangForm.addEventListener('submit', function (zhangEvent) {
    zhangEvent.preventDefault();
    zhangSendMessage(zhangInput.value);
  });

  document.getElementById('zhang_ai_quick').addEventListener('click', function (zhangEvent) {
    var zhangButton = zhangEvent.target.closest('button[data-prompt]');
    if (zhangButton) {
      zhangSendMessage(zhangButton.getAttribute('data-prompt'));
    }
  });

  if (!zhangGetToken()) {
    var zhangTipWrap = document.createElement('div');
    zhangTipWrap.className = 'zhang_msg zhang_bot';
    zhangTipWrap.innerHTML = '<span class="zhang_msg_avatar">AI</span>' +
      '<div class="zhang_msg_bubble">你当前还未登录。请先登录账号，登录后即可使用 AI 购票助手。' +
      '<span class="zhang_ai_login_tip"><a class="zhang_text_btn" href="login.html?redirect=' +
      encodeURIComponent('ai.html') + '">去登录</a></span></div>';
    zhangBody.appendChild(zhangTipWrap);
    zhangScrollBottom();
  }
})();
